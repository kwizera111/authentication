const conn=require('../config/conn');
const bcrypt=require('bcrypt');
const path=require('path');
function registerUser(req,res){
    const {username,password}=req.body;
    const saltRounds=10;
    bcrypt.hash(password,saltRounds,(err,hashedPassword)=>{
        if(err) return res.status(500).json({message:'Error hashing password'});
const sql='INSERT INTO users (user_name,user_password) VALUES (?,?)';
        conn.query(sql,[username,hashedPassword],(err,result)=>{
            if(err) return res.send("database error: "+err.message);
           res.sendFile(path.join(__dirname,'../views/login.html'));
            
        });
        });
    
}
function loginUser(req,res){
    res.sendFile(path.join(__dirname,'../views/dashboad.html'));
}
function dashboard(req,res){
    if(!req.isAuthenticated()){
        // res.flash('error','you must login first');
        return res.redirect('/login');
    }
    res.sendFile(path.join(__dirname,'../views/dashboad.html'));
}
module.exports={registerUser, dashboard,loginUser};