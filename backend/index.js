require('dotenv').config();
const express = require('express');
const app = express();
const connectDB = require('./src/config/db.js');
const {userRouter, scholarRouter} = require('./src/routes/routes.js');
const cookieParser = require("cookie-parser");
const cors = require("cors");

//connect to database
connectDB();

//use middleware
app.use(cors({

    origin: [
        "http://localhost:5173",
        process.env.CLIENT_URL
    ],
    credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

//routers
app.use('/user', userRouter);
app.use('/scholarships', scholarRouter);

app.listen(process.env.PORT, () => {
    console.log(`Server Running on port ${process.env.PORT}`);
});