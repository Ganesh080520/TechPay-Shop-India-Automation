const {test,expect}=require('@playwright/test');const {parseINR,assertPriceBreakdown}=require('../../helpers/prices');
test('IND-UNIT-001 parse Indian currency format strictly',()=>{expect(parseINR('₹1,23,456.78')).toBe(12345678);expect(()=>parseINR('')).toThrow();expect(()=>parseINR(null)).toThrow();});
test('IND-UNIT-002 exclusive GST and discount reconciliation',()=>{expect(assertPriceBreakdown({base:5000000,tax:900000,discount:500000,payable:5400000})).toBe(true);});
test('IND-UNIT-003 inclusive GST is not added twice',()=>{expect(assertPriceBreakdown({base:5900000,tax:900000,taxIncluded:true,discount:500000,payable:5400000})).toBe(true);});
test('IND-UNIT-004 price mismatch fails rather than passes',()=>{expect(()=>assertPriceBreakdown({base:5000000,tax:900000,payable:5900001})).toThrow(/mismatch/);});
