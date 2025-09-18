const {Router} = require('express');
const routes = Router();
const {user_register,user_login,user_logout,authMiddle} = require('../controller/auth_controller');

routes.post('/register',user_register);
routes.post('/login',user_login);
routes.post('/logout',user_logout);
routes.get('/authcheck',authMiddle,(req,res)=>{
    console.log(req.user,"users")
    const user = req.user;
    res.status(200).json({
        success:true,
        message:'Authendicated user!',
        user,
    });
});

module.exports = routes