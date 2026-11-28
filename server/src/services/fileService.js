import fs from "fs";
import path from "path";

const dataFolder = path.join(import.meta.dirname, "..", "data");

// reads a JSON file from the data folder
export function readData(fileName) {
  const filePath = path.join(dataFolder, fileName);
  const text = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(text);
}

// replaces a JSON file in the data folder with new data
export function writeData(fileName, data) {
  const filePath = path.join(dataFolder, fileName);
  const text = JSON.stringify(data, null, 2);
  fs.writeFileSync(filePath, text);
}
