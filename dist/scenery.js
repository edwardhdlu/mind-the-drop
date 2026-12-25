// Paint the skyline at a low native resolution so all edges align to the pixel grid.
function landscape(){
 const canvas=document.getElementById('land'),c=canvas.getContext('2d')
 const w=canvas.width=360,h=canvas.height=Math.round(360*innerHeight/innerWidth)
 const horizon=Math.round(innerWidth>900?h*.67:Math.min(h*.67,300)),sun=innerWidth>900?148:220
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
 const r=Math.min(44,Math.floor(h*.17)),sy=Math.round(horizon-r*.94)
 for(let y=-r;y<=r;y++){
  let a=Math.floor(Math.sqrt(r*r-y*y))
  if(y<0||y%6<4)box(y<0?'#fff6b1':'#ffdb83',sun-a,sy+y,a*2,1)
 }
 for(let i=0;i<14;i++){
  let x=rng()*w,y=horizon*(.43+rng()*.48)
  for(let j=0;j<8;j++)box('#ffa0aa77',x+rng()*42,y-Math.floor(rng()*4)*2,6+rng()*24,2)
 }
 for(let j=0;j<3;j++){
  let noise=0
  for(let x=0;x<w;x++){
   noise=noise*.88+rng()*2-1
   let y=horizon+j*horizon*.12-Math.abs(Math.sin(x*.023+j*1.7))*horizon*.22+Math.sin(x*.068+j)*6+noise
   box(['#96518f','#573979','#33275d'][j],x,y,1,h)
   if(j===0)box('#ee8b9a',x,y,1,1)
  }
 }
 for(let x=0;x<w;x++){
  let y=Math.min(h*.88,horizon+66)+Math.sin(x*.05)*6
  box('#191633',x,y,1,h)
  if(x%3)continue
  let size=5+Math.floor(20*rng())
  for(let k=0;k<size;k++){let a=Math.floor(k/5);box('#191633',x-a,y-size+k,2*a+1,3)}
 }
}
landscape()
window.addEventListener('resize',landscape)
