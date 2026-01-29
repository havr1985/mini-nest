import 'reflect-metadata';
import {ExecutionContext} from "../http";
import {ExceptionFilter, Type} from "../interfaces";
import {Container} from "../container";
import {CATCH_METADATA_KEY, FILTERS_METADATA_KEY, INJECTABLE_METADATA_KEY} from "../decorators";

export class FiltersExecutor {
    async execute(
        exception: any,
        context: ExecutionContext,
        ControllerClass: Function,
        handler: Function,
        globalFilters: Type[] = [],
        container?: Container,
    ): Promise<boolean> {
        const controllerFilters = Reflect.getMetadata(FILTERS_METADATA_KEY, ControllerClass) || [];
        const methodFilters = Reflect.getMetadata(FILTERS_METADATA_KEY, handler) || [];
        const allFilters = [...globalFilters, ...controllerFilters, ...methodFilters];

        // пріоритет: method > controller > global
        for (let i = allFilters.length - 1; i >= 0; i--) {
            const filter = allFilters[i];
            const instance = this.getFilterInstance(filter, container);

            if (!this.canHandle(instance, exception)) continue;

            await Promise.resolve(instance.catch(exception, context));

            if (context.getResponse().headersSent) return true;
            
            return true;
        }

        return false;


    }

    private canHandle(filterInstance: any, exception: any): boolean {
        const types: Function[] = Reflect.getMetadata(CATCH_METADATA_KEY, filterInstance.constructor) || [];
        if (types.length === 0) return true;
        return types.some((t) => exception instanceof t);
    }

    private getFilterInstance(filter: any, container?: Container): ExceptionFilter {
        if (!this.isClass(filter)) return filter;

        const isInjectable = !!Reflect.getMetadata(INJECTABLE_METADATA_KEY, filter);
        if (container && isInjectable) return container.resolve(filter);

        return new filter();
    }

    private isClass(obj: any): boolean {
        return typeof obj === 'function' && /^class\s/.test(obj.toString());
    }
}