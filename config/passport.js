const localStrategy = require('passport-local').Strategy;
const bcrypt = require('bcrypt');
const db = require('./conn');
const passport = require('passport');
function passportConfig(passport){
    passport.use(
        new localStrategy(function(username,password,done){
            const sql = 'SELECT * FROM users WHERE user_name = ?';
            db.query(sql,[username],(err,result)=>{
                if(err)
                    return done("failed to find user"+err.message);
                if(result.length===0)
                    return done(null,false,{message:'Incorrect username'});

                
                    const user = result[0];
                    bcrypt.compare(password,user.user_password,(err,isMatch)=>{
                        if(err)return done(err);
                    if(!isMatch){

                     return done(null,false ,{message:'Incorrect password'});
                    }
                    return done(null,user);
                    }
                    );
            });
        }) 
    );
}
passport.serializeUser(function(user,done){
    done(null,user.user_id);
});
passport.deserializeUser(function(id,done){
    const sql = 'SELECT * FROM users WHERE user_id = ?';
    db.query(sql,[id],(err,result)=>{
        if(err)return done(err);
        return done(null,result[0]);
    });
})
module.exports = passportConfig;                       


                        
    