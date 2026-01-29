import {Injectable} from "../../core";


@Injectable()
export class UsersService {
    private users = [
        { id: 1, name: 'John' },
        { id: 2, name: 'Jane' },
    ];

    find() {
        return this.users;
    }

    findOne(id: number) {
        return this.users.find(user => user.id === id);
    }

    create(name: string) {
        const user = { id: this.users.length + 1, name };
        this.users.push(user);
        return user
    }
}