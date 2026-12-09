(function(){
'use strict';
const START=new Date(2026,11,14), SUMMER=new Date(2027,5,1), SWIM=new Date(2027,2,15);
const SK='yaza-hazirlik-v1';
const pad=n=>String(n).padStart(2,'0');
const key=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const diff=(a,b)=>Math.round((Date.UTC(b.getFullYear(),b.getMonth(),b.getDate())-Date.UTC(a.getFullYear(),a.getMonth(),a.getDate()))/864e5);
const $=s=>document.querySelector(s);
let S={};try{S=JSON.parse(localStorage.getItem(SK))||{}}catch(e){}
['done','prep','swim'].forEach(k=>S[k]=S[k]||{});S.log=S.log||[];S.msg=S.msg||0;
const save=()=>{try{localStorage.setItem(SK,JSON.stringify(S))}catch(e){}};

const MSG=[
"Bugün mükemmel olmak zorunda değilsin. Sadece başla.",
"20 dakika. Gerisini yarınki sen düşünür.",
"Motivasyon gelmezse alışkanlık devreye girer. Alışkanlığı kuruyoruz.",
"Dambılı eline almak zaten işin yarısı.",
"Her antrenman yaza bir adım daha yaklaştırır.",
"Kıyafetini giy. Karar vermen gereken tek şey bu.",
"Bugünkü sen, altı ay sonraki sana teşekkür edecek.",
"Hafif ağırlık, düzgün hareket, bitirdiğinde iyi hissetmek. Plan bu.",
"Boynun ve belin için akıllıca antrenman yapıyorsun. Bu güçlü bir karar.",
"Kaçırdığın gün başarısızlık değil. Yarın yeniden başla, yeter.",
"Hızlı değil, düzenli olan kazanır.",
"Aynada değişimi hemen görmezsin. Ama enerjin ilk haftalarda değişir.",
"Bu hafta 3 gün. Sadece 3 gün. Yapabilirsin.",
"Yüzmeyi öğrenmek için güçlü bir omuz ve sağlam bir kor işine yarar. Bugünkü set bunun için.",
"43 yaşında başlamak geç değil. Altı ay sonra bugüne bakıp gülümseyeceksin.",
"Ağırlığı değil, formu artır. Önce form.",
"Bugün ter dökmek zorunda değilsin. Hareket etmen yeterli.",
"Telefonu bırak, ilk seti yap. Sonrası kolay gelir.",
"Her tekrar, belini ve boynunu biraz daha korur.",
"Küçük kazanımlar toplanır. Bugün bir tane ekle.",
"Antrenman bittiğinde pişman olan kimse yok.",
"Yaz gelecek. Sen hazır olacaksın.",
"Kendine verdiğin sözü tut. Bugün küçük bir söz: ilk seti yap.",
"Mart’ta suya gireceksin. Bugünkü hareketler o ilk dersi rahatlatacak.",
"Düşünme, başla. Isınma beş dakika sürer.",
"Ağrı yoksa devam, ağrı varsa dur. Akıllı sporcu böyle yapar.",
"Bir önceki antrenmandan bir tekrar fazlası bile ilerlemedir.",
"Sabah ya da akşam fark etmez. Bugün yap, yeter.",
"Bu program seni yormak için değil, alıştırmak için yazıldı.",
"İşaretlediğin her gün, kendine verdiğin küçük bir kanıt."
];
const DONE_MSG=["Bugünkü iş tamam. Harika iş çıkardın!","Bir antrenman daha cebinde. Yaza bir adım daha.","Alışkanlık böyle kurulur. Tebrikler.","Söz verdiğini yaptın. Şimdi su iç ve dinlen."];
const WARM=["Yerinde tempolu adım: 2 dk","Kedi-deve: 8 tekrar, yavaş","Çene içe çekme: 8 tekrar (boynu uzat, çeneyi hafifçe geri al)","Kuş-köpek: 5 tekrar/taraf","Kalça köprüsü (dambılsız): 8 tekrar"];
const COOL=["Çocuk pozu: 30 sn, nefesini yavaşça ver","Sırtüstü dizleri göğse çek: 20 sn (yumuşak)","Göğüs açma (kapı kenarı): 20 sn/taraf","Boyun yana eğme: 15 sn/taraf, zorlamadan"];
const EX={
A:[
{id:'a1',n:'Bench’e oturup kalkma',g:'Bacak',h:'Dambılı göğsünde tut. Kalçanı bench’e hafifçe değdirip kalk.',t:'Sırtın düz, bakışın ileride.',q:'goblet squat bench nasıl yapılır',p:['2 × 10','3 × 10','3 × 12']},
{id:'a2',n:'Dambıl göğüs presi',g:'Göğüs',h:'Bench’te sırtüstü, ayaklar yerde. Kürek kemiklerini bench’e sıkıştır.',t:'Hafif tut. Beli çok kavislendirme.',q:'dambıl göğüs presi bench nasıl yapılır',p:['2 × 10','3 × 10','3 × 8–10']},
{id:'a3',n:'Tek kol dambıl row',g:'Sırt',h:'Bir el ve bir diz bench’te, sırt düz. Dirseği kalçana doğru çek.',t:'Gövde dönmesin. Boynun nötr kalsın.',q:'tek kol dambıl row nasıl yapılır',p:['2 × 10/kol','3 × 10/kol','3 × 10–12/kol']},
{id:'a4',n:'Kalça köprüsü',g:'Kalça',h:'Sırtüstü, dizler bükük. Kalçanı sıkarak kaldır.',t:'Beli değil kalçayı kullan. Üstte 1 sn bekle.',q:'glute bridge nasıl yapılır',p:['2 × 12','3 × 12','3 × 12 (dambıl kalçada)']},
{id:'a5',n:'Ölü böcek (dead bug)',g:'Kor',h:'Sırtüstü, kollar yukarı, dizler 90°. Karşı kol ve bacağı yavaşça uzat.',t:'Bel yere yapışık kalsın.',q:'dead bug egzersizi nasıl yapılır',p:['2 × 6/taraf','3 × 8/taraf','3 × 10/taraf']},
{id:'a6',n:'Diz üstü plank',g:'Kor',h:'Dirsekler omuz altında, diz yerde. Baştan dize düz çizgi.',t:'Bel çökmesin. Nefes tutma.',q:'diz üstü plank nasıl yapılır',p:['2 × 15 sn','3 × 20 sn','3 × 30 sn']}],
B:[
{id:'b1',n:'Bench’e adım çıkma',g:'Bacak',h:'Alçak bench’e bir ayakla çık, kontrollü in. İlk haftalarda dambılsız.',t:'Dengeni bulana kadar duvara yakın yap.',q:'step up egzersizi nasıl yapılır',p:['2 × 8/bacak','3 × 8/bacak','3 × 10/bacak']},
{id:'b2',n:'Oturarak omuz presi',g:'Omuz',h:'Bench’i dik ayarla, sırtını dayat. Hafif dambıllarla yukarı it.',t:'Boynunda gerilme olursa yan omuz kaldırışına geç.',q:'oturarak dambıl omuz presi nasıl yapılır',p:['2 × 10 (hafif)','3 × 10','3 × 8–10']},
{id:'b3',n:'Yan omuz kaldırışı',g:'Omuz',h:'Dirsekler hafif bükük, kolları omuz hizasına kadar kaldır.',t:'Çok hafif dambıl. Omuzları kulağa çekme.',q:'dambıl yan omuz kaldırış nasıl yapılır',p:['2 × 12','3 × 12','3 × 12–15']},
{id:'b4',n:'Çekiç curl',g:'Kol',h:'Avuç içleri birbirine bakar, dirsekler gövdeye yakın.',t:'Sallanma yok, sırt dik.',q:'hammer curl nasıl yapılır',p:['2 × 10','3 × 10','3 × 10–12']},
{id:'b5',n:'Sırtüstü triceps uzatma',g:'Kol',h:'Bench’te sırtüstü. Dirsekler sabit, dambılı yavaşça indir, uzat.',t:'Çok hafif başla. Dirsekte ağrı olursa bırak.',q:'dambıl lying triceps extension nasıl yapılır',p:['2 × 10','3 × 10','3 × 12']},
{id:'b6',n:'Kuş-köpek (bird-dog)',g:'Kor',h:'Dört ayak üstü. Karşı kol ve bacağı uzat, 2 sn bekle.',t:'Kalçan yana kaymasın.',q:'bird dog egzersizi nasıl yapılır',p:['2 × 6/taraf','3 × 8/taraf','3 × 10/taraf']},
{id:'b7',n:'Diz üstü yan plank',g:'Kor',h:'Dirsek omuz altında, kalçayı kaldır.',t:'Vücut tek çizgi.',q:'diz üstü yan plank nasıl yapılır',p:['2 × 15 sn/taraf','3 × 20 sn/taraf','3 × 30 sn/taraf']}]
};
const STEPS={
a1:["Ayaklar omuz genişliğinde, bench’e sırtın dönük, dambılı göğsünde tut.","Kalçanı geriye iterek yavaşça otur, bench’e değer değmez kalk.","Dizler ayak ucuyla aynı yöne baksın, sırt düz kalsın."],
a2:["Bench’e sırtüstü uzan, ayaklar yerde, dambıllar göğüs hizasında.","Dambılları nefes vererek yukarı it, kollar neredeyse düzelsin.","Yavaşça göğüs hizasına indir. Belini zorlama."],
a3:["Bir elin ve aynı taraf dizin bench’te, sırt yere paralel ve düz.","Diğer elindeki dambılı dirseğinle kalçana doğru çek.","Yavaşça indir. Setin yarısında tarafı değiştir."],
a4:["Sırtüstü yat, dizler bükük, ayaklar kalça genişliğinde.","Topuklarından iterek kalçanı kaldır, üstte 1 sn sık.","Yavaşça indir. Belini kavislendirme."],
a5:["Sırtüstü yat, kollar tavana, dizler 90° havada.","Bir kolu ve karşı bacağı yavaşça uzat, belin yerden kalkmasın.","Başlangıca dön, diğer tarafa geç."],
a6:["Dirsekler omuz altında, dizler yerde.","Baştan dizlere kadar düz bir çizgi kur, karnını sık.","Nefes alıp vererek süreyi tamamla."],
b1:["Alçak bir bench’in karşısında dur.","Bir ayağınla bench’e çık, kalçanı sıkarak ayağa kalk.","Kontrollü in. Tekrarları bitirip bacağı değiştir."],
b2:["Bench’i dik ayarla, sırtını tamamen yasla.","Dambılları omuz hizasından yukarı it.","Yavaşça indir. Boynun gerilirse yan kaldırışa geç."],
b3:["Ayakta, dambıllar yanlarda, dirsekler hafif bükük.","Kolları omuz hizasına kadar yana kaldır.","Yavaşça indir, omuzlarını kulağına çekme."],
b4:["Ayakta, avuç içleri birbirine dönük.","Dirsekleri sabit tutarak dambılları omuza çek.","Yavaşça indir, gövdeyi sallama."],
b5:["Bench’e sırtüstü uzan, dambılları göğsün üstünde tut.","Dirsekleri sabit tutarak dambılları alnının arkasına indir.","Kolunu uzatarak yukarı it. Ağrı olursa dur."],
b6:["Dört ayak üstü ol, eller omuz altında.","Bir kolu ve karşı bacağı uzat, 2 sn bekle.","Başlangıca dön, tarafı değiştir. Kalçan yana kaymasın."],
b7:["Yan yat, dirsek omuz altında, dizler bükük.","Kalçanı kaldırıp baştan dize düz çizgi yap.","Süreyi tamamla, sonra tarafı değiştir."]};
[].concat(EX.A,EX.B).forEach(e=>e.s=STEPS[e.id]);
const esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const EXBASE={A:EX.A.slice(),B:EX.B.slice()};
const ALT={
a4:{id:'a4k',n:'Kalça itişi (hip thrust)',g:'Kalça',h:'',t:'Üstte kalçanı sık, belini kavislendirme.',q:'dumbbell hip thrust bench nasıl yapılır',p:['2 × 10','3 × 10','3 × 12'],s:['Sırtının üst kısmını bench kenarına yasla, dizler bükük, dambıl kalçanın üstünde.','Topuklarından iterek kalçanı yukarı kaldır, üstte kalçanı sık.','Çeneni hafif içe al, yavaşça in. Belini kavislendirme.']},
b4:{id:'b4k',n:'Sumo squat',g:'Bacak',h:'',t:'Dizler ayak ucuyla aynı yöne baksın.',q:'dumbbell sumo squat nasıl yapılır',p:['2 × 10','3 × 10','3 × 12'],s:['Ayaklar omuzdan geniş, ayak uçları dışa dönük, dambılı iki elle önünde tut.','Dizler ayak ucuna bakacak şekilde kalçanı aşağı indir.','Topuklarından iterek kalk, üstte kalçanı sık.']},
b5:{id:'b5k',n:'Eşek tekmesi (donkey kick)',g:'Kalça',h:'',t:'Belini çökertme, hareketi kalçayla yap.',q:'donkey kick nasıl yapılır',p:['2 × 10/taraf','3 × 12/taraf','3 × 15/taraf'],s:['Dört ayak üstü ol, eller omuz altında.','Bir bacağını dizi bükük şekilde tavana doğru it.','Kalçanı sık, yavaşça indir. Tarafı değiştir.']}};
const GOALS=[['genel','Genel fitlik','Tüm vücut, bel ve boyun dostu başlangıç.'],['kalca','Karın ve kalça odaklı','Kalça ve bacak ağırlıklı, kor çalışması yüksek.']];
function applyGoal(){const k=S.profile&&S.profile.goal==='kalca';EX.A=EXBASE.A.map(e=>k&&ALT[e.id]?ALT[e.id]:e);EX.B=EXBASE.B.map(e=>k&&ALT[e.id]?ALT[e.id]:e)}
applyGoal();
let editing=false,pn=null,pg=(S.profile&&S.profile.goal)||'genel';
const stepsHtml=e=>`<ol style="margin:0;padding-left:20px">${e.s.map(x=>`<li style="margin:4px 0">${x}</li>`).join('')}</ol><p class="muted small" style="margin-top:6px"><b>İpucu:</b> ${e.t}</p>`;
const vidLink=e=>`<a class="small" href="https://www.youtube.com/results?search_query=${encodeURIComponent(e.q)}" target="_blank" rel="noopener" style="font-weight:600">Video ara (YouTube)</a>`;
const PH=[
{n:'1',t:'Alışkanlık',w:'1–4. hafta',m:25,d:'Amaç yalnızca düzen kurmak. Ağırlıklar hafif, tekrarın son ikisi rahat gelmeli.'},
{n:'2',t:'Temel kuvvet',w:'5–10. hafta',m:35,d:'Set sayısı 3’e çıkar. Tüm tekrarlar temizse ağırlığı bir kademe artır.'},
{n:'3',t:'Şekillendirme',w:'11. hafta ve sonrası',m:40,d:'Biraz daha ağır dambıl, 8–12 tekrar. Yaz başına kadar bu düzende devam.'}];
const REST=[45,60,60];
const phaseOf=w=>w<=4?0:w<=10?1:2;
const DAYN=['Paz','Pzt','Sal','Çar','Per','Cum','Cmt'];
const planOf=dow=>({1:'A',3:'B',5:'A',2:'W',4:'W',6:'W',0:'R'})[dow];
const PREP=[
['p1','Bel ve boynun için hekimden ya da fizyoterapistten “egzersize başlayabilirim” onayı al.'],
['p2','Bench’i sağlam bir yere kur, altına kaymaz bir mat koy.'],
['p3','Başlangıç ölçülerini kaydet: kilo ve bel çevresi (İlerleme sekmesi).'],
['p4','Takvimine Pazartesi, Çarşamba, Cuma için sabit bir saat yaz.'],
['p5','Kilit ekranı için bir görsel seç (Motivasyon sekmesi).'],
['p6','Hafif dambılları yan yana koy. İlk haftada “kolay” gelmeli.']];
const SW=[
['s1','Ocak: Yakınındaki 3 havuzu ya da kursu karşılaştır (ders saati, grup büyüklüğü, hoca).'],
['s2','Şubat: Hekiminle konuş, yüzmeye başlamak için onay al.'],
['s3','Şubat: Kayıt ol. Mayo ya da şort, bone, gözlük ve havlu al.'],
['s4','Mart ya da Nisan: İlk ders. Hocana bel ve boyun durumunu önceden söyle.'],
['s5','İlk hedef: Sudan korkmadan yüzüstü ve sırtüstü süzülmek.'],
['s6','Haftada bir antrenmanda omuz ve kor çalışmasını artır. Yüzme derslerini destekler.']];
const TIPS=[
['2 dakika kuralı','Canın hiç istemiyorsa sadece ısınmayı yap, 2 dakika. Çoğu gün devam edersin.'],
['Aynı saat, aynı yer','Bench’i görünür bir yerde bırak. Antrenman kıyafetini bir gece önce hazırla.'],
['Bir gün kaçırdıysan','Telafi etmeye çalışma. Bir sonraki planlı günde devam et. İki gün üst üste kaçırmamak yeterli kural.'],
['Kilo dışında da ölç','Bel çevresi, enerji, uyku ve fotoğraf. Tartı ilk haftalarda yanıltıcı olabilir.'],
['Bir kişiye söyle','Eşine ya da bir arkadaşına “Pzt, Çar, Cum yapıyorum” de. Haftalık kısa bir mesaj yeter.'],
['Ödül küçük olsun','Her tamamlanan hafta için küçük bir ödül belirle. Güzel bir kahve ya da yeni bir kulaklık.']];

/* ---------- küçük çizim yardımcıları ---------- */
const I={
sun:'<path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4"/><circle cx="12" cy="12" r="4"/>',
plan:'<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M8 3v4M16 3v4M4 10h16"/>',
chart:'<path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/>',
heart:'<path d="M12 21s-7-4.5-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.5-9 9-9 9z"/>',
clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
bolt:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
x:'<path d="M6 6l12 12M18 6L6 18"/>',
play:'<path d="M7 4l13 8-13 8z"/>',
flame:'<path d="M12 22c4 0 7-3 7-7 0-3-2-5-3-7-1 2-2 3-3 3 0-3-1-6-4-9 0 4-4 6-4 12 0 4 3 8 7 8z"/>',
dumb:'<path d="M6 6v12M18 6v12M3 9v6M21 9v6M6 12h12"/>',
walk:'<circle cx="13" cy="4.5" r="1.8"/><path d="M9 21l3-6 3 2v4M12 15l-1-5 3-2 2 4M10 10l-3 2"/>',
moon:'<path d="M20 14.5A8 8 0 1 1 9.5 4 6.5 6.5 0 0 0 20 14.5z"/>',
ext:'<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
refresh:'<path d="M20 11a8 8 0 0 0-14-4L4 9M4 4v5h5M4 13a8 8 0 0 0 14 4l2-2M20 20v-5h-5"/>'};
const ic=(n,c)=>`<svg class="ico ${c||''}" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;
const GICON={Bacak:'dumb',Göğüs:'dumb',Sırt:'dumb',Kalça:'bolt',Kor:'bolt',Omuz:'dumb',Kol:'dumb'};
function ring(p,size,sw,color,inner,id){
  const r=(size-sw)/2,c=2*Math.PI*r,off=c*(1-Math.max(0,Math.min(1,p)));
  return `<div class="ring-wrap" style="width:${size}px;height:${size}px"><svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" style="transform:rotate(-90deg)"><circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="var(--card2)" stroke-width="${sw}"/><circle ${id?`id="${id}"`:''} cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${off}" data-c="${c}"/></svg><div class="in">${inner||''}</div></div>`;
}
const dayMsg=()=>MSG[(S.msg+Math.floor(Date.now()/864e5))%MSG.length];
const parseSets=(p)=>{const m=p.match(/^(\d+)\s*×\s*(.+)$/);return {sets:+m[1],reps:m[2]}};

function weekInfo(ref){
  const mon=new Date(ref);mon.setHours(12);mon.setDate(ref.getDate()-((ref.getDay()+6)%7));
  const today=key(new Date());let cells='',n=0;
  for(let i=0;i<7;i++){const d=new Date(mon);d.setDate(mon.getDate()+i);const k=key(d),p=planOf(d.getDay()),dn=S.done[k];
    if(dn&&(p==='A'||p==='B'))n++;
    cells+=`<div class="day ${dn?'done':(p==='A'||p==='B')?'plan':''} ${k===today?'now':''}"><i>${dn?`<svg viewBox="0 0 24 24">${I.check}</svg>`:''}</i>${DAYN[d.getDay()]}</div>`;}
  return {cells,n};
}
function streak(){
  let n=0;const t=new Date();t.setHours(12);
  for(let i=0;i<400;i++){const d=new Date(t);d.setDate(t.getDate()-i);if(diff(START,d)<0)break;
    if(S.done[key(d)])n++;else if(d.getDay()===0||i===0)continue;else break;}
  return n;
}

/* ---------- ekranlar ---------- */
function hello(){
  const h=new Date().getHours(),g=h<12?'Günaydın':h<18?'İyi günler':'İyi akşamlar';
  const t=new Date().toLocaleDateString('tr-TR',{weekday:'long',day:'numeric',month:'long'});
  return `<div class="hello"><p class="muted" style="font-weight:600">${t}</p><h1>${g}${S.profile&&S.profile.name?', '+esc(S.profile.name):''}</h1></div>`;
}
function quoteCard(){
  return `<section class="card"><div class="eyebrow">Günün mesajı</div><p class="quote" data-quote>${dayMsg()}</p><button class="btn soft sm" data-act="newmsg">${ic('refresh')}Başka mesaj</button></section>`;
}
function viewBugun(){
  const now=new Date(),k=key(now),d=diff(START,now);
  let h=hello();
  if(d<0){
    const tot=PREP.filter(([id])=>S.prep[id]).length;
    h+=`<section class="card hero pre"><div class="eyebrow">Başlangıca</div><div class="bignum" style="margin:6px 0">${-d} gün</div><p style="font-weight:600">Program Pazartesi, 14 Aralık’ta başlıyor. Hazırlık listesi: ${tot}/${PREP.length}</p></section>`;
    h+=`<section class="card"><h2>Hazırlık listesi</h2>${PREP.map(([id,t])=>`<div class="chk"><input type="checkbox" id="${id}" data-prep="${id}" ${S.prep[id]?'checked':''}><label for="${id}">${t}</label></div>`).join('')}</section>`;
    h+=`<section class="card"><div class="row between"><h2>İlk antrenman</h2><span class="badge" style="padding:5px 12px;border-radius:99px;background:var(--card2);font-weight:700;font-size:.8rem;color:var(--aqua)">Önizleme</span></div><p class="muted small" style="margin:4px 0 8px">Pazartesi: Tüm vücut A, her harekette 2 set.</p>${exRows('A',0)}<button class="btn soft" style="margin-top:12px" data-act="start" data-type="A" data-ph="0">${ic('play')}Şimdi dene</button></section>`;
    return h+quoteCard();
  }
  const week=Math.floor(d/7)+1,ph=phaseOf(week),dow=now.getDay(),p=planOf(dow),wk=weekInfo(now),fin=S.done[k];
  const total=Object.keys(S.done).length;
  if(p==='A'||p==='B'){
    const n=EX[p].length;
    h+=fin?`<section class="card hero done"><div class="eyebrow">Bugün</div><h2>Tamamlandı</h2><p style="font-weight:600;margin:4px 0 14px">${DONE_MSG[total%DONE_MSG.length]}</p><button class="btn light" data-act="undo">Geri al</button></section>`
    :`<section class="card hero"><div class="eyebrow">Bugün · ${week}. hafta</div><h2>Tüm vücut ${p}</h2><div class="meta"><span>${ic('clock')}${PH[ph].m} dk</span><span>${ic('dumb')}${n} hareket</span></div><button class="btn light" data-act="start" data-type="${p}" data-ph="${ph}">${ic('play')}Antrenmanı başlat</button></section>`;
  }else if(p==='W'){
    h+=fin?`<section class="card hero done"><div class="eyebrow">Bugün</div><h2>Yürüyüş tamam</h2><p style="font-weight:600;margin:4px 0 14px">${DONE_MSG[total%DONE_MSG.length]}</p><button class="btn light" data-act="undo">Geri al</button></section>`
    :`<section class="card hero"><div class="eyebrow">Bugün · aktif dinlenme</div><h2>Yürüyüş günü</h2><div class="meta"><span>${ic('clock')}20–30 dk</span><span>${ic('walk')}Rahat tempo</span></div><p style="margin:-4px 0 16px;font-weight:500">Konuşabildiğin hızda yürü. Sonra kedi-deve ve çene içe çekme ile 3 dk mobilite.</p><button class="btn light" data-act="walked">${ic('check')}Yürüdüm</button></section>`;
  }else{
    h+=`<section class="card hero rest"><div class="eyebrow">Bugün</div><h2>Dinlenme günü</h2><p style="font-weight:500;margin-top:6px">Kaslar dinlenirken güçlenir. Bol su iç, erken yat. Yarın Pazartesi: Tüm vücut A.</p></section>`;
  }
  const done3=Math.min(wk.n,3),sk=streak();
  h+=`<div class="grid2"><section class="card tight ringcard">${ring(done3/3,76,9,'var(--aqua)',`<span style="font-size:1.1rem">${done3}/3</span>`)}<div><div class="eyebrow">Bu hafta</div><b>antrenman</b></div></section>
  <section class="card tight ringcard"><div class="exico" style="color:var(--gold);width:58px;height:58px;border-radius:50%">${ic('flame')}</div><div><div class="eyebrow">Seri</div><b>${sk} gün</b></div></section></div>`;
  h+=`<section class="card"><div class="week">${wk.cells}</div></section>`;
  h+=quoteCard();
  h+=`<div class="note"><b>Ağrı kuralı:</b> Bacağına ya da koluna vuran ağrı, uyuşma ya da karıncalanma olursa hemen dur ve doktoruna danış. Hafif kas yorgunluğu normaldir.</div>`;
  return h;
}
function exRows(type,ph){
  return EX[type].map(e=>`<div class="exrow"><div class="exico">${ic(GICON[e.g]||'dumb')}</div><div class="t"><b>${e.n}</b><span class="muted small">${e.g}</span></div><span class="sets">${e.p[ph]}</span></div>`).join('');
}
let pt='A';
function viewProgram(){
  const d=diff(START,new Date()),cur=d<0?-1:phaseOf(Math.floor(d/7)+1),ph=cur<0?0:cur;
  let h=`<div class="head"><h1>Program</h1></div>`;
  h+=`<section class="card"><div class="eyebrow" style="margin-bottom:8px">Haftalık düzen</div><div class="week">${[1,2,3,4,5,6,0].map(w=>{const p=planOf(w);return `<div class="day ${p==='A'||p==='B'?'plan':''}"><i style="font-family:var(--fd);font-weight:800;color:var(--ink)">${p==='W'?'Y':p==='R'?'D':p}</i>${DAYN[w]}</div>`}).join('')}</div><p class="muted small" style="margin-top:12px">A, B: antrenman. Y: yürüyüş ve mobilite. D: dinlenme.</p></section>`;
  h+=`<section class="card"><h2 style="margin-bottom:12px">Fazlar</h2><div class="tl">${PH.map((f,i)=>`<div class="ph ${i===cur?'now':''}"><div class="n">${f.n}</div><div><b>${f.t}</b> <span class="muted small">· ${f.w} · ~${f.m} dk</span><p class="muted small">${f.d}</p></div></div>`).join('')}</div></section>`;
  h+=`<section class="card"><div class="row between" style="margin-bottom:6px"><h2>Hareketler</h2><div class="chips"><button class="chip ${pt==='A'?'on':''}" data-act="pt" data-v="A">Antrenman A</button><button class="chip ${pt==='B'?'on':''}" data-act="pt" data-v="B">Antrenman B</button></div></div><p class="muted small" style="margin-bottom:6px">Set ve tekrarlar ${cur<0?'Faz 1':'şu anki faz'} için.</p>
  ${EX[pt].map(e=>`<div class="exrow" style="align-items:flex-start"><div class="exico">${ic(GICON[e.g]||'dumb')}</div><div class="t"><b>${e.n}</b><div class="small muted" style="margin-top:4px">${stepsHtml(e)}</div><p style="margin-top:6px">${vidLink(e)}</p></div><span class="sets">${e.p[ph]}</span></div>`).join('')}</section>`;
  h+=`<section class="card"><h2>İlerleme kuralı</h2><p class="muted small" style="margin-top:6px">Bir hareketin tüm setlerini temiz formla bitirdiysen ve iki antrenman üst üste kolay geldiyse ağırlığı bir kademe artır. Form bozuluyorsa artırma, düşür. Her antrenmandan sonra “iyi hissediyorum” demelisin, bitkin değil.</p></section>
  <div class="note"><b>Belin ve boynun için:</b> Programa koymadığım hareketler: mekik, ağır yerden kaldırma, başın arkasında ağırlık, zıplama. Her harekette bel doğal kavisinde, çene hafif içte. Fıtık tanısı ya da şüphen varsa programı fizyoterapistine göster. Bu plan genel bir başlangıçtır, tıbbi tavsiye değildir.</div>`;
  return h;
}
function chart(){
  const pts=S.log.filter(r=>+r.kg>0).map(r=>+r.kg);
  if(pts.length<2)return `<p class="muted small" style="padding:14px 0">Grafik için en az iki kilo kaydı gerekir.</p>`;
  const W=320,H=140,pl=30,pr=10,pt2=14,pb=18;
  const mn=Math.floor(Math.min(...pts)-1),mx=Math.ceil(Math.max(...pts)+1);
  const X=i=>pl+(W-pl-pr)*i/(pts.length-1),Y=v=>pt2+(H-pt2-pb)*(1-(v-mn)/(mx-mn));
  const line=pts.map((v,i)=>(i?'L':'M')+X(i).toFixed(1)+' '+Y(v).toFixed(1)).join(' ');
  const area=line+` L${X(pts.length-1)} ${H-pb} L${X(0)} ${H-pb} Z`;
  const last=pts.length-1;
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Kilo grafiği"><line x1="${pl}" x2="${W-pr}" y1="${Y(mn)}" y2="${Y(mn)}" stroke="var(--line)"/><line x1="${pl}" x2="${W-pr}" y1="${Y(mx)}" y2="${Y(mx)}" stroke="var(--line)"/><text x="${pl-6}" y="${Y(mx)+4}" text-anchor="end">${mx}</text><text x="${pl-6}" y="${Y(mn)+4}" text-anchor="end">${mn}</text><path d="${area}" fill="var(--aqua)" opacity=".16"/><path d="${line}" fill="none" stroke="var(--aqua)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${X(last)}" cy="${Y(pts[last])}" r="5" fill="var(--aqua)"/><text x="${X(last)}" y="${Y(pts[last])-10}" text-anchor="end" style="fill:var(--ink);font-weight:700">${pts[last]} kg</text></svg>`;
}
function viewProgress(){
  const now=new Date(),dw=diff(now,SWIM),ds=diff(now,SUMMER),sd=SW.filter(([id])=>S.swim[id]).length;
  const kgs=S.log.filter(r=>+r.kg>0).map(r=>+r.kg),dk=kgs.length>1?(kgs[kgs.length-1]-kgs[0]):0;
  const dl=(r)=>r.k?r.k.split('-').reverse().slice(0,2).join('.'):r.d;
  let h=`<div class="head"><h1>İlerleme</h1></div>
  <div class="grid2"><section class="card stat"><div class="eyebrow">Toplam gün</div><b>${Object.keys(S.done).length}</b></section>
  <section class="card stat"><div class="eyebrow">Kilo farkı</div><b>${kgs.length>1?(dk>0?'+':'')+dk.toFixed(1):'-'}</b></section></div>
  <section class="card"><h2>Ölçümler</h2><p class="muted small">Başlangıç: yaklaşık 85 kg. Haftada bir, aynı gün ve saatte ölç.</p>${chart()}
  <div class="fields"><div><label for="kg">Kilo (kg)</label><input id="kg" type="number" inputmode="decimal" step="0.1" placeholder="85"></div><div><label for="bel">Bel (cm)</label><input id="bel" type="number" inputmode="decimal" step="0.5" placeholder="örn. 95"></div></div>
  <button class="btn" data-act="addlog">Kaydet</button>
  <table style="margin-top:12px"><tr><th>Tarih</th><th>Kilo</th><th>Bel</th></tr>${S.log.slice().reverse().slice(0,8).map(r=>`<tr><td>${dl(r)}</td><td>${r.kg||'-'}</td><td>${r.bel||'-'}</td></tr>`).join('')||'<tr><td colspan="3" class="muted">Henüz kayıt yok.</td></tr>'}</table></section>
  <section class="card"><div class="eyebrow">Yaz başı hedefi · 1 Haziran</div><div class="bignum" style="margin:6px 0">${Math.max(0,Math.ceil(ds/7))} hafta</div><p class="muted small">Fit ve hafif kaslı görünmek için yeterli süre var. Düzenli gitmek yeter.</p></section>
  <section class="card"><div class="row between"><div><div class="eyebrow">Yüzme kursu · hedef Mart ortası</div><div class="bignum" style="margin-top:6px">${Math.max(0,dw)} gün</div></div>${ring(sd/SW.length,68,9,'var(--aqua)',`<span style="font-size:1rem">${sd}/${SW.length}</span>`)}</div>
  <div style="margin-top:10px">${SW.map(([id,t])=>`<div class="chk"><input type="checkbox" id="${id}" data-swim="${id}" ${S.swim[id]?'checked':''}><label for="${id}">${t}</label></div>`).join('')}</div>
  <p class="muted small" style="margin-top:8px">Bel ve boyun hassasiyetinde sırtüstü ve serbest stil genelde rahattır. Kurbağalamada başı yukarıda tutmak boynu yorabilir, bunu hocana söyle.</p></section>`;
  return h;
}
function profileCard(){const p=S.profile||{},g=(GOALS.find(x=>x[0]===p.goal)||GOALS[0])[1];return `<section class="card"><div class="row between"><div><div class="eyebrow">Profil</div><b>${esc(p.name||'-')}</b><p class="muted small">${g}</p></div><button class="btn soft sm" data-act="editprofile">Düzenle</button></div></section>`}
function viewOnboard(){
  const p=S.profile||{},nm=pn!==null?pn:(p.name||'');
  return `<div class="hello"><p class="muted" style="font-weight:600">Hoş geldin</p><h1>Önce seni tanıyalım</h1></div>
  <section class="card"><h2>Adın</h2><div class="fields" style="grid-template-columns:1fr"><div><label for="pname">İsim</label><input id="pname" type="text" autocomplete="given-name" maxlength="30" value="${esc(nm)}" placeholder="Adın"></div></div></section>
  <section class="card"><h2>Hedefin</h2><div class="stack" style="margin-top:10px">${GOALS.map(([id,t,d])=>`<button class="card tight" style="text-align:left;border:2px solid ${pg===id?'var(--accent)':'var(--line)'}" data-act="goal" data-v="${id}"><b>${t}</b><p class="muted small">${d}</p></button>`).join('')}</div></section>
  <div class="note">Sağlık sorunun varsa (bel, boyun, hamilelik gibi) başlamadan önce doktoruna danış. Program genel bir başlangıçtır, tıbbi tavsiye değildir.</div>
  <button class="btn" data-act="saveprofile">Başla</button>`;
}
function viewMot(){
  return `<div class="head"><h1>Motivasyon</h1></div>${quoteCard()}${profileCard()}
  <section class="card"><h2 style="margin-bottom:4px">Alışkanlık için 6 ipucu</h2>${TIPS.map(([a,b])=>`<div class="tip"><b>${a}</b><p class="muted small">${b}</p></div>`).join('')}</section>
  <section class="card"><h2>Kilit ekranı görselleri</h2><p class="muted small" style="margin:4px 0 12px">Görsele uzun bas ve “Fotoğraflara ekle” de. Olmazsa ekran görüntüsü al, sonra duvar kâğıdı yap.</p><div class="walls" id="walls"></div></section>`;
}

/* ---------- antrenman modu ---------- */
let P=null,timer=null;
function beep(){try{navigator.vibrate&&navigator.vibrate([200,100,200])}catch(e){}try{const a=new (window.AudioContext||window.webkitAudioContext)(),o=a.createOscillator(),g=a.createGain();o.connect(g);g.connect(a.destination);o.frequency.value=880;g.gain.value=.15;o.start();o.stop(a.currentTime+.25)}catch(e){}}
function startWorkout(type,ph){
  const steps=[{k:'warm'}].concat(EX[type].map(e=>Object.assign({k:'ex',e},parseSets(e.p[ph])))).concat([{k:'cool'}]);
  P={type,ph,steps,i:0,set:1,mode:'step'};document.body.classList.add('lock');$('#player').hidden=false;drawPlayer();
}
function closePlayer(){clearInterval(timer);P=null;$('#player').hidden=true;document.body.classList.remove('lock');render()}
function endRest(){clearInterval(timer);if(P.nextSet)P.set++;else{P.i++;P.set=1}P.mode='step';drawPlayer()}
function tick(){
  const left=Math.max(0,P.restEnd-Date.now()),s=Math.ceil(left/1000),c=$('#rring'),t=$('#rtime');
  if(t)t.textContent=s;if(c)c.style.strokeDashoffset=(+c.dataset.c)*(1-left/(P.restTotal*1000));
  if(left<=0){beep();endRest()}
}
function startRest(next){P.mode='rest';P.nextSet=next;P.restTotal=REST[P.ph];P.restEnd=Date.now()+P.restTotal*1000;drawPlayer();clearInterval(timer);timer=setInterval(tick,250)}
function drawPlayer(){
  const el=$('#player'),n=P.steps.length-1,st=P.steps[P.i];
  const top=`<div class="row"><button class="xbtn" data-act="closep" aria-label="Kapat">${ic('x')}</button><div class="pbar"><i style="width:${P.mode==='done'?100:Math.round(P.i/n*100)}%"></i></div></div>`;
  let body='';
  if(P.mode==='done'){
    body=`<div class="pbody resting"><div class="exico" style="width:96px;height:96px;border-radius:50%;background:var(--aqua);color:#04231f"><svg class="ico" style="width:48px;height:48px;stroke-width:3" viewBox="0 0 24 24">${I.check}</svg></div><h1>Antrenman tamam</h1><p class="muted">${DONE_MSG[Object.keys(S.done).length%DONE_MSG.length]}</p></div><button class="btn" data-act="closep">Kapat</button>`;
  }else if(P.mode==='rest'){
    const nx=P.nextSet?`Sıradaki: ${st.e.n}, set ${P.set+1}/${st.sets}`:`Sıradaki: ${(P.steps[P.i+1].e||{n:'Esneme'}).n}`;
    body=`<div class="pbody resting"><div class="eyebrow">Dinlen</div>${ring(1,220,14,'var(--aqua)','<span id="rtime">'+P.restTotal+'</span>','rring')}<p class="muted" style="font-weight:600">${nx}</p></div><div class="grid2"><button class="btn soft" data-act="plus">+15 sn</button><button class="btn" data-act="skip">Atla</button></div>`;
  }else if(st.k==='warm'||st.k==='cool'){
    const w=st.k==='warm';
    body=`<div class="pbody"><span class="badge">${w?'Isınma · 5 dk':'Esneme · 5 dk'}</span><h1>${w?'Önce ısın':'Yavaşça esne'}</h1><div class="cue">${(w?WARM:COOL).map(x=>`<p style="padding:6px 0">${x}</p>`).join('')}</div></div><button class="btn" data-act="${w?'next':'finish'}">${w?'Isındım, başla':'Antrenmanı bitir'}</button>`;
  }else{
    const last=P.i===n-1&&P.set===st.sets;
    body=`<div class="pbody"><span class="badge">${st.e.g} · Hareket ${P.i}/${n-1}</span><h1>${st.e.n}</h1><div><div class="eyebrow">Set</div><div class="setbig">${P.set}<span class="muted" style="font-size:1.6rem">/${st.sets}</span></div></div><div class="cue"><b style="font-family:var(--fd);font-size:1.4rem">${st.reps}</b></div><div class="cue">${stepsHtml(st.e)}</div></div><button class="btn" data-act="setdone">${ic('check')}${last?'Son seti bitirdim':'Seti bitirdim'}</button>`;
  }
  el.innerHTML=top+body;
}
function playerAct(a){
  const st=P.steps[P.i];
  if(a==='closep')closePlayer();
  else if(a==='next'){P.i++;P.set=1;drawPlayer()}
  else if(a==='setdone'){
    if(P.set<st.sets)startRest(true);
    else if(P.i===P.steps.length-2){P.i++;P.set=1;drawPlayer()}
    else startRest(false);
  }
  else if(a==='skip')endRest();
  else if(a==='plus'){P.restEnd+=15000;P.restTotal+=15}
  else if(a==='finish'){S.done[key(new Date())]=1;save();P.mode='done';drawPlayer()}
}

/* ---------- genel ---------- */
const TABS=[['bugun','Bugün','sun'],['program','Program','plan'],['ilerleme','İlerleme','chart'],['motivasyon','Motivasyon','heart']];
let tab='bugun';
function render(){
  if(!S.profile||editing){$('#app').innerHTML=`<div class="stack">${viewOnboard()}</div>`;$('#nav').innerHTML='';return}
  const v={bugun:viewBugun,program:viewProgram,ilerleme:viewProgress,motivasyon:viewMot}[tab]();
  $('#app').innerHTML=`<div class="stack">${v}</div>`;
  $('#nav').innerHTML=TABS.map(([id,l,i])=>`<button data-tab="${id}" ${id===tab?'aria-current="page"':''}>${ic(i)}<span>${l}</span></button>`).join('');
  if(tab==='motivasyon')drawWalls();
}
function go(t){tab=t;try{history.replaceState(null,'','#'+t)}catch(e){}render();window.scrollTo(0,0)}
document.addEventListener('click',e=>{
  const tb=e.target.closest('[data-tab]');if(tb){go(tb.dataset.tab);return}
  const b=e.target.closest('[data-act]');if(!b)return;const a=b.dataset.act;
  if(P&&['closep','next','setdone','skip','plus','finish'].includes(a)){playerAct(a);return}
  if(a==='newmsg'){S.msg++;save();document.querySelectorAll('[data-quote]').forEach(q=>q.textContent=dayMsg())}
  else if(a==='start')startWorkout(b.dataset.type,+b.dataset.ph);
  else if(a==='walked'){S.done[key(new Date())]=1;save();render()}
  else if(a==='undo'){delete S.done[key(new Date())];save();render()}
  else if(a==='pt'){pt=b.dataset.v;render()}
  else if(a==='goal'){pn=$('#pname').value;pg=b.dataset.v;render()}
  else if(a==='saveprofile'){const nm=$('#pname').value.trim().slice(0,30);S.profile={name:nm,goal:pg};save();editing=false;pn=null;applyGoal();render()}
  else if(a==='editprofile'){editing=true;pn=null;pg=(S.profile&&S.profile.goal)||'genel';render()}
  else if(a==='addlog'){const kg=$('#kg').value,bel=$('#bel').value;if(!kg&&!bel)return;S.log.push({k:key(new Date()),kg,bel});save();render()}
});
document.addEventListener('change',e=>{
  const x=e.target;
  if(x.dataset.prep){S.prep[x.dataset.prep]=x.checked;save()}
  if(x.dataset.swim){S.swim[x.dataset.swim]=x.checked;save();render()}
});

/* kilit ekranı görselleri */
const WALLS=[
{l:['Bugün','20 dakika.','Yeter.'],s:'Küçük adım, büyük yaz.',c:['#e2492b','#5a1a22']},
{l:['Yaza','hazırlanıyorum.'],s:'Haftada 3 gün. Gerisi detay.',c:['#0a1517','#0f7a78']},
{l:['Suya','hazırım.','Mart’ta','başlıyorum.'],s:'Yüzmeyi bu yıl öğreniyorum.',c:['#0b5a8a','#12a5b8']},
{l:['Mükemmel','olmak şart','değil.','Gelmek','yeter.'],s:'Düzenli olan kazanır.',c:['#2a1f3d','#e2492b']}];
function wallImg(w){
  const W=1080,H=2340,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
  const g=x.createLinearGradient(0,0,W*.4,H);g.addColorStop(0,w.c[0]);g.addColorStop(1,w.c[1]);x.fillStyle=g;x.fillRect(0,0,W,H);
  for(let i=0;i<5;i++){x.beginPath();for(let px=0;px<=W;px+=10){const py=H-520+i*90+Math.sin(px/130+i*1.4)*34;px?x.lineTo(px,py):x.moveTo(px,py)}x.strokeStyle='rgba(255,255,255,'+(0.28-i*0.04)+')';x.lineWidth=5;x.stroke()}
  x.fillStyle='#fff';
  const fs=w.l.length>3?118:132,lh=fs*1.08;let y=1250-(w.l.length*lh)/2;
  x.font='800 '+fs+'px "Bricolage Grotesque",sans-serif';
  w.l.forEach(t=>{y+=lh;x.fillText(t,90,y)});
  x.font='600 52px "Plus Jakarta Sans",sans-serif';x.globalAlpha=.85;x.fillText(w.s,90,y+90);
  return c.toDataURL('image/jpeg',.9);
}
let wallCache=null;
function drawWalls(){
  const box=$('#walls');if(!box)return;
  const put=()=>{if(!wallCache)wallCache=WALLS.map(wallImg);box.innerHTML=wallCache.map((u,i)=>`<img src="${u}" alt="Kilit ekranı görseli ${i+1}: ${WALLS[i].l.join(' ')}">`).join('')};
  try{document.fonts.load('800 100px "Bricolage Grotesque"').then(()=>document.fonts.load('600 50px "Plus Jakarta Sans"')).then(put,put)}catch(e){put()}
}
const ok=['bugun','program','ilerleme','motivasyon'];
const h0=(location.hash||'').slice(1);if(ok.includes(h0))tab=h0;
window.addEventListener('hashchange',()=>{const h=location.hash.slice(1);if(ok.includes(h)&&h!==tab){tab=h;render()}});
render();
try{if('serviceWorker' in navigator&&/^https?:$/.test(location.protocol))navigator.serviceWorker.register('sw.js').catch(()=>{})}catch(e){}
})();
