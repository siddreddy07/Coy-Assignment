import { getFeedProfiles } from "../services/feed.service.js";

export function getFeed(req, res) {
  try {
    const profiles = getFeedProfiles();
    res.json({ profiles: profiles });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Something went wrong" });
  }
}
