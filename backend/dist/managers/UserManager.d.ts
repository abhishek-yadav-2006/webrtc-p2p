import { Socket } from 'socket.io';
export interface User {
    name: string;
    socket: Socket;
}
export declare class UserManager {
    private users;
    private queue;
    private roomManager;
    constructor();
    addUser(name: string, socket: Socket): void;
    removeUser(sokcetId: string): void;
    clearQueue(): void;
    initHandler(socket: Socket): void;
}
//# sourceMappingURL=UserManager.d.ts.map