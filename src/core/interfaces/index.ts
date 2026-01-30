export interface Type<T = any> {
    new (...args: any[]): T;
}

export interface ArgumentMetadata {
    type: 'param' | 'query' | 'body';
    name?: string;
    index: number;
    methodName: string | symbol;
    metatype?: Type;
    pipe?: any;
}

export interface PipeTransform<T = any, R = any> {
    transform(value: T, metadata: ArgumentMetadata): R;
}

export interface ModuleMetadata {
    controllers?: Type[];
    providers?: Type[];
    imports?: Type[];
    exports?: Type[];
}

export interface CanActivate {
    canActivate(context: IExecutionContext): boolean | Promise<boolean>;
}

export interface IExecutionContext {
    getRequest(): any;
    getResponse(): any;
    getClass(): Function;
    getHandler(): Function;
    switchToHttp(): {
        getRequest(): any;
        getResponse(): any;
    }
}

export interface CallHandler {
    handle(): Promise<any>
}

export interface NestInterceptor {
    intercept(context: IExecutionContext, next: CallHandler): Promise<any>;
}

export interface ExceptionFilter<T = any> {
    catch(exception: T, host: IExecutionContext): any | Promise<any>;
}
