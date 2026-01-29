import 'reflect-metadata';
import {ExecutionContext} from "../http";
import {CallHandler, NestInterceptor, Type} from "../interfaces";
import {Container} from "../container";
import {INTERCEPTORS_METADATA_KEY} from "../decorators/use-interceptors";
import {INJECTABLE_METADATA_KEY} from "../decorators";

export class InterceptorExecutor {
    async execute(context: ExecutionContext,
                  ControllerClass: Function,
                  handler: Function,
                  targetHandler: () => Promise<any>,
                  globalInterceptors: Type[] = [],
                  container?: Container
    ): Promise<any> {
        const controllerInterceptors = Reflect.getMetadata(INTERCEPTORS_METADATA_KEY, ControllerClass) || [];
        const methodInterceptors = Reflect.getMetadata(INTERCEPTORS_METADATA_KEY, handler) || [];
        const allInterceptors = [...globalInterceptors, ...controllerInterceptors, ...methodInterceptors];

        if (allInterceptors.length === 0) {
            return targetHandler();
        }

        let next: CallHandler = {
            handle: () => targetHandler()
        };

        for (let i = allInterceptors.length - 1; i >= 0; i--) {
            const interceptor = allInterceptors[i];

            const interceptorInstance: NestInterceptor = this.getInterceptorInstance(interceptor, container);

            const currentNext = next;

            next = {
                handle: () => interceptorInstance.intercept(context, currentNext)
            };
        }

        return next.handle();
    }

    private getInterceptorInstance(interceptor: any, container?: Container): NestInterceptor {
        if (!this.isClass(interceptor)) return interceptor;

        const isInjectable = !!Reflect.getMetadata(INJECTABLE_METADATA_KEY, interceptor);
        if (container && isInjectable) return container.resolve(interceptor);

        return new interceptor();
    }

    private isClass(obj: any): boolean {
        return typeof obj === 'function' && /^class\s/.test(obj.toString());
    }
}