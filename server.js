import { WebSocketServer, WebSocket } from 'ws';


const wss = new WebSocketServer({ port: 8080 });

//Connection event
wss.on('connection', (socket, request) => {
    const ip = request.socket.remoteAddress;
    // console.log('Client connected');
    socket.on('message', (rawData) => {
        const message = rawData.toString();
        console.log({rawData});

        wss.clients.forEach(client => {

            if (client.readyState === WebSocket.OPEN) {
                client.send(`Server Broadcast: ${message}`);
            }
        });
    });

    socket.on('error', (error) => {
        console.error(`Error: ${error.message}: ${ip}`);
    });

    socket.on('close', () => {
        console.log(`Client disconnected: ${ip}`);
    });
});

console.log('Server is running on port 8080');