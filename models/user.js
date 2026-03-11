const mongoose = require('mongoose');

// You were missing this line in your provided code
// but it's needed for the connection to be default.
// mongoose.connect('mongodb://127.0.0.1:27017/your-db-name');

const userSchema = new mongoose.Schema({
  username: String,
  email: String,
  age: Number,
  posts: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Post' }]
});

module.exports = mongoose.model('User', userSchema);