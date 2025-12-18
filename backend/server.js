const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });


const connectDB = require("./config/Db");

const app =require("./app");


const PORT = process.env.PORT || 5000;




(async()=>{
    try{
        await connectDB();
        console.log("Mongo Db ready");
        app.listen(PORT,()=>{
            console.log("Server Running on port 5000");
        })
    }catch (error){
        console.error("Startup Error", error.message);
        process.exit(1);
    }
})()