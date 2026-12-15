const express = require("express");
const app = express();

const loginRoute = require('./Routes/login');
const signupRoute = require('./Routes/signup');

app.get("/",function(req,res){
    res.send("<h1>welcome ri yggg</h1>"+"<a href='/Login'>login</a> ||  <a href='/Signup'>signup</a>");
});
app.use("/Login",loginRoute);
app.use("/Signup",signupRoute);

app.get("/display/:name/:pwd",function(req,res){
    var username= req.params.name;
    var pwd= req.params.pwd;
    res.send("<h2>welcome"+username+"!</h2>"+"<p>password of length:"+pwd.length+"</p>");

});

app.listen(8080,function(){
    console.log("server runnnung at ahaahhah");
});

