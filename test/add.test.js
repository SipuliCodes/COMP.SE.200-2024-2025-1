import { expect } from "chai";
import add from "../src/add.js";

describe("add", () => {
  it("adds two positive numbers", () => {
    expect(add(6, 4)).to.equal(10);
    expect(add(1, 2)).to.equal(3);
    expect(add(100, 200)).to.equal(300);
  });

  it("adds with zero", () => {
    expect(add(5, 0)).to.equal(5);
    expect(add(0, 7)).to.equal(7);
    expect(add(0, 0)).to.equal(0);
  });

  it("adds positive with negative", () => {
    expect(add(10, -3)).to.equal(7);
    expect(add(-5, 8)).to.equal(3);
    expect(add(4, -4)).to.equal(0);
  });

  it("adds negative with negative", () => {
    expect(add(-6, -4)).to.equal(-10);
    expect(add(-1, -1)).to.equal(-2);
    expect(add(-100, -50)).to.equal(-150);
  });
});
