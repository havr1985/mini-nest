import 'reflect-metadata';

export const GUARDS_METADATA_KEY = Symbol('guards');

export function UseGuards(...guards: any[]): ClassDecorator & MethodDecorator {
    return (target: any, methodName?: string | symbol) => {
        if (methodName) {
            Reflect.defineMetadata(GUARDS_METADATA_KEY, guards, target[methodName]);
        } else {
            Reflect.defineMetadata(GUARDS_METADATA_KEY, guards, target);
        }
    }
}