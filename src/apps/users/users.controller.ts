import {Body, Controller, Get, Injectable, Param, Post, UseGuards, UseInterceptors, UsePipes} from "../../core";
import {UsersService} from "./users.service";
import {ParseIntPipe} from "../common/pipes/parse-int";
import {ZodValidationPipe} from "../common/pipes/zod-validation";
import {LogPipe} from "../common/pipes/log";
import {AuthGuard} from "../common/guards/auth.guard";
import {RolesGuard} from "../common/guards/roles.guard";
import {Roles} from "../common/decorators/roles.decorator";
import {LoggingInterceptor} from "../common/interceptors/logging.interceptor";

@Injectable()
@UsePipes(new LogPipe())
// @UseInterceptors(LoggingInterceptor)
@Controller('/users')
export class UsersController {
    constructor(private userService: UsersService) {}

    @Get()
    find(){
        return this.userService.find();
    }

    @UseGuards(AuthGuard)
    @UseGuards(AuthGuard)
    @Get('/protected')
    protectedData() {
        return { secret: 'This is protected data!' };
    }

    @UseGuards(AuthGuard, RolesGuard)
    @Roles('admin', 'superadmin')
    @Get('/admin')
    getAdminData() {
        return { message: 'Welcome Admin!' };
    }

    @Get('/:id')
    findOne(@Param('id', ParseIntPipe) id: number) {
        return this.userService.findOne(id)
    }

    @UsePipes(ZodValidationPipe)
    @Post()
    create(@Body() body: { name: string }) {
        return this.userService.create(body.name);
    }
}