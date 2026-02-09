import {Type} from "../../interfaces";
import {Container} from "../../container";
import {Request, Response, NextFunction} from "express";
import {ExecutionContext} from "../execution-context";
import {executeGuards} from "./guards.step";
import {executePipes} from "./pipes.step";
import {executeInterceptors} from "./interceptors.step";
import {executeFilters} from "./filters.step";

export interface RequestHandlerOptions {
    instance: any;
    handler: Function;
    globalGuards: Type[];
    globalPipes: Type[];
    globalInterceptors: Type[];
    globalFilters: Type[];
    container: Container;
}

export const RequestHandler = (options: RequestHandlerOptions) => {
    const {
        instance,
        handler,
        globalGuards,
        globalPipes,
        globalInterceptors,
        globalFilters,
        container,
    } = options;

    return async (req: Request, res: Response, next: NextFunction) => {
        const ControllerClass = instance.constructor;
        const context = new ExecutionContext(req, res, ControllerClass, handler);
        try {
            const args = await executePipes(req, ControllerClass, handler, globalPipes, container);

            await executeGuards(context, ControllerClass, handler, globalGuards, container);

            const result = await executeInterceptors(
                context,
                ControllerClass,
                handler,
                async () => handler.apply(instance, args),
                globalInterceptors,
                container,
            )
            return res.json(result);
            
        } catch (error) {
            const handled = await executeFilters(
                error,
                context,
                ControllerClass,
                handler,
                globalFilters,
                container,
            );
            if (handled) return;
            return next(error)
        }
    }
}