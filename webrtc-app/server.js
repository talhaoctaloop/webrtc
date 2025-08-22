
const express = require("express");
const http = require("http");
const {Server} = require("socket.io");
const {v4: uuidv4} = require('uuid');
const cors = require('cors');

const app = express();
app.use(cors());
const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: "http://localhost:3000",
        methods: ["GET", "POST"]
    }
});

app.use(express.static("public"));

app.get("/:room", (req, res) => {
    res.sendFile(__dirname + "/public/room.html");
});

io.on('connection', (socket) =>{
    console.log('New socket connected:', socket.id);
    socket.on('join-room', (roomId, userId) =>{
        console.log(`User ${userId} joined room ${roomId}`);
        socket.join(roomId);
        socket.to(roomId).emit('user-connected', userId);
    });
    socket.on('disconnect', () => {
        console.log('Socket disconnected:', socket.id);
    });
});

server.listen(5000, () => {
    console.log("Server is running on port 5000");
});






