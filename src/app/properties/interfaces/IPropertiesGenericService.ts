import { Observable } from 'rxjs';
import { Parameters } from '../../../domain/fhir/r4/infraestructure/Parameters';

export interface IPropertiesGeneric {
    getHNProperty(): Observable<Parameters>;
    getValuePropertieByName(arg: string): string;
}
