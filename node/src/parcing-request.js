// socket: is the like gateway(data comes and goes) when u communicate with server or client
// stream: when data is tranfer through internet in stream form  or continously flow
// chunks: is a like a unit of the data eg 1KB or 2 MB data is a stream of chunks
// buffer:  is tempory storage or parking area  when data comes in chunks it hold the chunks and checks its sequence , any damage part or other error in data (through TCP) and giving the data in meaningful way for output 


// what we will do in this first sever creation then stream of chunks are comming from user input learn how to read chunks and how to combine chunks and how to put in buffer can extract the result then learn how to parse the result through ULRsearchparams and write the user.txt file 


const http = require('http')
const fs = require('fs') // file system module 
const server = http.createServer((req, res) => {
    console.log(req.url, req.method)


    if (req.url === "/") {
        res.setHeader('Content-Type', 'text/html')// this is user form 
        res.write('<html>')
        res.write('<head><title>parcing reques</title></head>')
        res.write('<body><h1> Enter your details</h1>')
        res.write('<form action="/submit" method="POST">')
        res.write('<input type="text" name= "username" placeholder= "username"> <br><br>')
        res.write('<label for="gender"> Gender : </label>')
        res.write('<input type="radio" id="male" name="gender" value="male">')
        res.write('<label for="male"> male </label>')
        res.write('<input type="radio" id="female" name="gender" value="female">')
        res.write('<label for="female"> female : </label>')
        res.write('<button type="submit"> submit </button>')
        res.write('</form>')
        res.write('<body>')
        res.write('</html>')
        return res.end()
    }


    //bufering of the chunks 


    else if (req.url.toLowerCase() === "/submit" && req.method == "POST") {
        const arr = []
        req.on('data', chunks => {      // how to get all the data chunks that are comming in stream and combine & print it
            console.log(chunks)          // req.on means when two these event when occur tell us 
            arr.push(chunks)
        })

        req.on('end', () => {    // for conforming that all the chunks are over
            const result = Buffer.concat(arr).toString();
            console.log(result);

            // changing the unorgranize data into object (key value )
            // URLsearchparams() convert urlstring normal string 
            const params = new URLSearchParams(result)
            // entries() gives key value pair from unstructure data in array form 


            //  const bodyobject = {}               
            //  for (const [key, val] of params.entries()) {
            //  bodyobject[key] = val
            // }  

            //same work with these two lines
            const bodyobject = Object.fromEntries(params)
            console.log(bodyobject)

            // this will store all the user input data in user.txt file 
            fs.writeFileSync('user.txt', JSON.stringify(bodyobject))
        })



        res.statusCode = 302 // code for redirect
        res.setHeader('location', '/')
        return res.end();
    }
    res.setHeader('Content-Type', 'text/html')
    res.write('<html>')
    res.write('<head><title>BACKEND</title></head>')
    res.write('<body><h1> this is home page</h1></body>')
    res.write('</html>')
    return res.end();
})
const PORT = 3003
server.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
})

// how to export any modules
// module.exports = module-name;

// how to use
// any-name require('file name')
// use it eg createServer(any-name) 
