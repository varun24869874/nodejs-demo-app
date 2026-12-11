const http = require("http");

const server = http.createServer((req, res) => {
    res.writeHead(200, {
        "Content-Type": "text/html"
    });

    res.end(`
        <h1>Node.js Demo App</h1>
        <p>CI/CD Pipeline is working!</p>
        <p>Automated deployment using GitHub Actions.</p>
    `);
});

server.listen(3000, () => {
    console.log("Server running on port 3000");
});

module.exports = server;