import {InterceptorExecutor} from "../../interceptors";
import {ExecutionContext} from "../execution-context";
import {Container} from "../../container";
import {Type} from "../../interfaces";

const interceptorExecutor = new InterceptorExecutor()

export async function executeInterceptors(
    context: ExecutionContext,
    ControllerClass: Function,
    handler: Function,
    targetHandler: () => Promise<any>,
    globalInterceptors: Type[],
    container: Container,
): Promise<any> {
    return interceptorExecutor.execute(
        context,
        ControllerClass,
        handler,
        targetHandler,
        globalInterceptors,
        container,
    );
}