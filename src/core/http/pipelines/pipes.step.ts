import {PipeExecutor} from "../../pipes";
import {Request} from "express";
import {ArgumentMetadata, Type} from "../../interfaces";
import {Container} from "../../container";
import {PARAMS_METADATA_KEY} from "../../decorators";

const pipeExecutor = new PipeExecutor()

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

export async function executePipes(
    req: Request,
    ControllerClass: Function,
    handler: Function,
    globalPipes: Type[],
    container: Container,
): Promise<any[]> {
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
            container,
        );

        args[param.index] = value;
    }

    return args;
}