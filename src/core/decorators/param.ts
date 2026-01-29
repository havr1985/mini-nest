import 'reflect-metadata';

export interface ParamMetadata {
    methodName: string | symbol;
    index: number;
    type: 'param' | 'query' | 'body';
    name?: string;
    pipe?: any;
}

export const PARAMS_METADATA_KEY = Symbol('params');

function createParamDecorator(type: 'body' | 'param' | 'query') {
    return function (name?: string, pipe?: any): ParameterDecorator {
        return function (target, methodName, index) {
            const constructor = target.constructor;
            const params = Reflect.getOwnMetadata(PARAMS_METADATA_KEY, constructor) || [];
            params.push({
                methodName: methodName,
                index: index,
                name: name,
                type: type,
                pipe: pipe
            })

            Reflect.defineMetadata(PARAMS_METADATA_KEY, params, constructor)
        }
    }
}

export const Param = createParamDecorator('param');
export const Body = createParamDecorator('body');
export const Query = createParamDecorator('query');