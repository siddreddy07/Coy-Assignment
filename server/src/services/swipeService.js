import { readData } from "./fileService.js";

// true if the user already liked or passed this profile
export function hasSwiped(profileId) {
  const swipes = readData("swipes.json");

  for (const swipe of swipes) {
    if (swipe.profileId === profileId) {
      return true;
    }
  }

  return false;
}
