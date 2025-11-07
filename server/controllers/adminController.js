import jwt from 'jsonwebtoken'
import Blog from '../models/Blog.js'
import Comment from '../models/Comment.js'

// controller func. for admin login
export const adminLogin = async (req, res) => {
    try {

        //from the req body we'll get the email and password & then we'll verfiy them
        const {email, password} = req.body

        //we 'll allow the users to login & then we'll provide one authentication token
        if(email !== process.env.ADMIN_EMAIL || password !== process.env.ADMIN_PASSWORD) {
            //if the email and password are not matching then send this msg
            return res.json({success: false, message: "Invalid credentials"})
        }

        //if they are matching then we'll generate a JWT token
        const token = jwt.sign({email}, process.env.JWT_SECRET)
        res.json({success: true, token})

    } catch (error) {
        res.json({success: false, message: error.message})
    }
}

// controller func. using which admin can see all the blogs in the admin dashboard

export const getAllBlogsAdmin = async (req, res) => {
    try {
        const blogs = await Blog.find({}).sort({createdAt: -1})
        res.json({success: true, blogs})
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}

// controller func. using which admin can see all the comments

export const getAllComments = async (req, res) => {
    try {
        const comments = await Comment.find({}).populate('blog').sort({createdAt: -1})
        res.json({success: true, comments})
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}


// API endpoint using which admin can get the dashboard data

export const getDashboard = async (req, res) => {
    try {
        const recentBlogs = await Blog.find({}).sort({createdAt: -1}).limit(5)
        const blogs = await Blog.countDocuments()
        const comments = await Comment.countDocuments()
        const drafts = await Blog.countDocuments({isPublished: false})  // drafts means the blog is not published
        const dashboardData = {
            recentBlogs,
            blogs,
            comments,
            drafts
        }
        res.json({success: true, dashboardData})
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}

// controller func. using which admin can delete the comment and admin can also approve the comment

export const deleteCommentById = async (req, res) => {
    try {
        const {id} = req.body
        await Comment.findByIdAndDelete(id)
        res.json({success: true, message: "Comment deleted successfully"})
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}

export const approveCommentById = async (req, res) => {
    try {
        const {id} = req.body
        await Comment.findByIdAndUpdate(id, {isApproved: true})
        res.json({success: true, message: "Comment approved successfully"})
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}

