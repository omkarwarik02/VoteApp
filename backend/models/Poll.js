const mongoose = require("mongoose");
const { validate } = require("./User");
const User = require("./User");

const optionSchema = new mongoose.Schema({
    text:{
        type:String,
        required:true,
        trim:true
    },
    votes:{
        type:Number,
        default:0
    }
})

const pollSchema = new mongoose.Schema({
    question:{
        type:String,
        required:true,
        trim:true
    },
    options:{
        type:[optionSchema],
        required:true,
    validate: function (options){
        return options.length >=2;
    }  
},
    createdBy:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    voters:[
        {
            type:mongoose.Schema.Types.ObjectId,
            ref:"User",
            required:true
        }
    ],
      isActive: { type: Boolean, default: true }
    
},
{timestamps:true}
);
module.exports = mongoose.model("Poll",pollSchema);