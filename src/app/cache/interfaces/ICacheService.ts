
export interface ICacheService {
    /**
     * Recupera la lista de recursos almacenados en caché.
     * @param prefix prefijo de identificación del recurso.
     */
    getListResources(prefix: string): any;

    /**
     * Almacena una lista de recursos en caché.
     * @param resources recursos que se desean almacenar.
     * @param prefix prefijo de identificación del recurso.
     */
    setListResources(resources: any, prefix: string): void;
}
