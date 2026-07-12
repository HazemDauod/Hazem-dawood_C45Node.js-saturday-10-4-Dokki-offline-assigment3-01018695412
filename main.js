                 ///////  part one 1 /////
/* const path = require("node:path")
const fs = require("node:fs")
const filePath = path.resolve('./Data.txt')
const startTime = Date.now()
const result =fs.readFileSync(filePath, {encoding:"utf-8"})
console.log({result})
console.log({endDate : Date.now()- startTime}) */


         ////// part one 2 //////

/*const path = require("node:path")
const fs = require("node:fs")
const frontendPath = path.resolve('./Data.txt')
const backendPath=path.resolve('./back.txt')
const readStream = fs.createReadStream(frontendPath , {encoding:"utf-8"})
const writeStream = fs.createWriteStream(backendPath) 
readStream.on('data' , (chunk)=>{
console.log("=========");

 console.log(chunk);
writeStream.write(chunk)
console.log("=========");

})

*/
          
/*const {createZip} = require('node:zlib')
const path = require("node:path")
const fs = require("node:fs")
const frontendPath = path.resolve('./Data.txt')
const backendPath=path.resolve('./back.txt.gz')
const readStream = fs.createReadStream('Data.txt');
const writeStream = fs.createWriteStream('back.txt.gz');
const zip =createZip()
readStream.pipe(zip).pipe(writeStream); 
*/


        
         /// HTTP VIDEOS //
         const path =require('node:path')
const fs =require('node:fs')
const { write } = require('node:fs')
const http =require('node:http')
const { resolve } = require('node:path')
let port = 3000
server= http.createServer((req , res) =>{
    const {method , url}=req
    if(method==="GET" && url ==="/blog")
   {
        res.writeHead(200 ,{'Content-Type':'application/json'})
        res.write(JSON.stringify({message : "hello api"}))
        res.end("\n end of talk")
   }

    else if(method==="POST" && url ==="/doc")
   {
        res.writeHead(201 ,{'Content-Type':'text/plain'})
        res.write(JSON.stringify({message : "hello api"}))
        res.end("\n tamam")
   }
else if (method==="GET" && url === "/blog2"){
   // read stream in server
const readStream =fs.createReadStream(path.resolve('index.html'))
res.writeHead(200 , {'Content-Type':'text/plain'})
readStream.on('data' ,(chunk)=>{
    res.write(chunk)
    res.end('EDF')
})

//readStream.pipe(res)     
}    

else {
        res.writeHead(200 , {'Content-Type':'text/html'})
        res.write("invalid page")
        res.end("\n sorrrrrrrry")
    }
} )

function listen()
{
server.listen(port , 'localhost',511 ,()=>{

    console.log(`server is runnin in port ::: ${port} `);   
})
}
listen()
server.on('error', (error)=>{
    console.log({error})
    if(error.code === "EADDRINUSE")
        {
            ++port
            listen()

        }
})

