import {GuardExecutor} from "../../guards";
import {ExecutionContext} from "../execution-context";
import {Container} from "../../container";
import {HttpException} from "../../exceptions";
import {Type} from "../../interfaces";

const guardExecutor = new GuardExecutor();

export async function executeGuards(
    context: ExecutionContext,
    ControllerClass: Function,
    handler: Function,
    globalGuards: Type[],
    container: Container,
): Promise<void> {
    const canActivate = await guardExecutor.execute(
        context,
        ControllerClass,
        handler,
        globalGuards,
        container,
    );

    if (!canActivate) {
        throw new HttpException(403, 'Forbidden');
    }
}