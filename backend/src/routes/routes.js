const express = require('express');
const userRouter = express.Router();
const scholarRouter = express.Router();
const {validate} = require('../middlewares/validate.js');
const {registerUser, loginUser, getProfile, getAdminDetails, getAllUsers, refreshAccessToken, logoutUser, promoteUserToAdmin, demoteAdminToUser} = require('../controllers/userControllers.js');
const {verifyJWT} = require('../middlewares/authMid.js');
const {registerSchema, loginSchema} = require('../validators/validation.js');
const {authorize} = require('../middlewares/authorMid.js');
const {postScholarship, updateScholarship, deleteScholarship, getScholarshipById, getAllScholarships} = require('../controllers/scholarshipControllers.js');
const {addBookmark, getBookmarks, removeBookmark} = require('../controllers/bookmarkCtrllers.js');

// User routes
userRouter.post('/register', validate(registerSchema), registerUser);

userRouter.post('/login', validate(loginSchema), loginUser);

userRouter.get('/profile', verifyJWT, getProfile);

userRouter.get('/all', verifyJWT, authorize, getAllUsers);

userRouter.post('/refresh', refreshAccessToken);

userRouter.delete('/logout', verifyJWT, logoutUser);

userRouter.post("/bookmark/:id", verifyJWT, addBookmark);

userRouter.get("/bookmark", verifyJWT, getBookmarks);

userRouter.delete("/bookmark/:id", verifyJWT, removeBookmark);

// Scholarship routes
scholarRouter.get('/admin', verifyJWT, authorize, getAdminDetails);

scholarRouter.post('/admin/new', verifyJWT, authorize, postScholarship);

scholarRouter.patch('/admin/:id', verifyJWT, authorize, updateScholarship);

scholarRouter.delete('/admin/:id', verifyJWT, authorize, deleteScholarship);

//without verifyJWT, anyone can access the scholarship details
scholarRouter.get('/:id', getScholarshipById);
scholarRouter.get('/', getAllScholarships);


//make yourself as admin

//promote user to admin
userRouter.patch('/promote/:id', verifyJWT, authorize, promoteUserToAdmin);

//demote admin to user
userRouter.patch('/demote/:id', verifyJWT, authorize, demoteAdminToUser);

module.exports = { userRouter, scholarRouter };
