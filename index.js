const express = require('express');
const { connectToMongoDB} = require('./connect');
const urlRoute=require('./routes/url')
const URL =require('./models/url');
const path =require("path");
const cors = require("cors");


const app=express();
app.use(cors());
const PORT=5000;

connectToMongoDB('mongodb://127.0.0.1:27017/short-url')

.then(()=>console.log('Mongodb connected'))





app.use(express.json());
app.use((req, res, next) => {
  console.log("➡️ Incoming Request:", req.method, req.url);
  next();
});



app.use('/url',urlRoute);

// app.get('/:shortID',async(req,res)=>{
//     const shortID=req.params.shortID;
//     const entry=await URL.findOneAndUpdate({
//         shortID,
//     },{
//         $push:{
//             visithistory:{timestamp: Date.now()}
//         }
//     });
//     res.redirect(entry.redirectURL);
// })


app.get('/:shortID', async (req, res) => {
  const shortID = req.params.shortID;
  console.log("Requested shortID:", shortID);

  try {
    const entry = await URL.findOneAndUpdate(
      { shortID },
      {
        $push: { visithistory: { timestamp: Date.now() } }
      }
    );

    if (!entry) {
      return res.status(404).json({ error: "Short URL not found" });
    }

    return res.redirect(entry.redirectURL);
  } catch (err) {
    console.error("Error in redirect route:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
});


app.listen(PORT,()=>{console.log("server startted at ",PORT)});