import { Observable } from 'rxjs';
import { AuditEventApp } from '../../../domain/fhir/r4/infraestructure/AuditEvent';
import { OperationOutcome } from '../../../domain/fhir/r4/basic-resources/OperationOutcome';

export interface ISharedResourcesFhirService {
    /**
     * Método para guardar la información contenida en el parámetro de entrada data.
     * @param data objeto con la información a guardar
     */
    create(url: string, data: any): Observable<any>;
}
