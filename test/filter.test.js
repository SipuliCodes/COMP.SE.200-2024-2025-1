import { expect } from "chai";
import filter from "../src/filter.js";

describe("filter - tests planned in part 1", () => {
  it("F01: normal selection", () => {
    const input = [1, 2, 3, 4];
    const result = filter(input, (x) => x % 2 === 0);
    expect(result).to.deep.equal([2, 4]);
  });

  it("F02: all elements match", () => {
    const input = [1, 2];
    const result = filter(input, () => true);
    expect(result).to.deep.equal([1, 2]);
    expect(result).to.not.equal(input);
  });

  it("F03: no matches, returns empty array (not nested)", () => {
    const input = [1, 2];
    const result = filter(input, (x) => x > 2);
    expect(result).to.deep.equal([]);
  });

  it("F04: empty input produces empty result and zero callback calls", () => {
    let calls = 0;
    const result = filter([], () => {
      calls++;
      return true;
    });
    expect(result).to.deep.equal([]);
    expect(calls).to.equal(0);
  });

  it("F05: single-item cases", () => {
    const input = [7];

    const resultTrue = filter(input, () => true);
    expect(resultTrue).to.deep.equal([7]);

    const resultFalse = filter(input, () => false);
    expect(resultFalse).to.deep.equal([]);
  });

  it("F06: keeps order and duplicates", () => {
    const input = [3, 1, 3, 2];
    const result = filter(input, (x) => x >= 2);
    expect(result).to.deep.equal([3, 3, 2]);
  });

  it("F07: truthy values, not only true", () => {
    const input = [0, 1, "", "oats", null, false];
    const result = filter(input, (x) => x);
    expect(result).to.deep.equal([1, "oats"]);
  });

  it("F08: callback uses original array reference", () => {
    const input = ["a", "b"];
    const calls = [];

    const result = filter(input, (v, i, a) => {
      calls.push([v, i, a]);
      return i === 1;
    });

    expect(result).to.deep.equal(["b"]);
    expect(calls).to.have.length(2);
    expect(calls[0]).to.deep.equal(["a", 0, input]);
    expect(calls[1]).to.deep.equal(["b", 1, input]);

    expect(calls[0][2]).to.equal(input);
    expect(calls[1][2]).to.equal(input);
  });

  it("F09: shallow references, original array unchanged, result is new array", () => {
    const a = [{ id: 1 }, { id: 2 }];
    const result = filter(a, (x) => x.id === 2);

    expect(result).to.deep.equal([{ id: 2 }]);
    expect(result).to.not.equal(a);
    expect(a).to.deep.equal([{ id: 1 }, { id: 2 }]);
    expect(result[0]).to.equal(a[1]);
  });

  it("F11: propagates the same error thrown by the predicate", () => {
    const error = new Error("boom");
    expect(() => {
      filter([1], () => {
        throw error;
      });
    }).to.throw(error);
  });

  it("F12: inclusive price boundary", () => {
    const P1 = { priceCents: 300 };
    const P2 = { priceCents: 400 };
    const P3 = { priceCents: 350 };

    const input = [P1, P2, P3];
    const result = filter(input, (x) => x.priceCents <= 350);

    expect(result).to.deep.equal([P1, P3]);
    expect(result).to.have.length(2);
    expect(result[0]).to.equal(P1);
    expect(result[1]).to.equal(P3);
  });
});

describe("filter - AI generated tests", () => {
  it("throws if predicate is not a function", () => {
    expect(() => filter([1, 2], null)).to.throw(TypeError);
    expect(() => filter([1, 2], undefined)).to.throw(TypeError);
  });

  it("works with array-like objects", () => {
    const arrayLike = { 0: "a", 1: "b", length: 2 };
    expect(filter(arrayLike, (x) => x === "a")).to.deep.equal(["a"]);
  });

  it("handles sparse arrays without including holes as undefined (or documents the behavior)", () => {
    const sparse = [1, , 3];
    const result = filter(sparse, (x) => x > 0);
    expect(result).to.deep.equal([1, 3]);
  });
});
