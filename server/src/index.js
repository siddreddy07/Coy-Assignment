import express from "express";
import cors from "cors";
import feedRoutes from "./routes/feed.route.js";
import swipeRoutes from "./routes/swipe.route.js";
import matchRoutes from "./routes/match.route.js";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors()); 
app.use(express.json());

app.use("/feed", feedRoutes);
app.use("/swipe", swipeRoutes);
app.use("/matches", matchRoutes);

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});
