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
        console.log('[RolesGuard] Required roles:', requiredRoles);

        if (!requiredRoles || requiredRoles.length === 0) {
            return true
        }

        const { headers } = context.switchToHttp().getRequest();;

        const role = headers['x-role'] as string;

        console.log('[RolesGuard] User role:', role);

        return !! role && requiredRoles.includes(role);
    }
}