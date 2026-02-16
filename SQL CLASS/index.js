const { faker } = require('@faker-js/faker');
const mysql = require('mysql2');

// ✅ MySQL connection
const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    database: 'DELTA_APP',
    password: '1234',
});

// ✅ Create fake user (MySQL-ready)
let createrandomuser = () => {
    return [
        faker.string.uuid(),
        faker.internet.username().slice(0, 30),
        faker.internet.email().slice(0, 50),
        faker.internet.password().slice(0, 20),
    ];
};

// ✅ SQL Query
let q = "INSERT INTO `USER` (Id, username, email, password) VALUES ?";

// ✅ Generate 100 users
let data = [];

for (let i = 1; i <= 100; i++) {
    let user = createrandomuser();
    data.push(user);
}

// ✅ Insert into DB
connection.query(q, [data], (err, result) => {
    if (err) {
        console.error("❌ Error inserting data:", err);
    } else {
        console.log("✅ 100 users inserted successfully!");
    }
    connection.end();
});



// // console.log(getrandomuser());
// // "C:\Program Files\MySQL\MySQL Server 8.0\bin\mysql.exe" -u root -p
// // to enter in cli  dont remove my comments add additional useful comments and correct the code

// const { faker } = require('@faker-js/faker');
// const mysql = require('mysql2');
// const express = require('express');
// const path = require('path');
// const app = express();

// const methodOverride = require('method-override');

// app.use(methodOverride('_method')); // ⚡ THIS LINE IS REQUIRED

// // ✅ Set EJS as the view engine
// app.use(express.urlencoded({ extended: true }));
// app.set("view engine", "ejs");
// app.set("views", path.join(__dirname, "/views"));

// // ✅ Create MySQL connection
// const connection = mysql.createConnection({
//     host: 'localhost',
//     user: 'root',
//     database: 'DELTA_APP',
//     password: '1234',
// });

// // ✅ Function to create one random user entry
// let createrandomuser = () => {
//     return [
//         faker.string.uuid(),
//         faker.internet.username().slice(0, 30),
//         faker.internet.email().slice(0, 50),
//         faker.internet.password().slice(0, 20)
//     ];
// };

// // ✅ Optional: Insert 100 random users ONCE (comment out after first run)
// function seedUsers() {
//     let q = "INSERT INTO USER (Id, username, email, password) VALUES ?";
//     let data = [];

//     for (let i = 1; i <= 100; i++) {
//         data.push(createrandomuser());
//     }

//     connection.query(q, [data], (err, result) => {
//         if (err) {
//             console.log("❌ Error inserting users:", err);
//         } else {
//             console.log("✅ 100 users inserted successfully!");
//         }
//     });
// }

// // Uncomment ONLY ONCE, then comment it again
// // seedUsers();

// // ✅ Route for home page
// app.get("/", (req, res) => {
//     let q = `SELECT COUNT(*) AS total FROM USER`;

//     try {
//         connection.query(q, (err, result) => {
//             if (err) throw err;

//             let count = result[0].total;
//             console.log("Total users:", count);

//             res.render("home.ejs", { count });
//         });
//     } catch (err) {
//         console.log("❌ Error:", err);
//         res.send("Error occurred");
//     }
// });

// // ✅ Route to show all users
// app.get("/users", (req, res) => {
//     let q = `SELECT * FROM USER`;

//     try {
//         connection.query(q, (err, result) => {
//             if (err) throw err;

//             res.render("show.ejs", { users: result });
//         });
//     } catch (err) {
//         console.log("❌ Error:", err);
//         res.send("Error occurred");
//     }
// });

// // ✅ Edit route
// app.get("/user/:id/edit", (req, res) => {
//     let { id } = req.params;
//     let q = `SELECT * FROM USER WHERE Id='${id}'`;

//     try {
//         connection.query(q, (err, result) => {
//             if (err) throw err;

//             if (result.length > 0) {
//                 // ✅ Pass user data to edit.ejs
//                 res.render("edit.ejs", { user: result[0] });
//             } else {
//                 res.send("User not found");
//             }
//         });
//     } catch (err) {
//         console.log("❌ Error:", err);
//         res.send("Some error in DB");
//     }
// });
// //update route
// app.patch("/user/:id", (req, res) => {
//     const { id } = req.params;
//     const { username, email, password: enteredPassword } = req.body;

//     // 1️⃣ Fetch the user first
//     const selectQ = "SELECT * FROM USER WHERE Id = ?";
//     connection.query(selectQ, [id], (err, result) => {
//         if (err) return res.send("DB error");
//         if (result.length === 0) return res.send("User not found");

//         const user = result[0];

//         // 2️⃣ Check password
//         if (user.password !== enteredPassword) {
//             // Password is wrong
//             return res.send("❌ Wrong password. Update denied.");
//         }

//         // 3️⃣ Password correct → update the user
//         const updateQ = "UPDATE USER SET username = ?, email = ?, password = ? WHERE Id = ?";
//         connection.query(updateQ, [username, email, enteredPassword, id], (err2) => {
//             if (err2) return res.send("DB error");
//             res.send("✅ User updated successfully");
//         });
//     });
// });
// // ✅ Start the server
// app.listen(8080, () => {
//     console.log("🚀 Server is running at http://localhost:8080");
// });