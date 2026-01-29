import 'reflect-metadata';

export const FILTERS_METADATA_KEY = Symbol('filters');

export function UseFilters(...filters: any[]): ClassDecorator & MethodDecorator {
    return (target: any, propertyKey?: string | symbol, descriptor?: PropertyDescriptor) => {
        const metaTarget = descriptor?.value ?? target;
        const existing = Reflect.getMetadata(FILTERS_METADATA_KEY, metaTarget) || [];
        Reflect.defineMetadata(FILTERS_METADATA_KEY, [...existing, ...filters], metaTarget);
    }
}