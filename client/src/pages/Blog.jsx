import React, { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import { assets, blog_data, comments_data } from "../assets/assets";
import Navbar from "../components/Navbar";
import Moment from "moment";
import Footer from "../components/Footer";
import Loader from "../components/Loader";
import { useAppContext } from "../context/AppContext";
import toast from "react-hot-toast";

// here we have to display the blog data from the DB


const Blog = () => {
  const { id } = useParams();

  const {axios} = useAppContext()

  // since we have the id, now we have to get all the blog data
  // from that all blog data we'll get the individual blog & store it in the state variable

  //let's create the state var
  const [data, setData] = useState(null); //by default the data will be null
  const [comments, setComments] = useState([]); //by default there'll be 0 comments

  const [name, setName] = useState('');
  const [content, setContent] = useState('');

  //blog_data is the array which contains all the blogs, from this we have to find the indiv. blog
  //item is the indiv. blog

  const fetchBlogData = async () => {
    try {
      const {data} = await axios.get(`/api/blog/${id}`)
      data.success ? setData(data.blog) : toast.error(data.message)
    } catch (error) {
      toast.error(error.message)
    }
  };

  const fetchComments = async () => {
    try {
      const {data} = await axios.post(`/api/blog/comments`, {blogId: id})
      if (data.success) {
        setComments(data.comments)
      } else{
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  };

  const addComment = async (e) => {
    e.preventDefault();
    try {
      const {data} = await axios.post(`/api/blog/add-comment`, {blog: id, name, content})
      if (data.success) {
        toast.success(data.message)
        setName('')
        setContent('')
      } else{
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  };

  //whenever the page gets loaded, it'll call the fetchBlogData function
  useEffect(() => {
    fetchBlogData();
    fetchComments();
  }, []);

  //if the data is available then only we'll return the div & if the data is not available then we'll show the loading
  return data ? (
    <div className="relative">
      <img
        src={assets.gradientBackground}
        alt=""
        className="absolute -top-50 -z-1 opacity-50"
      />
      <Navbar />

      {/* we have used moment.js library for parsing and showing the date */}
      {/* we have added the rich text css properties from index.css */}
      <div className="text-center mt-20 text-gray-600">
        <p className="text-primary py-4 font-medium">
          Published on {Moment(data.createdAt).format("MMMM Do YYYY")}
        </p>
        <h1 className="text-2xl sm:text-5xl font-semibold max-w-2xl mx-auto text-gray-800">
          {data.title}
        </h1>
        <h2 className="my-5 max-w-lg truncate mx-auto">{data.subTitle}</h2>
        <p className="inline-block py-1 px-4 rounded-full mb-6 border text-sm border-primary/35 bg-primary/5 font-medium text-primary">
          Michael Brown
        </p>
      </div>
      <div className="mx-5 max-w-5xl md:mx-auto my-10 mt-6">
        <img src={data.Image} alt="" className="rounded-3xl mb-5" />
        <div
          className="rich-text max-w-3xl mx-auto"
          dangerouslySetInnerHTML={{ __html: data.description }}
        ></div>

        {/* Comments Section */}
        <div className="mt-14 mb-10 max-w-3xl mx-auto">
          <p className="font-semibold mb-4">Comments ({comments.length})</p>{" "}
          {/*to show the no. of comments*/}
          <div className="flex flex-col gap-4">
            {comments.map((item, index) => (
              <div
                key={index}
                className="relative bg-primary/2 border border-primary/5 max-w-xl p-4 rounded text-gray-600"
              >
                <div className="flex items-center gap-2 mb-2">
                  <img src={assets.user_icon} alt="" className="w-6" />
                  <p className="font-medium">{item.name}</p>
                </div>
                <p className="text-sm max-w-md ml-8">{item.content}</p>
                <div className="absolute right-4 bottom-3 flex items-center gap-2 text-xs">
                  {Moment(item.createdAt).fromNow()}
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* Add Comment Section */}
        <div className="max-w-3xl mx-auto">
          <p className="font-semibold mb-4">Add your comment</p>

          <form onSubmit={addComment} className="flex flex-col items-start gap-4 max-w-lg">

            <input type="text" onChange={(e)=>setName(e.target.value)} value={name} placeholder="Name" required className="w-full p-2 border border-gray-300 rounded outline-none text-gray-600"/>

            <textarea onChange={(e)=>setContent(e.target.value)} value={content} placeholder="Comment" className="w-full p-2 border border-gray-300 rounded outline-none text-gray-600"></textarea>

            <button type="submit" className="bg-primary text-white rounded p-2 px-8 hover:scale-102 transition-all cursor-pointer">Submit</button>
          </form>
        </div>

        {/* Share Buttons */}
        <div className="my-24 max-w-3xl mx-auto">
          <p className="font-semibold my-4">Share this article on social media</p>
          <div className="flex">
            <img src={assets.facebook_icon} width={50} alt="" />
            <img src={assets.twitter_icon} width={50} alt="" />
            <img src={assets.googleplus_icon} width={50} alt="" />
          </div>
        </div>
      </div>
      <Footer />
    </div>
  ) : (
    <Loader/>
  );
};

export default Blog;
