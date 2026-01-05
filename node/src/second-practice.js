
// create a calaculator inwhich on the home page (/) showing a welcome meassage and a link to calculate page => on the calculate page display a form with two inputs field and the sum buttom => when the user clicks the sum buttom  parse the user input  they should be taken toa calaculator-result page whcih shows the sum of the two numbers  
const http = require('http')

const server = http.createServer((req, res) => {

    console.log(req.url, req.method)

    if (req.url === "/calculate") {
        res.write('<h1>Calculator</h1>')
        res.write('<form action="/submit-result" method="POST">')
        res.write('<input type="number" name="num1" placeholder="First number">')
        res.write('<input type="number" name="num2" placeholder="Second number">')
        res.write('<button type="submit">Add</button>')
        res.write('</form>')
        res.end()


    }

    else if (req.url === '/submit-result' && req.method === 'POST') {
        let result = 0; // declare outside on data function because then we use it outside 

        const body = []

        req.on('data', chunks => {  // data chunks from users
            body.push(chunks)
            console.log(chunks)  // for showing in terminal 
        })
        req.on('end', () => {
            const fullbody = Buffer.concat(body).toString();  //combine chunks 
            const params = new URLSearchParams(fullbody) // sperate pair in arr form 
            const bodyobj = Object.fromEntries(params) // terns into object like json form 
            result = Number(bodyobj.num1) + Number(bodyobj.num2) //add two number
            console.log(result)  // for comforming in terminal 
            res.getHeader('Content-Type', 'text/html')
            res.write(`<p>The result is: <strong>${result}</strong></p>`); // showing the result in another page 
            res.write(`<a href="/calculate">Go back</a>`);
            return res.end() // we use return res.end() to close the current branch and http request  
        })
    }

    else {
        res.getHeader('Content-Type', 'text/html')
        res.write('<h1> welcome to the calculator page</h1>')
        res.write('<li><a href="calculate"> go to calaculator page </a></li>')
        res.end() // close only the http request 
    }
}
)

const PORT = 3004;
server.listen(PORT, () => {
    console.log(`server running on http://localhost:${PORT}`)
})