
import { Injectable } from '@angular/core';
import { ICacheService } from './interfaces/ICacheService';
import { Resource } from '../../domain/fhir/r4/base/Resource';

@Injectable({
    providedIn: 'root'
})
export class CacheService implements ICacheService {

    private readonly cache = new Map<string, any>();


    public getListResources<Resource>(prefix: string): any {
        return this.cache.get(prefix) ?? null;
    }

    public setListResources(resources: any, prefix: string): void {
        this.cache.set(prefix, resources);
    }
}

