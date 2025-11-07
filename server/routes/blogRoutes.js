import express from 'express'
import { addBlog, getAllBlogs, getBlogById, deleteBlogById, togglePublish, addComment, getBlogComments, generateContent } from '../controllers/blogController.js'
import upload from '../middleware/multer.js'
import auth from '../middleware/auth.js'
// here we'll create a new router



const blogRouter = express.Router()

// we've created a new router and now we'll create the endpoint

blogRouter.post('/add', upload.single('image'), auth,addBlog)

// we're using get cuz we don't have to send anything but instead get
blogRouter.get('/all', getAllBlogs)
blogRouter.get('/:blogId', getBlogById)
blogRouter.post('/delete', auth, deleteBlogById)    //only admin can delete the blog so we've to protect this route using auth middleware
blogRouter.post('/toggle-publish', auth, togglePublish)

// now we'll create the api endpoint for the comments
blogRouter.post('/add-comment', addComment)
blogRouter.post('/comments', getBlogComments)

blogRouter.post('/generate', auth, generateContent)

export default blogRouter

// we've to add one middleware also that will parse the img. that we'll upload from the frontend
// to parse the img. we'll use multer package
// upload.single cuz we'll add only single img.

// we have to create one more route so that the logged in user can only access this route, we've to protect the route using authentication, so we'll create one auth middleware