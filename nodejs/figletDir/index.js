const figlet = require("figlet");

figlet("C R 7 ",function(err,data){
    if(err){
        console.log("Something went wrong...");
        console.dir(err);
        return;
    }
    console.log(data);
})