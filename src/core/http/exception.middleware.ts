import {NextFunction, Request, Response} from "express";
import {HttpException} from "../exceptions";

export const ExceptionMiddleware = () => {
    return (err: Error, req: Request, res: Response, next: NextFunction) => {
        if (err instanceof HttpException) {
           return res.status(err.status).json({
                statusCode: err.status,
                message: err.message,
            });
        } else {
            console.error('[Error]', err);
          return res.status(500).json({
                statusCode: 500,
                message: 'Internal server error',
            });
        }
    };
};