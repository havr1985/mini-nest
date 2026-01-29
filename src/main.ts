import 'reflect-metadata';
import { Factory } from "./core";
import { AppModule } from "./apps/app.module";
import {LoggingInterceptor} from "./apps/common/interceptors/logging.interceptor";
import {HttpExceptionFilter} from "./apps/common/filters/http-exception.filter";

process.on('uncaughtException', err => {
    console.error(err);
})

const app = Factory([AppModule])
app.useGlobalInterceptors(LoggingInterceptor);
app.useGlobalFilters(HttpExceptionFilter);

const port = 3010

app.listen(port, () => console.log(`Listening on port ${port}`));