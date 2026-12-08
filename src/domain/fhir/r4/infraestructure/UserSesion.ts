
export interface IUserSession {
    // Identificación
    userId: string;
    username: string;
    email?: string;

    // Información personal
    firstName: string;
    lastName: string;
    fullName: string;
    avatar?: string;
    icon?: string;

    // Autorización
    role: UserRole;
    permissions: UserPermission[];

    // Sesión
    sessionId: string;
    loginDate: string;
    lastActivityDate: string;
    expiresAt?: string;

    // Contexto sanitario
    organization?: string;
    organizationId?: string;
    practitionerReference?: string;

    // Estado
    authenticated: boolean;
}

export type UserRole =
    | 'ADMIN'
    | 'DOCTOR'
    | 'NURSE'
    | 'AUDITOR'
    | 'RECEPTIONIST';

export type UserPermission =
    | 'DASHBOARD_VIEW'
    | 'AUDIT_VIEW'
    | 'AUDIT_CREATE'
    | 'AUDIT_DELETE'
    | 'PATIENTS_VIEW'
    | 'PATIENTS_CREATE'
    | 'PATIENTS_EDIT'
    | 'PATIENTS_DELETE'
    | 'SETTINGS_VIEW'
    | 'USERS_MANAGE';
