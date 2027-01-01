setInterval(function(){
 var m=document.getElementById('a');
 if(!m)return;var PH=localStorage.getItem('ph')||'me';
 if(m.innerText.indexOf('تسجيل الخروج')<0)return;
 if(document.getElementById('ebox'))return;
 var pic=localStorage.getItem('pic_'+PH)||'';
 var fr=JSON.parse(localStorage.getItem('fr_'+PH)||'[]');
 var d=document.createElement('div');
 d.id='ebox';
 d.style.cssText='background:#fff;border-radius:16px;padding:16px;margin:12px;text-align:center;color:#222';
 d.innerHTML=
 '<img id="epic" src="'+pic+'" style="width:100px;height:100px;border-radius:50%;object-fit:cover;background:#ddd"><br>'+
 '<button id="epicb" style="margin:8px;padding:8px 16px;border:0;border-radius:20px;background:#7b2ff7;color:#fff">صورة بروفايل</button>'+
 '<input id="epicf" type="file" accept="image/*" style="display:none">'+
 '<div style="font-weight:bold;margin:8px">ID: '+PH+'</div>'+
 '<input id="efid" placeholder="اكتب ID الصديق" style="width:80%;padding:10px;border:1px solid #ccc;border-radius:10px;text-align:center"><br>'+
 '<button id="efb" style="margin:8px;padding:10px 20px;border:0;border-radius:20px;background:#00a884;color:#fff">إضافة صديق</button>'+
 '<div id="eflist" style="text-align:right"></div>';
 m.prepend(d);
 function showFr(){
  var h='<b>أصدقائي</b><br>';
  fr.forEach(function(f){h+='<div style="padding:8px;border-bottom:1px solid #eee">👤 '+f.n+'<br><small>ID: '+f.id+'</small></div>'});
  document.getElementById('eflist').innerHTML=h;
 }
 showFr();
 document.getElementById('epicb').onclick=function(){document.getElementById('epicf').click()};
 document.getElementById('epicf').onchange=function(e){
  var file=e.target.files[0];if(!file)return;
  var r=new FileReader();
  r.onload=function(){
   var img=new Image();
   img.onload=function(){
    var c=document.createElement('canvas');c.width=200;c.height=200;
    var s=Math.min(img.width,img.height);
    c.getContext('2d').drawImage(img,(img.width-s)/2,(img.height-s)/2,s,s,0,0,200,200);
    var data=c.toDataURL('image/jpeg',0.7);
    localStorage.setItem('pic_'+PH,data);
    document.getElementById('epic').src=data;
    try{db.collection('u').doc(PH).set({pic:data},{merge:true})}catch(x){}
   };
   img.src=r.result;
  };
  r.readAsDataURL(file);
 };
 document.getElementById('efb').onclick=function(){
  var id=document.getElementById('efid').value.trim();
  if(!id)return alert('اكتب الـ ID');
  if(id==PH)return alert('ده الـ ID بتاعك إنت');
  db.collection('u').doc(id).get().then(function(doc){
   if(!doc.exists)return alert('ما لقينا حساب بالـ ID ده');
   var f={id:id,n:doc.data().n||id};
   if(!fr.some(function(x){return x.id==id}))fr.push(f);
   localStorage.setItem('fr_'+PH,JSON.stringify(fr));
   try{db.collection('u').doc(PH).collection('f').doc(id).set(f)}catch(x){}
   showFr();alert('تمت إضافة '+f.n+' ✅');
  }).catch(function(){alert('حصلت مشكلة، جرب تاني')});
 };
},1000);
