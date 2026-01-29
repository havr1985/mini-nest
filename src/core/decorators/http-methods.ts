import 'reflect-metadata';

export const ROUTES_METADATA_KEY = Symbol('routes');

export enum HttpMethod {
    GET = 'get',
    POST = 'post',
    PUT = 'put',
    PATCH = 'patch',
    DELETE = 'delete',
}

export interface RouteMetadata {
    method: HttpMethod;
    path: string;
    handlerName: string;
}

function createHttpDecorator(method: HttpMethod) {
    return function(path: string = ''): MethodDecorator {
        return function(target: Object, propertyKey: string | symbol, descriptor: PropertyDescriptor) {
            const routes: RouteMetadata[] =
                Reflect.getOwnMetadata(ROUTES_METADATA_KEY, target.constructor) || [];

            routes.push({
                method,
                path,
                handlerName: String(propertyKey),
            });

            Reflect.defineMetadata(ROUTES_METADATA_KEY, routes, target.constructor);
        }
    }
}

export const Get = createHttpDecorator(HttpMethod.GET);
export const Post = createHttpDecorator(HttpMethod.POST);
export const Put = createHttpDecorator(HttpMethod.PUT);
export const Patch = createHttpDecorator(HttpMethod.PATCH);
export const Delete = createHttpDecorator(HttpMethod.DELETE);