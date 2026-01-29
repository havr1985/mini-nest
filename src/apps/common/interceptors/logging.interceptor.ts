import {CallHandler, Injectable, NestInterceptor} from "../../../core";
import {ExecutionContext} from "../../../core/http";

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
    async intercept(context: ExecutionContext, next: CallHandler): Promise<any> {
        console.log('Before handler...');
        const start = Date.now();

        const result = await next.handle();

        console.log(`After handler... ${Date.now() - start}ms`);
        return result;
    }
}