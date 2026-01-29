import {ArgumentMetadata, HttpException, PipeTransform} from "../../../core";

export class ParseIntPipe implements PipeTransform<string, number> {
    transform(value: string, metadata: ArgumentMetadata): number {
        const num = parseInt(value, 10);
        if (isNaN(num)) {
            throw new HttpException(400, `"${value}" is not a valid number`);
        }
        return num;
    }
}