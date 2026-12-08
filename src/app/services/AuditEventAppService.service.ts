
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IAuditEventAppDAOService } from './interfaces/IAuditEventAppService';
import { AuditEventApp } from '../../domain/fhir/r4/infraestructure/AuditEvent';
import { OperationOutcome } from '../../domain/fhir/r4/basic-resources/OperationOutcome';



@Injectable({
    providedIn: 'root'
})
export class AuditEventAppDAOService implements IAuditEventAppDAOService {

    private readonly url = '/api/AuditEvent';

    constructor(private readonly http: HttpClient) {}

    /**
     * Guarda la información del AuditEvent.
     */
    public create(data: AuditEventApp): Observable<OperationOutcome> {
        return this.http.post<OperationOutcome>(this.url, data);
    }
}
