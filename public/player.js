
let current;
function stopPlayback(){
 if(current){current.pause();current=null}
}
function playClip(id,el,{rate=1,start,error}={}){
 stopPlayback();window.speechSynthesis?.cancel();
 const player=new Audio(window.kotobaAudio?.[id]||'/audio/'+id+'.mp3');
 player.playbackRate=rate;player.preservesPitch=true;
 const stop=()=>{el.classList.remove('playing');if(current===player)current=null};
 const fail=()=>{if(current!==player)return;stop();error?.()};
 current=player;
 player.onplaying=()=>{if(current===player){el.classList.add('playing');start?.()}};
 player.onended=stop;
 player.onerror=fail;
 player.onpause=stop;
 player.play().catch(fail);
}
export {playClip,stopPlayback};
