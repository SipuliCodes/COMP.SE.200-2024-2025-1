import { expect } from "chai";
import toNumber from "../src/toNumber.js";

describe("toNumber", () => {
  it("returns numbers unchanged", () => {
    expect(toNumber(3.2)).to.equal(3.2);
    expect(toNumber(0)).to.equal(0);
    expect(toNumber(-10)).to.equal(-10);
  });

  it("converts numeric strings", () => {
    expect(toNumber("3.2")).to.equal(3.2);
    expect(toNumber("0")).to.equal(0);
    expect(toNumber("-5")).to.equal(-5);
  });

  it("returns NaN for symbols", () => {
    expect(toNumber(Symbol("a"))).to.be.NaN;
  });

  it("returns NaN for non-numeric values", () => {
    expect(toNumber(undefined)).to.be.NaN;
    expect(toNumber(null)).to.equal(0);
  });
    
  it("AI generated - covers remaining branches", () => {
    expect(toNumber("0b101")).to.equal(5); 
    expect(toNumber("0o10")).to.equal(8); 
    expect(toNumber("-0x1")).to.be.NaN; 
    expect(toNumber({ valueOf: () => 0 })).to.equal(0); 
    expect(toNumber({ valueOf: () => ({}) })).to.be.NaN; 
    expect(toNumber({})).to.be.NaN;
    expect(toNumber("  42  ")).to.equal(42);
  });
});
