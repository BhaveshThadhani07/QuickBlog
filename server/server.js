// this 'll be the main file of our server
// here we'll create the basic express server

import express from "express";
//so we can use the environment variables in our backend project
import 'dotenv/config'
// to connect the backend with any frontend url
import cors from "cors";
import connectDB from "./configs/db.js";
import adminRouter from "./routes/adminRoutes.js";
import blogRouter from "./routes/blogRoutes.js";


const app = express();
await connectDB();

// Middlewares
app.use(cors());
// This middleware is used to parse incoming requests with JSON payloads into an object which can be accessed through req.body
app.use(express.json());

// Routes
app.get('/', (req, res) => {
    res.send('API is working');
})
app.use('/api/admin', adminRouter)
app.use('/api/blog', blogRouter)
// we've created an API endpoint using which user can upload the new blogpost and the img. 'll be uploaded on mediakit, we'll get the optimized img. url that we'll display on webpage

const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})

export default app