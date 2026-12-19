// let name = "vansh"
// console.log(name);

// console.log(document);



//PROGRAMMING LANGUAGE ==> JAVASCRIPT !!

// function calculateTotal(price, quantity) {
//     return price * quantity;
// }

// let total = calculateTotal(500, 4);

// console.log(total);



// let a = 10;
// let b = 20;
// console.log(10+20);

//first program!

// console.log("Welcome to Node.js");

// let name = "Shiraz Hotel";

// console.log("Project Name:", name);

// function welcome() {
//     console.log("Backend Development Started");
// }

// welcome();

//understanding modules ::


// const ans = require('./calculations')
// console.log(ans(10,20));


// import {successMessage,errorMessage, calculateTotal} from './functions.js'; 
// console.log(successMessage("Room added successfully"));
//  console.log(errorMessage("Room not found"));
//   console.log(calculateTotal(2000, 3));


// import {Add} from "./FUNCTIONS/functions/add.js" ; 
// console.log(Add(10,20));

//use of ../ :

// export function greet(){
//     console.log("HEY HOW ARE YOU MANVI ? ")
// }

//creating my first file !!
// import fs, { readFileSync } from"node:fs" ;
// fs.writeFileSync(
//     "demo.txt",
//     "created my first file" , 
// )
// fs.writeFileSync(
//     "demo.txt",
//     "created my second file" , 
// )
// console.log("FILE CREATED SUCCESSFULLY !!")

//writing json into files !!

// const users = {
//     name: 'VANSH' ,
//     id : "36" ,
//     course : "CSE" ,
// }
// fs.writeFileSync( 
//     "users.json" , 
//      JSON.stringify(users, null, 2)
// );

// Argument	Purpose	Required?
// value	Data to convert into JSON	Yes
// replacer	Filter or modify properties	No
// space	Control indentation	No

//the arguments passed in stringify :

// 1. What exactly is a flag?
// A flag is an instruction provided to Node.js that determines how a file should be opened and what operations should be permitted on it.

//by default the flag is w 

//what if we use wx ?? 
// as a flag 

// if we use wx as flag ==> means write with exclusive mode
// if file already exists then there will be no overriding of content !

// fs.writeFileSync("demo.txt" , "INVOICE100" , 
//     { 
//         flag : "w"
//     }
// );
// fs.writeFileSync("demo.txt" , "INVOICE101" , 
//     { 
//         flag : "a"
//     }
// );
// fs.writeFileSync("demo.txt" , "INVOICE101" , 
//     { 
//         flag : "wx" //write exclusive !!
//     }
// );

//enoent error !!
//this error arises when there is no file existing and you are trying to do read operations on it !!
//exxist !!
//this error arises when  we do flag = "wx" mode !!
//enospc :
//this error arises when there is no space left on the device @
//eisdir:
//expected a file but recieving a directory @
//now for these errors there is exception handling !

// try{
//     const data = fs.readFileSync("missing.txt" , "utf-8");
//     console.log(data);
// }

// catch (error) {
//     console.log("SOMETHING WENT WRONG !")
// }

// console.log("PROGRAM COMPLETED !!")


// import fs from 'node:fs';

// try {
//     fs.writeFileSync('invoice.txt', 'Invoice101', {
//         flag: 'wx'
//     });

//     console.log("Invoice generated successfully");
// }
// catch (error) {

//     if (error.code === 'EEXIST') {
//         console.log("Invoice already exists");
//     }

//     else if (error.code === 'ENOENT') {
//         console.log("Required directory does not exist");
//     }

//     else if (error.code === 'EACCES') {
//         console.log("Permission denied");
//     }

//     else {
//         console.log("Unexpected error:", error.message);
//     }
// }

//now lets move further to readfiles ::


//read a normal file from directory !

// fs.writeFileSync("demo.txt" , "hello manvi how are youu ? ");
// const data = readFileSync("demo.txt" , "utf-8");
// console.log(data);
// console.log("PROGRAM EXECUTED COMPLETLY !")

//method 2 : 
// const data = fs.readFileSync('demo.txt', {
//     encoding: 'utf8',
//     flag: 'r'
// });
// console.log(data)

//buffers !!

// const data = readFileSync("demo.txt" );
// console.log(data);

// //noww this will represent buffer..
// //what actually happens here is :
// i havent passed the utf-8 so now it will return a sequence of bytes which is known as buffere

// File type	How we typically read it
// .txt	UTF-8 string
// .json	UTF-8 string, then parse
// .csv	Text with appropriate encoding
// .jpg	Buffer or stream
// .png	Buffer or stream
// .pdf	Buffer or stream
// .mp4	Usually stream
// .zip	Buffer or stream

//NOW HANDLING JSON DATA WHILE READING FILESS !!

// const user = {
//     name : "VANSH" , 
//     class : "MTECH" , 
//     rollno : "40" ,
// }
// fs.writeFileSync("demo.json" , JSON.stringify(user));
// const data = fs.readFileSync("demo.json" , "utf-8");
// const parsedData = JSON.parse(data);
// console.log(parsedData.name);


//importing path :
// import path from "node:path" ; 

// const data = path.join("uploads" , "images", "photo.jpg");
// console.log(data);


// import path from "node:path" ; 
// const filepath = path.resolve("uploads" , "images" , "photos.jpg");
// console.log(filepath);


//using fs and path ikathe !!
//most useful for dynamic data :-

// import fs from "node:fs" ; 
// import path from "node:path" ; 

// const filepath = path.join("uploads" , "vansh.json");
// const users = {
//     name : "vansh" ,
//     class : "mtech" ,
// }

// const ans = fs.writeFileSync(filepath , JSON.stringify(users));
// console.log(users);

//functions of path :- 

// import path from "node:path" ; 
// const filepath = "uploads/user/vansh.json" ; 
// console.log(path.basename(filepath)); //output will be vansh.json

// //we can also remove the suffix by giving that as a second argument
// // in basename function

// console.log(path.basename(filepath , '.json'));

// real time application in backend applications :
//suppose yo are storing user dataa as "uploads/name/vansh.json"
//and you want to display only the folder that user currently inside is


//path.dirname():
//gives the directory where the user currently is : 

// import path from "node:path" ;
// const filename = "uploads/name/vansh.json" ; 
// console.log(path.dirname(filename));


//path.extname :
//real life applications : 
// import path from "node:path";

// const filename = "profile.JPG";

// const extension = path.extname(filename).toLowerCase();

// const allowedExtensions = [".jpg", ".jpeg", ".png"];

// if (allowedExtensions.includes(extension)) {
//     console.log("Allowed extension");
// } else {
//     console.log("Unsupported extension");
// }


// path.parse():

//instead of calling multiple path methofs individually i can extract most
// information in one go be using parse 


// import path from "node:path" ; 
// const filename = "uploads/name/vansh.jpg" ; 
// console.log(path.parse(filename));


// now lets move to os module :- 
//that is operating system module..

//os module is inbuilt module which provides information about the
// device on which our js function is running

// // os name : 

// import os from "node:os" ; 
// console.log(os.platform());

//supoose i am making a website on weindows and want to deploy it on linux so i have to use this..

import os from"node:os";
// console.log(os.platform());

// console.log(os.arch())

// console.log(os.freemem()) //returns free memory in bytes !

// console.log(os.totalmem()) //return total memory in bytes !

//converting it to gb:

// const ans = os.totalmem() / 1024**(3) ;
// console.log(ans)

// const ans= os.freemem() / 1024**(3);
// console.log(ans)



//that example of combining everything from that functions.js we ge t
// import fs from "node:fs";

// import {
//     DeleteFile,
//     getSystemInfo,
//     createFiles,
//     readFiles
// } from "./FUNCTIONS/functions.js";

// if (!fs.existsSync("uploads")) {
//     fs.mkdirSync("uploads");
// }

// createFiles("guest.txt", "Guest Name: Rahul");

// readFiles("guest.txt");

// console.log(getSystemInfo());

// // console.log(DeleteFile("guest.txt"));




