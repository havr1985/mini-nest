import {Catch, ExceptionFilter, HttpException} from "../../../core";
import {ExecutionContext} from "../../../core/http";


@Catch(HttpException)
export class HttpExceptionFilter implements ExceptionFilter {
    catch(exception: HttpException, host: ExecutionContext) {
        const res = host.getResponse();
        const req = host.getRequest();

        return res.status(exception.status).json({
            statusCode: exception.status,
            message: exception.message,
            path: req.url,
            timestamp: new Date().toISOString(),
        });
    }
}