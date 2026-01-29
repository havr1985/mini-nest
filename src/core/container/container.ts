import 'reflect-metadata';
import { INJECTABLE_METADATA_KEY } from '../decorators'
import { INJECT_METADATA_KEY } from "../decorators";
import { Type } from "../interfaces";

export type Token = string | symbol | Function;

export interface Provider<T = any> {
    provide: Token;
    useClass?: Type<T>;
    useValue?: T;
}

export class Container {
    private instances = new Map<Token, any>();
    private resolving = new Set<Token>();
    private providers = new Map<Token, Provider>()

    register<T>(provider: Provider<T>) {
        this.providers.set(provider.provide, provider);
    }

    resolve<T>(token: Token): T {
        if (this.instances.has(token)) {
            return this.instances.get(token)
        }

        if (this.resolving.has(token)) {
            const tokenName = typeof token === 'function' ? token.name : String(token);
            throw new Error(`Circular dependency detected: ${tokenName}`);
        }
        this.resolving.add(token);

        try {
            let instance: T;
            const provider = this.providers.get(token);

            if (provider) {
                if (provider.useValue !== undefined) {
                    instance = provider.useValue;
                } else if (provider.useClass) {
                    instance = this.createInstance(provider.useClass);
                } else {
                    throw new Error(`Invalid provider for ${String(token)}`);
                }
            } else if (typeof token === 'function') {
                instance = this.createInstance(token as new (...args: any[]) => T)
            } else {
                throw new Error(`No provider found for ${String(token)}`);
            }

            this.instances.set(token, instance);
            return instance;
        } finally {
            this.resolving.delete(token);
        }
    }

    private createInstance<T>(Target: Type<T>): T {
        const isInjectable = Reflect.getMetadata(INJECTABLE_METADATA_KEY, Target);
        if (!isInjectable) {
            throw new Error(`${Target.name} is not injectable. Add @Injectable() decorator.`);
        }

        const paramTypes = Reflect.getMetadata('design:paramtypes', Target) || [];
        const injectTokens = Reflect.getMetadata(INJECT_METADATA_KEY, Target) || [];

        const injections = paramTypes.map((type: Function, idx: number) => {
            const token = injectTokens[idx] || type;
            return this.resolve(token);
        });

        return new Target(...injections);
    }
}