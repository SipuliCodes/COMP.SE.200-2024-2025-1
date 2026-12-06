import { expect } from "chai";
import reduce from "../src/reduce.js";

describe("reduce", () => {
  it("reduces an array with an initial accumulator", () => {
    const result = reduce([1, 2, 3], (sum, n) => sum + n, 0);
    expect(result).to.equal(6);
  });

  it("reduces an array without an initial accumulator (uses first element)", () => {
    const result = reduce([1, 2, 3], (sum, n) => sum + n);
    expect(result).to.equal(6);
  });

  it("reduces an object and groups keys by value", () => {
    const result = reduce(
      { a: 1, b: 2, c: 1 },
      (acc, value, key) => {
        (acc[value] || (acc[value] = [])).push(key);
        return acc;
      },
      {},
    );
    expect(result[1]).to.include.members(["a", "c"]);
    expect(result[2]).to.deep.equal(["b"]);
  });

  it("returns the accumulator for an empty array when initial value is given", () => {
    expect(reduce([], (sum, n) => sum + n, 10)).to.equal(10);
  });

  it("returns undefined for an empty array when no initial value is given", () => {
    expect(reduce([], (sum, n) => sum + n)).to.equal(undefined);
  });

  it("works with a single-element array without initial accumulator", () => {
    expect(reduce([42], (sum, n) => sum + n)).to.equal(42);
  });
});
