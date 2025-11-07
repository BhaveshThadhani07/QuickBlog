import {createContext, useContext, useEffect, useState} from "react";
import axios from "axios";
import {useNavigate} from "react-router-dom"
import {toast} from "react-hot-toast";

// using this file we can save the global state in diff. components

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL

const AppContext = createContext();

export const AppProvider = ({children}) => {

    const navigate = useNavigate();

    const [token, setToken] = useState(null)
    const [blogs, setBlogs] = useState([])  // we'll store the data in the blogs state
    const [input, setInput] = useState("")

    console.log('Blogs data in AppContext:', blogs);

    const fetchBlogs = async () => {
        try {
            const {data} = await axios.get("/api/blog/all");
            console.log('Blog data from API:', data); // Debug log
            if (data.success) {
                setBlogs(data.blogs);
                console.log('Blogs after setting state:', data.blogs); // Debug log
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            console.error('Error fetching blogs:', error);
            toast.error(error.message);
        }
    }

    // add the functionality for user authentication
    // whenever we load the webpage, it'll check for the token available in the browser local storage


    useEffect(() => {
        fetchBlogs()
        const token = localStorage.getItem('token')
        if (token) {
            setToken(token)
            axios.defaults.headers.common['Authorization'] = `${token}`
        }
    }, [])


    const value = {
        axios,
        navigate,
        token,
        setToken,
        blogs,
        setBlogs,
        input,
        setInput,
    }

    return (
        <AppContext.Provider value={value}>
            {children}
        </AppContext.Provider>
    );
};

export const useAppContext = () => {
    return useContext(AppContext);
};

// now we've to create a func. using which we get the blog data from the database

