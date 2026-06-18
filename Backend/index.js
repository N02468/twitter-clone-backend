import dns from 'dns';
dns.setServers(['1.1.1.1','8.8.8.8']);

// Importing the Express library and loading environment variables from a .env file
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import signupRoutes from "./routes/SignupRoutes.js"; // adjust path
import loginRoutes from "./routes/LoginRoutes.js"; // adjust path
import connectDB from "./db/db.js";

dotenv.config();
// Creating an instance of the Express application
const app = express();

// Middleware to enable CORS and parse JSON request bodies
app.use(cors(
  {
    origin: "http://localhost:5173", // Allow requests from this origin
    methods: ["GET", "POST", "PUT", "DELETE"], // Allow only GET and POST methods
    allowedHeaders: ["Content-Type", "Authorization"] // Allow these headers in requests

  }
));
app.use(express.json());
// Routes

// Connect DB
connectDB();

// Routes
app.use("/api/v1/signup", signupRoutes);
app.use("/api/v1/login", loginRoutes);

// Test route


app.get("/", (req, res) => {
  res.send(`
      <style>
      * {
        background-color: black;
        color: white;
      }
       
      body {
        font-family: 'Comic Neue', cursive;
        display: flex;
        justify-content: center;
        align-items: center;
        height: 100vh;
      }

      .container {
        display: flex;
        align-items: center;
        white-space: nowrap;
        overflow: hidden;
        border-right: 3px solid white;

        width: 0;
        animation: typing 4s steps(40, end) forwards;
      }

      h1 {
        font-size: 2.5rem;
        margin: 0;
      }

      img {
        width: 50px;
        height: 50px;
        margin-left: 10px;
      }

      @keyframes typing {
        from { width: 0 }
        to { width: 36.5% }
      }
    </style>

    <div class="container">
      <h1>Welcome to <span style="color:#1DA1F2;">Twitter</span> page.</h1>
      <img src="https://abs.twimg.com/icons/apple-touch-icon-192x192.png">
    </div>
  `);
});

app.get("/api/v1/signup", (req, res) => {
  res.send(`
    <style>
    * {
    background-color: black;
    color: white;
    }

    body {
    font-family: 'Comic Neue', cursive;
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100vh;
    }

    h1 {
    font-size: 2.5rem;
    white-space: nowrap;
    overflow: hidden;
    border-right: 3px solid white;

    /* Typing animation */
    width: 0;
    animation: typing 3s steps(30, end) forwards, blink 0.7s infinite;
    }

    /* Typing effect */
    @keyframes typing {
    from { width: 0 }
    to { width: 47.05% }
    }

    /* Cursor blink */
    @keyframes blink {
    50% { border-color: transparent }
    }
</style>
    <h1>please signup at your <span style="color: #1DA1F2;">twitter</span> account.</h1>`);
});

app.get("/api/v1/login", (req, res) => {
  res.send(`
    <style>
    * {
    background-color: black;
    color: white;
    }

    body {
    font-family: 'Comic Neue', cursive;
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100vh;
    }

    h1 {
    font-size: 2.5rem;
    white-space: nowrap;
    overflow: hidden;
    border-right: 3px solid white;

    /* Typing animation */
    width: 0;
    animation: typing 3s steps(30, end) forwards, blink 0.7s infinite;
    }

    /* Typing effect */
    @keyframes typing {
    from { width: 0 }
    to { width: 45.5% }
    }

    /* Cursor blink */
    @keyframes blink {
    50% { border-color: transparent }
    }
</style>
    <h1>please login at your <span style="color: #1DA1F2;">twitter</span> account.</h1>`);
});



app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port http://localhost:${process.env.PORT}`);
});
//we create a server using express and listen on port 4000. When we access the root URL ("/"), it sends a response with "Hello World!" styled with the Comic Neue font. Additionally, when we access the "/twitter" URL, it sends a response with "Welcome to twitter page".
