import { readData, writeData } from "./file.service.js";

// returns the profile with this id, or null if there is none
export function findProfile(profileId) {
  const profiles = readData("profiles.json");

  for (const profile of profiles) {
    if (profile.id === profileId) {
      return profile;
    }
  }

  return null;
}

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

// adds the swipe to swipes.json
export function saveSwipe(profileId, action) {
  const swipes = readData("swipes.json");
  swipes.push({ profileId: profileId, action: action });
  writeData("swipes.json", swipes);
}

// a match needs a like from both sides
export function isMatch(profileId, action) {
  const likedMe = readData("likedMe.json");
  return action === "like" && likedMe.includes(profileId);
}
