const mysql=require('mysql2');
const conn=mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'edison',
    database:'login_db'
});

conn.connect((err)=>{
    if(err){
    console.log('Connection Failed!'+err.message);
    }
    else{
        console.log('database connected!');
    }
});
module.exports=conn;