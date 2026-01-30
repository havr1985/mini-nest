import 'reflect-metadata';
import {ExecutionContext} from "../http";
import {CanActivate, Type} from "../interfaces";
import {Container} from "../container";
import {GUARDS_METADATA_KEY} from "../decorators";
import {collectMetadata, resolveInstance} from "../utils";

export class GuardExecutor {
    async execute(context: ExecutionContext,
                  ControllerClass: Function,
                  handler: Function,
                  globalGuards: Type[] = [],
                  container?: Container): Promise<boolean> {
        const allGuards = collectMetadata(GUARDS_METADATA_KEY, ControllerClass, handler, globalGuards);

        for (const guard of allGuards) {
            const guardInstance: CanActivate = resolveInstance<CanActivate>(guard, container)
            const result = await guardInstance.canActivate(context);
            if (!result) {
                return false;
            }
        }
        return true
    }
}