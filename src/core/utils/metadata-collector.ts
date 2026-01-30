import 'reflect-metadata';

export function collectMetadata<T = any>(
    key: symbol,
    ControllerClass: Function,
    handler: Function,
    global: T[] = []
): T[] {
    const controllerMeta: T[] = Reflect.getMetadata(key, ControllerClass) || [];
    const methodMeta: T[] = Reflect.getMetadata(key, handler) || [];

    return [...global, ...controllerMeta, ...methodMeta];
}