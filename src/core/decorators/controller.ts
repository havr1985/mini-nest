import 'reflect-metadata';

export const CONTROLLER_METADATA_KEY = Symbol('controller');

export function Controller(prefix: string = '') {
    return function (target: Function) {
        Reflect.defineMetadata(CONTROLLER_METADATA_KEY, prefix, target);
    }
}