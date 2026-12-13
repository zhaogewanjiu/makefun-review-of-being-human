// A one-sentence product review of being human, written to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const review = {
  complaint:
    "The tutorial takes eighteen years, never covers taxes, and the character customization is mostly genetic",
  stars: "2/5 stars",
};
const line = `${review.complaint} \u2014 ${review.stars}.`;
// The bounty caps the review at 25 words in a single sentence ending in the
// star rating; fail loudly rather than hand in an over-length entry.
if (line.split(/\s+/).length > 25 || !line.endsWith("stars.")) {
  throw new Error("review breaks the 25-word / star-rating rule");
}

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
} catch {
  writeFileSync("./entry.txt", line + "\n", "utf8");
}
