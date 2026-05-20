const WebSocket = require("ws");

// Create server on port 8080
const server = new WebSocket.Server({ port: 8080 });

console.log("Server started on ws://localhost:8080");

server.on("connection", function(socket) {

    console.log("A user connected");

    socket.on("message", function(message) {

        // Send message to everyone
        server.clients.forEach(function(client) {
            client.send(message.toString());
        });

    });

});
