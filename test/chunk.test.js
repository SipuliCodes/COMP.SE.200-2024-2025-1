import { expect } from "chai";
import chunk from "../src/chunk.js";

describe("chunk – test planned in part 1", () => {
  it("C01: exact division", () => {
    const result = chunk(["a", "b", "c", "d"], 2);
    expect(result).to.deep.equal([
      ["a", "b"],
      ["c", "d"],
    ]);
  });

  it("C02: remainder without padding", () => {
    const result = chunk(["a", "b", "c", "d"], 3);
    expect(result).to.deep.equal([["a", "b", "c"], ["d"]]);
  });

  it("C03: default size is 1 when size is omitted", () => {
    const result = chunk([1, 2, 3]);
    expect(result).to.deep.equal([[1], [2], [3]]);
  });

  it("C04: minimum and exact size", () => {
    expect(chunk([1, 2], 1)).to.deep.equal([[1], [2]]);
    expect(chunk([1, 2], 2)).to.deep.equal([[1, 2]]);
  });

  it("C05: oversized group, no padding", () => {
    const result = chunk([1, 2], 5);
    expect(result).to.deep.equal([[1, 2]]);
  });

  it("C06: empty and single-item inputs", () => {
    expect(chunk([], 2)).to.deep.equal([]);
    expect(chunk([1], 1)).to.deep.equal([[1]]);
  });

  it("C10: concatenation equals input", () => {
    const input = Array.from({ length: 45 }, (_, i) => i + 1);
    const result = chunk(input, 20);

    expect(result).to.have.length(3);
    expect(result[0]).to.have.length(20);
    expect(result[1]).to.have.length(20);
    expect(result[2]).to.have.length(5);

    expect(result[0][0]).to.equal(1);
    expect(result[0][19]).to.equal(20);
    expect(result[1][0]).to.equal(21);
    expect(result[1][19]).to.equal(40);
    expect(result[2][0]).to.equal(41);
    expect(result[2][4]).to.equal(45);

    expect(result.flat()).to.deep.equal(input);
  });

  it("C11: original array unchanged; mutating result does not affect original", () => {
    const a = [1, 2, 3, 4];
    const result = chunk(a, 2);

    expect(result).to.deep.equal([
      [1, 2],
      [3, 4],
    ]);
    expect(a).to.deep.equal([1, 2, 3, 4]);

    result[0][0] = 99;
    expect(a[0]).to.equal(1);
  });

  it("C12: adjacent boundaries", () => {
    expect(chunk([1, 2, 3], 2)).to.deep.equal([[1, 2], [3]]);
    expect(chunk([1, 2, 3, 4, 5], 2)).to.deep.equal([[1, 2], [3, 4], [5]]);
  });
});

describe("chunk – AI generated tests", () => {
  it("converts non-numeric size via toInteger", () => {
    expect(chunk([1, 2, 3, 4], "2")).to.deep.equal([
      [1, 2],
      [3, 4],
    ]);
  });

  it("treats null/undefined size as default after toInteger", () => {
    expect(chunk([1, 2, 3], null)).to.deep.equal([[1], [2], [3]]);
  });

  it("does not hide sparse holes", () => {
    const sparse = [1, , 3, 4];
    const result = chunk(sparse, 2);
    expect(result).to.deep.equal([
      [1, undefined],
      [3, 4],
    ]);
  });
});
