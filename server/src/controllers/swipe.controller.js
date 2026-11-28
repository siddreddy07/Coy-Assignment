import { findProfile, hasSwiped, saveSwipe, isMatch } from "../services/swipe.service.js";

export function createSwipe(req, res) {
  try {
    // req.body is undefined if the request has no JSON body
    if (!req.body) {
      return res.status(400).json({ error: "Request body is required" });
    }

    const {profileId,action} = req.body;

    if (typeof profileId !== "number") {
      return res.status(400).json({ error: "profileId must be a number" });
    }

    if (action !== "like" && action !== "pass") {
      return res.status(400).json({ error: "action must be like or pass" });
    }

    const profile = findProfile(profileId);

    if (!profile) {
      return res.status(404).json({ error: "Profile not found" });
    }

    if (hasSwiped(profileId)) {
      return res.status(409).json({ error: "You already swiped on this profile" });
    }

    saveSwipe(profileId, action);

    if (isMatch(profileId, action)) {
      return res.status(201).json({ matched: true, profile: profile });
    }

    res.status(201).json({ matched: false, profile: null });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Something went wrong" });
  }
}
