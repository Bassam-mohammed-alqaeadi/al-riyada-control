import test from "node:test"
import assert from "node:assert/strict"
import ts from "typescript"
import fs from "node:fs"
async function load(path){
 const source=fs.readFileSync(new URL(path,import.meta.url),"utf8")
 const js=ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText
 return import("data:text/javascript;base64,"+Buffer.from(js).toString("base64"))
}
const {normalizePreferences,decodePreferences,defaults}=await load("../src/lib/preferences/definition.ts")
const {sanitizeRecentRoutes,rememberRoute}=await load("../src/lib/recent-searches.ts")
const {parseFormDefinition,validateValues,initialValues}=await load("../src/lib/dynamic-ui/validation.ts")
test("preferences validate invalid values and versions",()=>{assert.deepEqual(normalizePreferences({theme:"bad",searchHistory:"false"}),defaults);assert.equal(decodePreferences("{"),null);assert.equal(decodePreferences('{"version":2}'),null);assert.equal(normalizePreferences({searchHistory:false}).searchHistory,false)})
test("recent route whitelist, uniqueness, limit and ordering",()=>{const allowed=Array.from({length:12},(_,i)=>"/"+i);assert.equal(sanitizeRecentRoutes([...allowed,"/unknown"],allowed).length,8);assert.deepEqual(rememberRoute(["/1","/2"],"/2",allowed),["/2","/1"]);assert.deepEqual(sanitizeRecentRoutes(["/unknown",42],allowed),[])})
const schema={version:1,key:"demo",sections:[{key:"basic",label:{ar:"أساسي"},fields:[{key:"name",kind:"text",label:{ar:"اسم"},required:true,maxLength:5},{key:"count",kind:"integer",label:{ar:"عدد"},min:0,max:10},{key:"enabled",kind:"boolean",label:{ar:"نشط"}},{key:"option",kind:"select",label:{ar:"خيار"},options:[{value:"one",label:{ar:"أول"}}]}]}]}
test("schema rejects unknown kinds, duplicate and reserved keys",()=>{assert.ok(parseFormDefinition(schema));for(const patch of [{kind:"script"},{key:"constructor"},{key:"count"}]){const copy=structuredClone(schema);Object.assign(copy.sections[0].fields[0],patch);assert.equal(parseFormDefinition(copy),null)}})
test("value validation distinguishes false and zero from empty",()=>{assert.deepEqual(validateValues(schema,{name:"abc",count:0,enabled:false,option:"one"}),{});assert.ok(validateValues(schema,initialValues(schema)).name);assert.ok(validateValues(schema,{name:"abcdef",count:11,enabled:"false",option:"bad",extra:1}).extra);assert.ok(validateValues(schema,{name:"abc",count:NaN}).count)})
