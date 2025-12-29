const http = require('http');
const server = http.createServer((req, res) => {
  console.log(req.method, req.url, req.headers); // this is req which we print in the terminal

  // we can send response according to the client resquest here based on the urls 
  if (req.url === "/") {
    res.setHeader('Content-Type', 'text/html')// this is response
    res.write('<html>')
    res.write('<head><title>BACKEND</title></head>')
    res.write('<body><h1> this is home page</h1></body>')
    return res.write('</html>') // can't set header after they are send to client that why we write the return
  }

  else if (req.url === '/products') {
    res.setHeader('Content-Type', 'text/html')// this is response
    res.write('<html>')
    res.write('<head><title>BACKEND</title></head>')
    res.write('<body><h1> wlcome to products page </h1></body>')
    res.write('</html>')
    return res.end()
  }
  res.setHeader('Content-Type', 'text/html')// for any other urls our response will be this 
  res.write('<html>')
  res.write('<head><title>BACKEND</title></head>')
  res.write('<body><h1> wlcome to backend course </h1></body>')
  res.write('</html>')

});
const PORT = 3000
server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});