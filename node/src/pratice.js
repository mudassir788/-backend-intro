/*node js is runtime enivronment that allow to run the javascript outside the browers
client and server make on the v8 engine of chrome
node js is open source  means not company specific everyone can read and write its code
and cross paltform means run on window ,  mac , linux etc
scalablegt and verititle means best for web . real time chating etc
v8 is made of c++ for performance
v8 + somebackend features = node js */

// features

/*thing that fast the javascript or node js
// js is single thread means only one thread to handle the  all request instead of many thread
for fast performance

//non blocking means take request of everyone dont wait for first one is finish and divide
the request into new threads or workers like i/o threads and when the request is done then call back to the event loop


// event loop : continously listen  to client or user for request*/

//network support : TCP/UDP sockets when real time connect is needed istead of the req/res

// file system access:provide api to read/write the files directly that is not possible in browser envi.. for security purspose

//server side cababilities : nodejs able js to run on sever . eg handel HTTP req , file operation etc

// modules : organize into code resueable module using rquire()

/* cons of node js

window object : the globle window object is missing

DOM manipualtion : dont slect elecment by id or class

BOM ( browser object module ) : no interaction with screen size and navigator

web-specific apis : local storage , cookies and session storage because u r in browers instead file system access


*/




/* js on client side : brower req to server for specfic file exm: html , css , js , json where req
is processed then i combine and render the files into web page
works done by js client 1 display web page , user click , update content loads files etc */

/* while js on server side   1:manage the database to do CRUD(create , read, update, delete)
  2:authenication : ensures to verify the user is that is user which create account
  3:authorization : ensure the user validation the user is allow to do that job
  eg: transacion over 20000 is not authorize in one time and user do 21000 then user is unotherize for this
  4:input validate : if we want phone number and user put emails this will done by vidate by server side
  5:session mangement : track user activity through multi tabs
  6:API mangnment :  ensures smoothy data exchnage
  7:error handling 8:security checks 9:data encryption 10:monitoring and logging :look at system and check where the error occur
   */


//IDE integrated development environment : combine basic required tool for software deve

const fs = require('fs')
fs.writeFile('output.txt', "file writing by me ", (err) => {
  if (err) { console.log("there is error") }
  else { console.log("there is no error ") }
})

// what is REPL R means "read" E means "evaluate" P means "print" L means "loop" in this we can run our code in the terminal without saving infile best for quick test 

/* HOW DNS WORKS

DNS : domain name service is a server which hold add the addresses of websites when client request google(domain name entry) then the req by browser (DNS query) first goes for DNS server and it tell the address of the google server then client(browser) and google server exchange resources 

benefit easy change the IP address of the website 
domain : make easy to understand and yaad 

 DNS have three types
 1 : Root DNS => connect query into correct TLD server 
 2 : TLD (top level domain) DNS => handle query for specific top level domain e.g .com .org handle by this 
 3 : Authoritative DNS : contain actull IP of the query or domain e.g 434.4.34.342.22
 */


/*HOW WEB WORKS

client intiates the request i will go to the DNS server for IP of the domain and then brower astablish a TCP => transmission control protocol(tells tell the connect is built successfuly before data transfer ) connection with server then the actuall req is send to the server through HTTP (hyper text transfer protocol) then server process the req and response the req through the HTTP again and the response travel back to the client over the networks(network transmission) and browser recive the req and finally render the content of the respone and display to the user 
*/


