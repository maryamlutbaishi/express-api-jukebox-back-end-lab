const express=require('express')
const router = express.Router()
const trackController=require('../controllers/tracks')

router.post('/', trackController.creatTrack)
router.get('/',trackController.trackIndex)
router.get('/:id',trackController.showTrack)
router.delete('/:id',trackController.deletTrack)
router.put('/:id',trackController.updateTrack)

module.exports=router