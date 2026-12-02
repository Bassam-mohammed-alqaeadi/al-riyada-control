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

const {validateView,queryRows}=await load("../src/lib/dynamic-ui/view-runtime.ts")
test("view rejects unregistered and duplicate columns",()=>{const column={field:"name",label:{ar:"اسم"}};const view={version:1,key:"v",kind:"table",columns:[column]};assert.ok(validateView(view,schema));assert.equal(validateView({...view,columns:[column,column]},schema),false);assert.equal(validateView({...view,columns:[{...column,field:"private"}]},schema),false)})
test("view search, sorting and pagination are deterministic",()=>{const view={version:1,key:"v",kind:"table",columns:[{field:"count",label:{ar:"عدد"}}]};const rows=[{id:"1",values:{count:10}},{id:"2",values:{count:2}},{id:"3",values:{count:null}}];const q={search:"",sortField:"count",direction:"asc",page:1,pageSize:2};assert.deepEqual(queryRows(rows,view,q).rows.map(r=>r.id),["2","1"]);assert.equal(queryRows(rows,view,{...q,page:99}).page,2);assert.equal(queryRows(rows,view,{...q,search:"10"}).total,1);assert.equal(queryRows(rows,view,{...q,pageSize:NaN}).lastPage,1)})
test("unknown hostile value keys are reported safely",()=>{const errors=validateValues(schema,JSON.parse('{"name":"abc","__proto__":1}'));assert.equal(Object.hasOwn(errors,"__proto__"),true)})
