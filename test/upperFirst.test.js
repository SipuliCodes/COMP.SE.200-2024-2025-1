import { expect } from "chai";
import upperFirst from "../src/upperFirst.js";

describe("upperFirst", () => {
  it("converts the first character of a lowercase string to uppercase", () => {
    expect(upperFirst("fred")).to.equal("Fred");
    expect(upperFirst("hello")).to.equal("Hello");
  });

  it("leaves an already uppercase first character unchanged", () => {
    expect(upperFirst("FRED")).to.equal("FRED");
    expect(upperFirst("Hello")).to.equal("Hello");
  });

  it("handles a single character", () => {
    expect(upperFirst("a")).to.equal("A");
    expect(upperFirst("A")).to.equal("A");
  });

  it("returns an empty string for empty input", () => {
    expect(upperFirst("")).to.equal("");
  });
});
