import {NextFunction, Request, Response} from 'express';
import { Type, ArgumentMetadata } from '../interfaces';
import { PARAMS_METADATA_KEY } from '../decorators';
import { PipeExecutor } from "../pipes";
import {Container} from "../container";
import {InterceptorExecutor} from "../interceptors";
import {ExecutionContext} from "./execution-context";
import {FiltersExecutor} from "../filters";

const pipeExecutor = new PipeExecutor();
const interceptorExecutor = new InterceptorExecutor();
const filtersExecutor = new FiltersExecutor();

const extractValue = (req: Request, type: string, name?: string) => {
    switch (type) {
        case 'param':
            return name ? req.params[name] : req.params;
        case 'query':
            return name ? req.query[name] : req.query;
        case 'body':
            return name ? req.body[name] : req.body;
        default:
            return undefined;
    }
};

const getHandlerArgs = async (
    ControllerClass: Function,
    handler: Function,
    req: Request,
    globalPipes: Type[],
    container?: Container,
) => {
    const allParams: ArgumentMetadata[] =
        Reflect.getMetadata(PARAMS_METADATA_KEY, ControllerClass) || [];

    const methodParams = allParams
        .filter(p => p.methodName === handler.name)
        .sort((a, b) => a.index - b.index);

    const args: any[] = [];

    for (const param of methodParams) {
        let value = extractValue(req, param.type, param.name);

        value = await pipeExecutor.execute(
            value,
            param,
            ControllerClass,
            handler,
            globalPipes,
            container
        );

        args[param.index] = value;
    }

    return args;
};

export const HandlerMiddleware = (
    instance: any,
    handler: Function,
    globalPipes: Type[],
    globalInterceptors: Type[],
    globalFilters: Type[],
    container: Container,
) => {
    return async (req: Request, res: Response, next: NextFunction) => {
        try {
            const args = await getHandlerArgs(
                instance.constructor,
                handler,
                req,
                globalPipes,
                container,
            );

            const context = new ExecutionContext(req, res, instance.constructor, handler);
            const result = await interceptorExecutor.execute(
                context,
                instance.constructor,
                handler,
                async () => handler.apply(instance, args),
                globalInterceptors,
                container,
            )
           return res.json(result);
        } catch (error) {
            const context = new ExecutionContext(req, res, instance.constructor, handler);
            const handled = await filtersExecutor.execute(
                error,
                context,
                instance.constructor,
                handler,
                globalFilters,
                container,
            );
            if (handled) return
            return next(error)
        }
    };
};