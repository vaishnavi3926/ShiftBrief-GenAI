const assert=require('node:assert/strict')
const elements={}
const element=()=>({value:'',append(){},replaceChildren(){}})
global.document={createElement:element,getElementById:id=>elements[id]??=element(),querySelector:element,querySelectorAll:()=>[]}
global.location={protocol:'http:'}
const script=require('node:fs').readFileSync('ShiftBrief.html','utf8').split('<script>')[1].split('</script>')[0]
eval(script+`
;(async()=>{
 for(const [query,units,flags] of [['Line A',400,17],['Open scratches',200,14],['Compare lines',900,26],['Night shift',430,14],['Line Z',0,0],['Q03',80,8]]){
 $('q').value=query
 await review()
 assert.equal($('units').textContent,units)
 assert.equal($('flags').textContent,flags)
 }
 $('mode').value='ai'
 global.fetch=async()=>({ok:true,json:async()=>({answer:'Sample [Q03]'})})
 await review()
 assert.equal($('answer').textContent,'Sample [Q03]')
 global.fetch=async()=>({ok:false})
 await review()
 assert.match($('status').textContent,/UNAVAILABLE/)
 console.log('UI logic passed')
})()`)
