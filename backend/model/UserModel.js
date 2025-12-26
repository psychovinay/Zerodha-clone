const mongoose = require("mongoose");
const {Schema, model} = require('mongoose');

const User = new mongoose.Schema({
    email: {type: String, require: true, unique: true},
    password: {type: String, require: true}
},
{collection: "users"}
);

const UserModel = mongoose.model("user", User);

module.exports = {UserModel};