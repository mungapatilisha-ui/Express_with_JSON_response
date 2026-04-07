const express = require ('express');
const app = express();
const jwt = require("jsonwebtoken");
require("dotenv").config();

const SECRET_KEY = "your_secret_key";

app.use(express.json());
app.use(express.urlencoded({extended: true}));


const Employee_Data = [];
let idCounter = 1;

function authenticateToken(req, res, next) {
    const authHeader = req.headers["authorization"];
    const token = authHeader && authHeader.split(" ")[1];
  
    if (!token) return res.status(401).json({ message: "Token missing" });
  
    jwt.verify(token, SECRET_KEY, (err, user) => {
      if (err) return res.status(403).json({ message: "Invalid token" });
  
      req.user = user; 
      next(); 
    });
  }

app.post('/create_employee', authenticateToken, (req,res)=>{
    const {Employee_name,Employee_dob,Employee_address,Employee_qualification,Employee_salary,Employee_joining_date} = req.body;

    if(!Employee_name || !Employee_dob || !Employee_address || !Employee_qualification || !Employee_salary || !Employee_joining_date) {
        return res.status(400).json({
            message: "ALL fields required"
        });
    }

    const newEmp = {
        id: idCounter++,
        Employee_name,
        Employee_dob,
        Employee_address,
        Employee_qualification,
        Employee_salary,
        Employee_joining_date
    };

    Employee_Data.push(newEmp);

    res.status(200).json({
        message: "Employee created successfully",
        data: newEmp
    });
});

app.get('/list_employee_info', authenticateToken, (req,res) => {
    res.json({
        message: "Employee List",
        data: Employee_Data
    });
});


app.post("/login", (req, res) => {
    const { username, password } = req.body;
  
    const validUsername = "Dia";
    const validPassword = "1234";
  
    if (username === validUsername && password === validPassword) {

      const user = {
        username: username,
      };
  
      const token = jwt.sign(user, SECRET_KEY, {
        expiresIn: "1h",
      });
  
      
      return res.json({
        message: "Login Successful",
        token: token,
      });
  
    } else {
      return res.status(401).json({
        message: "Invalid Username or Password",
      });
    }
  });
  

app.listen(3000,()=>{
    console.log("Server is running on port 3000")
});

