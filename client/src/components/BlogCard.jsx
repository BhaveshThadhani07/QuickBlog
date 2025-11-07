import React from "react";
import { useNavigate } from "react-router-dom";
import { blog_data } from "../assets/assets";

//here we are destructring the blog data
const BlogCard = ({ blog }) => {
  if (!blog) return <div></div>;

  const { title, description, category, image, _id } = blog;
  const navigate = useNavigate();

  // Handle both direct image string and nested image object
  const imageUrl = typeof image === "object" ? image.url : image;

  // console.log("Blog data in BlogCard:", { blog, Image, title });
  // console.log("Image URL:", blog.Image);

  return (
    <div
      onClick={() => navigate(`/blog/${_id}`)}
      className="w-full h-full flex flex-col rounded-lg overflow-hidden shadow hover:scale-102 hover:shadow-primary/25 duration-300 cursor-pointer bg-white"
    >
      <div className="w-full h-48 overflow-hidden bg-gray-100">
        <img
          src={blog.Image}
          alt={title}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.style.display = "none";
            e.target.parentElement.classList.add(
              "bg-gray-100",
              "flex",
              "items-center",
              "justify-center"
            );
          }}
        />
      </div>
      <div className="p-4 flex-1 flex flex-col">
        <span className="inline-block px-3 py-1 bg-primary/20 rounded-full text-primary text-xs w-fit mb-3">
          {category}
        </span>
        <h5 className="mb-2 font-medium text-gray-900">{title}</h5>
        <p
          className="text-xs text-gray-600 flex-1"
          dangerouslySetInnerHTML={{ __html: description.slice(0, 150) }}
        ></p>
      </div>
    </div>
  );
};

export default BlogCard;
