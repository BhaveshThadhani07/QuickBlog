// in this file we'll create all the controller func.s using that we can add a new blog post, see the list of blog posts, etc.

import fs from "fs";
import { uploadImage, getImageUrl } from "../configs/imageKit.js";
import Blog from "../models/Blog.js";
import Comment from "../models/Comment.js";
import main from "../configs/gemini.js";

export const addBlog = async (req, res) => {
  // whenever we've to add a new blogpost through our admin dashboard, we'll send all the data like title, subtitle, category, image, etc.
  // we'll get the data from the request (req) & then we'll store the data in the database
  try {
    const { title, subTitle, description, category, isPublished } = JSON.parse(
      req.body.blog
    );
    //the data 'll come in string format so we'll use the JSON method to parse the data
    const imageFile = req.file;
    // so we'll add the blog img. data in the req.file & to add the img. file we've to parse it using middleware that we'll create using the multer package

    //Check if all fields are present
    if (!title || !description || !category || !imageFile) {
      return res.json({ success: false, message: "Missing required fields" });
    }

    // if all fields are present then we've to store it in the mongodb db
    // to store the img. we've to first store the img. url in a cloud storage - we'll do it using imagekit.io

    //now we'll upload the img. but to upload we have to convert it to base-64 format
    //this 'll conver the img. file in buffer format
    const fileBuffer = fs.readFileSync(imageFile.path);

    //now we can upload it on imagekit
    //Upload Image to ImageKit
    const response = await uploadImage(
      fileBuffer,
      imageFile.originalname,
      "/blogs"
    );

    // in the 'response' we'll get our uploaded img. & in response.filePath we get the path of that img.
    // but we'll first optimize the img. and add transformation

    // optimization through imagekit URL transformation
    // now here we get the transformed img. and optimized img.
    const optimizedImageUrl = getImageUrl(response.filePath, [
      { quality: "auto" },
      { format: "webp" },
      { width: "1280" },
    ]);

    const Image = optimizedImageUrl;

    // now we can save the data in mongodb db
    // we're creating a new blog in our DB
    await Blog.create({
      title,
      subTitle,
      description,
      category,
      Image,
      isPublished,
    });

    // next we'll send the response
    res.json({ success: true, message: "Blog added successfully" });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// we've created the controller func. and now we'll create an api endpoint using the controller function

// --------

export const getAllBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find({ isPublished: true }); //we're finding from the Blog model
    //wherever the isPublished property is true we'll get all the data of that & stored in the blogs variable

    //now we'll return it in response
    res.json({ success: true, blogs });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// ---------

// now we'll create the api to get individual blog data

export const getBlogById = async (req, res) => {
  try {
    const { blogId } = req.params;

    const blog = await Blog.findById(blogId);

    //if we don't get any blog
    if (!blog) {
      return res.json({ success: false, message: "Blog not found" });
    }

    res.json({ success: true, blog });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// we've got the indi. blog data

// ---------

// now we'll create the api to delete any blog using blogId

export const deleteBlogById = async (req, res) => {
  try {
    const { id } = req.body;

    await Blog.findByIdAndDelete(id); //it 'll find by id and delete that blog

    // Delete all comments associated with the blog
    await Comment.deleteMany({ blog: id });

    res.json({ success: true, message: "Blog deleted successfully" });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// ---------

// controller func. to publish or unpublish any blog

export const togglePublish = async (req, res) => {
  try {
    const { id } = req.body;

    const blog = await Blog.findById(id);

    blog.isPublished = !blog.isPublished; // we're updating the blog publish status

    await blog.save(); // saving the updated status in the DB

    res.json({ success: true, message: "Blog status updated" });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// AFTER CREATING ALL THE CONTROLLER FUNC.S LET'S CREATE THE API ENDPOINT FOR THESE FUNCTIONS

// --------

export const addComment = async (req, res) => {
  try {
    const { blog, name, content } = req.body; //from req.body we get the blog and then we'll add the name and content

    //now we write the state. to add the new comment in the DB, but first we 've to create the model for it

    await Comment.create({ blog, name, content }); //bcoz we've to create a new comment & add it in the DB
    res.json({ success: true, message: "Comment added for review" });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

//we've created a new controller func. to add a new comment on the blogpost

//--------

// new controller func. to give the comment data for the individual blog that we'll display on the frontend

export const getBlogComments = async (req, res) => {
  try {
    const { blogId } = req.body;

    const comments = await Comment.find({
      blog: blogId,
      isApproved: true,
    }).sort({ createdAt: -1 }); //wherever the approved is true 'll be stored in comments & then we'll display it on frontend, also we'll sort it

    res.json({ success: true, comments });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// now create api endpoints for these controller func.s

// --------

export const generateContent = async (req, res) => {
  try {
    const {prompt} = req.body;
    const content = await main(prompt + ' Generate a blog content for this topic in simple text format');
    res.json({ success: true, content });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};
