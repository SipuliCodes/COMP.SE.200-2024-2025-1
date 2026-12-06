import { expect } from "chai";
import get from "../src/get.js";

describe("get", () => {
  const object = { a: [{ b: { c: 3 } }] };

  it("gets a nested value using string path", () => {
    expect(get(object, "a[0].b.c")).to.equal(3);
  });

  it("gets a nested value using array path", () => {
    expect(get(object, ["a", "0", "b", "c"])).to.equal(3);
  });

  it("returns the defaultValue when the path does not exist", () => {
    expect(get(object, "a.b.c", "default")).to.equal("default");
    expect(get(object, "x.y.z", 42)).to.equal(42);
  });

  it("returns the defaultValue when the object is null or undefined", () => {
    expect(get(null, "a.b.c", "fallback")).to.equal("fallback");
    expect(get(undefined, "a.b.c", "fallback")).to.equal("fallback");
  });
});
