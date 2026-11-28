import { readData } from "./fileService.js";
import { hasSwiped } from "./swipeService.js";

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
