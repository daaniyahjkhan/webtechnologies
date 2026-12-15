const http=require("http");
const os = require("os");
const fs = require("fs");

const fd=fs.openSync("demo.txt","w");
fs.closeSync(fd)
console.log("file opened")
fs.writeFileSync("demo.txt","hellow world\n");
fs.appendFileSync("demo.txt","hellowwww hiii\n");

console.log(fs.readFileSync("demo.txt","utf8"));

fs.renameSync("demo.txt","renamedd.txt")
console.log("remaned filee");

const server = http.createServer(
    function(req,res){
        res.writeHead(200,{"content-type":"text/html"});
        res.write("<h1>os infoo</h1>")
        res.write("<p>platform: "+os.platform+"</p>");
        res.write("<p>architecture: "+os.arch+"</p>");
        res.write("<p>hostname: "+os.hostname+"</p>");
        res.end("<p>OS Type: " + os.type() + "</p>");
    }
)

server.listen(8080);

console.log("runs on ")


// funny stuff:
// fd=fs.openSync("demo.txt","w");  w in fd 
// closesync opensync buttt
// writefilesync readFilesync appendFileSync 

// createServer(function)
// VIMP: RES.writeHead     200,{"CONTENT-TYPE":"TEXT/HTML"}
// os.arch
// platform 
// type 
// os.hostname

// server.listen
