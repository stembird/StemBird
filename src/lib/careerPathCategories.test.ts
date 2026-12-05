import assert from "node:assert/strict";
import {
  buildCareerPathFilter,
  CAREER_PATH_CATEGORIES,
  getCareerPathCategory,
} from "./careerPathCategories";
import {
  ACTIVE_INDUSTRY_NAMES,
  ACTIVE_JOB_FUNCTION_NAMES,
} from "./stemBird.taxonomy";

assert.equal(CAREER_PATH_CATEGORIES.length, 6);
assert.deepEqual(
  CAREER_PATH_CATEGORIES.flatMap((category) => category.industryNames)
    .filter((name, index, names) => names.indexOf(name) === index)
    .sort(),
  [...ACTIVE_INDUSTRY_NAMES].sort()
);
assert.deepEqual(
  CAREER_PATH_CATEGORIES.flatMap((category) => category.functionNames)
    .filter((name, index, names) => names.indexOf(name) === index)
    .sort(),
  [...ACTIVE_JOB_FUNCTION_NAMES].sort()
);
assert.equal(getCareerPathCategory("science")?.label, "Science & research");
assert.equal(getCareerPathCategory("unknown"), undefined);
assert.match(buildCareerPathFilter("healthcare") || "", /Healthcare & Medical Sciences/);
assert.match(buildCareerPathFilter("healthcare") || "", /Clinical & Medical Practice/);
assert.equal(buildCareerPathFilter("unknown"), null);

console.log("careerPathCategories.test.ts: all assertions passed");
