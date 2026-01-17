import { Router } from "express";
import { directLogin, loginUser, logoutUser, registerUser } from "../controllers/user.controller.js";
import verifyJWT from "../middlewares/auth.middleware.js";
import upload from "../middlewares/multer.middleware.js";
import clearTempFile from "../middlewares/clearTempFile.js";


const router=Router()

router.route('/registerUser').post(
    upload.fields([{name:"avatar",maxCount:1}]),
    clearTempFile,
    registerUser)
router.route('/loginUser').post(loginUser)
router.route('/logoutUser').get(verifyJWT,logoutUser)
router.route('/').get(verifyJWT,directLogin)


export default router