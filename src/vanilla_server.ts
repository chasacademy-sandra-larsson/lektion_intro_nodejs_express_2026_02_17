import { createServer, IncomingMessage, ServerResponse } from "http"

const PORT = 3001;
const host = "127.0.0.1";

const server = createServer((request: IncomingMessage, response: ServerResponse) => {

    // En route - kan kallas för endpoint
    if(request.url === "/hello" && request.method === "GET") {

        response.statusCode = 200;
        response.setHeader("Content-Type", "application/json");
        response.end(JSON.stringify({ message: "Hello World"}));
        return;
    }

    // Alla andra routes 
    response.statusCode = 404;
    response.setHeader("Content-Type", "application/json");
    response.end(JSON.stringify({ message: "Page not found"}));

});

server.listen(PORT, host, () => {
    console.log(`Server is running on ${host}:${PORT}`)
})


