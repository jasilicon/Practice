import http from "node:http";

const PORT = process.env.PORT || 3000

const server = http.createServer((req, res)=>{
    res.writeHead(200,{"Content-Type":"text/plain"});
    res.end("The Server is running");
});

server.listen(PORT,()=>{
    console.log(`The Server runnning at PORT:${PORT}`);

})

function shutdown(signal){
    console.log(`Received ${signal} Server closing soon`);
    server.close(()=>{
        console.log("All requests finished. Exiting");
        process.exit(0);

    });
}


process.on("SIGINT",()=>shutdown("SIGINT"));
process.on("SIGTERM",()=>shutdown("SIGTERM"));