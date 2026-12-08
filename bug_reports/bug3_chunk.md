## Bug Report
 
**Title:** chunk should not add padding
 
**Severity:** Medium
 
---
 
### Expected behavior
 
chunk should add padding but leave the last slice at the size of left over elements
 
### Actual behavior
 
Right now the last slice gets filled up with undefined.

### Fix
Change the last parameter going to the slice function to be Math.min((index += size), length) so that the slice knows where to end.