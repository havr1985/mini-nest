import {HttpException, Injectable} from "../../core";


@Injectable()
export class UsersService {
    private users = [
        { id: 1, name: 'John', email: 'john@example.com' },
        { id: 2, name: 'Jane', email: 'jane@example.com' },
    ];

    find() {
        return this.users;
    }

    findOne(id: number) {
        const user = this.users.find(user => user.id === id);
        if (!user) {
            throw new HttpException(404, 'User not found');
        }
        return user;
    }

    create(name: string, email: string) {
        const user = { id: this.users.length + 1, name, email };
        this.users.push(user);
        return user
    }

    update(id: number, name: string) {
        const user = this.findOne(id);
        user.name = name;
        return user;
    }

    remove(id: number) {
        const idx = this.users.findIndex((user) => user.id === id);
        if (idx === -1) {
            throw new HttpException(404, 'User not found');
        }
        return this.users.splice(idx, 1)[0];
    }
}