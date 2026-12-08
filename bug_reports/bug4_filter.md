## Bug Report

**Title:** Filter returns array in array on no match

**Severity:** Low

---

### Expected behavior

filter should return an empty array when no match is found

### Actual behavior

filter returns an array with an empty array inside.

### Fix

result should be initialized as [] instead of [[]]
