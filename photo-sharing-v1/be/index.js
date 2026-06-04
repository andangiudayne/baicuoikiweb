const express = require("express");
const app = express();
const cors = require("cors");
const path = require("path");
const dbConnect = require("./db/dbConnect");
const UserRouter = require("./routes/UserRouter");
const PhotoRouter = require("./routes/PhotoRouter");
const AdminRouter = require("./routes/AdminRouter");
const session = require("express-session");
const CommentRouter = require("./routes/CommentRouter");

dbConnect();

app.use(cors({
  origin: "http://localhost:3000",
  credentials: true
}))
app.use(express.json());
app.use(session({
  secret: "photo-app-secret-key",
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: false,
    maxAge: 2 * 60 * 60 * 1000
  }
}))

app.use("/admin", AdminRouter);

const authMiddleware = (req,res, next) =>{
  if (req.baseUrl === "/user" && req.path === "/" && req.method === "POST") {
    return next();
  }

  if(req.session && req.session.user_id){
    return next();
  }
  return res.status(401).json({message:"Vui long dang nhap"})
}
app.use("/images", express.static(path.join(__dirname, "images")));
app.use("/user", authMiddleware ,UserRouter);
app.use("/photosOfUser", authMiddleware ,PhotoRouter);
app.use("/photosOfUser", authMiddleware, CommentRouter);

app.get("/", (request, response) => {
  response.send({ message: "Hello from photo-sharing app API!" });
});

app.listen(8081, () => {
  console.log("server listening on port 8081");
});


