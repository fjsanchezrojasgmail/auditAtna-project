

import { Injectable, inject, signal } from '@angular/core';
import { PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

import {
    IUserSession,
    UserRole,
    UserPermission
} from './../../domain/fhir/r4/infraestructure/UserSesion';

@Injectable({
    providedIn: 'root'
})
export class CacheService {

    private readonly STORAGE_KEY = 'fhir_audit_session';

    private readonly platformId = inject(PLATFORM_ID);

    private readonly isBrowser = isPlatformBrowser(this.platformId);

    private readonly _session = signal<IUserSession | null>(
        this.loadSession()
    );

    // Acceso reactivo a la sesión.
    readonly session = this._session.asReadonly();

    // Guardar sesión.
    setSession(session: IUserSession): void {

        if (!this.isBrowser) return;

        try {
            sessionStorage.setItem(
                this.STORAGE_KEY,
                JSON.stringify(session)
            );

            this._session.set(session);

        } catch (error) {
            console.error('Error saving session:', error);
        }
    }

    // Recuperar sesión.
    getSession(): IUserSession | null {
        return this._session();
    }

    // Actualizar parcialmente la sesión.
    updateSession(data: Partial<IUserSession>): void {

        const currentSession = this._session();

        if (!currentSession) return;

        const updatedSession: IUserSession = {
            ...currentSession,
            ...data
        };

        this.setSession(updatedSession);
    }

    // Comprobar si existe una sesión autenticada.
    isAuthenticated(): boolean {
        return this._session()?.authenticated ?? false;
    }

    // Obtener el nombre completo del usuario.
    getUserName(): string {
        return this._session()?.fullName ?? '';
    }

    // Obtener el rol.
    getUserRole(): UserRole | null {
        return this._session()?.role ?? null;
    }

    // Comprobar un permiso.
    hasPermission(permission: UserPermission): boolean {

        const session = this._session();

        return session?.authenticated === true &&
            session.permissions.includes(permission);
    }

    // Comprobar un rol.
    hasRole(role: UserRole): boolean {
        return this._session()?.role === role;
    }

    // Actualizar fecha de última actividad.
    updateLastActivity(): void {
        this.updateSession({
            lastActivityDate: new Date().toISOString()
        });
    }

    // Eliminar sesión (logout).
    clearSession(): void {

        if (this.isBrowser) {
            sessionStorage.removeItem(this.STORAGE_KEY);
        }

        this._session.set(null);
    }

    // Cargar sesión almacenada al iniciar Angular.
    private loadSession(): IUserSession | null {

        if (!this.isBrowser) return null;

        try {
            const data = sessionStorage.getItem(this.STORAGE_KEY);

            return data ? JSON.parse(data) as IUserSession : null;

        } catch (error) {
            console.error('Error loading session:', error);
            return null;
        }
    }
}

/*
La comprobación de isPlatformBrowser() también permite utilizar el servicio si posteriormente incorporas Angular SSR.
3. Ejemplo de almacenamiento de sesión
Cuando el usuario inicia sesión, puedes construir el objeto:
const userSession: IUserSession = {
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

this.cacheService.setSession(userSession);


Para ello, inyectas el servicio en tu componente de login:
private cacheService = inject(CacheService);


4. Utilización desde cualquier componente
Una de las ventajas de utilizar Signals es que puedes acceder a los datos de sesión de forma reactiva.

Por ejemplo, en tu SidebarComponent:
import { Component, inject } from '@angular/core';
import { CacheService } from '../../services/cache-service.service';

@Component({
    selector: 'app-sidebar',
    standalone: true,
    templateUrl: './sidebar.component.html'
})
export class SidebarComponent {

    private cacheService = inject(CacheService);

    session = this.cacheService.session;
}


Y en el HTML:
<div class="user-profile">

    <img
        [src]="session()?.avatar || 'assets/images/default-avatar.png'"
        alt="User avatar">

    <div class="user-info">
        <strong>{{ session()?.fullName }}</strong>
        <span>{{ session()?.role }}</span>
    </div>

</div>


5. Controlar permisos en el menú
También puedes utilizar el servicio para mostrar u ocultar opciones del menú:
@if (cacheService.hasPermission('AUDIT_VIEW')) {
    <a routerLink="/audit-events" class="menu-item">
        <i class="pi pi-list"></i>
        <span>Eventos de auditoría</span>
    </a>
}

@if (cacheService.hasPermission('PATIENTS_VIEW')) {
    <a routerLink="/patients" class="menu-item">
        <i class="pi pi-users"></i>
        <span>Pacientes</span>
    </a>
}

@if (cacheService.hasPermission('SETTINGS_VIEW')) {
    <a routerLink="/settings" class="menu-item">
        <i class="pi pi-cog"></i>
        <span>Configuración</span>
    </a>
}


Para utilizarlo directamente en la plantilla, declara el servicio como propiedad pública:
public cacheService = inject(CacheService);


6. Estructura de archivos recomendada
src/app/

 interfaces/

 IUserSession.ts


 services/

 audit.service.ts

 cache-service.service.ts




7. Consideraciones importantes de seguridad
Hay tres aspectos que debes tener en cuenta:
1. sessionStorage mantiene los datos mientras dure la sesión de esa pestaña. Al cerrar la pestaña, se eliminan.
2. No almacenes contraseñas, tokens sensibles ni información clínica confidencial en este almacenamiento.
3. Los roles y permisos almacenados en el navegador sirven para controlar la interfaz, pero nunca deben considerarse una autorización real. El backend debe validar los permisos en cada operación.

Mi recomendación arquitectónica: mantendría AuditService y CacheService completamente independientes.
- CacheService: gestiona el contexto del usuario y su sesión.
- AuditService: registra las operaciones realizadas por ese usuario.
De esta forma, cuando registres cualquier evento de auditoría, podrás obtener automáticamente el usuario actual mediante cacheService.getSession() y asociarlo al AuditEvent FHIR correspondiente. Esto te permitirá centralizar la trazabilidad de toda tu aplicación.
*/
