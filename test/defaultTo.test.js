import { expect } from "chai";
import defaultTo from "../src/defaultTo.js";

describe("defaultTo", () => {
  it("returns the value when it is defined", () => {
    expect(defaultTo(1, 10)).to.equal(1);
    expect(defaultTo("hello", "world")).to.equal("hello");
    expect(defaultTo(0, 10)).to.equal(0);
    expect(defaultTo(false, true)).to.equal(false);
  });

  it("returns the default when value is undefined", () => {
    expect(defaultTo(undefined, 10)).to.equal(10);
    expect(defaultTo(undefined, "fallback")).to.equal("fallback");
  });

  it("returns the default when value is null", () => {
    expect(defaultTo(null, 10)).to.equal(10);
    expect(defaultTo(null, "fallback")).to.equal("fallback");
  });

  it("returns the default value when it is NaN", () => {
    expect(defaultTo(NaN, 10)).to.equal(10);
  });
});
