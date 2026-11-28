import { readData } from "./file.service.js";
import { hasSwiped } from "./swipe.service.js";

// all profiles the user has not swiped on yet
export function getFeedProfiles() {
  const profiles = readData("profiles.json");
  const feed = [];

  for (const profile of profiles) {
    if (!hasSwiped(profile.id)) {
      feed.push(profile);
    }
  }

  return feed;
}
