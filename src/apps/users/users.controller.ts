import {
    Body,
    Controller,
    Delete,
    Get,
    Injectable,
    Param,
    Post,
    Put,
    UseGuards,
    UsePipes
} from "../../core";
import {UsersService} from "./users.service";
import {ParseIntPipe} from "../common/pipes/parse-int";
import {ZodValidationPipe} from "../common/pipes/zod-validation";
import {AuthGuard} from "../common/guards/auth.guard";
import {RolesGuard} from "../common/guards/roles.guard";
import {Roles} from "../common/decorators/roles.decorator";
import {createUserSchema, updateUserSchema} from "./user.schema";

@Injectable()
@Controller('/users')
export class UsersController {
    constructor(private userService: UsersService) {}

    @Get()
    find(){
        return this.userService.find();
    }

    @Get('/:id')
    findOne(@Param('id', ParseIntPipe) id: number) {
        return this.userService.findOne(id)
    }

    @UseGuards(AuthGuard)
    @UsePipes(new ZodValidationPipe(createUserSchema))
    @Post()
    create(@Body() body: { name: string, email: string }) {
        return this.userService.create(body.name, body.email);
    }

    @UseGuards(AuthGuard, RolesGuard)
    @Roles('admin', 'superadmin')
    @UsePipes(new ZodValidationPipe(updateUserSchema))
    @Put('/:id')
    update(@Param('id', ParseIntPipe) id: number, @Body() body: { name: string }) {
        return this.userService.update(id, body.name)
    }

    @UseGuards(AuthGuard, RolesGuard)
    @Roles('admin', 'superadmin')
    @Delete('/:id')
    remove(@Param('id', ParseIntPipe) id: number) {
        return this.userService.remove(id)
    }
}