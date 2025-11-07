import mongoose from "mongoose";

const commentSchema = mongoose.Schema({
    blog: {type: mongoose.Schema.Types.ObjectId, ref: 'blog', required: true},
    name: {type: String, required: true},   //so it'll store the name of the user in the comment
    content: {type: String, required: true},
    isApproved: {type: Boolean, default: false},
}, {
    timestamps: true
})

const Comment = mongoose.model('comment', commentSchema)

export default Comment;