const express= require('express');
const cookieParser= require('cookie-parser');
const app= express();
const PORT=3000;

app.use((req, res, next)=>{
    console.log("request recieved");
    next();
})
app.use(cookieParser());

const userController= (req, res)=>{
    res.json({
        "name": "John Doe",
        "role": "student"
    });
}

app.get("/",(req, res)=>{
    res.json({
        "success": true,
        "message": "Welcome to Express Server"
    })
})
app.get("/user", userController)

app.get("/login", (req, res)=>{
    res.cookie('user', 'john');
    res.send('Cookie "user" has been set to "john"!');
})



app.listen(PORT, () => {
    console.log(`Server is running on ${PORT}`);
});