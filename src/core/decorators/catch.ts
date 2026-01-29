import 'reflect-metadata';

export const CATCH_METADATA_KEY = Symbol('catch');

export function Catch(...exceptions: Function[]): ClassDecorator {
    return (target: any) => {
        Reflect.defineMetadata(CATCH_METADATA_KEY, exceptions, target);
    }
}