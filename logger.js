const fs = require('fs');
const fsPromise = require('fs/promises')
const path = require('path')


const events = require('events');
const {format} = require('date-fns')
const {v4: uuid} = require('uuid');

class Emitter extends events{}

const myEmitter = new Emitter();

const msgLogger = async (route, method, m) => {
    console.log('entered msg logger function')
    // (route = "/"), (method = "/GET"), (m = "default");
//  console.log(m)
//  console.log(uuid())
 const date = format(new Date(), 'dd-MM-yy HH:mm:ss')

 const sg = `${date} ${uuid()} ${route} ${method} ${m} \n`

 if(!fs.existsSync(path.join(__dirname, 'files'))){
    await fsPromise.mkdir(path.join(__dirname, 'files'))
 }

 await fsPromise.appendFile(path.join(__dirname, 'files', 'logs.txt'), sg,)


}

myEmitter.on("log", (route, method, m) => {
    console.log(route, method, m)
  msgLogger(route, method, m);
});


module.exports = myEmitter;