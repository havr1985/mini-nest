import {GuardExecutor} from "../guards";
import {Type} from "../interfaces";
import {Container} from "../container";
import {Request, Response,NextFunction} from "express";
import {ExecutionContext} from "./execution-context";

const guardExecutor = new GuardExecutor();

export const GuardsMiddleware = (
    ControllerClass: Function,
    handler: Function,
    globalGuards: Type[],
    container: Container,
) => {
    return async (req: Request, res: Response, next: NextFunction) => {
        const context = new ExecutionContext(req, res, ControllerClass, handler);
        const canActive = await guardExecutor.execute(
            context,
            ControllerClass,
            handler,
            globalGuards,
            container,
        );
        if (!canActive) {
            return res.status(403).json({
                status: 403,
                message: 'Forbidden',
            })
        }
        next()
    }
}