const fs = require('fs').promises;
const path = require('path');
const filePath = path.join(__dirname, '../employees.json'); 

async function read(){
    try{
        const data=await fs.readFile(filePath, 'utf-8');
        return JSON.parse(data);
    }catch (err){
        console.error("Read error" , err);
        return[];
    }
}


async function write(){
    try{
        const data=await fs.writeFileFile(filePath, 'utf-8');
        return JSON.parse(data);
    }catch (err){
        console.error("Read error" , err);
        return[];
    }
}
modules.export(read , write);
