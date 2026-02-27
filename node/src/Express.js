// what is express js : express is a minimal (small) , flexible web application framework for nodejs it provide robust(strong) set of features for builing single , multi , hybird web application and simpley the server sidwe code by provding layers

// need or props of the express
// 1 simplify server creation 2 routing mangment 3 middleware suppport 4 api devepement 5 comminty and plugin 

// what is middleware : it is a function that sits in the middle of the request and the response. It acts like a checkpoint or a filter that the request must pass through before it reaches its final destination

const express = require('express')  //call external module 

const app = express();  // express is function which is called here

app.use('/', (req, res, next) => {    // this is middle ware with the helf of use function
    console.log("first middle ware ", req.url, req.method) // order is imp
    res.send('<p>hello wlcm to first middleware</p>')
    next(); // this second the req into another middle ware

})

app.use('/sumbit-detail', (req, res, next) => {
    console.log("second middle ware ", req.url, req.method)
    res.send('<p> seecond middle ware zindabad</p>')

})


const PORT = 3007
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
})