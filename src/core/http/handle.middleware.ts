import { Request, Response } from 'express';
import { Type, ArgumentMetadata } from '../interfaces';
import { PARAMS_METADATA_KEY } from '../decorators';
import { PipeExecutor } from "../pipes";
import {Container} from "../container";

const pipeExecutor = new PipeExecutor();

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
    container: Container,
) => {
    return async (req: Request, res: Response) => {
        const args = await getHandlerArgs(
            instance.constructor,
            handler,
            req,
            globalPipes,
            container,
        );

        const result = await handler.apply(instance, args);
        res.json(result);
    };
};