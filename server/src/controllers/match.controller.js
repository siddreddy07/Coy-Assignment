import { getMatchedProfiles } from "../services/match.service.js";

export function getMatches(req, res) {
  try {
    const matches = getMatchedProfiles();
    res.json({ matches: matches });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Something went wrong" });
  }
}
