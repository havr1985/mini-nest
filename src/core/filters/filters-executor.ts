import 'reflect-metadata';
import {ExecutionContext} from "../http";
import {ExceptionFilter, Type} from "../interfaces";
import {Container} from "../container";
import {CATCH_METADATA_KEY, FILTERS_METADATA_KEY} from "../decorators";
import {collectMetadata, resolveInstance} from "../utils";

export class FiltersExecutor {
    async execute(
        exception: any,
        context: ExecutionContext,
        ControllerClass: Function,
        handler: Function,
        globalFilters: Type[] = [],
        container?: Container,
    ): Promise<boolean> {
        const allFilters = collectMetadata(FILTERS_METADATA_KEY, ControllerClass, handler, globalFilters);

        // пріоритет: method > controller > global
        for (let i = allFilters.length - 1; i >= 0; i--) {
            const filter = allFilters[i];
            const filterInstance = resolveInstance<ExceptionFilter>(filter, container)

            if (!this.canHandle(filterInstance, exception)) continue;

            await Promise.resolve(filterInstance.catch(exception, context));
            return true;
        }
        return false;
    }

    private canHandle(filterInstance: any, exception: any): boolean {
        const types: Function[] = Reflect.getMetadata(CATCH_METADATA_KEY, filterInstance.constructor) || [];
        if (types.length === 0) return true;
        return types.some((t) => exception instanceof t);
    }
}