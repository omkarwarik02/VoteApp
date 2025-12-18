const {createPoll, getAllPolls, voteOnPolls} = require("../services/pollService");

async function pollController(req,res){
try{
    const {question,options} = req.body;
    const poll = await createPoll(
        question,
        options,
        req.user.id
    )
    res.status(201).json({
        message:"poll created successfully",
        poll
    })
}catch(error){
res.status(400).json({
    message:error.message
})
}
}
async function getPollController(req,res){

    try{
        const polls = await getAllPolls();
        res.status(200).json(polls);
    }catch(error){
        res.status(500).json({message:error.message});
    }
}
async function voteController(req,res){
try{
const { pollId } = req.params;
const { optionId } = req.body;
const userId = req.user.id;

const updatePoll = await voteOnPolls(
    pollId,
    optionId,
    userId
);
res.status(200).json(updatePoll);
}catch (error){
    res.status(400).json({message: error.message});
}

}
module.exports={
    pollController,
    getPollController,
    voteController
}