const http = require('http')
const fs = require('fs') // file system module 
const server = http.createServer((req, res) => {
  console.log(req.url, req.method)


  if (req.url === "/") {
    res.setHeader('Content-Type', 'text/html')// this is user form 
    res.write('<html>')
    res.write('<head><title>BACKEND</title></head>')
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


  // how to redirect request means if user put data submit then i will redirect to home page 

  else if (req.url.toLowerCase() === "/submit" && req.method == "POST") {
    fs.writeFileSync('user-txt.txt', 'mudassir')
    res.statusCode = 302 // code for redirect
    res.setHeader('location', '/') // setheader is like  label with tell about the data to the browser like data is text, image etc 
    return res.end();
  }
  res.setHeader('Content-Type', 'text/html')
  res.write('<html>')
  res.write('<head><title>BACKEND</title></head>')
  res.write('<body><h1> this is home page</h1></body>')
  res.write('</html>')
  return res.end(); // to end the response if u write the res.write you have to end with res.end must rotherwise client is listen continously
})
const PORT = 3001
server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
})
