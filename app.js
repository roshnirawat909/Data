/*const express = require('express');
const app = express();
//const bcrypt = require('bcrypt');
//const jwt = require('jsonwebtoken');
//const cookieParser = require('cookie-parser');
const userModel = require('./models/user');
const postModel = require('./models/post');
app.set('view engine', 'ejs');
const path = require('path');
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
//app.use(cookieParser());

app.get('/', async (req, res) => {
    res.render("index");
})
app.get('/create', async (req, res) => {

    // In /create route
    let user = await userModel.create({
        username: "reyansh",
        email: "reyansh@gmail.com",
        age: 11,
    });

    res.send(user);
})

app.get('/post/create', async (req, res) => {

    // In /post/create route
    let post = await postModel.create({
        postData: "hello",
        user: "68f8ef461c258d56f5c8ee1c"
    });

    let user = await postModel.findOne({ _id: "68f8ef461c258d56f5c8ee1c" });
    user.posts.push(post._id);
    await user.save();
    res.send({ post, user });
})

app.listen(3000);*/

/*const express = require('express');
const app = express();
const userModel = require('./models/user');
const postModel = require('./models/post');
const path = require('path');
const mongoose = require('mongoose'); // +++ ADD THIS +++

app.set('view engine', 'ejs');
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// +++ ADD THIS ENTIRE CONNECTION BLOCK +++
// Place this before your routes
mongoose.connect('mongodb://127.0.0.1:27017/your-db-name') // <-- !! Use your database name
  .then(() => {
    console.log("Connected to MongoDB!");
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err);
  });
// +++++++++++++++++++++++++++++++++++++++++

app.get('/', async (req, res) => {
    res.render("index");
});

app.get('/create', async (req, res) => {
    // In /create route
    let user = await userModel.create({
        username: "reyansh",
        email: "reyansh@gmail.com",
        age: 11,
    });

    res.send(user);
});

app.get('/post/create', async (req, res) => {
    // --- THIS ROUTE HAS BEEN FIXED ---
    
    // 1. Find the user you want to create a post for
    // We find by username instead of a hardcoded ID
    let user = await userModel.findOne({ username: "reyansh" });

    // 2. Create the post and link it to the user's ID
    let post = await postModel.create({
        postData: "hello",
        user: user._id  // Use the ID from the user we found
    });

    // 3. Add the new post's ID to the user's 'posts' array
    user.posts.push(post._id);
    
    // 4. Save the user document to update it
    await user.save();
    
    res.send({ post, user });
});

app.listen(3000, () => {
    console.log("Server running on port 3000"); // Good practice to add this
});*/

const express = require('express');
const app = express();
const userModel = require('./models/user');
const postModel = require('./models/post');
const path = require('path');
const mongoose = require('mongoose'); // <-- ** ADDED **

app.set('view engine', 'ejs');
// Make sure your .ejs files are in a folder named 'views'
app.set('views', path.join(__dirname, 'views')); // <-- ** ADDED (Good Practice) **

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// --- ** ADDED: DATABASE CONNECTION ** ---
// This was the cause of your error.
// Make sure to change 'your-db-name' to your actual database name.
mongoose.connect('mongodb://127.0.0.1:27017/your-db-name')
  .then(() => {
    console.log("Connected to MongoDB!");
  })
  .catch((err) => {
    console.error("MongoDB Connection Error:", err);
  });
// -----------------------------------------

app.get('/', async (req, res) => {
    res.render("index");
});

app.get('/create', async (req, res) => {
    // In /create route
    let user = await userModel.create({
        username: "reyansh",
        email: "reyansh@gmail.com",
        age: 11,
    });
    res.send(user);
});

app.get('/post/create', async (req, res) => {
    
    // --- ** CORRECTED LOGIC ** ---

    // 1. First, find the user you want to create a post for.
    //    We'll find the 'reyansh' user created in the route above.
    let user = await userModel.findOne({ username: "reyansh" });

    // 2. Create the post and link it to the user's ID.
    let post = await postModel.create({
        postData: "hello",
        user: user._id  // Use the _id from the user we found
    });

    // 3. Add the new post's ID to the user's 'posts' array
    user.posts.push(post._id);
    
    // 4. Save the user document to update it in the database
    await user.save();
    
    // 5. Send the response
    res.send({ post, user });
});

app.listen(3000, () => {
    console.log("Server running on port 3000"); // <-- ** ADDED (Good Practice) **
});