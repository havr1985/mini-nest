import 'reflect-metadata'

export const INJECTABLE_METADATA_KEY = 'injectable'

export function Injectable(): ClassDecorator {
    return function (target: Function) {
        Reflect.defineMetadata(INJECTABLE_METADATA_KEY, true, target);
        console.log(`[@Injectable] зареєстровано: ${target.name}`);
    }
}