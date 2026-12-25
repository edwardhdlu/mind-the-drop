// Work in whole UTC days so the cooldown spans DST, leap days and year changes.
function dailyCodes(date,topics,pools,weights){
 const iso=String(date).padStart(8,'0').replace(/^(....)(..)(..)$/,'$1-$2-$3')
 const day=Date.parse(iso)/86400000
 const cooldown=3
 const groups={countries:[],films:[],shows:[]}
 for(const [code,topic] of Object.entries(topics)){
  groups[topic.group||'countries']?.push(code)
 }

 function draw(index,blocked){
  // Mix nearby calendar days before drawing to avoid correlated first picks.
  let seed=Math.imul(index,0x9e3779b1)>>>0
  function random(){
   seed=(Math.imul(1664525,seed)+1013904223)>>>0
   return seed/4294967296
  }
  const eligible=pool=>pool.filter(code=>!blocked.has(code))
  const pick=pool=>pool[Math.floor(random()*pool.length)]
  const result=[pick(eligible(groups.countries)),pick(eligible(random()<.5?groups.films:groups.shows))]
  let options=Object.entries(pools).map(([group,codes])=>({
   pool:eligible(codes),weight:weights[group]??1
  })).filter(item=>item.pool.length)
  while(result.length<5){
   let ticket=random()*options.reduce((sum,item)=>sum+item.weight,0)
   const choice=options.findIndex(item=>(ticket-=item.weight)<0)
   const [{pool,weight}]=options.splice(choice,1)
   result.push(pick(pool))
   if(weight<1)options=options.filter(item=>item.weight>=1)
  }
  for(let i=result.length-1;i>0;i--){
   const j=Math.floor(random()*(i+1))
   const temp=result[i]
   result[i]=result[j]
   result[j]=temp
  }
  return result
 }

 // Seed the first three days of each week without using the previous week.
 // The last three days also exclude any overlapping draws from next week.
 // This bounds the work for any date without relying on a player's history.
 function opening(start){
  const days=[]
  for(let i=0;i<cooldown;i++)days.push(draw(start+i,new Set(days.flat())))
  return days
 }
 const offset=((day%7)+7)%7
 const start=day-offset
 const week=opening(start)
 if(offset<cooldown)return week[offset]
 const next=opening(start+7)
 for(let i=cooldown;i<=offset;i++){
  const overlap=Math.max(0,i+cooldown-6)
  const blocked=new Set([...week.slice(-cooldown),...next.slice(0,overlap)].flat())
  week.push(draw(start+i,blocked))
 }
 return week[offset]
}
