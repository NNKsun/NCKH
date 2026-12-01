/* =====================================================================
   THỦY ĐÌNH · core helpers, data, and procedural art
   ===================================================================== */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const C={red:'#C8232A',gold:'#E5B324',jade:'#2FA38A',ink:'#2a0a0d',skin:'#F6D7A7',gskin:'#E9B66F',blush:'#EE7B80',wood:'#7a4a1e',blue:'#2a62c4',white:'#F4F4F6',leaf:'#8CCB4A',buf:'#2b3040',fox:'#E8772E'};
let LANG='vi';
const T=(vi,en)=>LANG==='vi'?vi:en;
const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};

/* ---------- Content data ---------- */
const CATS={
  all:{vi:'Tất cả',en:'All'},
  open:{vi:'Mở màn',en:'Opening'},
  rural:{vi:'Đồng quê',en:'Countryside'},
  myth:{vi:'Huyền thoại',en:'Legend'},
  fest:{vi:'Lễ hội',en:'Festival'}
};
const STORIES=[
  {id:'teu',cat:'open',
   vi:{t:'Chú Tễu',d:'Người dẫn chương trình tinh nghịch, mở màn bằng tiếng cười, trêu khán giả và dựng không khí cho cả buổi diễn.',q:'Kể cho tôi nghe về tích trò Chú Tễu.'},
   en:{t:'Chú Tễu',d:'The mischievous host who opens every show with laughter, teasing the audience and setting the mood for the night.',q:'Tell me about the Chú Tễu act.'}},
  {id:'trau',cat:'rural',
   vi:{t:'Chăn trâu thổi sáo',d:'Cậu bé cưỡi trâu thổi sáo giữa đồng: hình ảnh bình yên nhất của làng quê Bắc Bộ.',q:'Kể cho tôi nghe tích Chăn trâu thổi sáo.'},
   en:{t:'Buffalo Boy & Flute',d:'A boy rides his buffalo across the fields playing a flute: the most peaceful picture of a northern village.',q:'Tell me about the buffalo boy playing the flute.'}},
  {id:'cay',cat:'rural',
   vi:{t:'Cày cấy trên đồng',d:'Người nông dân đội nón cúi xuống cấy từng hàng mạ. Rối nước sinh ra từ chính văn minh lúa nước này.',q:'Tích Cày cấy nói về điều gì?'},
   en:{t:'Planting Rice',d:'Farmers in conical hats bend to plant seedling after seedling. Water puppetry was born from this very rice civilisation.',q:'What is the rice planting act about?'}},
  {id:'cao',cat:'rural',
   vi:{t:'Đánh cáo bắt vịt',d:'Cáo rình bắt vịt, dân làng đuổi theo: nhịp nhanh, tiếng cười giòn và những cú quẫy nước bắn tung tóe.',q:'Kể cho tôi nghe tích Đánh cáo bắt vịt.'},
   en:{t:'Fox & Ducks',d:'A fox stalks the ducks and the villagers give chase: quick rhythm, big laughs and splashes everywhere.',q:'Tell me about the fox and ducks act.'}},
  {id:'rong',cat:'myth',
   vi:{t:'Múa rồng phun nước',d:'Rồng uốn lượn trên mặt hồ, phun nước thành vòi: màn trình diễn kỹ thuật nhất của sào dây dưới nước.',q:'Rồng phun nước được điều khiển thế nào?'},
   en:{t:'Dragon Dance',d:'Dragons coil across the lake and spout streams of water: the most technical display of the hidden underwater rods.',q:'How is the water-spouting dragon controlled?'}},
  {id:'kieu',cat:'fest',
   vi:{t:'Rước kiệu hội làng',d:'Cờ nheo dẫn đầu, mâm lễ vật, cờ ngũ sắc và chiếc kiệu sơn son: tái hiện không khí ngày hội làng.',q:'Kể cho tôi nghe về tích Rước kiệu hội làng.'},
   en:{t:'Village Festival Procession',d:'Flags lead the way, then offering trays, five-colour banners and a red lacquer palanquin: the mood of a village festival.',q:'Tell me about the village festival procession.'}}
];

const MORE={
  teu:{vi:{l:'Chú Tễu là nhân vật quen thuộc nhất của rối nước: thường xuất hiện đầu tiên để chào khán giả, rồi quay lại giữa các tích trò để nối mạch buổi diễn.',s:['Dáng tròn trịa, khuôn mặt luôn cười và búi tóc chỏm: nhìn là nhận ra Tễu.','Tễu "nói chuyện" với khán giả bằng lời hài hước, thường ứng đáp ngay tại chỗ.','Lời dẫn và tiếng cười của Tễu kéo cả khán phòng vào không khí lễ hội.']},
       en:{l:'Chú Tễu is the best-known figure of water puppetry: he usually appears first to greet the audience, then returns between acts to hold the show together.',s:['A round body, an ever-laughing face and a topknot: you can spot Tễu at once.','Tễu "talks" to the audience with jokes, often replying on the spot.','His patter and laughter pull the whole hall into the mood of a village festival.']}},
  trau:{vi:{l:'Chăn trâu thổi sáo là một tích trò chậm rãi và bình yên, đưa khán giả về với nhịp sống đồng quê Bắc Bộ.',s:['Con trâu thong thả trên mặt nước, cậu bé ngồi vững trên lưng và thổi sáo.','Tiếng sáo trúc trong dàn nhạc dân gian như vọng ra từ chính cánh đồng.','Nhịp diễn chậm, hợp để ngắm kỹ nét chạm và lớp sơn của từng con rối.']},
        en:{l:'Buffalo Boy & Flute is a slow, peaceful act that carries the audience back to the rhythm of northern village life.',s:['The buffalo ambles across the water while the boy sits steady on its back, playing.','The bamboo flute in the folk orchestra seems to drift in from the fields themselves.','The slow pace lets you study the carving and lacquer of each puppet.']}},
  cay:{vi:{l:'Cày cấy là tích trò gần nhất với cội nguồn của rối nước: những thửa ruộng ngập nước, nơi người nông dân cúi mình làm việc.',s:['Người nông dân đội nón lá cúi xuống cấy từng hàng mạ.','Mặt nước của thủy đình chính là thửa ruộng được dựng lại.','Rối được điều khiển bằng sào dưới nước nên nhân vật như đang lội ruộng thật.']},
       en:{l:'Planting Rice is the act closest to the roots of water puppetry: flooded paddies where farmers bend to their work.',s:['Farmers in conical hats bend to plant row after row of seedlings.','The water of the pavilion is the paddy itself, rebuilt on stage.','Rods hidden under the water make the figures seem to wade through a real field.']}},
  cao:{vi:{l:'Cáo rình vịt, dân làng chạy ra cứu: một tích trò hài với nhịp nhanh và nhiều tiếng cười.',s:['Cáo lẻn rình rập, đàn vịt tản mác bơi trên mặt nước.','Những cú quẫy nước bắn tung tóe là phần được chờ đợi nhất.','Nhịp trống dồn dập đẩy cao trào khi dân làng đuổi theo.']},
       en:{l:'The fox stalks the ducks and the villagers rush out to save them: a quick, funny act full of laughs.',s:['The fox creeps in while the ducks scatter across the water.','The big splashes are the part everyone waits for.','Racing drums push the climax as the villagers give chase.']}},
  rong:{vi:{l:'Múa rồng là màn trình diễn kỹ thuật nhất: những con rối lớn uốn lượn nhờ sào và dây giấu dưới nước, rồng phun nước và có buổi còn phun cả lửa.',s:['Thân rồng uốn từng khúc, đầu ngóc lên rồi lặn xuống mặt hồ.','Vòi nước phun ra từ miệng rồng là chi tiết gây bất ngờ nhất.','Để ý nhịp trống: càng gấp, rồng càng quẫy mạnh.']},
        en:{l:'The dragon dance is the most technical display: large puppets coil through the water on hidden rods and strings, spouting water and, in some shows, even fire.',s:['The dragon bends section by section, head lifting then diving into the lake.','The jet of water from its mouth is the biggest surprise.','Listen to the drums: the faster they beat, the harder the dragon thrashes.']}},
  kieu:{vi:{l:'Rước kiệu tái hiện ngày hội làng: đoàn người cầm cờ, bưng mâm lễ vật và khiêng kiệu sơn son đi qua mặt nước.',s:['Cờ nheo đỏ dẫn đầu, tiếp đến cờ ngũ sắc.','Mâm lễ vật đội trên đầu và chiếc kiệu sơn son thếp vàng ở cuối đoàn.','Bóng đoàn rước phản chiếu trên mặt hồ tối như một cuộc rước thật.']},
        en:{l:'The procession recreates a village festival day: bearers with flags, offering trays and a red lacquer palanquin crossing the water.',s:['A red swallow-tail flag leads, followed by five-colour banners.','An offering tray on a head, and a gilded red palanquin at the rear.','The procession’s reflection on the dark lake looks like the real thing.']}}
};

const VENUES=[
  {id:'rv',
   name:{vi:'Nhà hát Múa rối nước Rồng Vàng',en:'Golden Dragon Water Puppet Theatre'},
   kind:{vi:'Nhà hát · Quận 1',en:'Theatre · District 1'},
   addr:{vi:'55B Nguyễn Thị Minh Khai, phường Bến Thành, Quận 1, TP. Hồ Chí Minh',en:'55B Nguyễn Thị Minh Khai, Bến Thành Ward, District 1, Ho Chi Minh City'},
   addrNote:{vi:'Trong khuôn viên Cung Văn hóa Lao động, gần Dinh Độc Lập.',en:'Inside the Labour Cultural Palace grounds, near the Reunification Palace.'},
   days:{vi:'Hằng ngày · các suất tối',en:'Daily · evening shows'},
   times:['17:00','18:30','19:45'],
   timeNote:{vi:'Khung giờ có thể khác theo ngày; một số kênh đặt vé ghi suất 18:30. Hãy chọn suất trên trang bán vé.',en:'Times can vary by day; some booking channels list an 18:30 show. Choose your slot on the ticket page.'},
   dur:{vi:'45 phút',en:'45 minutes'},
   price:{vi:'≈ 200.000 – 355.000 ₫',en:'≈ 200,000 – 355,000 VND'},
   priceNote:{vi:'Tham khảo; tùy hạng ghế và kênh bán (giá đặt online thường cao hơn quầy). Trẻ dưới 3 tuổi thường miễn phí.',en:'Indicative; depends on seat class and sales channel (online prices are often higher than the box office). Children under 3 are usually free.'},
   phone:null,
   map:'https://www.google.com/maps/search/?api=1&query=Golden+Dragon+Water+Puppet+Theater+55B+Nguyen+Thi+Minh+Khai+District+1+Ho+Chi+Minh+City',
   book:'https://ticketbox.vn/chuong-trinh-mua-roi-nuoc-co-truyen-eng-84203?utm_medium=sr-theatersandart_all-dates_all-prices&utm_source=tkb-search-results',
   bookHost:'ticketbox.vn',
   weekend:false},
  {id:'pn',
   name:{vi:'Đoàn Nghệ thuật Phương Nam · Múa rối nước Rồng Phương Nam',en:'Phương Nam Art Troupe · Southern Dragon Water Puppetry'},
   kind:{vi:'Bảo tàng Lịch sử TP.HCM · Quận 1',en:'HCMC History Museum · District 1'},
   addr:{vi:'2 Nguyễn Bỉnh Khiêm, phường Sài Gòn (Bến Nghé cũ), Quận 1, TP. Hồ Chí Minh',en:'2 Nguyễn Bỉnh Khiêm, Sài Gòn Ward (formerly Bến Nghé), District 1, Ho Chi Minh City'},
   addrNote:{vi:'Sân khấu rối nước bên trong Bảo tàng Lịch sử TP.HCM, cạnh Thảo Cầm Viên; có chỗ đậu ô tô.',en:'Water-puppet stage inside the HCMC Museum of History, beside the Saigon Zoo; car parking available.'},
   days:{vi:'Thứ Bảy & Chủ Nhật hằng tuần',en:'Saturdays & Sundays'},
   times:['10:30','14:30'],
   timeNote:{vi:'Lịch được cập nhật theo tháng và có thêm suất vào dịp lễ, Tết. Xem lịch mới nhất trên trang đặt vé.',en:'The schedule is published monthly, with extra shows on holidays and Tết. Check the latest on the ticket page.'},
   dur:{vi:'45 phút',en:'45 minutes'},
   price:{vi:'≈ 100.000 – 150.000 ₫',en:'≈ 100,000 – 150,000 VND'},
   priceNote:{vi:'Thường đồng giá người lớn và trẻ em (trẻ dưới 1 m miễn phí khi ngồi cùng cha mẹ); một số đại lý bán từ 150.000 ₫.',en:'Usually one price for adults and children (under 1 m free on a parent\'s lap); some agents sell from 150,000 VND.'},
   phone:'028 3855 3738',
   map:'https://www.google.com/maps/search/?api=1&query=Bao+tang+Lich+su+TP+HCM+2+Nguyen+Binh+Khiem+District+1+Ho+Chi+Minh+City',
   book:'https://datve.nhahatphuongnam.com.vn/vo-dien',
   bookHost:'datve.nhahatphuongnam.com.vn',
   weekend:true}
];

/* ---------- Trống đồng ---------- */
function drumSVG(){
  const P=(n,r1,r2)=>{const p=[];for(let i=0;i<n*2;i++){const a=i*Math.PI/n-Math.PI/2,r=i%2?r1:r2;p.push((Math.cos(a)*r).toFixed(1)+','+(Math.sin(a)*r).toFixed(1));}return p.join(' ')};
  let birds='',rays='';
  for(let i=0;i<12;i++)birds+=`<g transform="rotate(${i*30}) translate(0,-66)"><path d="M-9 5Q-4-4 0 0Q4-4 9 5M0 0V-8"/><circle cy="-9.5" r="1.5" fill="currentColor"/></g>`;
  for(let i=0;i<14;i++)rays+=`<path transform="rotate(${(i*360/14).toFixed(2)})" d="M0-13L5.5-29 0-35-5.5-29Z" fill="currentColor" fill-opacity=".38"/>`;
  return `<svg viewBox="-100 -100 200 200" fill="none" stroke="currentColor" stroke-width=".9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <circle r="97" stroke-width="1.7"/><circle r="93"/><circle r="89" stroke-dasharray=".1 3.6" stroke-width="2.4"/><circle r="85"/>
  <polygon points="${P(48,76,83)}" fill="currentColor" fill-opacity=".13"/>
  <circle r="74"/>${birds}<circle r="58"/>
  <circle r="53" stroke-dasharray=".1 3.2" stroke-width="2.3"/>
  <polygon points="${P(36,43,50)}" fill="currentColor" fill-opacity=".22"/>
  <circle r="42"/><circle r="38" stroke-dasharray="2 2"/>${rays}
  <circle r="13" fill="currentColor" fill-opacity=".28"/><circle r="8.5"/><circle r="3.5" fill="currentColor"/></svg>`;
}

/* ---------- Lacquer puppet figure (origin = feet, facing right) ---------- */
function fig(o={}){
  const {robe=C.red,trim=C.gold,hat='bun',arms='down',s=1,flip=false,skin=C.skin,extra='',base=true}=o;
  const sk=`stroke="${C.ink}" stroke-width="1.1" stroke-linejoin="round"`;
  const hand=(x,y)=>`<circle cx="${x}" cy="${y}" r="3.3" fill="${skin}" ${sk}/>`;
  const A={
    down:`<path d="M-10 -38L-17 -18M10 -38L17 -18" stroke="${robe}" stroke-width="6" stroke-linecap="round"/>${hand(-17,-17)}${hand(17,-17)}`,
    clasp:`<path d="M-10 -38L-5 -25M10 -38L5 -25" stroke="${robe}" stroke-width="6" stroke-linecap="round"/>${hand(0,-24)}`,
    pole:`<path d="M-10 -38L-18 -28M10 -38L21 -52" stroke="${robe}" stroke-width="6" stroke-linecap="round"/>${hand(-18,-27)}${hand(21,-54)}`,
    tray:`<path d="M-10 -38L-18 -62M10 -38L18 -62" stroke="${robe}" stroke-width="6" stroke-linecap="round"/>${hand(-18,-63)}${hand(18,-63)}`,
    carry:`<path d="M-10 -38L-20 -52M10 -38L20 -52" stroke="${robe}" stroke-width="6" stroke-linecap="round"/>${hand(-20,-53)}${hand(20,-53)}`
  }[arms]||'';
  const H={
    bun:`<circle cx="0" cy="-70" r="5" fill="#1b1b22"/>`,
    khan:`<path d="M-11 -61Q0 -82 11 -61Q0 -66 -11 -61Z" fill="${C.red}" ${sk}/><path d="M-11 -61Q0-66 11-61" stroke="${C.gold}" fill="none" stroke-width="2"/>`,
    non:`<path d="M-21 -62L0 -81 21 -62Z" fill="#c9a14a" ${sk}/><path d="M-21 -62H21" stroke="${C.red}" stroke-width="1.6"/>`,
    mu:`<path d="M-11 -62L-9 -77L0 -72L9 -77L11 -62Z" fill="${C.gold}" ${sk}/>`
  }[hat]||'';
  return `<g transform="scale(${flip?-s:s} ${s})">
  ${base?`<path d="M-17 0Q0 8 17 0L13 -6H-13Z" fill="${C.wood}" ${sk}/>`:''}
  ${A}
  <path d="M-13 -6L-10 -44H10L13 -6Z" fill="${robe}" ${sk}/>
  <path d="M-12 -6H12M-10 -44H10" stroke="${trim}" stroke-width="2.6"/><path d="M-11 -26H11" stroke="${trim}" stroke-width="1.6"/>
  <circle cy="-54" r="10" fill="${skin}" ${sk}/>
  <circle cx="-5.5" cy="-52" r="2.2" fill="${C.blush}" opacity=".75"/><circle cx="5.5" cy="-52" r="2.2" fill="${C.blush}" opacity=".75"/>
  <path d="M-5.5 -57q1.5-2 3 0M2.5 -57q1.5-2 3 0" stroke="${C.ink}" stroke-width="1.1" fill="none" stroke-linecap="round"/>
  <path d="M-4 -50q4 4.5 8 0" stroke="${C.ink}" stroke-width="1.1" fill="${C.red}"/>
  ${H}${extra}</g>`;
}

/* ---------- Chú Tễu 2D (also the no-WebGL fallback) ---------- */
function teuSVG(){
  let dots='';
  for(let r=0;r<4;r++){const y=-20-r*14,xs=r%2?[-16,0,16]:[-24,-8,8,24];xs.forEach(x=>dots+=`<circle cx="${x}" cy="${y}" r="3.6" fill="${C.gold}"/>`)}
  const arm=(d)=>`<path d="${d}" stroke="${C.ink}" stroke-width="17" fill="none" stroke-linecap="round"/><path d="${d}" stroke="${C.gskin}" stroke-width="13.5" fill="none" stroke-linecap="round"/>`;
  return `<g transform="translate(150,240)">
  <path d="M-46 0Q0 14 46 0L38 -12H-38Z" fill="${C.wood}" stroke="${C.ink}" stroke-width="1.5"/><path d="M-40 -8H40" stroke="url(#gGold)" stroke-width="3"/>
  <path d="M-36 -12L-26 -74H26L36 -12Z" fill="url(#gRed)" stroke="${C.ink}" stroke-width="1.6"/>${dots}
  ${arm('M-34 -112Q-62 -116 -86 -140')}${arm('M34 -112Q62 -118 84 -146')}
  <circle cx="-87" cy="-142" r="8" fill="${C.gskin}" stroke="${C.ink}" stroke-width="1.4"/><circle cx="85" cy="-148" r="8" fill="${C.gskin}" stroke="${C.ink}" stroke-width="1.4"/>
  <g class="floaty" style="transform-origin:96px -170px"><path d="M85 -150L98 -168" stroke="${C.wood}" stroke-width="4" stroke-linecap="round"/>
  <circle cx="102" cy="-178" r="26" fill="url(#gRed)" stroke="url(#gGold)" stroke-width="4"/><path d="M102 -178L82 -166M102 -178L88 -194M102 -178L104 -204M102 -178L122 -196M102 -178L126 -174" stroke="${C.gold}" stroke-width="1.4"/></g>
  <ellipse cy="-102" rx="40" ry="37" fill="${C.gskin}" stroke="${C.ink}" stroke-width="1.6"/>
  <ellipse cx="-12" cy="-116" rx="12" ry="7" fill="#fff" opacity=".22"/>
  <path d="M-33 -76Q0 -64 33 -76" stroke="url(#gGold)" stroke-width="6" fill="none" stroke-linecap="round"/>
  <circle cy="-152" r="31" fill="${C.skin}" stroke="${C.ink}" stroke-width="1.6"/>
  <circle cx="-18" cy="-143" r="7.5" fill="${C.blush}" opacity=".85"/><circle cx="18" cy="-143" r="7.5" fill="${C.blush}" opacity=".85"/>
  <ellipse cx="-11" cy="-158" rx="4.6" ry="5.2" fill="#fff" stroke="${C.ink}"/><ellipse cx="11" cy="-158" rx="4.6" ry="5.2" fill="#fff" stroke="${C.ink}"/>
  <circle cx="-10" cy="-157" r="2.6" fill="${C.ink}"/><circle cx="12" cy="-157" r="2.6" fill="${C.ink}"/>
  <path d="M-17 -167Q-11 -172 -5 -168M5 -168Q11 -172 17 -167" stroke="${C.ink}" stroke-width="1.8" fill="none" stroke-linecap="round"/>
  <path d="M0 -154Q3 -148 0 -146" stroke="${C.ink}" stroke-width="1.2" fill="none"/>
  <path d="M-15 -140Q0 -121 15 -140Z" fill="#7a1218" stroke="${C.ink}" stroke-width="1.4" stroke-linejoin="round"/><path d="M-9 -138Q0 -131 9 -138" fill="${C.blush}"/>
  <path d="M0 -183C-14 -188 -14 -206 0 -214 14 -206 14 -188 0 -183Z" fill="#1b1b22" stroke="${C.ink}" stroke-width="1.2"/><path d="M-8 -184Q0 -181 8 -184" stroke="${C.red}" stroke-width="3.5" fill="none"/>
  </g>`;
}

/* ---------- 6 story scenes (viewBox 0 0 300 250, waterline at the bottom) ---------- */
const ART={
  teu:()=>teuSVG(),
  trau:()=>`<ellipse cx="140" cy="206" rx="70" ry="31" fill="${C.buf}" stroke="${C.ink}" stroke-width="1.5"/>
    <path d="M92 226V241M118 233V243M166 233V243M190 226V241" stroke="${C.buf}" stroke-width="13" stroke-linecap="round"/>
    <path d="M86 186Q140 164 196 188" stroke="#fff" opacity=".14" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M72 200Q52 214 60 238" stroke="${C.buf}" stroke-width="6" fill="none" stroke-linecap="round"/>
    <ellipse cx="214" cy="198" rx="26" ry="17" transform="rotate(22 214 198)" fill="#3a4052" stroke="${C.ink}" stroke-width="1.5"/>
    <path d="M198 184Q184 160 212 164M222 182Q240 162 214 160" stroke="#e2d3a6" stroke-width="5.5" fill="none" stroke-linecap="round"/>
    <circle cx="224" cy="194" r="2.6" fill="#fff"/>
    <g transform="translate(138,182) scale(.82)">${fig({robe:C.jade,hat:'non',arms:'down',base:false})}</g>
    <path d="M142 139L190 128" stroke="${C.wood}" stroke-width="3.6" stroke-linecap="round"/><path d="M142 139L190 128" stroke="${C.gold}" stroke-width="1.2" stroke-dasharray="3 6"/>`,
  cay:()=>{
    const bent=(x,y,s,c,d)=>`<g transform="translate(${x},${y}) scale(${s})"><g class="plant" style="animation-delay:${d}s"><path d="M0 0L-4 -26" stroke="#2a1a10" stroke-width="8" stroke-linecap="round"/><path d="M-4 -26L28 -38" stroke="${c}" stroke-width="14" stroke-linecap="round"/><circle cx="35" cy="-37" r="7.5" fill="${C.skin}" stroke="${C.ink}"/><path d="M17 -43H52L35 -60Z" fill="#c9a14a" stroke="${C.ink}"/><path d="M24 -34L42 -8" stroke="${C.skin}" stroke-width="5" stroke-linecap="round"/></g></g>`;
    let rice='';
    for(let r=0;r<3;r++)for(let x=14+(r%2)*8;x<290;x+=16){const y=212+r*14;rice+=`<g transform="translate(${x},${y}) scale(${.8+r*.15})"><path class="sway" style="animation-delay:${((x*7+r*3)%13)/10}s" d="M0 0q-3-14-9-20M0 0q0-16 1-24M0 0q3-14 9-19" stroke="${C.leaf}" stroke-width="1.6" fill="none" stroke-linecap="round"/></g>`}
    return `<circle cx="150" cy="130" r="110" fill="url(#gGlow)"/>${bent(70,224,1.5,C.red,0)}${bent(190,232,1.3,C.jade,.7)}${rice}`;
  },
  cao:()=>`<g transform="translate(-6,0)">
    <path d="M118 214Q70 186 74 236Q104 242 122 226Z" fill="${C.fox}" stroke="${C.ink}" stroke-width="1.4"/><path d="M74 236Q80 222 92 232Q86 240 74 236Z" fill="#fff"/>
    <ellipse cx="150" cy="214" rx="36" ry="17" fill="${C.fox}" stroke="${C.ink}" stroke-width="1.5"/>
    <path d="M128 224V241M168 224V241" stroke="#6b2d10" stroke-width="7" stroke-linecap="round"/>
    <path d="M176 206Q190 190 210 204L226 214 206 222Q190 224 176 222Z" fill="${C.fox}" stroke="${C.ink}" stroke-width="1.4" stroke-linejoin="round"/>
    <path d="M182 200L186 180 198 196Z" fill="${C.fox}" stroke="${C.ink}"/><path d="M200 214L226 214 210 222Z" fill="#fff" opacity=".85"/><circle cx="224" cy="214" r="3" fill="${C.ink}"/><circle cx="198" cy="208" r="2.4" fill="${C.ink}"/>
    </g>
    <g class="floaty"><ellipse cx="262" cy="226" rx="20" ry="13" fill="${C.white}" stroke="${C.ink}" stroke-width="1.4"/><path d="M270 220Q278 196 266 192" stroke="${C.white}" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="266" cy="190" r="7" fill="${C.white}" stroke="${C.ink}"/><path d="M271 189L282 192 271 195Z" fill="${C.gold}"/><circle cx="267" cy="188" r="1.5" fill="${C.ink}"/><path d="M248 224Q258 218 266 228" stroke="${C.ink}" stroke-width="1" fill="none" opacity=".5"/></g>
    <g transform="translate(46,240)">${fig({robe:C.jade,hat:'non',arms:'pole',s:.95})}</g>`,
  rong:()=>{
    const d='M22 214C58 130 100 250 146 168S218 118 242 150';
    return `<circle cx="160" cy="150" r="120" fill="url(#gGlow)"/>
    <path d="${d}" stroke="${C.ink}" stroke-width="23" fill="none" stroke-linecap="round"/><path d="${d}" stroke="url(#gRed)" stroke-width="19" fill="none" stroke-linecap="round"/><path d="${d}" stroke="url(#gGold)" stroke-width="3" fill="none" stroke-dasharray="2 7" stroke-linecap="round"/>
    <g transform="translate(242,150) rotate(-14)"><path d="M0 -15Q26 -24 44 -8L33 0 44 8Q26 22 0 15Z" fill="url(#gRed)" stroke="${C.ink}" stroke-width="1.5" stroke-linejoin="round"/><path d="M2 0H40" stroke="${C.ink}" stroke-width="1"/><circle cx="12" cy="-6" r="3.4" fill="#fff" stroke="${C.ink}"/><circle cx="13" cy="-6" r="1.5" fill="${C.ink}"/><path d="M-2 -14L-14 -30 4 -22 8 -36 14 -20 26 -30 24 -14Z" fill="url(#gGold)" stroke="${C.ink}" stroke-width="1"/><path d="M40 -6Q58 -20 64 -4M40 6Q60 16 66 4" stroke="${C.gold}" fill="none" stroke-width="1.6"/></g>
    <g stroke="#bfe3ff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".9"><path d="M288 142Q304 108 292 86"/><path d="M290 150Q312 138 308 182"/><path d="M288 156Q296 190 284 210"/></g>
    <g fill="#bfe3ff"><circle cx="296" cy="84" r="3"/><circle cx="310" cy="190" r="3"/><circle cx="282" cy="214" r="2.5"/></g>`;
  },
  kieu:()=>`<g transform="translate(150,242) scale(.95)">
    <path d="M-112 -50H112" stroke="${C.wood}" stroke-width="6" stroke-linecap="round"/><path d="M-112 -50H112" stroke="${C.gold}" stroke-width="1" stroke-dasharray="4 8"/>
    <path d="M-62 -92Q-64 -112 -42 -114L0 -126 42 -114Q64 -112 62 -92Q40 -100 0 -100T-62 -92Z" fill="url(#gGold)" stroke="${C.ink}" stroke-width="1.5"/>
    <path d="M0 -126V-140M-6 -140H6" stroke="${C.gold}" stroke-width="3"/>
    <rect x="-50" y="-94" width="100" height="52" rx="3" fill="url(#gRed)" stroke="${C.ink}" stroke-width="1.5"/>
    <path d="M-20 -46V-76Q0 -90 20 -76V-46Z" fill="#3d0a0e" stroke="${C.gold}" stroke-width="2"/>
    <path d="M-50 -88H50M-50 -48H50" stroke="${C.gold}" stroke-width="2"/>
    ${[-40,-30,30,40].map(x=>`<circle cx="${x}" cy="-68" r="3" fill="${C.gold}"/>`).join('')}
    <g transform="translate(-86,0)">${fig({robe:C.jade,hat:'khan',arms:'carry',s:.92})}</g>
    <g transform="translate(86,0)">${fig({robe:C.blue,hat:'khan',arms:'carry',s:.92,flip:true})}</g></g>`
};
const artSVG=(id)=>`<svg viewBox="0 0 300 250" aria-hidden="true"><circle cx="150" cy="118" r="96" fill="url(#gGlow)" opacity=".5"/>${ART[id]()}<path d="M0 244Q75 238 150 244T300 244V250H0Z" fill="#161616" opacity=".55"/></svg>`;

/* ---------- Hero procession (rước kiệu) with water reflection ---------- */
function processionSVG(){
  const S=2.3,Y=300;
  const flagNheo=`<path d="M48 -118V-262" stroke="${C.wood}" stroke-width="4" stroke-linecap="round"/><path d="M50 -258H168L146 -232 168 -206H50Z" fill="url(#gRed)" stroke="${C.gold}" stroke-width="3" stroke-linejoin="round"/><path d="M62 -244H130M62 -220H130" stroke="${C.gold}" stroke-width="2" opacity=".7"/>`;
  const cols=[C.red,C.gold,C.blue,C.white,C.jade];
  const flagNgu=`<path d="M48 -118V-266" stroke="${C.wood}" stroke-width="4" stroke-linecap="round"/><g stroke="${C.ink}" stroke-width="1">${cols.map((c,i)=>`<path d="M${50+i*17} ${-262+i*0}h17v76h-17Z" fill="${c}"/>`).join('')}</g><path d="M50 -186H135" stroke="${C.gold}" stroke-width="3"/>`;
  const tray=`<path d="M-50 -150H50L40 -137H-40Z" fill="url(#gGold)" stroke="${C.ink}"/><circle cx="-22" cy="-160" r="10" fill="${C.red}" stroke="${C.ink}"/><circle cx="0" cy="-164" r="11" fill="${C.gold}" stroke="${C.ink}"/><circle cx="22" cy="-160" r="10" fill="${C.jade}" stroke="${C.ink}"/><circle cx="0" cy="-182" r="9" fill="${C.red}" stroke="${C.ink}"/><path d="M-8 -190Q0 -204 8 -190" stroke="${C.leaf}" stroke-width="3" fill="none"/>`;
  const lanterns=[130,420,720,990,1130].map((x,i)=>`<g class="floaty" style="animation-delay:${i*.6}s"><path d="M${x} 0V${34+i%2*16}" stroke="${C.gold}" stroke-width="1.2"/><ellipse cx="${x}" cy="${52+i%2*16}" rx="15" ry="19" fill="url(#gRed)" stroke="${C.gold}" stroke-width="1.5"/><ellipse cx="${x}" cy="${52+i%2*16}" rx="30" ry="34" fill="url(#gGlow)"/></g>`).join('');
  const scene=`
   <g class="floaty" style="animation-delay:.1s"><g transform="translate(110,${Y})">${fig({s:S,robe:C.red,hat:'khan',arms:'pole'})}${flagNheo}</g></g>
   <g class="floaty" style="animation-delay:.6s"><g transform="translate(330,${Y})">${fig({s:S,robe:C.jade,hat:'mu',arms:'clasp'})}</g></g>
   <g class="floaty" style="animation-delay:1.1s"><g transform="translate(520,${Y})">${fig({s:S,robe:C.blue,hat:'khan',arms:'pole'})}${flagNgu}</g></g>
   <g class="floaty" style="animation-delay:1.6s"><g transform="translate(730,${Y})">${fig({s:S,robe:C.red,hat:'bun',arms:'tray'})}${tray}</g></g>
   <g class="floaty" style="animation-delay:.3s"><g transform="translate(985,${Y}) scale(1.62)">${ART.kieu().replace('translate(150,242) scale(.95)','translate(0,0)')}</g></g>`;
  return `<svg viewBox="0 0 1200 400" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
   <defs><linearGradient id="gFade" gradientUnits="userSpaceOnUse" x1="0" y1="${Y}" x2="0" y2="400"><stop offset="0" stop-color="#fff" stop-opacity=".7"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><mask id="rm"><rect width="1200" height="400" fill="url(#gFade)"/></mask>
   <radialGradient id="gSky" cx=".55" cy=".72" r=".75"><stop offset="0" stop-color="#5a5348" stop-opacity=".5"/><stop offset="1" stop-color="#1e1e1e" stop-opacity="0"/></radialGradient></defs>
   <rect width="1200" height="400" fill="url(#gSky)"/>
   ${lanterns}
   <rect y="${Y}" width="1200" height="${400-Y}" fill="url(#gWater)"/>
   <g stroke="#6f9cff" stroke-width="1" opacity=".25">${Array.from({length:9},(_,i)=>`<path d="M${(i*157)%900} ${Y+8+i*9}h${120+i*14}"/>`).join('')}</g>
   <g mask="url(#rm)" filter="url(#wave)"><g transform="translate(0,${Y*2}) scale(1 -1)">${scene}</g></g>
   ${scene}
   <path d="M0 ${Y}H1200" stroke="${C.gold}" stroke-opacity=".35"/></svg>`;
}

/* ---------- Rice field at dusk ---------- */
function riceBandSVG(){
  let rice='';
  for(let r=0;r<5;r++){const y=214+r*24,sc=.6+r*.2,step=15+r*5;for(let x=(r%2)*8;x<1230;x+=step)rice+=`<g transform="translate(${x},${y}) scale(${sc})"><path class="sway" style="animation-delay:${((x*7+r*5)%17)/10}s" d="M0 0q-3-14-9-20M0 0q0-16 1-24M0 0q3-14 9-19" stroke="${r%2?'#6fae3a':C.leaf}" stroke-width="1.5" fill="none" stroke-linecap="round"/></g>`}
  const bent=(x,y,s,d)=>`<g transform="translate(${x},${y}) scale(${s})"><g class="plant" style="animation-delay:${d}s"><path d="M0 0L-4 -26" stroke="#120d0a" stroke-width="8" stroke-linecap="round"/><path d="M-4 -26L28 -38" stroke="#1a1210" stroke-width="14" stroke-linecap="round"/><circle cx="35" cy="-37" r="7" fill="#1a1210"/><path d="M15 -43H55L35 -61Z" fill="#c9a14a"/><path d="M24 -34L42 -8" stroke="#1a1210" stroke-width="5" stroke-linecap="round"/></g></g>`;
  return `<svg viewBox="0 0 1200 340" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs><linearGradient id="rSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1e1e1e"/><stop offset=".55" stop-color="#4a4350"/><stop offset=".92" stop-color="#e49a3a"/><stop offset="1" stop-color="#f7cf6a"/></linearGradient>
  <linearGradient id="rWater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c98a35"/><stop offset=".35" stop-color="#3d3a44"/><stop offset="1" stop-color="#121212"/></linearGradient>
  <radialGradient id="rSun"><stop offset="0" stop-color="#fff3b8"/><stop offset=".4" stop-color="#f7cf6a"/><stop offset="1" stop-color="#f7cf6a" stop-opacity="0"/></radialGradient></defs>
  <rect width="1200" height="190" fill="url(#rSky)"/>
  <circle cx="930" cy="176" r="150" fill="url(#rSun)" opacity=".75"/><circle cx="930" cy="176" r="34" fill="#fff3b8"/>
  <path d="M0 176Q120 140 240 168T470 160T720 170T980 150T1200 168V190H0Z" fill="#222"/><path d="M0 184Q200 164 380 180T760 176T1200 182V192H0Z" fill="#171717"/>
  <rect y="188" width="1200" height="152" fill="url(#rWater)"/>
  <g stroke="#ffe9a8" stroke-width="1.4" opacity=".35">${Array.from({length:12},(_,i)=>`<path d="M${820+((i*37)%240)} ${194+i*8}h${40+i*6}"/>`).join('')}</g>
  ${rice}${bent(250,246,1.55,0)}${bent(650,270,1.8,.8)}${bent(1020,236,1.35,.4)}
  <rect y="0" width="1200" height="340" fill="none"/></svg>`;
}
