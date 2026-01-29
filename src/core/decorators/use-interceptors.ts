import 'reflect-metadata'

export const INTERCEPTORS_METADATA_KEY = Symbol('interceptors');

export function UseInterceptors(...interceptors: any[]): ClassDecorator & MethodDecorator {
    return (target: any, propertyKey?: string | symbol, descriptor?: PropertyDescriptor) => {
        const metaTarget = descriptor?.value ?? target;
        const existing = Reflect.getMetadata(INTERCEPTORS_METADATA_KEY, metaTarget) || [];
        Reflect.defineMetadata(INTERCEPTORS_METADATA_KEY, [...existing, ...interceptors], metaTarget);
    }
}