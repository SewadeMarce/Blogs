import { Router } from "express";



const apiRouter = Router();

apiRouter.get('/user',(req,res) =>{
    console.log('apiroute');
    res.json({world:'Hello world'})
    
})


export default apiRouter