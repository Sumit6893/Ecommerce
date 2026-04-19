const express = require("express");
const db = require("./src/config/db");
const router = require("./src/router/user.router");
const app = express();

app.use(express.json());

app.get('/', (req, res)=>{
    res.send("API Working!");
})

app.use('/api', router);


//server start inside DB connect
db.connect((err) => {
  if (err) {
    console.log("❌ DB connection failed:", err.message);
  } else {
    console.log("✅ DB Connected");

    app.listen(3000, () => {
      console.log("Server running on port 3000");
    });
  }
});