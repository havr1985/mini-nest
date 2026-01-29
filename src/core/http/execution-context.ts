import {IExecutionContext} from "../interfaces";
import { Request, Response } from "express";

export class ExecutionContext implements IExecutionContext {
    constructor(
        private readonly request: Request,
        private readonly response: Response,
        private readonly controllerClass: Function,
        private readonly handlerMethod: Function,
    ) {}

    getRequest(): Request {
        return this.request;
    }
    getResponse(): Response {
        return this.response;
    }
    getClass(): Function {
        return this.controllerClass;
    }
    getHandler(): Function {
        return this.handlerMethod;
    }
    switchToHttp() {
        return {
            getRequest: () => this.request,
            getResponse: () => this.response,
        };
    }
}