import mongoose from "mongoose";
//using this mongoose we'll create the model

// we've to create a schema also where we define the list of items and properties that'll be added in the data

// in this one we'll add the obj. where we add the properties
const blogSchema = mongoose.Schema({
    title: {type: String, required: true},
    subTitle: {type: String},
    description: {type: String, required: true},
    category: {type: String, required: true},
    Image: {type: String, required: true},
    isPublished: {type: Boolean, required: true},
}, {
    timestamps: true
})

// we've created the schema and using this schema we'll create the model

const Blog = mongoose.model('blog', blogSchema)
// model name is 'blog' and we've added the schema which is blogSchema

export default Blog;