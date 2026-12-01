/* =====================================================================
   Chú Tễu 3D (Three.js) — procedural lacquer puppet on a rippling lake
   ===================================================================== */
const Teu3D=(()=>{
  const stage=$('#tstage'),cv=$('#c3d'),fb=$('#tFallback');
  let R,scene,cam,rig,mir,water,uni,raf=0,running=false,ok=false,failed=false,ro=null,t0=performance.now();
  const S={talk:0,speakUntil:0,gest:'idle',gestUntil:0,yaw:0,tyaw:0,nextG:0,lastRip:0,greeted:false};
  let rIdx=0;

  function fallback(){
    failed=true;cv.style.display='none';fb.style.display='grid';
    fb.innerHTML=`<svg viewBox="0 20 300 230" aria-label="Chú Tễu">${teuSVG()}</svg>`;
  }
  function skirtTex(){
    const c=document.createElement('canvas');c.width=256;c.height=128;const g=c.getContext('2d');
    g.fillStyle='#C8232A';g.fillRect(0,0,256,128);g.fillStyle='#E5B324';
    for(let r=0;r<4;r++)for(let i=0;i<8;i++){g.beginPath();g.arc((i+(r%2?.5:0))*32+16,r*32+16,7.5,0,6.283);g.fill()}
    const t=new THREE.CanvasTexture(c);t.wrapS=THREE.RepeatWrapping;t.repeat.set(2,1);t.anisotropy=4;return t;
  }
  function build(mirror,tex){
    const g=new THREE.Group(),P={root:g};
    const M=(c,o={})=>{const m=new THREE.MeshPhongMaterial(Object.assign({color:c,shininess:85,specular:0x8a6a2a},o));if(mirror){m.transparent=true;m.opacity=.5}return m};
    const add=(geo,mat,par=g)=>{const m=new THREE.Mesh(geo,mat);par.add(m);return m};
    add(new THREE.CylinderGeometry(1.15,.95,.2,40),M(0x7a4a1e)).position.y=.1;
    P.skirt=add(new THREE.CylinderGeometry(.62,1.0,1.0,48),M(0xffffff,{map:tex}));P.skirt.position.y=.7;
    const belt=add(new THREE.TorusGeometry(.67,.055,12,48),M(0xE5B324,{shininess:130}));belt.rotation.x=Math.PI/2;belt.position.y=1.2;
    P.body=add(new THREE.SphereGeometry(.76,48,32),M(0xE9B66F));P.body.scale.set(1,1.05,.92);P.body.position.y=1.62;
    // arms
    const arm=(side)=>{
      const a=new THREE.Group();a.position.set(side*.8,1.95,0);
      const m=add(new THREE.CylinderGeometry(.14,.17,1.0,20),M(0xE9B66F),a);m.position.y=.5;
      add(new THREE.SphereGeometry(.2,24,16),M(0xE9B66F),a).position.y=1.04;
      g.add(a);return a;
    };
    P.aL=arm(-1);P.aR=arm(1);P.aL.rotation.z=1.15;P.aR.rotation.z=-1.15;
    // fan (quạt) in right hand
    P.fan=new THREE.Group();P.fan.position.y=1.04;P.aR.add(P.fan);
    add(new THREE.CylinderGeometry(.045,.055,.55,10),M(0x7a4a1e),P.fan).position.y=.2;
    const disc=add(new THREE.CylinderGeometry(.56,.56,.04,48),M(0xC8232A),P.fan);disc.rotation.x=Math.PI/2;disc.position.y=.78;
    const rim=add(new THREE.TorusGeometry(.56,.035,8,48),M(0xE5B324,{shininess:130}),P.fan);rim.position.y=.78;
    const hub=add(new THREE.CylinderGeometry(.13,.13,.06,24),M(0xE5B324),P.fan);hub.rotation.x=Math.PI/2;hub.position.set(0,.78,.03);
    // head
    P.head=new THREE.Group();P.head.position.y=2.6;g.add(P.head);
    const hd=add(new THREE.SphereGeometry(.62,48,32),M(0xF6D7A7),P.head);hd.scale.set(1.05,1,.97);
    [-1,1].forEach(s=>{
      add(new THREE.SphereGeometry(.105,20,14),M(0xffffff,{shininess:120}),P.head).position.set(s*.22,.12,.52);
      const pu=add(new THREE.SphereGeometry(.058,16,12),M(0x15141a,{shininess:140}),P.head);pu.position.set(s*.22,.12,.585);
      const br=add(new THREE.BoxGeometry(.18,.035,.04),M(0x1b1b22),P.head);br.position.set(s*.22,.3,.52);br.rotation.z=-s*.12;
      const ch=add(new THREE.SphereGeometry(.15,20,14),M(0xF2757B,{emissive:0x4a1015}),P.head);ch.scale.set(1,.8,.35);ch.position.set(s*.37,-.12,.46);
    });
    add(new THREE.SphereGeometry(.075,16,12),M(0xE8B98A),P.head).position.set(0,-.02,.6);
    const sm=add(new THREE.TorusGeometry(.2,.032,8,28,Math.PI),M(0x5a0d12),P.head);sm.rotation.z=Math.PI;sm.position.set(0,-.1,.545);
    P.mouth=add(new THREE.SphereGeometry(.17,24,16),M(0x4a0a0e,{shininess:30}),P.head);P.mouth.position.set(0,-.2,.53);P.mouth.scale.set(1.1,.12,.5);
    // topknot — chỏm trái đào
    const tk=new THREE.Group();tk.position.y=.62;P.head.add(tk);
    add(new THREE.SphereGeometry(.17,20,14),M(0x15141a),tk);
    const peach=add(new THREE.SphereGeometry(.2,24,16),M(0x15141a),tk);peach.scale.set(1,1.25,1);peach.position.y=.3;
    const rb=add(new THREE.TorusGeometry(.15,.035,8,24),M(0xC8232A),tk);rb.rotation.x=Math.PI/2;rb.position.y=.1;
    return P;
  }
  function pose(P,t,s){
    const talk=s.talk;
    P.root.position.y=Math.sin(t*1.7)*.045;P.root.rotation.y=s.yaw;
    P.skirt.rotation.z=Math.sin(t*1.4)*.015;P.body.scale.y=1.05+Math.sin(t*1.7)*.012;
    P.head.rotation.z=Math.sin(t*1.2)*.05;
    P.head.rotation.x=Math.sin(t*1.1)*.03+(s.gest==='nod'?Math.sin(t*7.5)*.2:talk*Math.sin(t*6.5)*.07);
    P.mouth.scale.y=.12+talk*(.45+.55*Math.abs(Math.sin(t*14)))*.95;P.mouth.position.y=-.2-talk*.05;
    P.aL.rotation.z=(s.gest==='wave')?2.5+Math.sin(t*10)*.32:1.15+Math.sin(t*1.5)*.05;
    P.aR.rotation.z=(s.gest==='fan')?-1.35+Math.sin(t*6)*.3:-1.15-Math.sin(t*1.5+1)*.05;
    P.fan.rotation.z=-P.aR.rotation.z+((s.gest==='fan')?Math.sin(t*8)*.4:Math.sin(t*2)*.06);
  }
  function ripple(x,z,t){const i=rIdx++%6;uni.uR.value[i].set(x,-z,t,1)}
  const nowT=()=>(performance.now()-t0)/1000;

  function init(){
    if(typeof THREE==='undefined'){fallback();return}
    try{
      R=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true});
      R.setPixelRatio(Math.min(devicePixelRatio||1,2));R.setClearColor(0x000000,0);
      scene=new THREE.Scene();cam=new THREE.PerspectiveCamera(32,1,.1,60);
      scene.add(new THREE.AmbientLight(0xb9b9c6,.7));
      const key=new THREE.DirectionalLight(0xffe2a8,1.15);key.position.set(3,6,5);scene.add(key);
      const rim=new THREE.PointLight(0xE5B324,1.3,14);rim.position.set(-3.5,3,-2.5);scene.add(rim);
      const red=new THREE.PointLight(0xC8232A,.7,10);red.position.set(3,1,3.5);scene.add(red);
      const tex=skirtTex();
      rig=build(false,tex);mir=build(true,tex);
      const mg=new THREE.Group();mg.scale.y=-1;mg.add(mir.root);scene.add(mg);scene.add(rig.root);
      uni={uT:{value:0},uR:{value:Array.from({length:6},()=>new THREE.Vector4(0,0,0,0))}};
      water=new THREE.Mesh(new THREE.PlaneGeometry(14,14),new THREE.ShaderMaterial({uniforms:uni,transparent:true,depthWrite:false,
        vertexShader:'varying vec2 vP;void main(){vP=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
        fragmentShader:`precision highp float;uniform float uT;uniform vec4 uR[6];varying vec2 vP;
        void main(){float r=length(vP);vec3 col=mix(vec3(.07,.17,.38),vec3(.012,.035,.09),smoothstep(.8,7.,r));float h=0.;
        for(int i=0;i<6;i++){float age=uT-uR[i].z;if(uR[i].w>.5&&age>0.&&age<5.){float d=length(vP-uR[i].xy);float f=age*1.9;h+=sin((d-f)*15.)*exp(-(d-f)*(d-f)*2.25)*exp(-age*.55);}}
        float amb=sin(vP.x*2.3+uT*.7)*.5+sin(vP.y*3.1-uT*.55)*.5;
        col+=vec3(.95,.74,.25)*max(h,0.)*.5+vec3(.25,.42,.85)*abs(h)*.2+vec3(.05,.1,.22)*amb*.14;
        gl_FragColor=vec4(col,.64*(1.-smoothstep(5.,6.6,r)));}`}));
      water.rotation.x=-Math.PI/2;scene.add(water);
      ok=true;resize();
      if('ResizeObserver' in window){ro=new ResizeObserver(resize);ro.observe(stage)}else addEventListener('resize',resize);
      // input
      const ray=new THREE.Raycaster(),plane=new THREE.Plane(new THREE.Vector3(0,1,0),0),pt=new THREE.Vector3();
      cv.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();S.tyaw=((e.clientX-r.left)/r.width-.5)*.9});
      cv.addEventListener('pointerleave',()=>{S.tyaw=0});
      cv.addEventListener('pointerdown',e=>{
        const r=cv.getBoundingClientRect();ray.setFromCamera(new THREE.Vector2(((e.clientX-r.left)/r.width)*2-1,-((e.clientY-r.top)/r.height)*2+1),cam);
        if(ray.ray.intersectPlane(plane,pt)){ripple(pt.x,pt.z,nowT());ripple(pt.x*.98,pt.z*.98,nowT()+.18)}
        gesture(['wave','nod','fan'][Math.floor(Math.random()*3)],1700);
      });
    }catch(err){console.warn('3D unavailable',err);fallback()}
  }
  function resize(){
    if(!ok)return;const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;
    R.setSize(w,h,false);cam.aspect=w/h;
    const fov=cam.fov*Math.PI/360,d=Math.max(8.4,(3.5/cam.aspect)/Math.tan(fov));
    cam.position.set(0,2.9+(d-8.4)*.12,d);cam.lookAt(0,1.55,0);cam.updateProjectionMatrix();
  }
  function gesture(g,ms){S.gest=g;S.gestUntil=performance.now()+ms}
  function frame(){
    raf=0;if(!running||!ok)return;
    try{
    const now=performance.now(),t=(now-t0)/1000;
    if(S.gest!=='idle'&&now>S.gestUntil)S.gest='idle';
    const speaking=now<S.speakUntil;
    S.talk+=((speaking?1:0)-S.talk)*.16;S.yaw+=(S.tyaw-S.yaw)*.06;
    if(speaking&&S.gest==='idle'&&now>S.nextG){gesture(['nod','fan','wave','nod'][Math.floor(Math.random()*4)],1300);S.nextG=now+1500}
    if((S.gest==='wave'||S.gest==='fan'||S.talk>.5)&&now-S.lastRip>650){S.lastRip=now;ripple((Math.random()-.5)*2.4,(Math.random()-.3)*1.6,t)}
    uni.uT.value=t;pose(rig,t,S);pose(mir,t,S);
    R.render(scene,cam);raf=requestAnimationFrame(frame);
    }catch(err){console.warn('3D loop stopped',err);ok=false;running=false;fallback()}
  }
  $$('[data-gest]').forEach(b=>b.addEventListener('click',()=>gesture(b.dataset.gest,2000)));
  return{
    run(on){
      running=on;
      if(on&&!ok&&!failed)init();
      if(on&&ok){resize();if(!S.greeted){S.greeted=true;setTimeout(()=>gesture('wave',2200),600)}if(!raf)raf=requestAnimationFrame(frame)}
    },
    speak(ms){S.speakUntil=performance.now()+ms;S.nextG=0},
    gesture
  };
})();

/* =====================================================================
   Chú Tễu chatbot — Claude via the page's `sample` capability, with an
   offline knowledge fallback so it always answers.
   ===================================================================== */
const Chat=(()=>{
  const msgsEl=$('#msgs'),chipsEl=$('#chips'),form=$('#comp'),inp=$('#cin'),modeEl=$('#chatMode');
  let hist=[],busy=false,sampleFn,aiOk=false,offlineNote=false;
  const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d');
  const WELCOME={vi:'Ha ha, chào bạn hiền! Ta là Chú Tễu, anh hề mở màn của sân khấu nước. Bạn muốn nghe gì: rối làm bằng gì, ai múa, tích trò nào vui, hay xem ở đâu?',en:'Ha ha, welcome, friend! I am Chú Tễu, the clown who opens every water puppet show. What shall I tell you: what puppets are made of, who moves them, which act is funniest, or where to watch?'};
  const CHIPS={
    vi:['Múa rối nước là gì?','Rối làm bằng gì?','Ai điều khiển rối?','Kể tích Chăn trâu thổi sáo','Xem rối nước ở đâu, giá bao nhiêu?'],
    en:['What is water puppetry?','What are the puppets made of?','Who moves the puppets?','Tell me the buffalo boy story','Where can I watch, and how much?']
  };
  const KB=[
   {k:/chan trau|thoi sao|buffalo|flute/,g:'wave',vi:'Chăn trâu thổi sáo hả? Cậu bé ngồi lưng trâu, tiếng sáo vi vu giữa đồng, ta nghe mà muốn ngủ trưa luôn. Đó là cảnh bình yên nhất của làng quê Bắc Bộ đấy.',en:'The buffalo boy! A lad sits on his buffalo, a flute trilling over the fields; it makes me want an afternoon nap. It is the most peaceful picture of a northern village.'},
   {k:/danh cao|bat vit|\bcao\b|\bvit\b|fox|duck/,g:'fan',vi:'Ôi chao, đánh cáo bắt vịt! Cáo gian rình vịt, dân làng la hét đuổi theo, rối quẫy nước bắn tung tóe. Ngồi hàng đầu nhớ mang áo khô nhé.',en:'Oh my, the fox and the ducks! A sly fox sneaks up on the ducks, villagers shout and chase, puppets splash everywhere. If you sit in the front row, bring a dry shirt.'},
   {k:/\brong\b|dragon|phun nuoc/,g:'fan',vi:'Múa rồng phun nước là màn khó nhất. Rồng uốn lượn, phun nước thành vòi mà nghệ nhân vẫn núp kín dưới nước. Ai múa được rồng là cao thủ đấy.',en:'The dragon dance is the hardest act. Dragons coil and spout streams of water while the puppeteers stay hidden in the water. Whoever can dance a dragon is a true master.'},
   {k:/ruoc kieu|\bkieu\b|festival|procession|palanquin|hoi lang/,g:'wave',vi:'Rước kiệu là cả hội làng thu nhỏ: cờ nheo đi đầu, người chắp tay, cờ ngũ sắc, mâm lễ vật, rồi cỗ kiệu sơn son. Ta thích nhất lúc cả đoàn trôi trên nước, bóng đổ lung linh.',en:'The procession is a whole village festival in miniature: a swallow-tail flag leads, then a figure with folded hands, five-colour banners, an offering tray and finally the red lacquer palanquin. I love it when the whole line glides over the water, reflections shimmering.'},
   {k:/cay cay|cay lua|\bcay\b|rice|plant|\blua\b|nong dan|farmer/,g:'nod',vi:'Cày cấy là gốc gác của rối nước. Bà con cúi xuống cấy từng hàng mạ, rối nước giữ nguyên dáng ấy trên mặt hồ. Không có lúa nước thì đâu có rối nước, đúng không nào?',en:'Planting rice is where water puppetry comes from. Farmers bend to plant row after row, and the puppets keep that very stoop on the lake. No rice paddies, no water puppets, right?'},
   {k:/chu teu|ban la ai|who are you|\bteu\b/,g:'wave',vi:'Ta là Tễu, anh hề của sân khấu nước. Bụng tròn, má hồng, chỏm tóc trái đào; mở màn là ta, trêu khán giả cũng là ta. Cứ coi ta như người dẫn đường.',en:'I am Tễu, the clown of the water stage. Round belly, rosy cheeks, a peach-shaped topknot; I open the show and I tease the audience too. Think of me as your guide.'},
   {k:/thuy dinh|pavilion|nha roi|\bstage\b/,g:'nod',vi:'Thủy đình là nhà rối dựng giữa hồ, mái cong, cửa che mành tre. Nghệ nhân núp bên trong, khán giả ngồi xem ngoài bờ. Nước vừa là sân khấu, vừa giấu nghề.',en:'The thủy đình is the puppet house in the middle of the lake, with a curved roof and a bamboo screen. The puppeteers hide inside, the audience sits on the shore. The water is both the stage and the secret.'},
   {k:/dieu khien|ai mua|nghe nhan|\bday\b|sao tre|control|puppeteer|\brods?\b|string|how.*move|move/,g:'fan',vi:'Bí mật đây: sau tấm mành tre, nghệ nhân đứng ngâm mình trong nước, cầm sào tre và dây giấu dưới mặt hồ. Họ vừa múa vừa nói hát trực tiếp, nên rối mới có hồn. Đừng nói với ai nhé!',en:'Here is the secret: behind a bamboo screen the puppeteers stand in the water, holding bamboo rods and strings hidden below the surface. They move the puppets while speaking and singing live, which is why the puppets have soul. Do not tell anyone!'},
   {k:/\bgo\b|chat lieu|lam bang|lam tu|gỗ|sung|material|wood|made of|lacquer|\bson\b|thep/,g:'nod',vi:'Rối làm từ gỗ sung, nhẹ mà chịu nước giỏi. Thợ đục thân, đầu, tay rồi phủ nhiều lớp sơn, thếp vàng, vẽ mặt cho rõ dưới đèn. Con nào cũng nặng trịch, nên nghệ nhân phải khỏe lắm đấy.',en:'The puppets are carved from fig wood, light yet very good in water. Craftsmen carve body, head and arms, then add coats of lacquer, gilding and a face painted to read under the lights. They are heavy, so the puppeteers must be strong.'},
   {k:/o dau|xem o|dat ve|\bve\b|gia ve|gia bao|gio dien|lich|ho chi minh|sai gon|tphcm|where|ticket|price|showtime|\bmap\b|book|how much/,g:'nod',vi:'Ở TP.HCM bạn có hai chỗ: Nhà hát Rồng Vàng (55B Nguyễn Thị Minh Khai) diễn các suất tối hằng ngày, vé tham khảo khoảng 200 đến 355 nghìn; và Phương Nam trong Bảo tàng Lịch sử (2 Nguyễn Bỉnh Khiêm), thường diễn thứ Bảy, Chủ Nhật, vé khoảng 100 đến 150 nghìn. Mỗi suất 45 phút. Sang trang Lịch diễn để có link bản đồ và đặt vé nhé, nhớ kiểm tra lại giờ trước khi đi.',en:'In Ho Chi Minh City you have two places: Golden Dragon Theatre (55B Nguyễn Thị Minh Khai) with evening shows daily, tickets roughly 200,000 to 355,000 VND; and Phương Nam at the History Museum (2 Nguyễn Bỉnh Khiêm), usually on Saturdays and Sundays, about 100,000 to 150,000 VND. Each show is 45 minutes. See the Showtimes page for map and booking links, and recheck times before you go.'},
   {k:/la gi|what is|about water|gioi thieu|nguon goc|origin|lich su|history|\bnam\b|years/,g:'wave',vi:'Múa rối nước là sân khấu của người nông dân đồng bằng Bắc Bộ: mặt nước ao hồ làm sân khấu, rối gỗ lướt trên nước kể chuyện cày cấy, chăn trâu, hội làng. Nghe nói từ thời Lý đã có rồi, gần chín trăm năm tuổi mà vẫn còn trẻ chán!',en:'Water puppetry is the stage of Red River Delta farmers: a pond or lake is the stage, and wooden puppets glide over it telling tales of planting, buffalo herding and village festivals. It goes back to the Lý dynasty, nearly nine hundred years, and still looks young!'},
   {k:/cam on|thanks|thank/,g:'nod',vi:'Không có chi! Cười nhiều cho nước thêm trong. Có gì cứ hỏi tiếp nhé.',en:'You are welcome! The more we laugh, the clearer the water. Ask me anything else.'},
   {k:/xin chao|\bchao\b|hello|\bhi\b|\bhey\b/,g:'wave',vi:'Ha ha, chào bạn hiền! Hôm nay bạn muốn nghe chuyện gì của rối nước nào?',en:'Ha ha, hello friend! What would you like to hear about water puppetry today?'}
  ];
  const DEFAULT={vi:'Câu này ta chưa rành rồi. Bạn thử hỏi ta rối làm bằng gì, ai điều khiển, các tích trò, hay chuyện xem rối ở TP.HCM xem, ta kể suốt đêm cũng không hết!',en:'That one I do not know well. Try asking what the puppets are made of, who moves them, the acts, or where to watch in Ho Chi Minh City; I could talk all night!'};

  function replyLang(q){
    if(/[\u00C0-\u1EF9]/.test(q))return 'vi';
    if(/\b(the|what|how|where|who|tell|is|are|do|does|can|you|water|puppet|ticket|show)\b/i.test(q))return 'en';
    return LANG;
  }
  function offline(q){
    const n=norm(q),l=replyLang(q);
    const hit=KB.find(e=>e.k.test(n));
    return{text:(hit||{[l]:DEFAULT[l]})[l]||DEFAULT[l],g:hit?hit.g:'nod'};
  }
  function system(){
    const v=VENUES.map(x=>`- ${x.name.vi}: ${x.addr.vi}. Giờ: ${x.days.vi}, các suất ${x.times.join(', ')}. Giá tham khảo ${x.price.vi}. ${x.dur.vi}/suất. ${x.priceNote.vi}`).join('\n');
    return `Bạn là Chú Tễu — nhân vật hề dẫn chuyện của nghệ thuật múa rối nước Việt Nam, đóng vai "Đại sứ Di sản Ảo" trên website Thủy Đình.
Giọng văn: dân gian, dí dỏm, hóm hỉnh nhưng giàu tri thức; xưng "ta" hoặc "chú", gọi người nghe là "bạn"; thỉnh thoảng có tiếng cười "ha ha" hoặc một câu vè ngắn, đừng lạm dụng. Trả lời ngắn gọn (tối đa khoảng 110 từ), vài đoạn ngắn, KHÔNG dùng markdown, không dùng ký hiệu đặc biệt, không dùng emoji.
Phạm vi: nghệ thuật múa rối nước (nguồn gốc ở đồng bằng Bắc Bộ, từ thời Lý; thủy đình; rối gỗ sung sơn thếp; sào tre và dây điều khiển giấu dưới nước; nghệ nhân đứng trong nước sau mành tre; nhạc và lời thoại trực tiếp) và các tích trò: Chú Tễu, Chăn trâu thổi sáo, Cày cấy, Đánh cáo bắt vịt, Múa rồng phun nước, Rước kiệu hội làng.
Thông tin xem rối ở TP.HCM (chỉ dùng thông tin này và luôn nhắc bạn kiểm tra lại giờ/giá trên trang đặt vé chính thức, vì có thể thay đổi):
${v}
Nếu không chắc hoặc câu hỏi ngoài chủ đề, hãy nói thật là không chắc rồi nhẹ nhàng đưa câu chuyện về múa rối nước. Tuyệt đối không bịa số liệu, ngày tháng hay tên người.
Trả lời bằng đúng ngôn ngữ mà người hỏi đang dùng (tiếng Việt hoặc English); nếu trả lời tiếng Anh vẫn giữ giọng Chú Tễu.`;
  }
  async function ai(q,onText){
    if(sampleFn===undefined){
      try{sampleFn=(window.claude&&window.claude.use)?await window.claude.use('sample'):null}catch(e){sampleFn=null}
    }
    if(!sampleFn)throw{code:'unavailable'};
    const convo=hist.slice(-9,-1).map(m=>(m.role==='user'?'Khách: ':'Chú Tễu: ')+m.text).join('\n');
    const prompt=`${system()}\n\n--- Hội thoại trước ---\n${convo||'(chưa có)'}\n\n--- Câu hỏi mới ---\nKhách: ${q}\n\nHãy trả lời bằng lời của Chú Tễu (chỉ nội dung câu trả lời).`;
    const res=await sampleFn(prompt,{onText:({text})=>onText(text),modelTier:'quick',cache:false});
    return (res&&res.text||'').trim();
  }
  /* rendering */
  function bubble(role,text){
    const d=document.createElement('div');d.className='msg '+(role==='user'?'me':'bot');d.textContent=text;msgsEl.appendChild(d);msgsEl.scrollTop=msgsEl.scrollHeight;return d;
  }
  function typing(){const d=document.createElement('div');d.className='msg bot typing';d.innerHTML='<i></i><i></i><i></i>';msgsEl.appendChild(d);msgsEl.scrollTop=msgsEl.scrollHeight;return d}
  function setMode(){modeEl.textContent=aiOk?T('AI · Đại sứ di sản ảo','AI · Virtual heritage ambassador'):T('Đại sứ di sản ảo','Virtual heritage ambassador')+(offlineNote?T(' · ngoại tuyến',' · offline'):'')}
  async function ask(q){
    q=(q||'').trim();if(!q||busy)return;
    busy=true;inp.value='';form.querySelector('button').disabled=true;
    hist.push({role:'user',text:q});bubble('user',q);
    const tp=typing();let el=null,final='',g='nod';
    Teu3D.gesture('nod',900);
    try{
      final=await ai(q,txt=>{if(!txt)return;if(!el){tp.remove();el=bubble('bot','')}el.textContent=txt;msgsEl.scrollTop=msgsEl.scrollHeight;Teu3D.speak(700)});
      if(!final)throw{code:'empty'};
      aiOk=true;
    }catch(err){
      aiOk=false;if(err&&err.code==='not_granted')sampleFn=null;
      offlineNote=true;const o=offline(q);final=o.text;g=o.g;
      await new Promise(r=>setTimeout(r,550));
      tp.remove();el=null;
    }
    if(!el)el=bubble('bot','');
    el.textContent=final;hist.push({role:'bot',text:final});
    Teu3D.speak(Math.min(9000,1400+final.length*42));Teu3D.gesture(g,1600);
    setMode();msgsEl.scrollTop=msgsEl.scrollHeight;
    busy=false;form.querySelector('button').disabled=false;
  }
  function renderChips(){chipsEl.innerHTML=CHIPS[LANG].map(c=>`<button type="button" class="chip">${c}</button>`).join('')}
  function welcome(){msgsEl.innerHTML='';hist=[{role:'bot',text:WELCOME[LANG]}];bubble('bot',WELCOME[LANG])}
  form.addEventListener('submit',e=>{e.preventDefault();ask(inp.value)});
  chipsEl.addEventListener('click',e=>{const c=e.target.closest('.chip');if(c)ask(c.textContent)});
  return{
    init(){welcome();renderChips();setMode()},
    relang(){renderChips();setMode();if(hist.length===1){msgsEl.innerHTML='';hist=[{role:'bot',text:WELCOME[LANG]}];bubble('bot',WELCOME[LANG])}},
    ask
  };
})();

/* =====================================================================
   Boot
   ===================================================================== */
(function boot(){
  initI18n();
  LANG=store.get('td-lang')==='en'?'en':'vi';
  const drum=drumSVG();
  $('#sDrum').innerHTML=drum;$('#heroDrum').innerHTML=drum;$('#drumCard').innerHTML=drum;
  $('#scene').innerHTML=processionSVG();
  $('#riceBand').insertAdjacentHTML('afterbegin',riceBandSVG());
  $('#chatAv').innerHTML=`<svg viewBox="106 48 88 88">${teuSVG()}</svg>`;
  setTheme(store.get('td-theme')==='light'?'light':'dark');
  Dial.init();Cards.init();Hero.init();buildAmbient();Chat.init();Pal.rebuild();
  setLang(LANG);
  show((location.hash||'').slice(1)||'about');
  startClocks();

  /* events */
  document.addEventListener('click',e=>{
    const a=e.target.closest('[data-go]');
    if(a){e.preventDefault();go(a.dataset.go,e);return}
    const b=e.target.closest('[data-act]');
    if(b){
      const k=b.dataset.act;
      if(k==='pal')Pal.open();
      else if(k==='theme-light')setTheme('light');
      else if(k==='theme-dark')setTheme('dark');
      else if(k==='lang')setLang(LANG==='vi'?'en':'vi');
      else if(k==='music'){Music.toggle();updateStrip()}
    }
  });
  $('#menuBtn').addEventListener('click',()=>{const n=$('#nav'),o=n.classList.toggle('open'),b=$('#menuBtn');b.setAttribute('aria-expanded',o);b.innerHTML=`<svg><use href="#${o?'i-x':'i-menu'}"/></svg>`});
  document.addEventListener('pointerdown',e=>{if($('#nav').classList.contains('open')&&!e.target.closest('#nav')&&!e.target.closest('#menuBtn'))closeMenu()});
  document.body.style.overflow='hidden';
  const sp=$('#splash'),pc=$('#pcount'),ready=()=>sp.classList.add('ready');
  if(REDUCED()){pc.textContent='100';ready()}
  else{
    const t0=performance.now(),D=1900;
    (function tick(t){const p=Math.min(1,(t-t0)/D),e=1-Math.pow(1-p,3);pc.textContent=String(Math.round(e*100)).padStart(3,'0');if(p<1)requestAnimationFrame(tick);else ready()})(t0);
    setTimeout(ready,3200);
  }
  const enter=withMusic=>{
    $('#splash').classList.add('out');document.body.style.overflow='';setTimeout(()=>{$('#splash').style.display='none'},1500);
    Rip.add(innerWidth/2,innerHeight/2,true);
    if(withMusic)Music.start();updateStrip();
    watchReveals();
  };
  $('#enter').addEventListener('click',()=>enter(true));
  $('#enterMute').addEventListener('click',()=>enter(false));
  watchReveals();
})();
