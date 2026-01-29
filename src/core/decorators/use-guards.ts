import 'reflect-metadata';

export const GUARDS_METADATA_KEY = Symbol('guards');

export function UseGuards(...guards: any[]): ClassDecorator & MethodDecorator {
    return (target: any, propertyKey?: string | symbol, descriptor?: PropertyDescriptor) => {
        const metaTarget = descriptor?.value ?? target;
        const existing = Reflect.getMetadata(GUARDS_METADATA_KEY, metaTarget) || [];
        Reflect.defineMetadata(GUARDS_METADATA_KEY, [...existing, ...guards], metaTarget);
    }
}