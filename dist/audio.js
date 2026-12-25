// The offsets select individual Sound recordings in the bundled effects file.
const playCue=(()=>{
 const toggle=document.getElementById('sound')
 const cues={
  select:[0,.19,1,.38],
  build:[0,.19,1.4,.36],
  jump:[.97,.93,1.55,.24],
  land:[1.97,.27,1,.29],
  damage:[1.97,.27,.48,.42]
 }
 let context,buffer,loading,enabled=true
 try{enabled=localStorage.getItem('dropAudio')!=='off'}catch{}
 function update(){toggle.setAttribute('aria-pressed',String(enabled));toggle.title=enabled?'Mute effects':'Enable effects'}
 const bytes=fetch('arcade.wav').then(r=>r.arrayBuffer()).catch(()=>null)
 function unlock(){
  if(!enabled||!window.AudioContext)return
  context??=new AudioContext()
  if(context.state==='suspended')context.resume().catch(()=>{})
  loading??=bytes.then(data=>context.decodeAudioData(data)).then(decoded=>{buffer=decoded}).catch(()=>{loading=null})
 }
 for(const event of ['pointerdown','keydown'])document.addEventListener(event,unlock,{capture:true})
 const active=new Set()
 function play(name){
  if(!enabled)return
  if(!buffer){
   const requested=performance.now()
   loading?.then(()=>{if(buffer&&performance.now()-requested<160)play(name)})
   return
  }
  const [offset,length,speed,level]=cues[name]
  const clip=context.createBufferSource(),gain=context.createGain()
  clip.buffer=buffer
  clip.playbackRate.value=speed
  gain.gain.value=level
  clip.connect(gain).connect(context.destination)
  clip.onended=()=>active.delete(clip)
  active.add(clip)
  clip.start(0,offset,length)
 }
 toggle.onclick=()=>{
  enabled=!enabled
  try{localStorage.setItem('dropAudio',enabled?'on':'off')}catch{}
  update()
  if(enabled){unlock();loading?.then(()=>play('select'))}
  else for(const clip of active)clip.stop()
 }
 update()
 return play
})()
