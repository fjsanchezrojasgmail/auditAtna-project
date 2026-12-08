
export type MessageType =
    | 'TEXT'
    | 'NOTIFICATION'
    | 'SYSTEM'
    | 'ALERT';

export type MessagePriority =
    | 'LOW'
    | 'NORMAL'
    | 'HIGH'
    | 'URGENT';

export type ConversationType =
    | 'PRIVATE'
    | 'GROUP'
    | 'SYSTEM';

export interface MessageAttachment {
    id: string;
    name: string;
    url: string;
    mimeType: string;
    size: number;
}

export interface Message {
    id?: string;

    timestamp: string;

    status: 'SENT' | 'DELIVERED' | 'READ' | 'FAILED';

    // Conversación
    conversationId: string;
    type: MessageType;

    // Emisor
    senderId: string;
    senderName: string;
    senderAvatar?: string;
    senderRole?: string;

    // Destinatarios
    recipientIds: string[];

    // Contenido
    subject?: string;
    content: string;

    // Estado
    priority: MessagePriority;
    readBy: string[];
    isEdited: boolean;
    isDeleted: boolean;

    // Fechas
    sentAt: string;
    editedAt?: string;

    // Adjuntos
    attachments?: MessageAttachment[];

    // Relación con otros mensajes
    replyToMessageId?: string;
}

export interface Conversation {
    id?: string;

    type: ConversationType;
    name?: string;
    description?: string;
    avatar?: string;

    participantIds: string[];

    createdBy: string;
    createdAt: string;
    updatedAt: string;

    lastMessage?: Message;

    // Estado
    active: boolean;
}

export interface MessageSearchFilters {
    conversationId?: string;
    senderId?: string;
    recipientId?: string;
    type?: MessageType;
    priority?: MessagePriority;
    unreadOnly?: boolean;
    dateFrom?: string;
    dateTo?: string;
}

export interface UserMessageStatus {
    userId: string;
    unreadCount: number;
    lastReadAt?: string;
}
