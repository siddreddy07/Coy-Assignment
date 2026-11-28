import { readData } from "./file.service.js";
import { findProfile, isMatch } from "./swipe.service.js";

// profiles where both sides liked each other, newest first
export function getMatchedProfiles() {
  const swipes = readData("swipes.json");
  const matches = [];

  for (const swipe of swipes) {
    if (isMatch(swipe.profileId, swipe.action)) {
      const profile = findProfile(swipe.profileId);
      matches.unshift(profile); // adds to the start, so newest is first
    }
  }

  return matches;
}
