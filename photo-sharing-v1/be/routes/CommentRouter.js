const express = require('express');
const router = express.Router();
const Photo = require('../db/photoModel');

router.post('/commentsOfPhoto/:photo_id', async (req,res) =>{
    const photoId = req.params.photo_id;
    const { comment } = req.body;

    const userId = req.session.user_id;

    if(!userId){
        return res.status(401).json({message:"Vui lòng đăng nhập để bình luận"});
    }

    if(!comment || comment.trim().length === 0){
        return res.status(400).json({ message: "Bình luận không được để trống" });
    }

    try{
        const photo = await Photo.findById(photoId);
        if(!photo){
            return res.status(404).json({ message: "Không tìm thấy ảnh hợp lệ" });
        }

        const newComment = {
            comment: comment.trim(),
            data_time: new Date(),
            user_id : userId
        };

        photo.comments.push(newComment);
        await photo.save();

        res.status(200).json(newComment);
    }catch (error) {
    res.status(400).json({ message: "Lỗi thêm bình luận", error: error.message });
  }
})
module.exports = router;