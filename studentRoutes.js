const express=require("express");
const app=express();
const router=express.Router();
const{getAllStudents} = require("../controllers/studentControll")
router.get('/',getAllStudents)
module.exports=router;