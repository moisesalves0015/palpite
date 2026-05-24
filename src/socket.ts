import { io } from "socket.io-client";

// Assuming the API is on the same host and port
export const socket = io(window.location.origin);
