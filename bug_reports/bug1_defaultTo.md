## Bug Report
 
**Title:** defaultTo returns NaN instead of default value with NaN as input
 
**Severity:** Low
 
---
 
### Expected behavior
 
defaultTo should return the default value, when input is "NaN"
 
### Actual behavior
 
Right now it returns "NaN", when input is "NaN"

### Fix
 Add NaN check to defaultTo so that defaultValue is returned if 
 