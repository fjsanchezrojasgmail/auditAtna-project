
import { Routes } from '@angular/router';
import { AuditEventListComponent } from './view/components/audit-event-list/audit-event-list.component';
import { DashboardComponent } from './view/components/dashboard/dashboard-component.component';
import { PatientsComponent } from './view/components/patients/patients-component.component';
import { SettingsComponent } from './view/components/settings/settings-component.component';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
    },
    {
        path: 'dashboard',
        component: DashboardComponent,
        title: 'Dashboard'
    },
    {
        path: 'audit-events',
        component: AuditEventListComponent,
        title: 'Eventos de auditoría'
    },
    {
        path: 'patients',
        component: PatientsComponent,
        title: 'Pacientes'
    },
    {
        path: 'settings',
        component: SettingsComponent,
        title: 'Configuración'
    },
    {
        path: '**',
        redirectTo: 'dashboard'
    }
];

