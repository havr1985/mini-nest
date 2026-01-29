import {ArgumentMetadata, PipeTransform} from "../../../core";

export class LogPipe implements PipeTransform {
    transform(value: any, metadata: ArgumentMetadata) {
        console.log(`[LogPipe] ${metadata.type}: ${value}`);
        return value;
    }
}