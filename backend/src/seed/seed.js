const path = require("path");
require("dotenv").config({
    path: path.resolve(__dirname, "../../.env")
});
const mongoose = require("mongoose");
const {scholarship} = require("../models/models.js");
const scholarships = require("./scholarships.json");

async function seed() {
    try {
        console.log(`${process.env.MONGODB_URI}`)
        await mongoose.connect(`${process.env.MONGODB_URI}`);
        await scholarship.deleteMany();
        await scholarship.insertMany(scholarships);
        console.log("Data inserted successfully");
        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

seed();