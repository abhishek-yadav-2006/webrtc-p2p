import { Socket } from 'socket.io';
import { RoomManager } from './RoomManager.js';
export class UserManager {
    users;
    queue;
    roomManager;
    constructor() {
        this.users = [];
        this.queue = [];
        this.roomManager = new RoomManager();
    }
    addUser(name, socket) {
        this.users.push({
            name, socket
        });
        this.queue.push(socket.id);
        socket.send("lobby");
        this.clearQueue();
        this.initHandler(socket);
    }
    removeUser(sokcetId) {
        const user = this.users.find(x => x.socket.id === sokcetId);
        this.users = this.users.filter(x => x.socket.id !== sokcetId);
        this.queue = this.queue.filter(x => x === sokcetId);
    }
    clearQueue() {
        console.log("indise clear queue");
        console.log(this.queue);
        if (this.queue.length < 2) {
            return;
        }
        const id1 = this.queue.pop();
        const id2 = this.queue.pop();
        const user1 = this.users.find(x => x.socket.id === id1);
        const user2 = this.users.find(x => x.socket.id === id2);
        if (!user1 || !user2) {
            return;
        }
        console.log("creating room");
        //@ts-ignore
        const room = this.roomManager.createRoom(user1, user2);
        this.clearQueue();
    }
    initHandler(socket) {
        socket.on("offer", ({ sdp, roomId }) => {
            this.roomManager.onOffer(roomId, sdp, socket.id);
        });
        socket.on("answer", ({ sdp, roomId }) => {
            this.roomManager.onOffer(roomId, sdp, socket.id);
        });
        socket.on("add-ice-candidate", ({ candidate, roomId, type }) => {
            this.roomManager.onIceCandidates(roomId, socket.id, candidate, type);
        });
    }
}
//# sourceMappingURL=UserManager.js.map