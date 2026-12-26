const themes={
 sports:['NBA players','NFL quarterbacks','soccer players','MLB players','NHL players','tennis players','golfers','F1 drivers','cricketers'],
 geography:['countries','US cities','islands','river systems','lakes','mountain peaks','volcanoes','landmarks','roller coasters'],
 animals:['land animals','marine mammals','mammals','dog breeds','birds','dinosaurs'],
 entertainment:['films','shows','music artists','games'],
 food:['menu items','fruits and vegetables','cereals','candy','drinks'],
 science:['elements','solar system objects','stars','astronauts']
}
const themeFor=Object.fromEntries(Object.entries(themes).flatMap(([theme,groups])=>
 groups.map(group=>[group,theme])
))

// Work in whole UTC days so cooldown behavior is independent of local timezone.
function dailyCodes(date,pools,weights){
 const iso=String(date).padStart(8,'0').replace(/^(....)(..)(..)$/,'$1-$2-$3')
 const day=Date.parse(iso)/86400000
 const cooldown=3
 const questions=Object.entries(pools).flatMap(([group,codes])=>{
  const favored=['geography','entertainment'].includes(themeFor[group])
  return codes.map(code=>({code,weight:weights[code]??weights[group]??(favored?5:1)}))
 })
 function randomFor(seed){return ()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}}
 function draw(index,blocked){
  const random=randomFor(Math.imul(index,0x9e3779b1)>>>0)
  const result=[]
  const available=questions.filter(q=>!blocked.has(q.code))
  while(result.length<5){
   let ticket=random()*available.reduce((sum,q)=>sum+q.weight,0)
   const choice=available.findIndex(q=>(ticket-=q.weight)<0)
   result.push(available.splice(choice,1)[0].code)
  }
  for(let i=result.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[result[i],result[j]]=[result[j],result[i]]}
  return result
 }
 const offset=((day%7)+7)%7
 const start=day-offset
 // Fix each week's first three draws independently. When filling the
 // remaining dates, exclude any upcoming draws within the cooldown too.
 function opening(anchor){
  const days=[]
  for(let i=0;i<cooldown;i++)days.push(draw(anchor+i,new Set(days.flat())))
  return days
 }
 const week=opening(start)
 if(offset<cooldown)return week[offset]
 const next=opening(start+7)
 for(let i=cooldown;i<=offset;i++){
  const overlap=Math.max(0,i+cooldown-6)
  const neighbors=week.slice(-cooldown).concat(next.slice(0,overlap))
  week.push(draw(start+i,new Set(neighbors.flat())))
 }
 return week[offset]
}
