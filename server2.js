const express = require("express");
const fs=require('fs').promises;
const db=require('./modules/fileHandler')
const app=express();
const PORT=4000;
app.set('view engine' ,'ejs');