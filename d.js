(function(){
let s=document.createElement('script');
s.src='https://download.agora.io/sdk/release/AgoraRTC_N-4.20.0.js';
document.head.appendChild(s);
let b=document.createElement('button');
b.textContent='🎙️ دخول الصوت';
b.style.cssText='position:fixed;bottom:75px;left:16px;width:calc(100% - 32px);z-index:9999;background:#1faa59;color:#fff;border:0;border-radius:14px;padding:14px;font-size:17px;box-sizing:border-box';
document.body.appendChild(b);
let client,track,on=false;
b.onclick=async()=>{
try{
if(on){track&&track.close();await client.leave();on=false;b.textContent='🎙️ دخول الصوت';return}
b.textContent='⏳ جاري الدخول...';
client=AgoraRTC.createClient({mode:'rtc',codec:'vp8'});
client.on('user-published',async(u,t)=>{await client.subscribe(u,t);if(t==='audio')u.audioTrack.play()});
await client.join('28914392ded944a68e571af06c004a13','Hams-Live','007eJxTYDDSlZhh9Fo8hVVX+HHk+jkXu99EhjLIH8yM3Cqzutx0520FBiMLS0MTY0ujlNQUSxOTRDOLVFNzw8Q0A7NkAwOTREPj0kbz7IZARobXO1mZmRgYwRDE52TwSMwt1vXJLEtlYGCCC7MwGBoYGAIAAtIgDg==',Math.floor(Math.random()*90000)+1000);
track=await AgoraRTC.createMicrophoneAudioTrack();
await client.publish(track);
on=true;b.textContent='🔴 انت على المايك، اضغط للخروج';
}catch(e){b.textContent='❌ '+e.message}
};
})();
