(function(){
let s=document.createElement('script');
s.src='https://download.agora.io/sdk/release/AgoraRTC_N-4.20.0.js';
document.head.appendChild(s);
let b=document.createElement('button');
b.textContent='🎙️';
b.style.cssText='position:fixed;bottom:85px;right:16px;width:56px;height:56px;z-index:9999;background:#1faa59;color:#fff;border:0;border-radius:50%;font-size:26px;box-sizing:border-box;box-shadow:0 4px 14px rgba(0,0,0,.35);display:none';
document.body.appendChild(b);
setInterval(()=>{
let t=document.body.innerText;
b.style.display=(t.includes('اكتب رسالة')||t.includes('المقاعد')||t.includes('الهدايا'))?'block':'none';
},500);
let client,track,on=false;
b.onclick=async()=>{
try{
if(on){track&&track.close();await client.leave();on=false;b.style.background='#1faa59';return}
b.textContent='⏳';
client=AgoraRTC.createClient({mode:'rtc',codec:'vp8'});
client.on('user-published',async(u,t)=>{await client.subscribe(u,t);if(t==='audio')u.audioTrack.play()});
await client.join('28914392ded944a68e571af06c004a13','Hams-Live','007eJxTYDDSlZhh9Fo8hVVX+HHk+jkXu99EhjLIH8yM3Cqzutx0520FBiMLS0MTY0ujlNQUSxOTRDOLVFNzw8Q0A7NkAwOTREPj0kbz7IZARobXO1mZmRgYwRDE52TwSMwt1vXJLEtlYGCCC7MwGBoYGAIAAtIgDg==',Math.floor(Math.random()*90000)+1000);
track=await AgoraRTC.createMicrophoneAudioTrack();
await client.publish(track);
on=true;b.textContent='🎙️';b.style.background='#e53935';
}catch(e){b.textContent='🎙️';alert(e.message)}
};
})();
