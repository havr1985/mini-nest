import 'reflect-metadata';
import {ExecutionContext} from "../http";
import {CanActive, Type} from "../interfaces";
import {Container} from "../container";
import {GUARDS_METADATA_KEY} from "../decorators";

export class GuardExecutor {
    async execute(context: ExecutionContext,
                  ControllerClass: Function,
                  handler: Function,
                  globalGuards: Type[] = [],
                  container?: Container): Promise<boolean> {
        const controllerGuards = Reflect.getMetadata(GUARDS_METADATA_KEY, ControllerClass) || [];
        const methodGuards = Reflect.getMetadata(GUARDS_METADATA_KEY, handler) || [];
        const allGuards = [...globalGuards, ...controllerGuards, ...methodGuards];

        for (const guard of allGuards) {
            const guardInstance: CanActive = this.isClass(guard)
                ? container?.resolve(guard) ?? new guard()
                : guard;
            const result = await guardInstance.canActive(context);
            if (!result) {
                return false;
            }
        }
        return true

    }
    private isClass(obj: any): boolean {
        return typeof obj === 'function' && /^class\s/.test(obj.toString());
    }
}