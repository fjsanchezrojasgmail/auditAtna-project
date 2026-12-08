import { Injectable, InjectionToken, inject } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable, catchError, map, throwError } from 'rxjs';
import { AuditAgent, AuditEvent, AuditSearchFilters, AuditUser, FhirBundle } from './interfaces/IAuditEventAppService';
import { AuditAction, AuditOutcome, CrudOperation } from './types/EntityReferenceData';


export const FHIR_BASE_URL = new InjectionToken<string>(
  'FHIR_BASE_URL',
  { providedIn: 'root', factory: () => '/fhir' }
);


const FHIR_HEADERS = new HttpHeaders({
  'Content-Type': 'application/json',
  'Accept': 'application/json'
});


@Injectable({ providedIn: 'root' })

export class AuditService {

  private readonly jsonServerUrl = 'http://localhost:3000'
  private readonly http = inject(HttpClient);
  private readonly baseUrl = inject(FHIR_BASE_URL).replace(/\/+$/, '');
  private readonly auditUrl = `${this.jsonServerUrl}/auditevents`;
  private readonly AUDIT_TYPE_SYSTEM =
    'http://terminology.hl7.org/CodeSystem/audit-event-type';
  private readonly REST_SUBTYPE_SYSTEM =
    'http://hl7.org/fhir/restful-interaction';


  // Crear un AuditEvent.
  createAuditEvent(event: AuditEvent): Observable<AuditEvent> {
    console.log("Evento creado: ", event);
    return this.http.post<AuditEvent>(
      this.auditUrl, event, { headers: FHIR_HEADERS }
    ).pipe(catchError(error => this.handleError(error)));
  }



  // Recuperar un AuditEvent por su ID.
  getAuditEvent(id: string): Observable<AuditEvent> {
    return this.http.get<AuditEvent>(
      `${this.auditUrl}/${encodeURIComponent(id)}`,
      { headers: FHIR_HEADERS }
    ).pipe(catchError(error => this.handleError(error)));
  }

  getEvents(): Observable<AuditEvent[]> {
        return this.http.get<AuditEvent[]>(this.auditUrl);
    }

    // Registrar inicio de sesion

    logApplicationStart(): Observable<AuditEvent> {

    const event: AuditEvent = {
        resourceType: 'AuditEvent',
        type: {
            system: this.AUDIT_TYPE_SYSTEM,
            code: '110100',
            display: 'Application Activity'
        },
        subtype: [{
            system: 'https://fhir.example.com/CodeSystem/application-lifecycle',
            code: 'startup',
            display: 'Application Startup'
        }],
        action: 'I',
        recorded: new Date().toISOString(),
        outcome: '0',
        outcomeDesc: 'Aplicación iniciada correctamente',
        agent: [{
            requestor: true,
            name: 'FHIR R4 Audit System',
            who: {
                reference: 'Device/mi-aplicacion'
            }
        }],
        source: {
            observer: {
                reference: 'Device/mi-aplicacion',
                display: 'FHIR R4 Audit System'
            },
            site: 'Sistema FHIR'
        }
    };

    return this.createAuditEvent(event);
}



  // Construir y registrar un evento CRUD.
  logCrudEvent(
    operation: CrudOperation,
    resourceType: string,
    resourceId: string,
    user: AuditUser,
    description?: string,
    outcome: AuditOutcome = '0'
  ): Observable<AuditEvent> {
    const actionMap: Record<CrudOperation, AuditAction> = {
      CREATE: 'C', READ: 'R', UPDATE: 'U', DELETE: 'D', INITSESION: 'I'
    };
    const subtypeMap: Record<CrudOperation, string> = {
      CREATE: 'create', READ: 'read', UPDATE: 'update', DELETE: 'delete', INITSESION: 'initsesion'
    };
    const agent: AuditAgent = {
      requestor: true,
      name: user.display ?? 'Usuario',
      who: user.reference
        ? { reference: user.reference }
        : user.identifier
          ? { identifier: { value: user.identifier } }
          : undefined
    };
    const event: AuditEvent = {
      resourceType: 'AuditEvent',
      type: {


        system: this.AUDIT_TYPE_SYSTEM,
        code: 'rest',
        display: 'RESTful Operation'
      },
      subtype: [{
        system: this.REST_SUBTYPE_SYSTEM,
        code: subtypeMap[operation],
        display: operation
      }],
      action: actionMap[operation],
      recorded: new Date().toISOString(),
      outcome,
      outcomeDesc: description,
      agent: [agent],
      source: {
        observer: {
          reference: 'Device/mi-aplicacion',
          display: 'Aplicacion sanitaria'
        },
        site: 'Sistema FHIR'
      },
      entity: [{
        what: { reference: `${resourceType}/${resourceId}` },
        name: resourceType,
        description: description ?? operation
      }]
    };
    return this.createAuditEvent(event);
  }



  // Métodos específicos CRUD.
  logCreate(type: string, id: string, user: AuditUser) {
    return this.logCrudEvent('CREATE', type, id, user, 'Creacion de recurso');
  }


  logRead(type: string, id: string, user: AuditUser) {
    return this.logCrudEvent('READ', type, id, user, 'Consulta de recurso');
  }


  logUpdate(type: string, id: string, user: AuditUser) {
    return this.logCrudEvent('UPDATE', type, id, user, 'Modificacion de recurso');
  }


  logDelete(type: string, id: string, user: AuditUser) {
    return this.logCrudEvent('DELETE', type, id, user, 'Eliminacion de recurso');
  }

  logInitSesion(type: string, id: string, user: AuditUser) {
    return this.logCrudEvent('INITSESION', type, id, user, 'inicio de sesion');
  }


  // Búsqueda general con parámetros FHIR.
  searchAuditEvents(
    filters: AuditSearchFilters = {}
  ): Observable<FhirBundle<AuditEvent>> {
    let params = new HttpParams();
    if (filters.agent) params = params.set('agent', filters.agent);
    if (filters.patient) params = params.set('patient', filters.patient);
    if (filters.entity) params = params.set('entity', filters.entity);
    if (filters.action) params = params.set('action', filters.action);
    if (filters.outcome) params = params.set('outcome', filters.outcome);
    if (filters.dateFrom) params = params.append('date', `ge${filters.dateFrom}`);
    if (filters.dateTo) params = params.append('date', `le${filters.dateTo}`);
    if (filters.count) params = params.set('_count', filters.count);
    params = params.set('_sort', '-date');
    return this.http.get<FhirBundle<AuditEvent>>(
      this.auditUrl, { headers: FHIR_HEADERS, params }
    ).pipe(catchError(error => this.handleError(error)));
  }


  // Búsquedas de conveniencia.
  getAuditByUser(id: string) {
    return this.searchAuditEvents({ agent: `Practitioner/${id}` });
  }


  getAuditByResource(type: string, id: string) {
    return this.searchAuditEvents({ entity: `${type}/${id}` });
  }


  getAuditByPatient(id: string) {
    return this.searchAuditEvents({ patient: `Patient/${id}` });
  }


  getAuditByDateRange(dateFrom: string, dateTo: string) {
    return this.searchAuditEvents({ dateFrom, dateTo });
  }


  getAuditByAction(action: AuditAction) {
    return this.searchAuditEvents({ action });
  }


  // Buscar resultados distintos de éxito.
  getFailedAudits(): Observable<FhirBundle<AuditEvent>> {
    const params = new HttpParams()
      .set('outcome', '4,8,12')
      .set('_sort', '-date');
    return this.http.get<FhirBundle<AuditEvent>>(
      this.auditUrl, { headers: FHIR_HEADERS, params }


    ).pipe(catchError(error => this.handleError(error)));
  }


  // Seguir el enlace next del Bundle FHIR.
  getNextPage(bundle: FhirBundle<AuditEvent>) {
    const next = bundle.link?.find(link => link.relation === 'next');
    if (!next) {
      return throwError(() => new Error('No existe una pagina siguiente'));
    }
    return this.http.get<FhirBundle<AuditEvent>>(
      next.url, { headers: FHIR_HEADERS }
    ).pipe(catchError(error => this.handleError(error)));
  }


  // Extraer los AuditEvent del Bundle.
  extractAudits(bundle: FhirBundle<AuditEvent>): AuditEvent[] {
    return bundle.entry?.map(entry => entry.resource) ?? [];
  }
  private handleError(error: unknown): Observable<never> {
    console.error('Error en AuditService:', error);
    return throwError(() => error);
  }



}
