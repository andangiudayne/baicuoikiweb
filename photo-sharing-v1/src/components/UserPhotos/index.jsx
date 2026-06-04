import React, { useState, useEffect, useCallback } from "react";
import { Box, Typography, Card, CardMedia, CardContent, Divider, TextField, Button } from "@mui/material";
import { useParams } from "react-router-dom";
import fetchModel from "../../lib/fetchModelData";

function UserPhotos() {
  const { userId } = useParams();
  const [photos, setPhotos] = useState([]);
  

  const [commentInputs, setCommentInputs] = useState({}); 

  const loadPhotosData = useCallback(() => {
    fetchModel(`/photosOfUser/${userId}`)
      .then((data) => {
        setPhotos(data);
      })
      .catch((err) => console.error("Lỗi tải ảnh:", err));
  }, [userId]);

  useEffect(() => {
    loadPhotosData();
  }, [loadPhotosData]);

  const handleSendComment = (photoId) => {
    const text = commentInputs[photoId];
    if (!text || text.trim() === "") return;

    fetchModel(`/photosOfUser/commentsOfPhoto/${photoId}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ comment: text })
    })
      .then(() => {
        setCommentInputs({ ...commentInputs, [photoId]: "" });
        loadPhotosData(); 
      })
      .catch((err) => {
        alert("Lỗi khi thêm bình luận: " + err.message);
      });
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: "30px", padding: "10px" }}>
      {photos.length === 0 ? (
        <Typography variant="body1" align="center" color="textSecondary">Người dùng này chưa đăng bức ảnh nào.</Typography>
      ) : (
        photos.map((photo) => (
          <Card key={photo._id} elevation={3}>
            <CardMedia
              component="img"
              image={`http://localhost:8081/images/${photo.file_name}`}
              alt="User shared content"
              sx={{ maxHeight: "500px", objectFit: "contain", backgroundColor: "#fafafa" }}
            />
            
            <CardContent>
              <Typography variant="caption" color="textSecondary">
                Ngày đăng: {new Date(photo.date_time).toLocaleString()}
              </Typography>
              <Divider sx={{ my: 1.5 }} />

              <Typography variant="subtitle2" sx={{ fontWeight: "bold", mb: 1, color: "#1976d2" }}>
                Bình luận:
              </Typography>
              
              {photo.comments && photo.comments.length > 0 ? (
                photo.comments.map((c) => (
                  <Box key={c._id} sx={{ mb: 1.5, pl: 1.5, borderLeft: "3px solid #1976d2" }}>
                    <Typography variant="body2" sx={{ fontWeight: "bold" }}>
                      {c.user ? `${c.user.first_name} ${c.user.last_name}` : "Người dùng"}:
                    </Typography>
                    <Typography variant="body2" color="textPrimary" sx={{ my: 0.5 }}>
                      {c.comment}
                    </Typography>
                    <Typography variant="caption" color="textSecondary" sx={{ fontSize: "10px" }}>
                      {new Date(c.date_time).toLocaleString()}
                    </Typography>
                  </Box>
                ))
              ) : (
                <Typography variant="body2" color="textSecondary" sx={{ fontStyle: "italic", mb: 2 }}>
                  Chưa có bình luận nào. Hãy là người đầu tiên bình luận!
                </Typography>
              )}

              <Box sx={{ display: "flex", gap: "10px", mt: 3, alignItems: "center" }}>
                <TextField
                  label="Viết bình luận công khai..."
                  variant="outlined"
                  size="small"
                  fullWidth
                  value={commentInputs[photo._id] || ""}
                  onChange={(e) => setCommentInputs({ ...commentInputs, [photo._id]: e.target.value })}
                />
                <Button 
                  variant="contained" 
                  color="primary"
                  onClick={() => handleSendComment(photo._id)}
                >
                  Gửi
                </Button>
              </Box>

            </CardContent>
          </Card>
        ))
      )}
    </Box>
  );
}

export default UserPhotos;