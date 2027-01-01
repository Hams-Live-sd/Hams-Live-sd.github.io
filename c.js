function r(){
let a=document.getElementById('a');
if(!L){a.innerHTML=`<h1>🎙️ همس ليف</h1><p style="text-align:center;color:#aaa">ونسة سودانية لايف</p><input id="n" placeholder="اسمك"><input id="p" placeholder="رقم تلفونك"><button onclick="login()">دخول</button>`;return}
let h=`<h1>🎙️ همس ليف</h1><p style="text-align:center">${N}${AD?' 👑 أدمن':''} | ${C} كوينز | ${F} فول</p>`;
if(T==0&&R){
h+=`<h2 style="text-align:center">${R[0]} - ${R[1]} 👑</h2>`;
if(PK)h+=`<p style="text-align:center;color:#f5c542">⚔️ ${PK} | ${PO}</p>`;
h+='<div class="seats">'+Array.from({length:R[2]},(_,i)=>`<div class="seat ${i==1&&M?'on':''}">${i==0?'👑':i==1&&M?'🎙️':'🎤'}</div>`).join('')+'</div>';
h+=`<button onclick="M=!M;r()">${M?'انزل من المايك':'اطلب مقعد مايك 🎤'}</button>`;
h+=`<button onclick="gifts()">🎁 الهدايا الـ50</button><button onclick="games()">🎮 الألعاب</button>`;
h+=`<button onclick="luck(300,10,500)">🥉 حظ 300</button><button onclick="luck(500,30,1000)">🥈 حظ 500</button><button onclick="luck(1000,20,5000)">🥇 حظ 1000</button><button onclick="rain()">🌧️ المطر 1000</button><div id="x"></div><hr>`;
h+=RC.map(c=>`<p>${c}</p>`).join('');
h+=`<input id="rc" placeholder="اكتب في الغرفة"><button onclick="let v=document.getElementById('rc').value;if(v){RC.push(N+': '+v);r()}">إرسال</button><button onclick="R=null;M=0;r()">خروج</button>`;
}
else if(T==0){
h+=RM.map((x,i)=>`<div class="card" onclick="R=RM[${i}];r()"><b>${x[0]}</b><br>المضيفة ${x[1]} - ${x[2]} مقعد - ${x[3]} مستمع 🎤</div>`).join('');
h+=`<button onclick="if(pay(5000)){V=1;r();m('بقيت VIP')}">👑 VIP - 5000</button>`;
h+=`<button onclick="if(!U){if(pay(1000)){U=1;r();m('اتفتح للأبد')}}else m(V?'غرفتك 20 مقعد':'غرفتك 12 مقعد')">إنشاء غرفة - 1000</button>`;
h+=`<h3 style="color:#f5c542">🏆 ترتيب اليوم</h3><p>1- سارة 125000 فول</p><p>2- نور 98000</p><p>3- ريم 76000</p>`;
}
else if(T==1){
h+='<p style="text-align:center">الشحن: بنكك / أوكاش / فوري</p>';
h+=[[1000,50000],[5000,200000],[10000,350000],[50000,1500000]].map(p=>`<button onclick="add(${p[0]},${p[1]})">${p[0]} كوينز = ${p[1]} جنيه</button>`).join('');
}
else if(T==2){
h+=`<label><input type="checkbox" style="width:auto" ${FL?'checked':''} onchange="FL=this.checked;r()"> بنتابع بعض أنا وسارة</label>`;
if(!P)h+=`<button onclick="if(FL){P=1;r();m('اتفتحت مجاناً')}else if(pay(20)){P=1;r();m('اتفتحت')}">${FL?'فتح مجاناً':'فتح سارة - 20'}</button>`;
else h+=MS.map(x=>`<p>${x}</p>`).join('')+`<input id="pm" placeholder="رسالتك"><button onclick="let v=document.getElementById('pm').value;if(v){MS.push(v);r()}">إرسال</button>`;
}
else{
h+=`<p style="text-align:center">${N} | مستوى 1 ${V?'👑 VIP':''}</p>`;
h+=`<button onclick="if(F<10000)m('أقل من 10000');else{F-=10000;r();saveUser();m('السحب الخميس')}">سحب الفول - أقل شي 10000</button>`;
if(AD){
h+=`<h3 style="color:#f5c542">🛠️ الإدارة</h3><p><b>طلبات الشحن: ${CR.length}</b></p>`;
h+=CR.length?CR.map((x,i)=>`<div class="card"><b>${x[0]}</b> (${x[4]})<br>${x[1]} كوينز = ${x[2]} جنيه<button class="ok" onclick="ok(${i})">✅ قبول، التحويل وصل</button><button class="no" onclick="no(${i})">❌ رفض</button></div>`).join(''):'<p>ما في طلبات هسي</p>';
h+=`<button onclick="m('الخميس')">طلبات السحب: 2</button><button onclick="m('عمولة 10%')">الوكلاء</button><button onclick="m('ما في بلاغات')">البلاغات: 0</button>`;
}
}
a.innerHTML=h+`<div class="tabs"><button onclick="T=0;r()">🎤</button><button onclick="T=1;r()">💰</button><button onclick="T=2;r()">💬</button><button onclick="T=3;r()">👤</button></div>`;
}
r();
