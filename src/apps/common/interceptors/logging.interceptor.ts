import {CallHandler, Injectable, NestInterceptor} from "../../../core";
import {ExecutionContext} from "../../../core/http";

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
    async intercept(context: ExecutionContext, next: CallHandler): Promise<any> {
        const req = context.getRequest();
        const start = Date.now();

        console.log(`→ ${req.method} ${req.url}`);

        const result = await next.handle();

        console.log(`← ${req.method} ${req.url} ${Date.now() - start}ms`);

        return result;
    }
}