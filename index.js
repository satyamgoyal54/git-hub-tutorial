// import path from "path";
// import { fileURLToPath } from "url";
// import fs from "fs";
// import crypto from "crypto";
// let __dirname = path.dirname(fileURLToPath(import.meta.url));

// crypto.randomBytes(16).toString("hex")

// create the directory
// fs.mkdirSync(path.join(__dirname, "LOGS"), { recursive: true });

// console.log(
//   path.join(__dirname, crypto.randomBytes(4).toString("hex") + ".txt"),
// );

// function writeToLog(url, method, date) {
//   // write the file !!
//   fs.appendFile(LOGS, `${url}--${method}--${date}\n`, (error) => {
//     try {
//       if (error) throw new Error(error);
//       else {
//         console.log("File added!!!");
//       }
//     } catch (error) {
//       console.error(error);
//     }
//   });
// }
// let file_name = path.resolve(__dirname, "TEST", "test.txt");
// console.log(path.extname(file_name));

// const __dirname = path.dirname(fileURLToPath(import.meta.url));
// const LOGS = path.join(__dirname, "LOGS", "traffic.txt");
// let server = http.createServer((request, response) => {
//   if (request.url === "/greet" && request.method === "GET") {
//     writeToLog(request.url, request.method, new Date().toISOString());
//     response.writeHead(200, { "Content-Type": "application/json" });
//     response.write(JSON.stringify({ message: "Ok" }));
//     response.end();
//   } else if (request.url === "/home" && request.method === "GET") {
//     writeToLog(request.url, request.method, new Date().toISOString());
//     response.writeHead(200, { "Content-Type": "application/json" });
//     response.write(JSON.stringify({ message: "Ok" }));
//     response.end();
//   }
// });

// server.listen(3000, () => {
//   console.log("🚀 Running Server!!!!");
// });

// console.log(
//   path.extname("/Users/simranmeghani/Downloads/nov-node/july-node/test.py"),
// );

// console.log(
//   path.dirname("/Users/simranmeghani/Downloads/nov-node/july-node/second.js"),
// );
// CRUD : Create , Read, Update & Delete
// TO_DO Application !!

// Create & Read !!

// console.log(crypto.randomInt(100000, 1000000));

// min= 100000
// max = 999999 <= 1000000

// 8 bytes = 16 hexadecimal length of random string

// Password : Hello123 - hash (string)
// verify : Hello123, hash - true

// Army : A#&2jAHJAJS (Encrypted)

// function encryptPassword() {
//   return crypto.randomUUID();
// }
// console.log(encryptPassword());

// binary = 0 to 1
// octal = 0 to 7
// hexical = a - z 0-9 A-Z

// const originalPassword = "hello123";

// const storedHash = crypto
//   .createHash("sha256")
//   .update(originalPassword)
//   .digest("hex");

// console.log(storedHash);

// const loginPassword = "hello123";

// const loginHashed = crypto
//   .createHash("sha256")
//   .update(loginPassword)
//   .digest("hex");

// if (storedHash === loginHashed) {
//   console.log("login successfully!!!");
// } else {
//   console.log("Invalid Password!!!");
// }
