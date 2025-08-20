require("dotenv").config("./.env");

const http = require("http");
const hostname = process.env.HOSTNAME;
const port = process.env.PORT;

const fs = require("fs")
let directory_name = "./"
let filenames = fs.readdirSync(directory_name);

const server = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader("Content-Type", "text/plain");
  
  let f = "";
  filenames.forEach((file)=>{
    f = f + file + "\n";
  })
  res.end(f);
})

server.listen(port, hostname, () => {});