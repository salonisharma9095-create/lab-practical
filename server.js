//URL Shortening service
//build a URL shortening service using Express and mongodb
//POST/shorturl:Accept a long URL and return  a shortened URL
//GET/:shortId -redirect to the original URL and increment access count
//PATCH/:shortId-allow updating the long URL or access count

const express=require('express');
const mongoose = require('mongoose');
const Url = require('./models/Url');
const app = express();
app.use(express.json());
const genId=() => Math.random().toString(36).substring(2, 8);
app.post('/shortUrl', async (req, res) => {
    const { longUrl } = req.body;
    if (!longUrl) return res.status(400).json({ error: 'URL required' });
    const shortId = genId();
    const url=await Url.create({shortId,longUrl})
    res.json({
      shortUrl: `http://localhost:3000/${shortId}`,
      data: url
    });
});
app.get('/:shortId', async (req, res) => {
    try{
    const url = await Url.findOne({ shortId: req.params.shortId });
    if (!url) return res.status(404).send('Not found');
    url.accessCount++;
    await url.save();
    res.redirect(url.longUrl);
  } catch (err) {
    res.status(500).send('Server Error');
  }
});


app.patch('/:shortId', async (req, res) => {
  try {
    const updates = req.body;
    const url = await Url.findOneAndUpdate(
      { shortId: req.params.shortId },
      updates,
      { new: true }
    );
    if (!url) return res.status(404).json({ error: 'Not found' });
    res.json(url);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
app.listen(3000,()=>{
    console.log("server is running on port 3000");
})


//git init
// git add .
// git commit -m "first commit"
// git branch -M main
// git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
// git push -u origin main
