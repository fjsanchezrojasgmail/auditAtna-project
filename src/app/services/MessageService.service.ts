
import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map, catchError, throwError, forkJoin, of } from 'rxjs';
import { concatMap, toArray } from 'rxjs/operators';

import {
    Message,
    Conversation,
    MessageSearchFilters,
    UserMessageStatus
} from './../../domain/fhir/r4/infraestructure/Message';

@Injectable({
    providedIn: 'root'
})
export class MessageService {

    private readonly http = inject(HttpClient);

    private readonly apiUrl = 'http://localhost:3000';

    private readonly messagesUrl = `${this.apiUrl}/messages`;
    private readonly conversationsUrl = `${this.apiUrl}/conversations`;

    // Obtener conversaciones de un usuario.
    getConversations(userId: string): Observable<Conversation[]> {

        return this.http.get<Conversation[]>(
            this.conversationsUrl,
            { params: { participantIds_like: userId } }
        ).pipe(
            map(conversations =>
                conversations
                    .filter(c => c.active && c.participantIds.includes(userId))
                    .sort((a, b) =>
                        new Date(b.updatedAt).getTime() -
                        new Date(a.updatedAt).getTime()
                    )
            ),
            catchError(error => this.handleError(error))
        );
    }

    // Obtener una conversación por ID.
    getConversation(id: string): Observable<Conversation> {

        return this.http.get<Conversation>(
            `${this.conversationsUrl}/${encodeURIComponent(id)}`
        ).pipe(
            catchError(error => this.handleError(error))
        );
    }

    // Crear una conversación.
    createConversation(
        conversation: Conversation
    ): Observable<Conversation> {

        return this.http.post<Conversation>(
            this.conversationsUrl,
            conversation
        ).pipe(
            catchError(error => this.handleError(error))
        );
    }

    // Actualizar una conversación.
    updateConversation(
        id: string,
        data: Partial<Conversation>
    ): Observable<Conversation> {

        return this.http.patch<Conversation>(
            `${this.conversationsUrl}/${encodeURIComponent(id)}`,
            data
        ).pipe(
            catchError(error => this.handleError(error))
        );
    }

    // Obtener mensajes de una conversación.
    getMessages(
        conversationId: string
    ): Observable<Message[]> {

        return this.http.get<Message[]>(
            this.messagesUrl,
            {
                params: {
                    conversationId,
                    _sort: 'sentAt',
                    _order: 'asc'
                }
            }
        ).pipe(
            catchError(error => this.handleError(error))
        );
    }

    // Obtener un mensaje por ID.
    getMessage(id: string): Observable<Message> {

        return this.http.get<Message>(
            `${this.messagesUrl}/${encodeURIComponent(id)}`
        ).pipe(
            catchError(error => this.handleError(error))
        );
    }

    // Enviar un mensaje.
    sendMessage(message: Message): Observable<Message> {

        return this.http.post<Message>(
            this.messagesUrl,
            message
        ).pipe(
            catchError(error => this.handleError(error))
        );
    }

    // Marcar un mensaje como leído.
    markAsRead(
        message: Message,
        userId: string
    ): Observable<Message> {

        const readBy = message.readBy.includes(userId)
            ? message.readBy
            : [...message.readBy, userId];

        return this.http.patch<Message>(
            `${this.messagesUrl}/${encodeURIComponent(message.id!)}`,
            { readBy }
        ).pipe(
            catchError(error => this.handleError(error))
        );
    }

    // Marcar todos los mensajes de una conversación como leídos.
    markConversationAsRead(
    conversationId: string,
    userId: string
): Observable<Message[]> {

    return this.getMessages(conversationId).pipe(
        concatMap(messages => {
            const pending = messages.filter(message =>
                message.senderId !== userId &&
                !message.readBy.includes(userId) &&
                !message.isDeleted &&
                !!message.id
            );

            if (!pending.length) {
                return of([]);
            }

            return forkJoin(
                pending.map(message => this.markAsRead(message, userId))
            );
        }),
        catchError(error => this.handleError(error))
    );
}

    // Obtener el número de mensajes no leídos.
    getUnreadCount(userId: string): Observable<number> {

        return this.http.get<Message[]>(
            this.messagesUrl,
            {
                params: {
                    recipientIds_like: userId
                }
            }
        ).pipe(
            map(messages =>
                messages.filter(message =>
                    !message.readBy.includes(userId) &&
                    message.senderId !== userId &&
                    !message.isDeleted
                ).length
            ),
            catchError(error => this.handleError(error))
        );
    }

    // Eliminar mensaje (borrado lógico).
    deleteMessage(id: string): Observable<Message> {

        return this.http.patch<Message>(
            `${this.messagesUrl}/${encodeURIComponent(id)}`,
            { isDeleted: true }
        ).pipe(
            catchError(error => this.handleError(error))
        );
    }

    // Eliminar definitivamente un mensaje.
    removeMessage(id: string): Observable<void> {

        return this.http.delete<void>(
            `${this.messagesUrl}/${encodeURIComponent(id)}`
        ).pipe(
            catchError(error => this.handleError(error))
        );
    }

    // Buscar mensajes mediante filtros.
    searchMessages(
        filters: MessageSearchFilters = {}
    ): Observable<Message[]> {

        let params = new HttpParams();

        if (filters.conversationId) {
            params = params.set('conversationId', filters.conversationId);
        }

        if (filters.senderId) {
            params = params.set('senderId', filters.senderId);
        }

        if (filters.type) {
            params = params.set('type', filters.type);
        }

        if (filters.priority) {
            params = params.set('priority', filters.priority);
        }

        if (filters.dateFrom) {
            params = params.set('sentAt_gte', filters.dateFrom);
        }

        if (filters.dateTo) {
            params = params.set('sentAt_lte', filters.dateTo);
        }

        return this.http.get<Message[]>(
            this.messagesUrl,
            { params }
        ).pipe(
            map(messages => {
                let result = messages;

                if (filters.recipientId) {
                    result = result.filter(m =>
                        m.recipientIds.includes(filters.recipientId!)
                    );
                }

                if (filters.unreadOnly && filters.recipientId) {
                    result = result.filter(m =>
                        !m.readBy.includes(filters.recipientId!) &&
                        m.senderId !== filters.recipientId &&
                        !m.isDeleted
                    );
                }

                return result;
            }),
            catchError(error => this.handleError(error))
        );
    }

    // Obtener estado de mensajería de un usuario.
    getUserMessageStatus(userId: string): Observable<UserMessageStatus> {

        return this.getUnreadCount(userId).pipe(
            map(count => ({
                userId,
                unreadCount: count
            }))
        );
    }

    private handleError(error: unknown): Observable<never> {

        console.error('Error en MessageService:', error);

        return throwError(() => error);
    }
}
