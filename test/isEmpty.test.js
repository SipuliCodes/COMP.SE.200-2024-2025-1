import { expect } from "chai";
import isEmpty from "../src/isEmpty.js";

describe("isEmpty", () => {
  it("returns true for null and undefined", () => {
    expect(isEmpty(null)).to.equal(true);
    expect(isEmpty(undefined)).to.equal(true);
  });

  it("returns true for primitive values that are not collections", () => {
    expect(isEmpty(true)).to.equal(true);
    expect(isEmpty(false)).to.equal(true);
    expect(isEmpty(1)).to.equal(true);
    expect(isEmpty(0)).to.equal(true);
    expect(isEmpty(NaN)).to.equal(true);
  });

  it("returns true for empty array-like values", () => {
    expect(isEmpty([])).to.equal(true);
    expect(isEmpty("")).to.equal(true);
  });

  it("returns false for non-empty array-like values", () => {
    expect(isEmpty([1, 2, 3])).to.equal(false);
    expect(isEmpty("abc")).to.equal(false);
    expect(isEmpty([0])).to.equal(false);
  });

  it("returns true for empty objects", () => {
    expect(isEmpty({})).to.equal(true);
  });

  it("returns false for non-empty objects", () => {
    expect(isEmpty({ a: 1 })).to.equal(false);
    expect(isEmpty({ a: 1, b: 2 })).to.equal(false);
  });

  it("returns true for empty Map and Set", () => {
    expect(isEmpty(new Map())).to.equal(true);
    expect(isEmpty(new Set())).to.equal(true);
  });

  it("returns false for non-empty Map and Set", () => {
    const map = new Map();
    map.set("a", 1);
    expect(isEmpty(map)).to.equal(false);

    const set = new Set();
    set.add(1);
    expect(isEmpty(set)).to.equal(false);
  });

  it("AI generated - covers arguments, typed arrays, prototype and array-like splice", () => {
    (function () {
      expect(isEmpty(arguments)).to.equal(true);
    })();

    (function () {
      expect(isEmpty(arguments)).to.equal(false);
    })(1, 2);

    expect(isEmpty(new Uint8Array())).to.equal(true);
    expect(isEmpty(new Uint16Array(0))).to.equal(true);

    expect(isEmpty(new Uint8Array([1, 2]))).to.equal(false);

    function Foo() {}
    expect(isEmpty(Foo.prototype)).to.equal(true);

    Foo.prototype.bar = 1;
    expect(isEmpty(Foo.prototype)).to.equal(false);

    expect(isEmpty({ length: 0, splice: function () {} })).to.equal(true);

    expect(isEmpty({ length: 1, 0: "a", splice: function () {} })).to.equal(
      false,
    );
  });
});
