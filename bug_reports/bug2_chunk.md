## Bug Report
 
**Title:** chunk returns only last element of array instead separating the elements
 
**Severity:** Critical
 
---
 
### Expected behavior
 
chunk should return the input array sliced to slices of size of the second input.
 
### Actual behavior
 
Right now it returns only the last slice of the input array in a new array.

### Fix
Change resIndex to resIndex++. Right now the resIndex is never incremented so each cycle in the loop overwrites the same spot in the array.
 