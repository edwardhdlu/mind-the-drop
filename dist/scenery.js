// Paint the skyline at a low native resolution so all edges align to the pixel grid.
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)')
let panX=0, panY=0, composite, frame, previousTime, elapsed=0
function followJumper(x,y){
 panX=x
 panY=y
}
function landscape(){
 const canvas=document.getElementById('land'),screen=canvas.getContext('2d')
 const w=canvas.width=360,h=canvas.height=Math.round(360*innerHeight/innerWidth)
 const horizon=Math.round(innerWidth>900?h*.67:Math.min(h*.67,300)),sun=innerWidth>900?148:220
 const layers=[]
 let c
 function layer(dx,dy,speed=0){
  const image=document.createElement('canvas')
  image.width=w
  image.height=h+dy+8
  c=image.getContext('2d')
  c.translate(0,8)
  layers.push({image,dx,dy,speed})
 }
 // Tile moving ridges edge-to-edge. The sun stays in view on a slow arc.
 composite=()=>{
  const moving=!reducedMotion.matches
  const x=moving?panX:0,y=moving?panY:0,time=moving?elapsed:0
  for(const {image,dx,dy,speed} of layers){
   const drift=speed?speed*time:dx*Math.sin(time*.23)
   const left=Math.round(dx*x+drift)%w
   const top=8+Math.round(dy*y)
   screen.drawImage(image,-left,-top)
   if(speed&&left)screen.drawImage(image,w-left,-top)
  }
 }
 layer(0,0)
 let seed=123
 const rng=()=>((seed=seed*16807%2147483647)/2147483647)
 function box(color,x,y,a,b){c.fillStyle=color;c.fillRect(Math.round(x),Math.round(y),Math.round(a),Math.round(b))}
 const sky=c.createLinearGradient(0,0,0,horizon)
 ;['#161036','#35216a','#70429b','#d55b9b','#ff8c70','#ffce7a'].forEach((col,i)=>sky.addColorStop(i/5,col))
 box(sky,0,0,w,h)
 for(let i=0;i<112;i++){
  const x=rng()*w,y=rng()*horizon*.7
  box('#ffeec3',x,y,1,1)
  if(i%11===0){box('#ffcbbb',x-1,y,3,1);box('#ffcbbb',x,y-1,1,3)}
 }
 layer(8,3)
 const r=Math.min(44,Math.floor(h*.17)),sy=Math.round(horizon-r*.94)
 for(let y=-r;y<=r;y++){
  let a=Math.floor(Math.sqrt(r*r-y*y))
  if(y<0||y%6<4)box(y<0?'#fff6b1':'#ffdb83',sun-a,sy+y,a*2,1)
 }
 layer(13,5,2)
 for(let i=0;i<14;i++){
  let x=rng()*(w-76),y=horizon*(.43+rng()*.48)
  for(let j=0;j<8;j++)box('#ffa0aa77',x+rng()*42,y-Math.floor(rng()*4)*2,6+rng()*24,2)
 }
 for(let j=0;j<3;j++){
  const travel=[24,44,68][j]
  layer(travel,[8,13,20][j],[3,5,8][j])
  let noise=0
  for(let x=0;x<w;x++){
   noise=noise*.88+rng()*2-1
   const angle=2*Math.PI*x/w
   const ridge=Math.abs(Math.sin(angle*1.5+j*1.7))
   let y=horizon+j*horizon*.12-ridge*horizon*.22+Math.sin(angle*4+j)*6+noise*Math.min(1,x/8,(w-x)/8)
   box(['#96518f','#573979','#33275d'][j],x,y,1,h+40)
   if(j===0)box('#ee8b9a',x,y,1,1)
  }
 }
 layer(98,28,12)
 for(let x=0;x<w;x++){
  let y=Math.min(h*.88,horizon+66)+Math.sin(x*6*Math.PI/w)*6
  box('#191633',x,y,1,h+40)
  if(x%3||x<4||x>=w-4)continue
  let size=5+Math.floor(20*rng())
  for(let k=0;k<size;k++){let a=Math.floor(k/5);box('#191633',x-a,y-size+k,2*a+1,3)}
 }
 composite()
}
function tick(now){
 // Skip redundant paints between pixel steps and freeze time on hidden tabs.
 if(now-previousTime>=1000/30){
  elapsed+=Math.min(100,now-previousTime)/1000
  previousTime=now
  composite()
 }
 frame=requestAnimationFrame(tick)
}
function syncMotion(){
 cancelAnimationFrame(frame)
 previousTime=performance.now()
 composite()
 if(!reducedMotion.matches&&!document.hidden)frame=requestAnimationFrame(tick)
}
landscape()
syncMotion()
reducedMotion.addEventListener('change',syncMotion)
document.addEventListener('visibilitychange',syncMotion)
window.addEventListener('resize',landscape)
