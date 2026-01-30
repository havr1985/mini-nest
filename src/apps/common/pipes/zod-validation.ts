import {ZodError, ZodType} from "zod";
import {ArgumentMetadata, HttpException, Injectable, PipeTransform} from "../../../core";

export class ZodValidationPipe implements PipeTransform {
    constructor(private schema: ZodType) {}

    transform(value: any, metadata: ArgumentMetadata) {
        const result = this.schema.safeParse(value);

        if (!result.success) {
            const errors = result.error.issues.map(e => ({
                field: e.path.join('.'),
                message: e.message,
            }));
            throw new HttpException(400, JSON.stringify(errors));
        }
        return result.data;
    }
}