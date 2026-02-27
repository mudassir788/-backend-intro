// event loop is single threaded means single unit of execution e.g one work at a time can be done , event loop have thread pool of worker

// V8 vs libuv => v8 is open source js engine of google used by chromo whilr libuv is multi-paltform support libery for nodejs it handles asynochrous i/o operations means in event loop the threadpool of worker is manges by libuv because it handle asynochrous i/o operations while the V8 have a single responsibility to run the javascript on the machine code provided by libuv

//in event loop all process have no equal priority process is excuted is this order
// 1: timers => process like settimeout() setinterval()
// 2: pendind callbacks => I/O operation of the previous iteration will excuted second
// 3: idle, prepare =>  only used internally
// 4: poll  => doing the important works by worker revieve data from database and delay the clearing memory I/O operation
// 5: check => check the setimediate()
// 6 close callback => clear uping the resouces used by me is the lowest proirty 



// npm is node package manager  for code sharing
//npm scripts : npm support to the scripts in which u can set the name for runing the servers etc
// in srcipt write "start":"node app.js" now i dont write node app.js instead i write npm start this is for special words for your own like "open hoja project": "node app.js" now u have to write npm run open hoga project 
 
//node package installing some keywords
//1: -save: add package to project depenedences in package.json
//2: -save-dev : only downlaod for dev not on the client computer
//3: -g : install globlly in computer to use in every project
//4:-save-exact : isntall exact package version
//5 : -force : install package if package already install
