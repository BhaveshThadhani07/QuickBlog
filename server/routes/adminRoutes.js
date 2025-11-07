import express from 'express'
import { adminLogin, getAllComments, getAllBlogsAdmin, getDashboard,  deleteCommentById, approveCommentById } from '../controllers/adminController.js'
import { auth } from '../middleware/auth.js'    

const adminRouter = express.Router()

//we've created a router and now we'll create an endpoint

adminRouter.post('/login', adminLogin)
adminRouter.get('/comments', auth, getAllComments)
adminRouter.get('/blogs', auth, getAllBlogsAdmin)
adminRouter.post('/delete-comment', auth, deleteCommentById)
adminRouter.post('/approve-comment', auth, approveCommentById)
adminRouter.get('/dashboard', auth, getDashboard)


//whenever we get this /login api endpoint we'll execute the adminLogin func.

export default adminRouter
