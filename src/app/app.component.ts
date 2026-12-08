
import { Component, OnInit, inject } from '@angular/core'
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuditService } from './services/AtnaRegistrationServiceUpdated.service';
import { ButtonModule } from 'primeng/button';
import { TooltipModule } from 'primeng/tooltip';
import { BadgeModule } from 'primeng/badge';
import { Popover, PopoverModule } from 'primeng/popover';
import { AvatarModule } from 'primeng/avatar';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { forkJoin, of } from 'rxjs';
import { catchError, finalize } from 'rxjs/operators';
import { CacheService } from './services/CacheService.service';
import { IUserSession } from '../domain/fhir/r4/infraestructure/UserSesion';
import { MessageService } from './services/MessageService.service';
import { Message } from '../domain/fhir/r4/infraestructure/Message';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    ButtonModule,
    AvatarModule,
    BadgeModule,
    PopoverModule,
    TooltipModule,
    ProgressSpinnerModule,
    DatePipe
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})


export class AppComponent implements OnInit {

  title = 'FHIR Audit';

    private auditService = inject(AuditService);
    private cacheService = inject(CacheService);
    private messageService = inject(MessageService);

    messageCount: number = 1;
    unreadCount: number = 1;
    messages: Message[] = [];
    currentUserId: string = 'USR-001'; // Simulación de usuario actual

    messageMock: Message = {
        id: 'MSG-001',
        senderId: 'USR-001',
        type: 'TEXT',
        senderName: 'Juan García',
        senderAvatar: 'assets/images/avatar.png',
        senderRole: 'DOCTOR',
        priority: 'NORMAL',
        readBy: [],
        isEdited: false,
        isDeleted: false,
        sentAt: new Date().toISOString(),
        recipientIds: ['USR-002', 'USR-003'],
        content: 'Este es un mensaje de prueba.',
        timestamp: new Date().toISOString(),
        status: 'SENT',
        conversationId: 'CONV-001'
    };





    userSession: IUserSession = {
    userId: 'USR-001',
    username: 'jgarcia',
    email: 'jgarcia@example.com',

    firstName: 'Juan',
    lastName: 'García',
    fullName: 'Juan García',

    avatar: 'assets/images/avatar.png',
    icon: 'pi pi-user',

    role: 'DOCTOR',

    permissions: [
        'DASHBOARD_VIEW',
        'AUDIT_VIEW',
        'PATIENTS_VIEW',
        'PATIENTS_EDIT'
    ],

    sessionId: crypto.randomUUID(),

    loginDate: new Date().toISOString(),
    lastActivityDate: new Date().toISOString(),

    organization: 'Hospital General',
    organizationId: 'ORG-001',
    practitionerReference: 'Practitioner/123',

    authenticated: true
};




    ngOnInit(): void {

        // cargar sesion en la cache al iniciar la aplicación
        this.cacheService.setSession(this.userSession);

        //registrar evento de inicio de la aplicación en el servidor ATNA
        this.registerApplicationStart();
    }

    private registerApplicationStart(): void {

        this.auditService.logApplicationStart().subscribe({
            next: (event) => {
                console.log('Application startup audited:', event);
            },
            error: (error) => {
                console.error('Error registering application startup:', error);
            }
        });
    }

    getInitials(fullName: string): string {
        if (!fullName) return '';
        const names = fullName.split(' ');
        const initials = names.map(name => name.charAt(0).toUpperCase()).join('');
        return initials;
    }

 viewMessages(messagePopover: Popover): void {

    // Marcar los mensajes como leídos por el usuario actual
    this.messages.forEach(message => {
        if (!message.readBy.includes(this.currentUserId)) {
            message.readBy.push(this.currentUserId);
        }
    });

    // Actualizar contador de mensajes no leídos
    this.unreadCount = 0;

    // Cerrar el Popover
    messagePopover.hide();
}
}

