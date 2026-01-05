//  pratice Question 
// create a page that shows a navigation bar of online ecom with the following links 1:home 2:women 3:kids and by clicking on each link page should navigate to that page and a welcome to section text is shown there 

const http = require('http')
// creating a sever 
const server = http.createServer((req, res) => {
    console.log(req.url)

    // doing each link sperate navigation

    if (req.url === '/home') {
        res.write('<h1>Wlcm to Home Page </h1>')
        return res.end()
    }
    else if (req.url === '/men') {
        res.write('<h1>Wlcm to men Page </h1>')
        return res.end()
    }

    else if (req.url === '/women') {
        res.write('<h1>Wlcm to women catagory </h1>')
        return res.end()

    }

    else if (req.url === '/kids') {
        res.write('<h1>Wlcm to kids catagory </h1>')
        return res.end()
    }
    // make some catagory to visualize in html
    res.write(`
<html> 
   <head>
     <title>paratice</title>
   </head>
 <body>
   <head>
    <nav>
      <ul>
        <li><a href="home"> home </a></li>
        <li><a href="men"> men </a></li>
        <li><a href="women">women</a></li>
        <li><a href="kids">Kids</a></li>
      </ul>
     <nav>
    <head>
 </body>
</html>`)


})

// port that out backend server is running 
const PORT = 3002;
server.listen(PORT, () => {
    console.log(`port is running on http://localhost:${PORT}`)
})