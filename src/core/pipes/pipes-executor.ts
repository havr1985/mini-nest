
import {ArgumentMetadata, PipeTransform} from "../interfaces";
import { Container } from "../container";
import { PIPES_METADATA_KEY } from "../decorators/use-pipes";
import {INJECTABLE_METADATA_KEY} from "../decorators";

export class PipeExecutor {

    async execute(value: any, param: ArgumentMetadata, ControllerClass: Function, handler: Function, globalPipes: any[] = [], container?: Container): Promise<any> {
        const controllerPipes = Reflect.getMetadata(PIPES_METADATA_KEY, ControllerClass) || [];
        const methodPipes = Reflect.getMetadata(PIPES_METADATA_KEY, handler) || [];

        const allPipes = [...globalPipes, ...controllerPipes, ...methodPipes];

        if (param.pipe) {
            allPipes.push(param.pipe);
        }

        for (const pipe of allPipes) {
            const pipeInstance = this.getPipeInstance(pipe, container)
            value = await Promise.resolve(pipeInstance.transform(value, param));
        }

        return value;
    }

    private isClass(obj: any): boolean {
        return typeof obj === 'function' && /^class\s/.test(obj.toString());
    }
    private getPipeInstance(pipe: any, container?: Container): PipeTransform {
        if (!this.isClass(pipe)) return pipe;

        const isInjectable = !!Reflect.getMetadata(INJECTABLE_METADATA_KEY, pipe);

        if (container && isInjectable) {
            return container.resolve(pipe);
        }

        return new pipe();
    }
}