import {ArgumentMetadata, PipeTransform} from "../interfaces";
import { Container } from "../container";
import { PIPES_METADATA_KEY } from "../decorators/use-pipes";
import {collectMetadata, resolveInstance} from "../utils";

export class PipeExecutor {

    async execute(value: any, param: ArgumentMetadata, ControllerClass: Function, handler: Function, globalPipes: any[] = [], container?: Container): Promise<any> {
        const allPipes = collectMetadata(PIPES_METADATA_KEY, ControllerClass, handler, globalPipes);

        if (param.pipe) {
            allPipes.push(param.pipe);
        }

        for (const pipe of allPipes) {
            const pipeInstance = resolveInstance<PipeTransform>(pipe, container)
            value = await Promise.resolve(pipeInstance.transform(value, param));
        }
        return value;
    }
}