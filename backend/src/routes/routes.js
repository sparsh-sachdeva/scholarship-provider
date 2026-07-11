const express = require('express');
const userRouter = express.Router();
const scholarRouter = express.Router();
const {validate} = require('../middlewares/validate.js');
const {registerUser, loginUser, getProfile, refreshAccessToken, logoutUser, promoteUserToAdmin, demoteAdminToUser} = require('../controllers/userControllers.js');
const {verifyJWT} = require('../middlewares/authMid.js');
const {registerSchema, loginSchema} = require('../validators/validation.js');
const {authorize} = require('../middlewares/authorMid.js');
const {postScholarship, updateScholarship, deleteScholarship, getScholarshipById, getAllScholarships} = require('../controllers/scholarshipControllers.js');
const {addBookmark, getBookmarks, removeBookmark} = require('../controllers/bookmarkCtrllers.js');

// User routes
userRouter.post('/register', validate(registerSchema), registerUser);

userRouter.post('/login', validate(loginSchema), loginUser);

userRouter.get('/profile', verifyJWT, getProfile);

userRouter.post('/refresh', refreshAccessToken);

userRouter.delete('/logout', verifyJWT, logoutUser);

userRouter.post("/bookmark/:id", verifyJWT, addBookmark);

userRouter.get("/bookmark", verifyJWT, getBookmarks);

userRouter.delete("/bookmark/:id", verifyJWT, removeBookmark);

// Scholarship routes
scholarRouter.post('/', verifyJWT, authorize, postScholarship);

scholarRouter.patch('/:id', verifyJWT, authorize, updateScholarship);

scholarRouter.delete('/:id', verifyJWT, authorize, deleteScholarship);

//without verifyJWT, anyone can access the scholarship details
scholarRouter.get('/:id', getScholarshipById);
scholarRouter.get('/', getAllScholarships);


//make yourself as admin

//promote user to admin
userRouter.patch('/promote/:id', verifyJWT, authorize, promoteUserToAdmin);

//demote admin to user
userRouter.patch('/demote/:id', verifyJWT, authorize, demoteAdminToUser);

module.exports = { userRouter, scholarRouter };
