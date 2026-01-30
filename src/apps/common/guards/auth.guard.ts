import {CanActivate, Injectable} from "../../../core";
import {ExecutionContext} from "../../../core/http";

@Injectable()
export class AuthGuard implements CanActivate {
    canActivate(context: ExecutionContext): boolean | Promise<boolean> {
        const req = context.getRequest();
        const token = req.headers['authorization'];

        console.log('[AuthGuard] Token:',token);
        return !!token;
    }
}