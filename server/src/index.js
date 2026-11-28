import express from "express";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors()); // lets the frontend call this server
app.use(express.json()); // lets us read req.body

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});
