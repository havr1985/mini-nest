import {Container} from "../container";
import {INJECTABLE_METADATA_KEY} from "../decorators";

export function isClass(obj: any): boolean {
    return typeof obj === 'function' && /^class\s/.test(obj.toString());
}

export function resolveInstance<T>(
    target: any,
    container?: Container
): T {
    if (!isClass(target)) {
        return target;
    }

    const isInjectable = !!Reflect.getMetadata(INJECTABLE_METADATA_KEY, target);

    if (container && isInjectable) {
        return container.resolve<T>(target);
    }
    return new target();
}