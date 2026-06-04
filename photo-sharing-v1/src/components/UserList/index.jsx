import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Divider,
  List,
  ListItem,
  ListItemText,
  Typography,
} from "@mui/material";
import {Link} from "react-router-dom";
import "./styles.css";
import models from "../../modelData/models";
import fetchModel from "../../lib/fetchModelData";

/**
 * Define UserList, a React component of Project 4.
 */
function UserList () {
  const[users,setUsers] = useState([]);
  useEffect(() =>{
    fetchModel("/user/list").then((data)=>{
      setUsers(data);
    })
    .catch((error) =>{
      console.error("Lỗi tải danh sách:", error);
    });
  },[])
    return (
     <div>
        <Typography variant="body1" sx={{ padding : '16px', fontWeight : 'bold'}}>
          danh sach nguoi dung
        </Typography>
        <List component="nav">
          {users.map((item) => (
            <React.Fragment key = {item._id}>
              <ListItem
                button
                component={Link}
                to={`/users/${item._id}`}>
                  <ListItemText primary={`${item.first_name} ${item.last_name}`} />
              </ListItem>
            </React.Fragment>
          ))}
        </List>
     </div>
    );
}

export default UserList;
