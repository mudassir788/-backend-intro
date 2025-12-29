// require keyword : when we want to include any type of the module into our code through require words and it include the module code into our module folder

// first server

const http = require('http');
const server = http.createServer((req, res) => {
    console.log(req);
    process.exit(); // stop the server
});
const PORT = 5173
server.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});