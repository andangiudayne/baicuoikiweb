const express = require("express");
const User = require("../db/userModel");
const router = express.Router();
const mongoose = require("mongoose");

router.post("/", async (request, response) => {
  try {
    const { login_name, password, first_name, last_name, location, description, occupation } = request.body;

    if (!login_name || !password || !first_name || !last_name) {
      return response.status(400).send("Thiếu thông tin bắt buộc (Tên đăng nhập, mật khẩu, họ, tên)");
    }

    const existingUser = await User.findOne({ login_name: login_name.trim() });
    if (existingUser) {
      return response.status(400).send("Tên đăng nhập này đã tồn tại, vui lòng chọn tên khác!");
    }

    const newUser = new User({
      login_name: login_name.trim(),
      password: password, 
      first_name: first_name.trim(),
      last_name: last_name.trim(),
      location: location ? location.trim() : "",
      description: description ? description.trim() : "",
      occupation: occupation ? occupation.trim() : ""
    });

    await newUser.save();

    return response.status(200).json({
      _id: newUser._id,
      login_name: newUser.login_name
    });

  } catch (error) {
    console.error("Lỗi khi xử lý đăng ký tài khoản:", error);
    return response.status(400).send("Lỗi hệ thống khi tạo người dùng mới");
  }
});

router.get("/list", async (request, response) => {
  try{
    const users = await User.find({}).select("_id first_name last_name");
    response.status(200).json(users)
  }catch(error){
    console.error("Lỗi khi lấy danh sách:", error);
    response.status(500).json({message: "Lỗi server"});
  }
});
router.get("/:id", async (req,res) =>{
    try{
        const userId = req.params.id;
        if(!mongoose.Types.ObjectId.isValid(userId)){
            return res.status(400).json({message: "ID nguoi dung khong hop le"});
        }

        const user = await User.findById(userId).select("_id first_name last_name location description occupation");

        if(!user){
            return res.status(400).json({message: "Khong tim thay nguoi dung"});
        }

        res.status(200).json(user);
    }catch(error){
        console.error("Loi lay chi tiet:", error);
        res.status(500).json({message: "Loi server"});
    }
})

module.exports = router;