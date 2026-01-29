import {CanActive, Injectable} from "../../../core";
import {ExecutionContext} from "../../../core/http";

@Injectable()
export class AuthGuard implements CanActive {
    canActive(context: ExecutionContext): boolean | Promise<boolean> {
        const req = context.getRequest();
        const token = req.headers['authorization'];

        console.log('[AuthGuard] Token:',token);
        return !!token;
    }
}