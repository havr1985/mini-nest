import {CanActivate, Injectable, Reflector} from "../../../core";
import {ExecutionContext} from "../../../core/http";
import {ROLES_KEY} from "../decorators/roles.decorator";

@Injectable()
export class RolesGuard implements CanActivate {
    constructor(private reflector: Reflector) {}

    canActivate(context: ExecutionContext): boolean | Promise<boolean> {
        const requiredRoles = this.reflector.getAllAndOverride<string[]>(
            ROLES_KEY,
            [context.getHandler(), context.getClass()]
        );

        if (!requiredRoles || requiredRoles.length === 0) {
            return true
        }

        const req = context.getRequest();
        const userRole = req.headers['x-role'] as string;

        return !!userRole && requiredRoles.includes(userRole);
    }
}