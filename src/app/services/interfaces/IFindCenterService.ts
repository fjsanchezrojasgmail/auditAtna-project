
import { Observable } from 'rxjs';
import { FindCenterUser } from '../../../domain/criteria/FindCenterUser';
import { FindCenter } from '../../../domain/criteria/FindCenter';

export interface IFindCenterService {
    /**
     * Método que envia una peticion para obtener datos de centros
     */
    findCenter(url: string, data: FindCenter): Observable<any>;
    /**
     * Devuelve un json con el listado de centros registrados en la app para el user, indicados en el criteria
     */
    findCenterByUser(url: string, criteria: FindCenterUser): Observable<any>;
}
