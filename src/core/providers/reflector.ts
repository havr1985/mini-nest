import 'reflect-metadata';
import { Injectable } from '../decorators';

@Injectable()
export class Reflector {
    get<T>(key: string | symbol, target: Function): T | undefined {
        return Reflect.getMetadata(key, target);
    }

    getAllAndOverride<T>(key: string | symbol, targets: Function[]): T | undefined {
        for (const target of targets) {
            const result = this.get<T>(key, target);
            if (result !== undefined) {
                return result;
            }
        }
        return undefined;
    }
}