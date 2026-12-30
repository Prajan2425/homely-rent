// Holds the Socket.io instance so services can push events without importing the server.
let io = null;
export const setIO = (instance) => { io = instance; };
export const emitToUser = (userId, event, payload) => io?.to(`user:${userId}`).emit(event, payload);
