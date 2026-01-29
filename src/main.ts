import 'reflect-metadata';
import { Factory } from "./core";
import { AppModule } from "./apps/app.module";

process.on('uncaughtException', err => {
    console.error(err);
})

const app = Factory([AppModule])
const port = 3010

app.listen(port, () => console.log(`Listening on port ${port}`));