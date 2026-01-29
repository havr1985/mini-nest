import 'reflect-metadata';

export const PIPES_METADATA_KEY = Symbol('pipes');

type Pipe = any;

export function UsePipes(...pipes: Pipe[]): MethodDecorator & ClassDecorator {
    return (target: any, propertyKey?: string | symbol, descriptor?: PropertyDescriptor) => {
        const metaTarget = descriptor?.value ?? target;

        const existing: Pipe[] = Reflect.getMetadata(PIPES_METADATA_KEY, metaTarget) || [];
        Reflect.defineMetadata(PIPES_METADATA_KEY, [...existing, ...pipes], metaTarget);
    };
}
