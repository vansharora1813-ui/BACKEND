// import {greet} from "../app.js"
// greet();


import fs from "node:fs" ;
import os from "node:os" ;
import path from "node:path" ;

// writing a file !

export function createFiles( filename , content ){
    const filepath = path.resolve("uploads" , filename );
    fs.writeFileSync(filepath , content );
    console.log("FILE CREATED SUCCESSFULLY !")
}

// read files 

export function readFiles(filename){
    const filepath = path.resolve("uploads" , filename);
    const ans = fs.readFileSync(filepath , "utf-8");
    console.log(ans);
    console.log("READ THE FILE SUCCESFULLY !")
}


//deleting a file : 

export function DeleteFile(filename){
    const filepath = path.resolve("uploads" , filename);
    if (fs.existsSync(filepath)){
    fs.unlinkSync(filepath)
    return "file deleted successfully !"
    }
    else {
        return "file not found !"
    }
}

// getting information about os : 

export function getSystemInfo() { 
return { 
platform: os.platform(), 
architecture: os.arch(), 
totalMemory: os.totalmem(), 
freeMemory: os.freemem() 
}; 
}



