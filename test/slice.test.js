import { expect } from "chai";
import slice from "../src/slice.js";

describe("slice", () => {
  it("slices an even-length array", () => {
    const array = [1, 2, 3, 4];
    expect(slice(array, 1, 3)).to.deep.equal([2, 3]);
    expect(slice(array, 2)).to.deep.equal([3, 4]);
  });

  it("slices an odd-length array", () => {
    const array = [1, 2, 3, 4, 5];
    expect(slice(array, 1, 4)).to.deep.equal([2, 3, 4]);
    expect(slice(array, 0, 3)).to.deep.equal([1, 2, 3]);
  });

  it("returns an empty array for an empty input", () => {
    expect(slice([])).to.deep.equal([]);
    expect(slice([], 0, 5)).to.deep.equal([]);
  });

  it("returns an empty array when start is past the end", () => {
    expect(slice([1, 2, 3], 5)).to.deep.equal([]);
    expect(slice([1, 2, 3], 2, 1)).to.deep.equal([]);
  });

  it("supports negative start and end", () => {
    const array = [1, 2, 3, 4];
    expect(slice(array, -2)).to.deep.equal([3, 4]);
    expect(slice(array, 0, -1)).to.deep.equal([1, 2, 3]);
    expect(slice(array, -3, -1)).to.deep.equal([2, 3]);
  });

  it("returns an empty array for null or undefined input", () => {
    expect(slice(null)).to.deep.equal([]);
    expect(slice(undefined)).to.deep.equal([]);
  });
});
