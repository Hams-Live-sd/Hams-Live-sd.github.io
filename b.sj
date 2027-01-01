let GN='قلب,وردة,قهوة,شاي,كب كيك,شوكولاتة,بالونة,دبدوب,بوسة,هلال,نجمة,مايك,سماعة,كعب,شنطة,روج,ألماسة,بوكيه,فراشة,حمامة,عربية,موتر,تلفون,خاتم,تاج صغير,حصان,أسد,جمل,مركب,تاج دهب,لاندكروزر,جزيرة,طيارة,صاروخ,قصر,ألماسة كبيرة,بركان,مجرة,سفينة فضاء,تاج الملك,تنين,يونيكورن,نار همس,برق,إعصار,كأس همس,كنز,كوكب الأرض,شمس,أسطورة همس'.split(',');
let GE='❤️ 🌹 ☕ 🍵 🧁 🍫 🎈 🧸 💋 🌙 ⭐ 🎤 🎧 👠 👜 💄 💎 🌺 🦋 🕊️ 🚗 🏍️ 📱 💍 👑 🐎 🦁 🐪 ⛵ 👑 🚙 🏝️ ✈️ 🚀 🏰 💎 🌋 🌌 🛸 👑 🐉 🦄 🔥 ⚡ 🌪️ 🏆 💰 🌍 ☀️ 👑'.split(' ');
let GP=[10,20,30,40,50,60,80,100,120,150,200,250,300,350,400,450,500,600,700,800,1000,1200,1500,2000,2500,3000,3500,4000,4500,5000,6000,7000,8000,9000,10000,12000,15000,18000,20000,25000,30000,35000,40000,45000,50000,60000,70000,80000,90000,100000];
function gift(i){if(pay(GP[i])){RC.push(N+' أهدى '+GE[i]+' '+GN[i]+' ل'+R[1]);r();m('وصلت، بيصلها '+(GP[i]*25)+' فول')}}
function luck(x,a,b){if(!pay(x))return;let pool=GP.map((p,i)=>i).filter(i=>GP[i]>=a&&GP[i]<=b),i=pr(pool);r();saveUser();m('🎁 طلعت '+GE[i]+' '+GN[i]+' بقيمة '+GP[i])}
function rain(){if(RN)return m('المطر شغال');if(!pay(1000))return;RN=1;RG=0;RC.push('🌧️ '+N+' نزل مطر');document.getElementById('rain').style.display='flex';r();setTimeout(()=>{RN=0;document.getElementById('rain').style.display='none';saveUser();m('جمعت '+RG)},30000)}
function cr(){if(RN){let g=1+Math.floor(Math.random()*5);C+=g;RG+=g}}
function games(){document.getElementById('x').innerHTML=`<button onclick="wheel()">🎡 عجلة الحظ 50</button><button onclick="pk()">⚔️ PK ادعم 100</button><button onclick="tre()">🎁 الكنز 100</button><button onclick="dice()">🎲 النرد 20</button><button onclick="guess()">🔢 خمن الرقم 30</button>`}
function wheel(){if(pay(50)){let p=pr([0,10,20,50,100,200,500]);C+=p;r();saveUser();m(p?'كسبت '+p:'حظ أوفر')}}
function pk(){if(pay(100)){PK+=100;PO+=Math.floor(Math.random()*150);r();m('PK '+PK+' ضد '+PO)}}
function tre(){if(pay(100)){let p=pr([10,50,100,300,1000]);C+=p;r();saveUser();m('الكنز '+p)}}
function dice(){if(pay(20)){let d=1+Math.floor(Math.random()*6);if(d==6)C+=100;r();saveUser();m('جبت '+d)}}
function guess(){let s=1+Math.floor(Math.random()*5),g=prompt('خمن 1 لي 5');if(g&&pay(30)){if(+g==s){C+=150;m('صاح كسبت 150')}else m('غلط، كان '+s);r();saveUser()}}
function gifts(){document.getElementById('x').innerHTML='<div class="grid">'+GN.map((g,i)=>`<div class="gift" onclick="gift(${i})"><b>${GE[i]}</b>${g}<br>${GP[i]}</div>`).join('')+'</div>'}
