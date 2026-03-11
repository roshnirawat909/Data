const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
  postData: String,
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
});

module.exports = mongoose.model('Post', postSchema);