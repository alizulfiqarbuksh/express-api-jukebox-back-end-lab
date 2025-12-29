const express = require('express');

const router = express.Router();

const Track = require('../models/track');


router.post('/', async (req, res) => {
  try {
    
    const track = await Track.create(req.body);
    res.status(201).json({track});

  } catch (error) {
    console.log(error);
    res.status(500).json({error: 'failed to create track'});
  }
});

router.get('/', async (req, res) => {
  try {

    const tracks = await Track.find();
    res.status(200).json({tracks});
    
  } catch (error) {
    console.log(error);
    res.status(500).json({error: 'failed to get tracks'});
  }
});

router.get('/:id', async (req, res) => {
  try {

    const track = await Track.findById(req.params.id);

    if(track) {
      res.status(200).json({track});
    } else {
      res.status(404).json({error: "track not found"});
    }
    
  } catch (error) {
    console.log(error);
    res.status(500).json({error: 'failed to get tracks'});
  }
});

router.delete('/:id', async (req, res) => {
  try {

    const track = await Track.findByIdAndDelete(req.params.id);

    if(track) {
      res.status(200).json({success: "Deleted"});
    } 
    else {
      res.status(404).json({error: "track not found"});
    }
    
  } catch (error) {
    console.log(error);
    res.status(500).json({error: 'failed to get tracks'});
  }
});

router.put('/:id', async (req, res) => {
  try {

    const track = await Track.findByIdAndUpdate(req.params.id, req.body, {new: true});

    if(track) {
      res.status(200).json({track});
    } 
    else {
      res.status(404).json({error: "track not found"});
    }
    
  } catch (error) {
    console.log(error);
    res.status(500).json({error: 'failed to get tracks'});
  }
});


module.exports = router;