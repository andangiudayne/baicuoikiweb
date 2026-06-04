import React, {useState, useEffect } from "react";
import {Typography, Button, Divider, Paper} from "@mui/material";

import "./styles.css";
import {useParams, Link} from "react-router-dom";
import models from "../../modelData/models";
import axios from "axios";
import fetchModel from "../../lib/fetchModelData";
function UserDetail() {
    const {userId} = useParams();
    const [user,setUser] = useState(null);
    useEffect(() =>{
      fetchModel(`/user/${userId}`).then((data) =>{
        setUser(data);
      })
      .catch((error) =>{
        console.error("Lỗi tải chi tiết người dùng: ", error);
      });
    },[userId]);

    if(!user){
      return <Typography variant="h6"> Người dùng không tồn tại</Typography>
    }
    return (
       <Paper elevation={3} sx={{ padding:'20px' , margin:'20px'}}>
        <Typography variant="h4" gutterBottom>
          {user.first_name} {user.last_name}
        </Typography>
        <Typography variant="h4" gutterBottom>
          <strong>Location: </strong>{user.location}
        </Typography>
        <Typography variant="h4" gutterBottom>
          <strong>Description: </strong>{user.description}
        </Typography>
        <Typography variant="h4" gutterBottom>
          <strong>Occupation: </strong>{user.occupation}
        </Typography>
        <Button
          variant="contained"
          color="primary"
          component={Link}
          to={`/photos/${user._id}`}
          sx={{ marginTop: '10px' }}>
            Ảnh
        </Button>
       </Paper>
    );
}

export default UserDetail;
