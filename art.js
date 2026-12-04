(function(){
var L="#e5e7eb",R="#dc2626",O="#f97316",G="#64748b",BG="#161d33";
function T(x,y,t,c,s){if(String(t).length>15)return "";return '<text transform="translate('+x+','+y+') scale(-1,1)" direction="rtl" fill="'+(c||L)+'" font-size="'+(s||12)+'" text-anchor="middle" font-weight="bold">'+t+'</text>'}
function Pn(x,y,o){o=o||{};var c=o.c||L,a=o.a||"down",s='<g stroke="'+c+'" stroke-width="3" stroke-linecap="round" fill="none">';
s+='<circle cx="'+x+'" cy="'+(y-36)+'" r="8" fill="'+BG+'"/><line x1="'+x+'" y1="'+(y-28)+'" x2="'+x+'" y2="'+(y-8)+'"/>';
s+='<line x1="'+x+'" y1="'+(y-8)+'" x2="'+(x-8)+'" y2="'+(y+10)+'"/><line x1="'+x+'" y1="'+(y-8)+'" x2="'+(x+8)+'" y2="'+(y+10)+'"/>';
if(o.sit)s='<g stroke="'+c+'" stroke-width="3" stroke-linecap="round" fill="none"><circle cx="'+x+'" cy="'+(y-26)+'" r="8" fill="'+BG+'"/><line x1="'+x+'" y1="'+(y-18)+'" x2="'+x+'" y2="'+(y)+'"/><polyline points="'+x+','+y+' '+(x+14)+','+y+' '+(x+14)+','+(y+14)+'"/>';
var ay=o.sit?y-12:y-22;
if(a=="up")s+='<line x1="'+x+'" y1="'+ay+'" x2="'+(x-12)+'" y2="'+(ay-14)+'"/><line x1="'+x+'" y1="'+ay+'" x2="'+(x+12)+'" y2="'+(ay-14)+'"/>';
else if(a=="point")s+='<line x1="'+x+'" y1="'+ay+'" x2="'+(x+16)+'" y2="'+(ay-4)+'"/><line x1="'+x+'" y1="'+ay+'" x2="'+(x-10)+'" y2="'+(ay+10)+'"/>';
else s+='<line x1="'+x+'" y1="'+ay+'" x2="'+(x-11)+'" y2="'+(ay+10)+'"/><line x1="'+x+'" y1="'+ay+'" x2="'+(x+11)+'" y2="'+(ay+10)+'"/>';
return s+'</g>'}
function Bl(x,y,r){r=r||7;return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+O+'" stroke="#fff" stroke-width="1.5"/><path d="M'+(x-r+2)+' '+y+' Q'+x+' '+(y-3)+' '+(x+r-2)+' '+y+'" stroke="#7c2d12" fill="none" stroke-width="1.2"/>'}
function Ey(x,y,k){k=k||1;return '<g transform="translate('+x+','+y+') scale('+k+')"><path d="M-14 0 Q0 -13 14 0 Q0 13 -14 0Z" fill="'+BG+'" stroke="'+O+'" stroke-width="2.5"/><circle r="5" fill="'+O+'"/><circle r="2" fill="#000"/></g>'}
function Ar(x1,y1,x2,y2,c,d){c=c||O;var a=Math.atan2(y2-y1,x2-x1),h=7;return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+c+'" stroke-width="2.5"'+(d?' stroke-dasharray="5 4"':'')+'/><polygon fill="'+c+'" points="'+x2+','+y2+' '+(x2-h*Math.cos(a-0.5))+','+(y2-h*Math.sin(a-0.5))+' '+(x2-h*Math.cos(a+0.5))+','+(y2-h*Math.sin(a+0.5))+'"/>'}
function Cn(x,y){return '<polygon points="'+x+','+(y-12)+' '+(x-8)+','+y+' '+(x+8)+','+y+'" fill="'+O+'"/>'}
function Ck(x,y,t){return '<circle cx="'+x+'" cy="'+y+'" r="15" fill="'+BG+'" stroke="'+O+'" stroke-width="2.5"/><line x1="'+x+'" y1="'+y+'" x2="'+x+'" y2="'+(y-9)+'" stroke="'+L+'" stroke-width="2"/><line x1="'+x+'" y1="'+y+'" x2="'+(x+7)+'" y2="'+y+'" stroke="'+L+'" stroke-width="2"/>'+T(x,y+30,t,O,12)}
function Bd(x,y,w,h,t,c){return '<rect x="'+(x-w/2)+'" y="'+(y-h/2)+'" width="'+w+'" height="'+h+'" rx="6" fill="'+c+'" opacity=".92"/>'+T(x,y+4,t,"#fff",12)}
function Bu(x,y,w,t,c){c=c||O;return '<rect x="'+(x-w/2)+'" y="'+(y-14)+'" width="'+w+'" height="28" rx="14" fill="'+BG+'" stroke="'+c+'" stroke-width="2.5"/>'+T(x,y+4,t,L,12)}
function Ph(x,y,inner){return '<rect x="'+(x-30)+'" y="'+(y-48)+'" width="60" height="96" rx="9" fill="#0b1020" stroke="'+G+'" stroke-width="3"/>'+inner}
function Ct(x,y,t){return '<circle cx="'+x+'" cy="'+y+'" r="18" fill="'+R+'"/>'+T(x,y+5,t,"#fff",13)}
function Fl(x1,x2,y){return '<line x1="'+x1+'" y1="'+y+'" x2="'+x2+'" y2="'+y+'" stroke="'+G+'" stroke-width="2" stroke-dasharray="6 5"/>'}
function Ck2(x,y){return '<polyline points="'+(x+9)+','+y+' '+(x+2)+','+(y+8)+' '+(x-11)+','+(y-10)+'" fill="none" stroke="'+O+'" stroke-width="4" stroke-linecap="round"/>'}
function Xx(x,y,c){c=c||R;return '<g stroke="'+c+'" stroke-width="4" stroke-linecap="round"><line x1="'+(x-9)+'" y1="'+(y-9)+'" x2="'+(x+9)+'" y2="'+(y+9)+'"/><line x1="'+(x+9)+'" y1="'+(y-9)+'" x2="'+(x-9)+'" y2="'+(y+9)+'"/></g>'}
function Nb(x,y,w,h){var s='<rect x="'+(x-w/2)+'" y="'+(y-h/2)+'" width="'+w+'" height="'+h+'" rx="6" fill="#0b1020" stroke="'+G+'" stroke-width="2.5"/>';for(var i=1;i<4;i++)s+='<line x1="'+(x-w/2+10)+'" y1="'+(y-h/2+i*h/4.5)+'" x2="'+(x+w/2-10)+'" y2="'+(y-h/2+i*h/4.5)+'" stroke="'+G+'" stroke-width="1.5"/>';return s}
function Sc(x,y,v,t){var s='<rect x="'+(x-60)+'" y="'+(y-5)+'" width="120" height="10" rx="5" fill="#0b1020" stroke="'+G+'"/>';s+='<rect x="'+(x-60)+'" y="'+(y-5)+'" width="'+(12*v)+'" height="10" rx="5" fill="'+R+'"/>';return s+T(x,y+26,t,L,12)}
function Wv(x,y,n){var s='';for(var i=1;i<=n;i++)s+='<path d="M'+(x+i*9)+' '+(y-6-i*2)+' Q'+(x+i*9+5)+' '+y+' '+(x+i*9)+' '+(y+6+i*2)+'" fill="none" stroke="'+O+'" stroke-width="2.5"/>';return s}
function Cr(x,y,r,t){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="rgba(249,115,22,.18)" stroke="'+O+'" stroke-width="3"/>'+T(x,y+4,t,L,13)}
function W(n,body,lab){return '<svg viewBox="0 0 300 140" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="'+(lab||"")+'"><rect width="300" height="140" rx="12" fill="'+BG+'"/><g transform="translate(300,0) scale(-1,1)">'+body+'</g><circle cx="272" cy="24" r="15" fill="'+R+'"/><text x="272" y="30" fill="#fff" font-size="17" text-anchor="middle" font-weight="bold">'+n+'</text></svg>'}
var A={};
A.k1=[
W(1,Pn(70,105)+Bl(190,100,9)+Ey(70,28)+Ar(84,34,184,92,O,1)+Ck(235,100,"30 ثانية")+T(150,128,"ثبّت نظرك على الكرة الساكنة",L,11),"ثبّت النظر"),
W(2,Pn(50,105,{a:"point"})+Pn(250,105)+Bl(150,85,8)+Ar(62,75,138,80,O)+Ar(238,75,162,80,O)+Ey(150,28)+Ar(150,42,150,70,O,1)+T(150,128,"الكرة تتحرك بين زميلين",L,11),"كرة بين زميلين"),
W(3,Pn(70,105,{a:"point"})+Pn(210,105,{c:G})+'<circle cx="203" cy="119" r="10" fill="none" stroke="'+O+'" stroke-width="3"/>'+Ey(70,28)+Ar(84,34,198,108,O,1)+Ck(255,100,"10 ثانية")+T(140,132,"نقطة واحدة ثم عُد للمهمة",L,11),"نقطة واحدة"),
];
A.k2=[
W(1,Ph(70,70,T(70,60,"أحمر",O,16)+'<rect x="48" y="84" width="10" height="10" rx="2" fill="'+R+'"/><rect x="62" y="84" width="10" height="10" rx="2" fill="#2563eb"/><rect x="76" y="84" width="10" height="10" rx="2" fill="'+O+'"/>')+Ar(120,70,168,70)+T(215,62,"اختر لون الحبر",L,13)+T(215,84,"لا الكلمة",O,13)+Ck(250,98,"60 ثانية"),"ستروب"),
W(2,Pn(55,105,{a:"up"})+Bd(130,45,56,36,"مهم",R)+Bd(195,45,56,36,"تجاهل","#475569")+Pn(245,105,{a:"point"})+Ar(235,70,140,56,O,1),"لوحان"),
W(3,Pn(75,105)+Pn(225,105,{c:G,a:"up"})+'<circle cx="238" cy="78" r="12" fill="none" stroke="'+O+'" stroke-width="3"/>'+Ey(75,28)+Ar(90,34,230,76,O,1)+T(150,132,"راقب الكتف المفتوح للخصم",L,11),"كتف الخصم"),
];
A.k3=[
W(1,Ph(75,70,'<rect x="58" y="58" width="34" height="34" rx="4" fill="'+R+'"/>')+Ar(125,95,92,80)+Ct(215,60,"20")+T(215,100,"محاولة",L,12)+T(215,120,"اضغط فور ظهور المربع",O,11),"زمن الاستجابة"),
W(2,Pn(55,95,{sit:1})+T(55,128,"جلوس",L,11)+Pn(150,95)+T(150,128,"وقوف",L,11)+Pn(245,95,{a:"up"})+T(245,128,"ظهر للكرة",L,11)+Bl(100,50,6)+Bl(195,50,6),"أوضاع مختلفة"),
W(3,Pn(60,105,{a:"point"})+Bu(80,28,52,"3",R)+Ar(75,100,200,100)+Cn(225,108)+Ck(260,95,"أقل من ثانية"),"قرار سريع"),
];
A.k4=[
W(1,Pn(100,110)+'<circle cx="150" cy="40" r="7" fill="'+BG+'" stroke="'+G+'"/><circle cx="135" cy="62" r="4" fill="'+BG+'" stroke="'+G+'"/><ellipse cx="205" cy="48" rx="68" ry="30" fill="'+BG+'" stroke="'+O+'" stroke-width="2.5"/>'+Bl(205,48,10)+T(205,100,"مهارة واحدة",L,12),"اختر مهارة"),
W(2,Ey(70,30,1.2)+'<ellipse cx="150" cy="115" rx="26" ry="9" fill="#0b1020" stroke="'+L+'" stroke-width="2"/><ellipse cx="205" cy="118" rx="26" ry="9" fill="#0b1020" stroke="'+L+'" stroke-width="2"/>'+Bl(178,70,10)+Ck(250,60,"60 ثانية")+T(110,90,"من عينيك",O,13),"منظور داخلي"),
W(3,Pn(90,105)+'<rect x="150" y="30" width="110" height="80" rx="8" fill="none" stroke="'+O+'" stroke-width="2.5" stroke-dasharray="6 4"/>'+Pn(205,100,{c:G,a:"up"})+Ey(130,50,.8)+T(205,128,"تشاهد نفسك",L,12)+Ck(40,92,"60 ثانية"),"منظور خارجي"),
W(4,Pn(80,105,{a:"up"})+Wv(100,60,3)+T(160,70,"صوت",O,13)+'<path d="M200 90 q15 -35 35 -10 q-5 25 -35 10z" fill="'+R+'"/>'+T(220,118,"إحساس عضلي",L,12),"صوت وإحساس"),
W(5,Bl(60,70,10)+Xx(105,70)+Ar(125,70,170,70)+Ck2(200,70)+T(105,105,"خطأ",R,13)+T(200,105,"تصحيح",O,13)+T(150,130,"تصور الخطأ ثم تصحيحه",L,11),"خطأ ثم تصحيح"),
];
A.k5=[
W(1,Pn(60,108)+Bu(185,60,130,"عين على الكرة")+T(185,102,"1 إلى 3 كلمات",O,13)+Ar(75,78,125,62,G),"عبارة قصيرة"),
W(2,Bu(100,45,130,"عين على الكرة",O)+T(100,80,"تعليمية: مهارة دقيقة",L,11)+Bu(210,105,100,"هيا",R)+T(210,128,"تحفيزية: طاقة",L,11),"نوعان"),
W(3,Pn(70,105)+Cn(150,112)+Cn(190,112)+Ar(85,100,140,100,G)+Ct(245,60,"\u202A×10\u202C")+T(150,130,"10 تكرارات في التدريب",L,11)+Bu(95,25,60,"هيا",O),"10 تكرارات"),
W(4,'<rect x="20" y="30" width="260" height="90" rx="8" fill="none" stroke="'+G+'" stroke-width="2"/><line x1="150" y1="30" x2="150" y2="120" stroke="'+G+'" stroke-width="2"/>'+Pn(100,100)+Bl(125,100,6)+Bu(100,22,76,"هيا",O)+T(215,78,"في المباراة",R,14)+T(215,98,"بعد الإتقان",L,12),"في المباراة"),
];
A.k6=[
W(1,Nb(150,62,230,70)+T(215,65,"سلوك",O,14)+T(183,65,"+",L,14)+T(150,65,"رقم",L,14)+T(117,65,"+",L,14)+T(85,65,"وقت",R,14)+T(150,125,"هدف واحد للأسبوع",L,12),"صيغة الهدف"),
W(2,'<rect x="60" y="100" width="50" height="14" fill="'+G+'"/><rect x="110" y="86" width="50" height="28" fill="'+G+'"/><rect x="160" y="72" width="50" height="42" fill="'+O+'"/>'+Pn(185,55,{a:"up"})+T(150,132,"خطوة يومية صغيرة",L,12),"خطوة يومية"),
W(3,'<rect x="40" y="55" width="220" height="30" rx="4" fill="#0b1020" stroke="'+O+'" stroke-width="2.5"/>'+[0,1,2,3,4,5,6,7,8].map(function(i){return '<line x1="'+(60+i*22)+'" y1="55" x2="'+(60+i*22)+'" y2="'+(i%2?70:78)+'" stroke="'+O+'" stroke-width="2"/>'}).join("")+T(150,115,"كيف سأقيسه؟",L,13),"القياس"),
W(4,'<rect x="80" y="30" width="140" height="80" rx="8" fill="#0b1020" stroke="'+G+'" stroke-width="2.5"/><rect x="80" y="30" width="140" height="22" rx="8" fill="'+R+'"/>'+T(150,46,"الأحد",L,13)+Ck2(150,82)+T(150,130,"مراجعة كل أحد",L,12),"مراجعة أسبوعية"),
];
A.k7=[
W(1,[0,1,2,3].map(function(i){return '<circle cx="'+(60+i*60)+'" cy="65" r="20" fill="'+BG+'" stroke="'+O+'" stroke-width="3"/>'+T(60+i*60,71,i+1,L,16)}).join("")+Ar(80,65,100,65,G)+Ar(140,65,160,65,G)+Ar(200,65,220,65,G)+T(150,115,"3 إلى 5 أفعال ثابتة قبل المهارة",L,11),"أفعال ثابتة"),
W(2,Nb(150,60,200,80)+T(150,58,"5 كلمات",O,16)+T(150,78,"روتيني مكتوب",L,12)+T(150,125,"اكتبه باختصار",L,11),"5 كلمات"),
W(3,Pn(80,105)+Ct(190,55,"\u202A×50\u202C")+T(215,100,"في التدريب",L,13)+Ar(95,100,150,100,G),"50 مرة"),
W(4,Pn(70,105)+[1,2,3,4].map(function(i){return '<rect x="'+(130+i*28)+'" y="'+(110-i*16)+'" width="18" height="'+(i*16)+'" fill="'+(i>2?R:O)+'"/>'}).join("")+T(200,130,"ضغط تدريجي",L,12),"ضغط تدريجي"),
W(5,'<rect x="20" y="25" width="260" height="95" rx="8" fill="none" stroke="'+G+'" stroke-width="2"/>'+Pn(90,100,{a:"up"})+Bl(120,105,6)+'<rect x="175" y="60" width="40" height="36" rx="4" fill="'+O+'"/><path d="M183 60 v-10 a12 12 0 0 1 24 0 v10" fill="none" stroke="'+O+'" stroke-width="3"/>'+T(195,50,"",L)+T(247,78,"بلا تعديل",R,13),"كما هو في المباراة"),
];
A.k8=[
W(1,Cr(95,70,28,"4")+'<path d="M200 62 q-4 14 0 24 q6 4 12 0 q4 -10 0 -24" fill="none" stroke="'+L+'" stroke-width="3"/>'+Ar(185,90,200,74,O)+T(205,45,"شهيق من الأنف",O,12)+T(95,118,"الدائرة تكبر",L,11),"شهيق"),
W(2,Cr(95,70,16,"6")+'<ellipse cx="205" cy="75" rx="14" ry="7" fill="none" stroke="'+L+'" stroke-width="3"/>'+Ar(220,75,262,75,O)+T(205,45,"زفير من الفم",O,12)+T(95,118,"الدائرة تصغر",L,11),"زفير"),
W(3,[0,1,2,3,4,5,6,7,8,9].map(function(i){return '<circle cx="'+(48+i*23)+'" cy="62" r="8" fill="'+(i<6?R:"none")+'" stroke="'+R+'" stroke-width="2"/>'}).join("")+T(150,100,"10 دورات",L,15),"10 دورات"),
W(4,Sc(80,50,8,"قبل")+Sc(220,50,4,"بعد")+T(150,118,"من 1 إلى 10",O,13),"قبل وبعد"),
];
A.k9=[
W(1,Pn(80,105)+Bu(190,50,120,"نفس + كلمة",O)+Ar(95,80,140,58,G)+T(190,100,"اختر إشارتك",L,12),"إشارة"),
W(2,Pn(70,105)+Bl(120,110,6)+Xx(110,50)+Ar(125,55,180,55)+Bu(225,55,76,"إشارتي",O)+T(150,130,"بعد كل خطأ في التدريب",L,11),"بعد كل خطأ"),
W(3,Pn(70,105,{a:"point"})+Ar(95,85,200,100)+'<circle cx="215" cy="106" r="13" fill="none" stroke="'+O+'" stroke-width="3"/>'+T(215,50,"تمركز",O,14)+T(150,130,"عُد لمهمة خارجية فوراً",L,11),"مهمة خارجية"),
W(4,'<line x1="150" y1="20" x2="150" y2="120" stroke="'+G+'" stroke-width="2"/>'+Pn(80,100)+Xx(80,22)+T(80,128,"لا تحلل",L,12)+Nb(220,60,60,50)+T(220,125,"بعد المباراة",O,12),"لا تحلل أثناء اللعب"),
];
A.reset=[
W(1,Cr(150,68,26,"نفس")+T(150,125,"نفس بطيء واحد",L,12),"نفس بطيء"),
W(2,Pn(70,105)+Bu(195,60,130,"عين على الكرة")+Ar(85,80,130,66,G)+T(195,100,"جملة تعليمية قصيرة",L,12),"جملة قصيرة"),
W(3,Pn(60,105,{a:"point"})+Bl(175,100,8)+Pn(245,105,{c:G})+Ey(60,28)+Ar(75,32,168,90,O,1)+T(175,60,"أين الكرة؟",O,13)+T(245,52,"أين زميلي؟",L,12),"المهمة التالية"),
];
A.breath=[
W(1,Cr(110,70,44,"شهيق")+Ar(180,70,235,70,O)+T(215,100,"5 ثوانٍ",L,13),"شهيق"),
W(2,Cr(110,70,22,"زفير")+Ar(235,70,180,70,O)+T(215,100,"5 ثوانٍ",L,13),"زفير"),
];
window.ART=A;
window.stepsOf=function(txt){var p=String(txt).split(/\s*\d+\)\s*/).map(function(s){return s.trim()}).filter(Boolean);return p};
var E_=function(t){return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;')};
window.stepBlock=function(key,txt){var im=A[key];if(!im)return "";var st=window.stepsOf(txt);
var h='<div class="steps">';
for(var i=0;i<im.length;i++){h+='<div class="stp">'+im[i]+'<div class="stt"><b>'+(i+1)+'.</b> '+E_(st[i]||"")+'</div></div>'}
return h+'</div>'};
})();
