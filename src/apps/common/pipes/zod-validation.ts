import {ZodType} from "zod";
import {ArgumentMetadata, HttpException, Injectable, PipeTransform} from "../../../core";

export class ZodValidationPipe implements PipeTransform {
    constructor(private schema: ZodType) {}

    transform(value: any, metadata: ArgumentMetadata) {
        try {
            return this.schema.parse(value);
        } catch (e) {
            throw new HttpException(400,
                `Validation failed` )
        }
    }
}