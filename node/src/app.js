// require keyword : when we want to include any type of the module into our code through require words and it include the module code into our module folder

const http = require('http');
const server = http.createServer((req, res) => {
    console.log(req);
});
const PORT = 3000
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});