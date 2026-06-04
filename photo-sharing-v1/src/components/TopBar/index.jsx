import React, { useRef } from "react"; 
import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import fetchModel from "../../lib/fetchModelData";
import { useNavigate } from "react-router-dom";

function TopBar({ currentUser, onLogout }) {
  const fileInputRef = useRef(null);
  const navigate = useNavigate();
  const handleLogoutClick = () => {
    fetchModel("/admin/logout", {
      method: "POST"
    })
      .then(() => {
        onLogout(); 
      })
      .catch((err) => {
        console.error("Lỗi khi đăng xuất:", err);
        onLogout(); 
      });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("uploadedphoto", file); 

    fetch("http://localhost:8081/photosOfUser/new", {
      method: "POST",
      credentials: "include", 
      body: formData
    })
      .then((res) => {
        if (!res.ok) throw new Error("Tải ảnh lên thất bại");
        return res.json();
      })
      .then(() => {
        alert("Tải ảnh lên thành công!");
        
        if (fileInputRef.current) fileInputRef.current.value = "";
        navigate(`/users/${currentUser._id}`);
        
      })
      .catch((err) => {
        alert("Lỗi khi tải ảnh: " + err.message);
      });
  };

  return (
    <AppBar position="static" color="primary">
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        
        <Typography variant="h6" component="div">
          Ứng dụng Chia sẻ Ảnh
        </Typography>

        <Box sx={{ display: "flex", alignItems: "center", gap: "20px" }}>
          {currentUser ? (
            <>
              <Typography variant="body1" sx={{ fontWeight: "500" }}>
                Hi {currentUser.first_name}
              </Typography>
              
              <input
                type="file"
                accept="image/*"
                style={{ display: "none" }}
                ref={fileInputRef}
                onChange={handleFileChange}
              />

              <Button
                variant="contained"
                color="success"
                size="small"
                onClick={() => fileInputRef.current && fileInputRef.current.click()}
              >
                Add Photo
              </Button>

              <Button 
                variant="contained" 
                color="error" 
                onClick={handleLogoutClick}
                size="small"
              >
                Logout
              </Button>
            </>
          ) : (
            <Typography variant="body1" sx={{ fontStyle: "italic", opacity: 0.8 }}>
              Please Login
            </Typography>
          )}
        </Box>

      </Toolbar>
    </AppBar>
  );
}

export default TopBar;