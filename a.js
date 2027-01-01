let API='https://firestore.googleapis.com/v1/projects/hams-live/databases/(default)/documents/';
let CR=[],L=0,N='',PH='',T=0,C=6000,F=12500,V=0,U=0,FL=0,P=0,M=0,R=null,PK=0,PO=0,RN=0,RG=0,AD=0,MS=[];
let RC=['سارة: أهلاً بيكم 🌹','نور: مساء الخير'];
function m(t){alert(t)}
function saveUser(){if(!L||AD||!PH)return;fetch(API+'users/'+PH+'?updateMask.fieldPaths=name&updateMask.fieldPaths=coins&updateMask.fieldPaths=foul',{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify({fields:{name:{stringValue:N},coins:{integerValue:C},foul:{integerValue:F}}})}).catch(e=>console.log(e))}
setInterval(saveUser,4000);
function loadCR(){fetch(API+'chargeRequests').then(x=>x.json()).then(d=>{CR=(d.documents||[]).map(o=>[o.fields.name.stringValue,o.fields.coins.integerValue,o.fields.price.integerValue,o.name,o.fields.phone?o.fields.phone.stringValue:'']);if(L&&T==3)r()}).catch(e=>console.log(e))}
setInterval(loadCR,5000);loadCR();
function add(c,p){fetch(API+'chargeRequests',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({fields:{name:{stringValue:N},phone:{stringValue:PH},coins:{integerValue:c},price:{integerValue:p}}})}).then(x=>x.json()).then(d=>{if(d.error)m('ما اتسجل: '+d.error.message);else m('اتسجل طلبك: '+c+' كوينز، حول '+p+' جنيه للوكيل')}).catch(e=>m('ما اتسجل: '+e.message))}
function del(i){return fetch('https://firestore.googleapis.com/v1/'+CR[i][3],{method:'DELETE'})}
function ok(i){let x=CR[i];fetch(API+'users/'+x[4]).then(y=>y.json()).then(d=>{let cur=d.fields?+d.fields.coins.integerValue:0,fl=d.fields?+d.fields.foul.integerValue:0;return fetch(API+'users/'+x[4]+'?updateMask.fieldPaths=coins&updateMask.fieldPaths=foul',{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify({fields:{coins:{integerValue:cur+ +x[1]},foul:{integerValue:fl}}})})}).then(()=>del(i)).then(()=>{m('وصلت '+x[1]+' كوينز لي '+x[0]+' ✅');loadCR()}).catch(e=>m('حصلت مشكلة: '+e.message))}
function no(i){del(i).then(()=>{m('رفضت طلب '+CR[i][0]);loadCR()})}
let RM=[['غرفة الونسة السودانية','سارة',12,340],['سهرة الغناء','نور',8,512],['مسابقات وجوائز','ريم',20,890]];
function pay(x){if(C<x){m('كوينزك ما بتكفي، اشحن أول');return 0}C-=x;saveUser();return 1}
function pr(l){return l[Math.floor(Math.pow(Math.random(),2)*l.length)]}
function login(){let n=document.getElementById('n').value.trim(),p=document.getElementById('p').value.trim();if(!n||!p)return m('اكتب اسمك ورقمك');N=n;PH=p.replace(/[^0-9]/g,'');AD=(n=='همس ليف'&&p=='r12a3n5$')?1:0;if(AD){L=1;r();m('أهلاً بيك يا أدمن 👑');return}fetch(API+'users/'+PH).then(x=>x.json()).then(d=>{if(d.fields){C=+d.fields.coins.integerValue;F=+d.fields.foul.integerValue}else{C=6000;F=12500;L=1;saveUser()}L=1;r();m('أهلاً '+N+'، كوينزك '+C)}).catch(e=>{L=1;r();m('أهلاً '+N)})}
