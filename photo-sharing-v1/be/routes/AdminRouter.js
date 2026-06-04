const express = require("express");
const User = require("../db/userModel");
const router = express.Router();

router.post("/login", async (req,res)=>{
    try{
        const {login_name, password} = req.body;

        if(!login_name || !password){
            return res.status(400).json({message:"Vui long nhap ten dang nhap va mat khau"});
        }

        const user = await User.findOne({login_name : login_name.trim()});

        if (!user) {
            return res.status(400).json({ message: "Tên đăng nhập không tồn tại" });
        }

        if (user.password !== password) {
            return res.status(400).json({ message: "Mật khẩu không chính xác" });
        }

        req.session.user_id = user._id;
        req.session.first_name = user.first_name;

        res.status(200).json({
            _id: user._id,
            first_name : user.first_name,
            last_name: user.last_name,
            login_name: user.login_name
        });
    }catch(error){
        console.error("Loi dang nhap:", error);
        res.status(500).json({message:"Loi he thong"});
    }
});
router.post("/logout", async (req,res)=>{
        if(!req.session.user_id){
            return res.status(400).json({message:"khong the dang xuat"});
        }
        res.clearCookie("connect.sid");
        res.status(200).json({message:"Dang xuat thanh cong"});
});

module.exports = router;