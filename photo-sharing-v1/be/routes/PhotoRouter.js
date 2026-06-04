const express = require("express");
const Photo = require("../db/photoModel");
const router = express.Router();
const mongoose = require("mongoose");
const User = require("../db/userModel");

const multer = require("multer");
const path = require("path");
const fs = require("fs"); // Thêm thư viện quản lý file

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const uploadDir = path.join(__dirname, "../images");
    
  
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    
    
    cb(null, uploadDir); 
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ storage: storage });


router.get("/:id", async (request, response) => {
  try {
    const userId = request.params.id;

    if (!mongoose.Types.ObjectId.isValid(userId)) {
        return response.status(400).json({ message: "ID người dùng không hợp lệ" });
    }

    const photos = await Photo.find({ user_id: userId }).lean();

    if (!photos || photos.length === 0) {
        return response.status(200).json([]);
    }

    for (let photo of photos) {
        if (photo.comments) {
            for (let comment of photo.comments) {
                const commentUser = await User.findById(comment.user_id).select("_id first_name last_name").lean();

                if (commentUser) {
                    comment.user = commentUser;
                }
                delete comment.user_id;
            }
        }
    }
    return response.status(200).json(photos);
  } catch (error) {
    console.error("Loi ko tim thay anh va binh luan:", error);
    return response.status(500).json({ message: "Loi Server" });
  }
});

router.get("/", async (request, response) => {
  return response.status(200).json([]);
});


router.post("/new", upload.single("uploadedphoto"), async (req, res) => {
  try {
    if (!req.session || !req.session.user_id) {
      return res.status(401).json({ message: "Vui lòng đăng nhập để thực hiện hành động này" });
    }

    if (!req.file) {
      return res.status(400).json({ message: "Vui lòng chọn một file ảnh hợp lệ để tải lên" });
    }

    const newPhoto = new Photo({
      file_name: req.file.filename, 
      date_time: new Date(),        
      user_id: req.session.user_id, 
      comments: []                
    });

    await newPhoto.save();
    return res.status(200).json(newPhoto);

  } catch (error) {
    console.error("Lỗi khi tải ảnh lên tại backend:", error);
    return res.status(500).json({ message: "Lỗi hệ thống không thể tải ảnh lên" });
  }
});

module.exports = router;