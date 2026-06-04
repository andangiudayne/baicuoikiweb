import React, {useState} from "react";
import {Box, Paper, Grid, Button, Typography, TextField} from "@mui/material";
import fetchModel from "../../lib/fetchModelData";

function LoginRegister({onLoginSuccess}){
    const [register, setRegister] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const [loginName, setLoginName] = useState("");
    const [loginPassword, setLoginPassword] = useState("");
    
    const [regForm, setRegForm] = useState({
        login_name: "",
        password: "",
        confirm_password:"",
        first_name:"",
        last_name:"",
        location:"",
        description:"",
        occupation:""
    })

    const handleLogin = (e) => {
        e.preventDefault();
        setError(" ");
        
        fetchModel("/admin/login",{
            method:"POST",
            headers: { "Content-Type":"application/json"},
            body: JSON.stringify({login_name : loginName, password : loginPassword})
        })
        .then((loggedInUser) =>{
            onLoginSuccess(loggedInUser);
        })
        .catch((err) =>{
            setError(err.message || "Dang nhap that bai vui long thu lai")
        });
    };

    const handleRegister = (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");

        if(!regForm.login_name || !regForm.password || !regForm.first_name || !regForm.last_name){
            setError("Vui long dien day du cac thong tin");
            return;
        }
        if(regForm.confirm_password !== regForm.password){
            setError("Mat khau xac nhan khong khop");
            return;
        }

        fetchModel("/user",{
            method:"POST",
            headers: { "Content-Type":"application/json"},
            body: JSON.stringify(regForm)
        })
        .then(() =>{
            setSuccess("Dang ky tk thanh cong quay lai va dang nhap.");

            setRegForm({
                login_name: "",
                password: "",
                confirm_password: "",
                first_name: "",
                last_name: "",
                location: "",
                description: "",
                occupation: ""
            });
            setRegister(false);
        })
        .catch((err) =>{
            setError(err.message || "Dang ky that bai");
        });
    };
    const handleInputChange = (e) =>{
        setRegForm({ ...regForm, [e.target.name] : e.target.value});
    };
    return(
        <Box sx = {{display : "flex", justifyContent: "center", marginTop : "50px"}}>
            <Paper elevation={3} sx={{padding: "30px", width: "100%", maxWidth: register ? "600px" : "400px" }}>
                <Typography variant="h5" align="center" gutterBottom sx={{fontWeight :"bold"}}>
                    {register? "Dang ky tai khoan" : "Dang nhap tai khoan"}
                </Typography>

                {error && <Typography color ="error" sx={{margiBottom: "15px"}} align="center">{error}</Typography>}
                {success && <Typography color = "primary" sx={{margiBottom: "15px"}} align="center">{success}</Typography>}

                {!register ?(
                    <form onSubmit={handleLogin}>
                        <TextField
                            label="Ten dang nhap"
                            fullWidth
                            required
                            margin="normal"
                            value={loginName}
                            onChange={(e) => setLoginName(e.target.value)}/>
                        <TextField
                            label="Nhap mat khau"
                            type="password"
                            fullWidth
                            required
                            margin="normal"
                            value={loginPassword}
                            onChange={(e) => setLoginPassword(e.target.value)}/>
                        <Button type="submit" variant="contained" color="primary" fullWidth sx={{ marginTop: "20px", padding: "10px" }}>
                            Đăng nhập
                        </Button>
                    </form>
                ) :(
                    <form onSubmit={handleRegister}>
                        <Grid container spacing={2}>
                            <Grid item xs={12} sm={6}>
                                <TextField label="Tên đăng nhập *" name="login_name" fullWidth required value={regForm.login_name} onChange={handleInputChange} />
                            </Grid>
                            <Grid item xs={12} sm={6}>
                                <TextField label="Mật khẩu *" type="password" name="password" fullWidth required value={regForm.password} onChange={handleInputChange} />
                            </Grid>
                            <Grid item xs={12}>
                                <TextField label="Xác nhận mật khẩu *" type="password" name="confirm_password" fullWidth required value={regForm.confirm_password} onChange={handleInputChange} />
                            </Grid>
                            <Grid item xs={12} sm={6}>
                                <TextField label="Tên (First Name) *" name="first_name" fullWidth required value={regForm.first_name} onChange={handleInputChange} />
                            </Grid>
                            <Grid item xs={12} sm={6}>
                                <TextField label="Họ (Last Name) *" name="last_name" fullWidth required value={regForm.last_name} onChange={handleInputChange} />
                            </Grid>
                            <Grid item xs={12}>
                                <TextField label="Địa điểm (Location)" name="location" fullWidth value={regForm.location} onChange={handleInputChange} />
                            </Grid>
                            <Grid item xs={12}>
                                <TextField label="Nghề nghiệp (Occupation)" name="occupation" fullWidth value={regForm.occupation} onChange={handleInputChange} />
                            </Grid>
                            <Grid item xs={12}>
                                <TextField label="Mô tả bản thân (Description)" name="description" fullWidth multiline rows={2} value={regForm.description} onChange={handleInputChange} />
                            </Grid>
                            </Grid>
                            <Button type="submit" variant="contained" color="success" fullWidth sx={{ marginTop: "20px", padding: "10px" }}>
                                Register Me
                            </Button>
                    </form>
                )}
                        <Box sx={{ marginTop: "20px", textAlign: "center" }}>
                            <Button onClick={() => { setRegister(!register); setError(""); setSuccess(""); }} color="secondary">
                                {register ? "Đã có tài khoản? Đăng nhập ngay" : "Chưa có tài khoản? Đăng ký tại đây"}
                            </Button>
                        </Box>
            </Paper>
        </Box>
    )
}

export default LoginRegister;