// event loop is single threaded means single unit of execution e.g one work at a time can be done , event loop have thread pool of worker

// V8 vs libuv => v8 is open source js engine of google used by chromo whilr libuv is multi-paltform support libery for nodejs it handles asynochrous i/o operations means in event loop the threadpool of worker is manges by libuv because it handle asynochrous i/o operations while the V8 have a single responsibility to run the javascript on the machine code provided by libuv

//in event loop all process have no equal priority process is excuted is this order
// 1: timers => process like settimeout() setinterval()
// 2: pendind callbacks => I/O operation of the previous iteration will excuted second
// 3: idle, prepare =>  only used internally
// 4: poll  => doing the important works by worker revieve data from database and delay the clearing memory I/O operation
// 5: check => check the setimediate()
// 6 close callback => clear uping the resouces used by me is the lowest proirty 
