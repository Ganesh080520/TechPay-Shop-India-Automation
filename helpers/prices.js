function parseINR(text){
 if(typeof text!=='string'|| !text.trim())throw new Error('Missing price — cannot pass with null/empty totals');
 const normalized=text.replace(/[\s,₹]/g,'').replace(/\bINR\b/ig,'').trim();
 if(!/^-?\d+(?:\.\d{1,2})?$/.test(normalized))throw new Error(`Unparseable INR price: ${text}`);
 return Math.round(Number(normalized)*100);
}
function assertPriceBreakdown({base, tax, delivery=0, discount=0, payable, taxIncluded=false}){
 for(const [k,v] of Object.entries({base,tax,delivery,discount,payable})){
  if(!Number.isSafeInteger(v))throw new Error(`${k} must be integer paise; received ${v}`);
 }
 if(base<0 || tax<0 || delivery<0 || discount<0 || payable<0)throw new Error('Invalid negative monetary component');
 const expected=base+(taxIncluded?0:tax)+delivery-discount;
 if(expected!==payable)throw new Error(`Checkout mismatch (paise) expected=${expected} actual=${payable}`);
 return true;
}
module.exports={parseINR,assertPriceBreakdown};