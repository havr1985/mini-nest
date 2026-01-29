import 'reflect-metadata'
import { ModuleMetadata } from "../interfaces";

export const MODULE_METADATA_KEY = Symbol('module')


export function Module(metadata: ModuleMetadata): ClassDecorator {
    return function (target: Function) {
        Reflect.defineMetadata(MODULE_METADATA_KEY, metadata, target);
    }
}