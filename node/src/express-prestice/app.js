// Create a new project.

// Install nodemon and express.

// Add two dummy middleware that logs request path and request method respectively.

// Add a third middleware that returns response.

// Now add handling using two more middleware that handle path /, a request to /contact-us page.

// Contact us should return a form with name and email as input fields that submits to /contact-us page also.

// Also handle POST incoming request to /contact-us path using a separate middleware.

const express = require('express')
const app = express();

app.use((req, res, next) => {
    console.log("first middleware", req.url, req.method)
    next();
});
app.use((req, res, next) => {
    console.log("second middleware", req.url, req.method)
    next();
});

// app.use((req, res, next) => {
//     console.log("third middleware", req.url, req.method)
//     res.send("<h1>welcome to complete coding </h1>")
// })

app.get("/", (req, res, next) => {
    console.log("handling / for GET", req.url, req.method)
    res.send("<h1>welcome to complete coding </h1>")
});

app.get("/contact", (req, res, next) => {
    console.log("handling /contact for GET", req.url, req.method)
    res.send(`<h1>give us your details </h1>
        <form action="/contact" method="POST">
        <input placeholder="enter name" type="text" name="name">
         <input placeholder="enter gmail" type="text" name="email">
         <input type="submit"> </input>
        </form> 
        
        `)
});

app.post("/contact", (req, res, next) => {
    console.log("handling / for POST", req.url, req.method)
    res.send("<h1> thanks you  </h1>")
});
const PORT = 3008;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});