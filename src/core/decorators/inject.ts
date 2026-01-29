import 'reflect-metadata';

export const INJECT_METADATA_KEY = Symbol('inject:tokens')
export function Inject(token: string | symbol): ParameterDecorator {
    return function (target: Object, propertyKey: string | symbol | undefined, parameterIndex: number) {
        const existingTokens: (string | symbol | undefined)[] = Reflect.getOwnMetadata(INJECT_METADATA_KEY, target) || [];
        existingTokens[parameterIndex] = token;

        Reflect.defineMetadata(INJECT_METADATA_KEY, existingTokens, target);
        console.log(`[@Inject] ${(target as Function).name}[${parameterIndex}] = ${String(token)}`);
    }
}