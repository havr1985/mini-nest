import 'reflect-metadata';
import {ExecutionContext} from "../http";
import {CanActive, Type} from "../interfaces";
import {Container} from "../container";
import {GUARDS_METADATA_KEY, INJECTABLE_METADATA_KEY} from "../decorators";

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
            const guardInstance: CanActive = this.getGuardInstance(guard, container)
            const result = await guardInstance.canActive(context);
            if (!result) {
                return false;
            }
        }
        return true

    }

    private getGuardInstance(guard: any, container?: Container): CanActive {
        if (!this.isClass(guard)) return guard;

        const isInjectable = !!Reflect.getMetadata(INJECTABLE_METADATA_KEY, guard);
        if (container && isInjectable) return container.resolve(guard);

        return new guard();
    }

    private isClass(obj: any): boolean {
        return typeof obj === 'function' && /^class\s/.test(obj.toString());
    }
}