# This file is for taking the notes

in main.jsx import the BrowserRouter component and add the App component inside it

in components folder we create new components & in pages folder we create new pages

Home.jsx for home page
Blog.jsx for blog page

after creating pages, we'll create the routing in div in App.jsx

now we'll create navbar

we have to use useNavigate hook from react-router-dom to navigate using nav-links

use this to navigate ->
const navigate = useNavigate()
onClick={()=>navigate("/")} //add this in the tag like logo

---

now we'll create Header.jsx

now we'll create BlogList.jsx

now we'll create BlogCard.jsx

after completing the home page adding footer also, we'll now create the blog page

---

we'll focus on the Blog page now

first we 'll display the data using the blog id

using the blog_data from assets.js file we'll get the individual id for each blog
we'll get the id from the url

we've completed the blog details page & now we'll create the admin dashboard

---

first the login option
second the dashboard page where admin can see the total blogs, comments, drafts
third admin can upload a new blogpost
fourth all blog lists
fifth comments list - where admin can see, delete, update the comments

--- 

we have created the main default page
and also the listBlog page

after creating the comments page

now we'll create the Add blogs page
we have to add a package 'quill' in AddBlog.jsx to format the text

we've completed the frontend & now we have to create the backend to display the blogs, comments, ...

create a new folder of 'server' in the root

after creating the backend server file server.js, we 'll connect the mongodb database
after creating the cluster, we'll create a separate func. using which we'll connect the project using mongodb database

in the controllers folder we'll create all the controller files that contains the controller function of the API
we'll create a models folder where we'll create the mongodb models to store the data in the mongodb database
we'll create a new folder routes where we create the routes
in the middleware folder we'll store middlewares that are functions that'll get executed before executing the controller func.s 

---

now we'll create the functionality for the admin login
for admin login we have to store the email id and password for the admin in the .env file

we've created a controller func. adminController.js using that we allow the users to login in the admin dashboard, now we have to create an api using that controller func.

we'll create a new route adminRoutes.js

we have to test the api adminRoutes.js in postman

after getting the token we'll authenticate the users and allow them to access the admin dashboard

now we've to create an api to store the blog data in the mongodb db
** To store any data in the mongodb db we've to create the MODELS

---

we've built an schema in Blog.js to store the blog data in the mongodb db
& now we've to create the controller func. using that we'll store the blog data in the mongodb db

in the blogController.js we've to get the title, subtitle, etc. for the blog and also the image (url) for which we've to store the img. in the cloud storage using imagekit.io

to initialize the the things of imagekit we've to create a new file imagekit.js in configs folder

we've created the controller func. and now we'll create an api endpoint using the controller function

we'll create a new file blogRoutes.js in routes folder

after creating the blogRoutes.js we've to add in in our main file server.js

---

after creating a new api to add a new blog now we'll create the api to get the list of blogs

first we'll create the controller func.
we'll create the func. in blogController.js file only

1. CREATE CONTROLLER FUNC.S     - blogController.js
2. CREATE API ENDPOINT (for the func.s) - blogRoutes.js
3. TEST THE API ENDPOINTS (using postman)

create DB model in models folder

---

now we've to create APIs using that we can add new comments in the blog post
we'll create it in the blogController.js file

we've to create a new model for Comment.js in models folder

---

5:27:47 - After completing the backend of our application we'll now create the frontend of our application

Now we'll connect the backend with our frontend so we can create a fully functional blog application
