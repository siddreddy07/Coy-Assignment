import { getFeedProfiles } from "../services/feedService.js";

export function getFeed(req, res) {
  const profiles = getFeedProfiles();
  res.json({ profiles: profiles });
}
