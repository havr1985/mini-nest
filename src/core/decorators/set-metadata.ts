import 'reflect-metadata';

export function SetMetadata(key: string | symbol, value: any): ClassDecorator & MethodDecorator {
    return  (target: any, propertyKey?: string | symbol, descriptor?: PropertyDescriptor) => {
        const metaTarget = descriptor?.value ?? target;
        Reflect.defineMetadata(key, value, metaTarget);
    }
}