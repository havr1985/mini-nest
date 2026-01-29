import 'reflect-metadata';

export function SetMetadata(key: string | symbol, value: any): ClassDecorator & MethodDecorator {
    return  (target: any, methodName?: string | symbol) => {
        if (methodName) {
            Reflect.defineMetadata(key, value, target[methodName]);
        } else {
            Reflect.defineMetadata(key, value, target);
        }
    }
}