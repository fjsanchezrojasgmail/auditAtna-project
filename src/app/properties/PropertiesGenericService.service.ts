
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Parameters } from '../../domain/fhir/r4/infraestructure/Parameters';

import { IPropertiesGeneric } from './interfaces/IPropertiesGenericService';


@Injectable({
    providedIn: 'root'
})
export class PropertiesDAOGenericService implements IPropertiesGeneric {

    private readonly propertiesUrl = 'assets/properties.json';

    constructor(private readonly http: HttpClient) {}

    /**
     * Recupera las propiedades de configuración de HN.
     */
    public getHNProperty(): Observable<Parameters> {
        return this.http.get<Parameters>(this.propertiesUrl);
    }
}
