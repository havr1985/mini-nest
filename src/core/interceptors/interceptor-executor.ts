import 'reflect-metadata';
import {ExecutionContext} from "../http";
import {CallHandler, NestInterceptor, Type} from "../interfaces";
import {Container} from "../container";
import {INTERCEPTORS_METADATA_KEY} from "../decorators/use-interceptors";
import {collectMetadata, resolveInstance} from "../utils";

export class InterceptorExecutor {
    async execute(context: ExecutionContext,
                  ControllerClass: Function,
                  handler: Function,
                  targetHandler: () => Promise<any>,
                  globalInterceptors: Type[] = [],
                  container?: Container
    ): Promise<any> {
        const allInterceptors = collectMetadata(INTERCEPTORS_METADATA_KEY, ControllerClass, handler, globalInterceptors);

        if (allInterceptors.length === 0) {
            return targetHandler();
        }

        let next: CallHandler = {
            handle: () => targetHandler()
        };

        for (let i = allInterceptors.length - 1; i >= 0; i--) {
            const interceptor = allInterceptors[i];
            const interceptorInstance = resolveInstance<NestInterceptor>(interceptor, container)
            const currentNext = next;
            next = {
                handle: () => interceptorInstance.intercept(context, currentNext)
            };
        }
        return next.handle();
    }
}