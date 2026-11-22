import { describe, expect, test } from "bun:test";
import { findClosestPath } from "./closest-path";

const PATHS = ["/", "/work/", "/blog/", "/lab/", "/system/", "/work/elye/", "/blog/graphql-railway/"];

describe("findClosestPath", () => {
  test("fixes a typo", () => {
    expect(findClosestPath("/blgo", PATHS)).toBe("/blog/");
  });

  test("ignores case and trailing slash", () => {
    expect(findClosestPath("/WORK/Elye", PATHS)).toBe("/work/elye/");
  });

  test("matches a nested page by its last segment", () => {
    expect(findClosestPath("/projects/elye", PATHS)).toBe("/work/elye/");
  });

  test("returns undefined when nothing is close", () => {
    expect(findClosestPath("/completely-unrelated-thing", PATHS)).toBeUndefined();
  });

  test("never suggests home for gibberish", () => {
    expect(findClosestPath("/x", PATHS)).toBeUndefined();
  });
});
