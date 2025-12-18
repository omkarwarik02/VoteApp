const Poll = require("../models/poll");
async function createPoll(question,options,id){
    if(!question || !options || options.length < 2){
        throw Error("Question and at least 2 options are required")
    }

    const formattedOptions = options.map(opt=>({
        text:opt
    }));
    const poll = await Poll.create({
        question,
        options:formattedOptions,
        createdBy:id
    });
    return poll;
}

//get polls
async function getAllPolls() {
  const polls = await Poll.find().sort({ createdAt: -1 });
  return polls;
}

//Vote 
async function voteOnPolls(pollId, optionId,userId){
    const poll = await Poll.findById(pollId);
    if(!poll){
        throw new Error("No poll found")
    }
    if(!poll.isActive){
        throw new Error("There is no active poll");
    }
    const alreadVoted = poll.voters.includes(userId);
    if(alreadVoted){
        throw new Error("You already voted");
    }
    const option  = poll.options.id(optionId);
    if(!optionId){
        throw new Error("Option not found")
    }
    //Increment vote
    option.votes += 1;
    
    poll.voters.push(userId);
    //save poll
    await poll.save();
    return poll;
}

module.exports = {
    createPoll,
    getAllPolls,
    voteOnPolls
}