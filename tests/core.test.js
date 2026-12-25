const {test}=require("node:test"),assert=require("node:assert/strict"),c=require("../assets/v2/core.js");
test("two-week sauce plan matches Monday and Thursday",{ },()=>assert.deepEqual(c.schedule("sauces","2026-12-25","1,4").map(x=>x.date),["2026-12-28","2026-12-31","2027-01-04","2027-01-07"]));
test("sushi course has eight lessons, weekend spacing",()=>{const s=c.schedule("sushi","2026-12-25","6,0");assert.equal(s.length,8);assert.equal(s[0].date,"2026-12-26");assert.equal(s[7].date,"2027-01-17")});
test("invalid dates, course, pattern rejected",()=>{assert.equal(c.schedule("sauces","2026-02-31","1,4"),null);assert.equal(c.schedule("bogus","2026-12-25","1,4"),null);assert.equal(c.schedule("sauces","2026-12-25","0"),null)});
test("serving sizes scale ingredients",()=>{assert.equal(c.scale(150,2,4),300);assert.equal(c.scale(.5,2,1),.25);assert.equal(c.scale(1,2,9),null);assert.equal(c.formatQty(.25),"¼")});
test("search and category filters",()=>{assert.equal(c.filtered("cucumber","Sushi")[0].id,"maki");assert.equal(c.filtered("miso","Sauces")[0].id,"sesame");assert.equal(c.filtered("xyz","all").length,0)});
test("saved recipes filter",()=>assert.deepEqual(c.filtered("","saved",["maki"]).map(r=>r.id),["maki"]));
test("plan validation dedupes and bounds completion state",()=>assert.deepEqual(c.validatePlan({course:"sauces",start:"2026-12-25",pattern:"1,4",done:[0,0,3,4,-1,"1"]}).done,[0,3]));
test("all recipes uniquely identified and have positive quantities",()=>{assert.equal(new Set(c.recipes.map(r=>r.id)).size,c.recipes.length);for(const r of c.recipes){assert(r.ingredients.length>0&&r.steps.length>0);for(const i of r.ingredients)assert(i[0]>0)}});
