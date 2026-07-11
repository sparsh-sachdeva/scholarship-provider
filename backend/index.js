require('dotenv').config();
const express = require('express');
const app = express();
const connectDB = require('./src/config/db.js');
const {userRouter, scholarRouter} = require('./src/routes/routes.js');
const cookieParser = require("cookie-parser");

//connect to database
connectDB();

//use middleware
app.use(express.json());
app.use(cookieParser());

//routers
app.use('/api/users', userRouter);
app.use('/api/scholarships', scholarRouter);

app.listen(process.env.PORT, () => {
    console.log(`Server Running on port ${process.env.PORT}`);
});