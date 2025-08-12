const Track=require('../models/track')
async function creatTrack(req,res) {
     try{
        
        const createdTrack= await Track.create(req.body)
        //201 for created cheack in(http cat) 
        res.status(201).json(creatTrack)
    }catch(err){
        console.log(err)
        res.status(500).json({error:err.message});
        
    }
    
}
async function trackIndex(req,rse){
    try{
        const allTrack = await Track.find()
        if(allTrack.length){
            rse.status(200).json(allTrack)
        }else{
            rse.status(204) 
        }
        
    }catch(err){
        console.log(err)
    }
}

async function showTrack(req,res){
    try{
        const track =await Track.findById(req.params.id)
        if(track){
            res.status(200).json(track)
        }else{
            res.sendStatus(404)
        }
        
    }catch(err){
        res.status(500).json({error: err.message})
    }
}
async function deletTrack(req,res){
    try{
        const deletedtrack =await Track.findByIdAndDelete(req.params.id)
        if(deletedtrack){
            res.status(200).json(deletedtrack)
        }else{
            res.sendStatus(404)
        }
        
    }catch(err){
        res.status(500).json({error: err.message})
    }
}
async function updateTrack(req,res){
    try{
        const updatedtrack =await Track.findByIdAndDelete(req.params.id)
        if(updatedtrack){
            res.status(200).json(updatedtrack)
        }else{
            res.sendStatus(404)
        }
        
    }catch(err){
        res.status(500).json({error: err.message})
    }
}

module.exports={
creatTrack,
trackIndex,
showTrack,
deletTrack,
updateTrack
}