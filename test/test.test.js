import { expect } from "chai";
import add from "../src/add.js";

describe("math functions", () => {
  it("adds two numbers", () => {
    expect(add(2, 3)).to.equal(5);
  });
});
