const express = require('express');

const router = express.Router();

const Track = require('../models/track');


router.post('/', async (req, res) => {
  try {
    


  } catch (error) {
    console.log(error);
    res.status(500).json({error: 'failed to get pets'});
  }
});


module.exports = router;