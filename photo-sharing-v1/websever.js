const express = require('express');
const cors = require('cors');
let models = require("./src/modelData/models.js");
if (models.default) {
    models = models.default;
}
const app = express();

app.use(cors());
app.get('/test/info', (req,res) =>{
    res.status(200).json(models.schemaInfo());
});

app.get('/user/list', (req,res) =>{
    res.status(200).json(models.userListModel());
})

app.get('/user/:id', (req,res) =>{
    const user = models.userModel(req.params.id);
    if (!user) return res.status(404).send("Not found");
    res.status(200).json(user);
});

app.get('/photosOfUser/:id', (req, res) => {
    const photos = models.photoOfUserModel(req.params.id);
    if (!photos || photos.length === 0) return res.status(404).send("Not found");
    res.status(200).json(photos);
});

app.listen(8081, () => {
    console.log("khoi dang thanh cong: http://localhost:8081");
});