import express from 'express';
import { Type, ModuleMetadata } from '../interfaces';
import { CONTROLLER_METADATA_KEY, ROUTES_METADATA_KEY, MODULE_METADATA_KEY } from '../decorators';
import { asyncHandler } from './async-handler';
import {Container} from "../container";
import {HandlerMiddleware} from "./handle.middleware";
import {ExceptionMiddleware} from "./exception.middleware";
import {GuardsMiddleware} from "./guards.middleware";


export function Factory(modules: Type[]) {
    const app = express();
    app.use(express.json());

    const router = express.Router();
    const container = new Container();

    const globalPipes: Type[] = [];
    const globalGuards: Type[] = [];
    const globalInterceptors: Type[] = [];
    const globalFilters: Type[] = [];

    const collectModules = (modules: Type[]): Type[] => {
        const allModules: Type[] = [];

        for (const Module of modules) {
            allModules.push(Module);

            const meta: ModuleMetadata = Reflect.getMetadata(MODULE_METADATA_KEY, Module) || {};

            if (meta.imports && meta.imports.length > 0) {
                allModules.push(...collectModules(meta.imports));
            }
        }

        return allModules;
    };

    const listen = (port: number, callback?: () => void) => {
        const allModules = collectModules(modules)
        for (const Module of allModules) {
            const meta: ModuleMetadata = Reflect.getMetadata(MODULE_METADATA_KEY, Module) || {};

            for (const Provider of meta.providers || []) {
                console.log(`[Module] Provider: ${Provider.name}`);
            }

            for (const Controller of meta.controllers || []) {
                const prefix = Reflect.getMetadata(CONTROLLER_METADATA_KEY, Controller) || '';
                const routes = Reflect.getMetadata(ROUTES_METADATA_KEY, Controller) || [];

                const instance = container.resolve(Controller);

                routes.forEach((route: any) => {
                    const handler = (instance as any)[route.handlerName];
                    const path = prefix + route.path;

                    console.log(`[Router] ${route.method.toUpperCase()} ${path} → ${Controller.name}.${route.handlerName}()`);

                    (router as any)[route.method](
                        path,
                        asyncHandler(GuardsMiddleware(Controller, handler, globalGuards, container)),
                        asyncHandler(HandlerMiddleware(instance, handler, globalPipes, globalInterceptors, globalFilters, container))
                    );
                });
            }
        }


        app.use(router);
        app.use(ExceptionMiddleware())

        app.listen(port, callback);
    };

    return {
        listen,
        useGlobalPipes: (...pipes: Type[]) => {
            globalPipes.push(...pipes);
        },
        useGlobalGuards: (...guards: Type[]) => {
            globalGuards.push(...guards);
        },
        useGlobalInterceptors: (...interceptors: Type[]) => {
            globalInterceptors.push(...interceptors);
        },
        useGlobalFilters: (...filters: Type[]) => {
            globalFilters.push(...filters);
        }

    };
}