import './App.css';

import React, {useState} from "react";
import { Grid, Typography, Paper } from "@mui/material";
import { BrowserRouter as Router, Route, Routes, Navigate } from "react-router-dom";

import TopBar from "./components/TopBar";
import UserDetail from "./components/UserDetail";
import UserList from "./components/UserList";
import UserPhotos from "./components/UserPhotos";
import LoginRegister from "./components/LoginRegister";

const App = (props) => {
  const [currentUser, setCurrentUser] = useState(null);

  const handleLoginSuccess = (user) =>{
    setCurrentUser(user);
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  return (
      <Router>
        <div>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TopBar currentUser={currentUser} onLogout={handleLogout}/>
            </Grid>
            <div className="main-topbar-buffer" />
            <Grid item sm={3}>
              <Paper className="main-grid-item">
                {currentUser ? (<UserList />) : (
                  <Typography variant="body2" color="textSecondary" align="center" style={{ padding: "20px", marginTop: "10px" }} >
                    Đăng nhập để xem danh sách user
                  </Typography>
                )}

              </Paper>
            </Grid>
            <Grid item sm={9}>
              <Paper className="main-grid-item">
                <Routes>
                  { !currentUser ? (
                    <>
                      <Route path="/login-register" element={<LoginRegister onLoginSuccess={handleLoginSuccess}/>}/>
                      <Route path='*' element ={<Navigate to="/login-register" replace/>}/>
                    </>
                  ):(
                    <>
                  <Route
                      path="/users/:userId"
                      element = {<UserDetail />}
                  />
                  <Route
                      path="/photos/:userId"
                      element = {<UserPhotos />}
                  />
                  <Route path="*" element={<Navigate to={`/users/${currentUser._id}`} replace />} />

                  </>
                  ) }
                </Routes>
              </Paper>
            </Grid>
          </Grid>
        </div>
      </Router>
  );
}

export default App;
