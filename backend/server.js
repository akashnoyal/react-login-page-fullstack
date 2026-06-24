const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Mock User
const user = {
    email: "admin@gmail.com",
    password: "123456"
};

app.post("/login", function (req, res) {
    const { email, password } = req.body;

    if (
        email === user.email &&
        password === user.password
    ) {
        return res.status(200).json({
            success: true,
            message: "Login Successful"
        });
    }

    return res.status(401).json({
        success: false,
        message: "Invalid Email or Password"
    });
});

app.listen(3000, () => {
    console.log("Server running on port 3000...");
});