/* Animated schematic. Coordinates describe a projection, never measured data. */
function createField(canvas, onPhase, onNext, story=false) {
  const g = canvas.getContext('2d');
  const back = document.createElement('canvas');
  const tau = Math.PI*2, sin = Math.sin, cos = Math.cos;
  let topic=story?3:0, english=false, time=0, playing=true, shown=true, auto=true, frame=0, last=0;
  let W,H,sx,sy,phase=-1;
  let seed=41;
  function rand(){seed=(seed*16807)%2147483647;return seed/2147483647}
  const sparks=Array.from({length:380},()=>[rand(),rand(),rand(),rand()]);
  const tint=(c,a)=>'rgba('+c+','+Math.min(1,Math.max(0,a))+')';
  const aqua='63,240,255',blue='54,141,255',pale='206,254,255',lilac='155,146,255',gold='255,192,98';
  const mix=(a,b,t)=>a+(b-a)*t;
  function stroke(c,w=1){g.strokeStyle=c;g.lineWidth=w;g.stroke()}
  function path(points){g.beginPath();for(const pt of points)g.lineTo(...pt)}
  function polygon(points,fill,edge,width){path(points);g.closePath();g.fillStyle=fill;g.fill();if(edge)stroke(edge,width)}
  function glow(x,y,rx,ry,col,power){
    const gr=g.createRadialGradient(0,0,0,0,0,1);
    gr.addColorStop(0,tint(col,power));gr.addColorStop(.23,tint(col,power*.45));gr.addColorStop(.55,tint(col,power*.13));gr.addColorStop(1,tint(col,0));
    g.save();g.translate(x,y);g.scale(rx,ry);g.fillStyle=gr;g.fillRect(-1,-1,2,2);g.restore();
  }
  function oval(x,y,rx,ry,rot,c,w=1,start=0,end=tau){
    g.beginPath();g.ellipse(x,y,rx,ry,rot,start,end);stroke(c,w)
  }
  function background(){
    seed=25;
    g.clearRect(0,0,1000,620);
    glow(524,316,440,305,'14,74,160',.46);
    glow(693,328,262,246,'7,106,186',.23);
    for(let i=0;i<490;i++){
      const x=rand()*1000,y=rand()*575;
      const a=rand()**3*.7;
      g.fillStyle=tint(pale,a);g.fillRect(x,y,1.35,1.35);
      if(a>.62)glow(x,y,4,4,aqua,.32)
    }
    // Curved surface sampled in perspective beneath the antenna array.
    for(let j=0;j<59;j++){
      const z=j/58;
      const size=.62+z*1.25;
      for(let i=-94;i<94;i++){
        const x=515+(i+j*.47)*(5+z*5);
        if(x<0||x>1000)continue;
        const crest=sin(.012*x+z*4.4)+.48*sin(.021*x-z*7.4)+.36*cos(.033*x+z*5);
        const y=350+259*z+crest*(52-27*z)+sin(.004*x+2)*40+9*cos(z*11+x*.012);
        const a=(.27+.13*crest)*sin(Math.PI*z)**.6;
        g.fillStyle=tint(z<.47?blue:aqua,a);
        g.fillRect(x,y,size,size)
      }
    }
    for(let i=0;i<10;i++){
      const r=38+i*55;
      oval(476,455,r*1.25,r*.36,-.11,tint(blue,.13),.85);
    }
    for(let i=0;i<44;i++){
      const th=tau*i/44;
      path([[476,455],[476+cos(th)*785,455+sin(th)*240-cos(th)*90]]);
      stroke(tint(blue,.09),.9)
    }
    for(let x=170;x<960;x+=90)for(let y=52;y<590;y+=88){
      path([[x-3,y],[x+3,y]]);stroke('#71bde343',1);path([[x,y-3],[x,y+3]]);stroke('#71bde343',1)
    }
    back.width=W;back.height=H;back.getContext('2d').drawImage(canvas,0,0);
  }
  // One fully populated 8 by 16 panel, with a shared aperture for all streams.
  const A=[306,221],mint='114,255,174',colors=[aqua,'193,156,255',gold];
  function point(u,v,d=0){
    return [A[0]+(u-.5)*122+d,A[1]+(u-.5)*41+(v-.5)*158-d*.38];
  }
  const lerp=(a,b,f)=>a.map((n,i)=>mix(n,b[i],f));
  const clamp=x=>Math.max(0,Math.min(1,x));
  const ease=x=>clamp(x)**2*(3-2*clamp(x));
  const line=(coords,c,width=1)=>{path(coords);stroke(c,width)};
  const disk=(x,y,r,c)=>{g.beginPath();g.arc(x,y,r,0,tau);g.fillStyle=c;g.fill()};
  function grad(x,y,X,Y,...stops){
    const a=g.createLinearGradient(x,y,X,Y);
    stops.forEach((c,i)=>a.addColorStop(i/(stops.length-1),c));
    return a
  }
  function rect(x,y,w,h,r,c,border,lw=1){
    g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=c;g.fill();if(border)stroke(border,lw)
  }
  const shapes=new Map();
  function shape(d,c,edge,w=1){
    if(!shapes.has(d))shapes.set(d,new Path2D(d));
    const p=shapes.get(d);
    if(c){g.fillStyle=c;g.fill(p)}
    if(edge){g.lineWidth=w;g.strokeStyle=edge;g.stroke(p)}
  }
  function ground(x,y,r,c){
    glow(x,y,r*1.18,r*.26,c,.37);
    for(let i=0;i<3;i++)oval(x,y,r*(1-.19*i),r*(.21-.04*i),0,tint(c,.22+i*.18),1.5)
  }
  function tower(t){
    const steel=grad(198,0,339,0,'#3370a1','#c5e9ff','#628cbe','#c1e2ff','#34729c');
    const bed=grad(0,438,0,478,'#779ac9','#1b3858','#0a1830');
    ground(258,465,111,aqua);
    polygon([[168,444],[257,422],[346,443],[346,464],[255,487],[168,466]],bed,'#6897ca',1.7);
    polygon([[168,444],[257,422],[346,443],[255,467]],'#28517c','#a5caee',1.7);
    line([[168,457],[255,479],[346,455]],'#6cddfc',2);
    // Side and front faces of the tapered lattice tower.
    const leg=(j,i)=>[258+(i===0?-(21+9*j):i===1?21+9*j:0),245+j*51+(i===2?-15:0)];
    for(const [a,b] of [[0,2],[2,1],[1,0]]){
      const rear=b===2||a===2;
      for(let j=0;j<4;j++){
        for(const seg of [[leg(j,a),leg(j+1,b)],[leg(j,b),leg(j+1,a)],[leg(j,a),leg(j,b)]]){
          line(seg,'#081a33',9);line(seg,rear?'#356087':steel,5.5)
        }
      }
      line([leg(0,a),leg(4,a)],'#183e61',13);
      line([leg(0,a),leg(4,a)],rear?'#41709a':steel,8)
    }
    for(let i=0;i<2;i++){
      const [x,y]=leg(4,i);
      rect(x-13,y-6,26,13,2,'#143454','#7fa1c4',2)
    }
    rect(249,107,18,175,4,steel,'#95c0e1',1);
    line([[258,105],[258,72]],'#98c6ed',3.5);
    glow(258,75,17,17,'255,105,87',.6+.35*cos(t*4));
    disk(258,75,4,'#ff997f');
    for(const y of [156,240]){
      line([[209,y],[296,y-9]],'#0b233f',15);
      line([[209,y],[296,y-9]],steel,8)
    }
    rect(195,114,24,151,6,grad(195,0,219,0,'#39669d','#c1e9ff','#6a9ac6','#29557f'),'#acd5fc',1.6);
    for(let i=0;i<2;i++)line([[196,137+i*102],[218,137+i*102]],'#284970',3);
    for(let j=0;j<3;j++){
      g.beginPath();g.moveTo(207+j*5,264);g.bezierCurveTo(212,295+j*8,253,283+j*9,256,311+j*4);
      stroke('#639cc7',2)
    }
    rect(188,271,141,12,2,steel,'#69ade8',1.6);
    line([[195,270],[195,249],[231,249],[231,273]],'#95b8d8',2);
    rect(230,407,54,53,4,'#214467','#9acdef',2);
    for(let i=0;i<3;i++){
      rect(234,413+14*i,46,9,1,'#0a243b');
      disk(241,417+14*i,2.2,tint(aqua,.7+.3*sin(4*t+i)));
      line([[251,417+i*14],[276,417+i*14]],'#5582a5',2)
    }
    // Brackets and heat sink behind the radiating face.
    function quad(u,v,w,h,d,c,b,lw){
      polygon([point(u,v,d),point(u+w,v,d),point(u+w,v+h,d),point(u,v+h,d)],c,b,lw)
    }
    for(let k=-17;k<1;k+=3)quad(-.035,-.028,1.07,1.056,k,'#0c3358','#578bba',1.6);
    quad(-.035,-.028,1.07,1.056,0,'#1e4868','#b9ebff',2.6);
    quad(-.01,-.01,1.02,1.02,1,'#051c32','#71d7ff',1);
    for(let j=0;j<16;j++)for(let i=0;i<8;i++){
      const u=i/8,v=j/16;
      const amount=.58+.24*sin(t*2.6+u*4+v*6)+.09*cos(t*4-j*.8);
      const c=topic===1&&j<8?gold:topic===2?colors[Math.floor(j*3/16)]:aqua;
      quad(u+.009,v+.005,.107,.052,2,'#195585','#6bb6f1',.9);
      quad(u+.021,v+.011,.083,.04,2,tint(c,amount),tint(pale,.65),.85)
    }
    for(const u of [0,1])for(const v of [0,1])glow(...point(u,v),7,7,pale,.94);
  }
  // Each path starts on the radiating face and ends exactly at the handset or UAV.
  function beam(end,radius,col,spread,t,amount=1,offset=0,origin=null){
    const start=origin||point(.55,.5+offset,4);
    const dx=end[0]-start[0],dy=end[1]-start[1],len=Math.hypot(dx,dy);
    g.save();g.translate(...start);g.rotate(Math.atan2(dy,dx));g.globalCompositeOperation='lighter';
    const width=p=>radius*(1-p)**1.08+(2+spread)*p+8*sin(Math.PI*p);
    for(let j=0;j<4;j++){
      const k=.21+j*.26;
      const fill=grad(0,0,len,0,tint(col,.012*amount),tint(col,.072*amount),tint(col,.16*amount));
      const shape=[];
      for(let i=0;i<=18;i++)shape.push([len*i/18,width(i/18)*k]);
      for(let i=18;i>=0;i--)shape.push([len*i/18,-width(i/18)*k]);
      polygon(shape,fill)
    }
    for(let i=0;i<46;i++){
      const [a,b,c]=sparks[i],k=(a-.5)*2;
      const pos=origin?start:point(.1+b*.83,.5+offset+radius*k/158,4);
      const px=pos[0]-start[0],py=pos[1]-start[1];
      g.beginPath();g.moveTo((px*dx+py*dy)/len,(py*dx-px*dy)/len);
      g.bezierCurveTo(len*.29,width(.29)*k+4*sin(i*7+t),len*.7,width(.7)*k,len,spread*k);
      stroke(tint(col,amount*(.06+.23*c**3)),.65+c*.72)
    }
    const rings=Math.max(3,Math.floor(len/59));
    for(let i=0;i<rings;i++){
      const p=(i/rings+t*.19)%1;
      const r=width(p),a=sin(p*Math.PI)**.7*amount;
      oval(len*p,0,r*.3,r,0,tint(col,.48*a),1.4);
      oval(len*p,0,r*.3,r,0,tint(pale,.6*a),1.9,-1.35,1.35)
    }
    for(let i=0;i<Math.round(245*amount);i++){
      const [a,b,c,d]=sparks[i],p=(a+t*(.21+.19*b))%1,k=2*c-1;
      const X=len*p,Y=width(p)*k;
      line([[X,Y],[Math.min(len,X+1+d**7*13),Y-k*2*d**7]],tint(i%4===0?pale:col,(.29+.67*d)*sin(p*Math.PI)**.4),.95+1.4*d**4)
    }
    glow(len*.72,0,len*.34,15,col,.22*amount);g.restore()
  }
  function phoneUser(x,y,c,t,size=1,style=0,receiving=true){
    g.save();g.translate(x,y);g.scale(size,size);
    const hair='#10223d',skin=grad(35,0,89,0,'#ffe0b7','#e8a181','#965651');
    const coat=grad(43,0,112,0,tint(c,.99),['#257ebb','#7e67c6','#bd6b33'][style],'#132d52');
    const pants=grad(46,0,108,0,'#658cb6','#29466a','#112748');
    ground(71,174,70,c);
    // Legs in a relaxed stance, shoes and far arm.
    shape('M45 58L83 57 68 112 52 165 34 165 40 108Z',pants,'#70a0cb',1.4);
    shape('M36 159L54 160 53 173 16 173Q12 167 22 165Z','#163454','#a0c7e1',1.5);
    shape('M60 61L103 53 100 107 113 163 91 166 73 111Z',pants,'#819dbe',1.4);
    shape('M91 161L112 159 115 172 74 174Q72 168 80 166Z','#152d49','#accee8',1.6);
    shape('M45 -11Q33 12 34 25L17 15 10 25Q37 51 45 42L58 7Z','#29618c',tint(c,.65),1.5);
    // Bent neck, profile and hair. The gaze points at the phone.
    shape('M51 -46L80 -56 83 -19 61 -12 59 -30Z',skin);
    if(style===1)shape('M77 -68Q115 -72 100 -45Q97 -34 111 -17Q75 -17 77 -68Z',hair,'#b4a9ff',1.3);
    shape('M40 -60Q41 -83 64 -83Q85 -79 85 -58L76 -40 60 -29Q45 -24 43 -36L41 -41 35 -43 40 -51Z',skin,'#f2bda1',1.1);
    shape('M37 -62Q26 -69 40 -79Q55 -95 77 -83Q98 -79 88 -51L79 -38 72 -39 69 -54 61 -46 55 -63Q46 -59 37 -62Z',hair,tint(c,.75),1.6);
    shape('M67 -51Q73 -60 76 -51Q73 -42 68 -45Z',skin);
    line([[41,-55],[49,-54]],hair,1.9);disk(44,-51,1.55,hair);
    line([[41,-38],[46,-38]],'#814c50',1.1);
    // Fitted jacket with a lit seam, hood, and folded sleeve.
    shape('M58 -25Q73 -20 83 -30Q101 -27 104 4L106 64Q70 76 41 65L44 12Q41 -16 58 -25Z',coat,tint(c,.9),1.6);
    shape('M54 -18L62 -14 52 59 47 58Z','#d2ebf1');
    shape('M62 -21Q89 -42 100 -25L109 -9 85 -15Z',coat,tint(c,.84),1.3);
    shape('M78 -4Q99 -5 96 15L75 50Q70 57 60 53L16 28 25 10 59 24Z',coat,tint(c,.95),1.8);
    line([[62,25],[58,35]],'#205781',2);
    line([[22,26],[29,13]],'#d2efff',2.6);
    // Grip behind the phone, then the illuminated screen and thumb in front.
    shape('M24 13L18 5 9 -3 -2 1 2 17 16 26Z',skin,'#ffd1a8');
    g.save();g.rotate(-.28);
    rect(-11,-24,22,43,4,'#04172b',tint(pale,.98),2.5);
    rect(-8,-20,16,33,2,grad(0,-20,0,13,'#f0ffff',tint(c,1),'#2579ad'));
    rect(-3,-20,6,2,1,'#082540');
    for(let i=0;i<3;i++)rect(-6,-1-i*4,6+2*i,1.7,.6,'#174779');
    disk(0,16,1.5,'#cff7ff');g.restore();
    shape('M19 15L15 0Q13 -7 10 -3L10 8 3 11Q-2 14 4 17L10 20Z',skin);
    for(let i=0;i<3;i++)line([[-9+i*1.3,6+i*4],[-4+i*1.3,5+i*4]],'#ffe4c3',2.8);
    if(!receiving){g.restore();return}
    glow(-4,-8,38,42,c,.32);
    for(let i=0;i<2;i++){
      const p=(i*.5+t*.72)%1;
      oval(0,-4,19+23*p,26+20*p,-.28,tint(c,.88*(1-p)),2.1,-2.8,-.93)
    }
    g.restore()
  }
  function drone(x,y,t,leak){
    g.save();g.translate(x,y);g.rotate(.035*sin(1.6*t));
    const metal=grad(0,-20,0,15,'#ebf9ff','#92bad8','#2b4e78','#091b3b');
    glow(0,2,112,54,gold,.22);
    for(const side of [-1,1]){
      g.save();g.scale(side,1);
      line([[24,13],[31,37],[50,37]],'#92b1c5',4);
      for(const far of [true,false]){
        const a=far?48:81,b=far?-24:1;
        line([[17,1],[a,b+4]],'#102947',13);
        line([[17,-3],[a,b+2]],far?'#709bbd':'#b6d2e9',6);
        rect(a-8,b-9,16,18,4,metal,'#b6dbea',1);
        const col=side===1?mint:'255,103,81';
        glow(a,b+7,17,12,col,.85);disk(a,b+6,3,tint(col,1));
        const spin=t*22*side+(far?1.57:0);
        const R=far?32:37;
        for(let i=0;i<3;i++)oval(a,b-13,R-i*4,5-i,0,tint(pale,.28),1.8);
        for(let j=0;j<2;j++){
          oval(a,b-13,R,5,0,'#e7f6ff',2,spin+j*Math.PI,spin+j*Math.PI+1.22);
          line([[a,b-13],[a+cos(spin+j*Math.PI)*R,b-13+sin(spin+j*Math.PI)*5]],'#c1e3f7',3)
        }
        disk(a,b-13,3,'#d3ebfb')
      }
      g.restore()
    }
    shape('M-45 -7L-28 -20 22 -20 45 -7 32 12 14 19 -20 19 -38 10Z',metal,'#c0dffa',2);
    shape('M-44 -6L-24 -12 25 -12 43 -6 25 -1 -28 -1Z','#eff8ff');
    rect(-18,9,36,22,5,'#0e2646','#6c9bbe',2);
    disk(-2,20,10,'#759ac0');disk(-2,20,7,'#041528');disk(-5,17,2.6,'#b0e7ff');
    rect(-26,3,51,4,2,'#102a48');rect(-21,3,12,3,1,'#ffbd56');rect(9,3,12,3,1,'#ffbd56');
    if(leak>.01){
      glow(-22,9,39,32,aqua,leak*.78);
      oval(-2,20,13,13,0,tint(aqua,leak),2.5)
    }
    g.restore()
  }
  // Device-pixel-independent labels remain legible on narrow screens.
  function tag(x,y,zh,en,c=pale,box=false,font=14){
    const px=Math.min(18,Math.max(11,sx*font));
    g.save();g.translate(x,y);g.scale(1/sx,1/sy);
    g.font='600 '+px+'px "Segoe UI","Microsoft YaHei",sans-serif';
    g.textAlign='center';g.textBaseline='middle';
    const txt=english?en:zh,w=g.measureText(txt).width;
    if(box)rect(-w/2-6,-px*.85,w+12,px*1.7,5,'#071a30ed',tint(c,.39),.9);
    g.fillStyle=tint(c,.99);g.shadowColor='#020e22';g.shadowBlur=3;g.fillText(txt,0,0);g.restore()
  }
  function training(t,f){
    const T=[685,286],R=[526,114];
    for(let i=1;i<=4;i++)oval(...A,94*i,94*i,0,tint(blue,.28),1.15,-.37,.67);
    for(let j=-2;j<=3;j++){
      const angle=.147+j*.18;
      g.setLineDash([5,8]);line([A,[A[0]+cos(angle)*389,A[1]+sin(angle)*389]],tint(blue,.38),1);g.setLineDash([])
    }
    const off=(1-f)*104*sin(2.45*t);
    beam([T[0],T[1]+off],63,aqua,19*(1-f),t);
    // XL-RIS is a separate reflecting surface, not the base-station antenna.
    const b=.37+.45*f;
    beam(R,21,lilac,5,t,b,-.24);
    beam(T,17,lilac,0,t+.4,b,0,R);
    g.save();g.translate(...R);g.rotate(.19);
    rect(-58,-18,116,36,4,'#19284d','#aaa1f5',2);
    for(let k=0;k<10;k++)for(let j=0;j<3;j++)
      rect(-54+k*11,-14+j*10,9,8,1,tint(lilac,.48+.43*sin(j*.6+k*.7+t*2)**2));
    g.restore();
    phoneUser(...T,aqua,t,1.2);
    tag(533,57,'XL-RIS','XL-RIS',lilac);
    tag(776,146,'手机用户','Mobile user');
    line([[775,171],[775,177]],tint(aqua,.85),2);
    tag(499,369,'训练波束','Training beam',aqua,true)
  }
  function hybrid(t,f){
    const T=[685,307],D=[763+6*sin(.85*t),136+6*cos(1.8*t)],leak=1-f;
    // Both independent waveforms are on throughout the experiment.
    beam(D,37,gold,4+leak*18,t,1,-.195);
    beam(T,38,aqua,leak*13,t+.6,1,.205);
    if(leak>.002){
      const a=point(.57,.55,4),b=[D[0]-5,D[1]+19];
      g.save();g.globalAlpha=leak;
      // A weaker communication sidelobe reaches the sensing target.
      for(let i=-4;i<=4;i++){
        g.beginPath();g.moveTo(a[0],a[1]+i*3);
        g.quadraticCurveTo(541,258+i*4,...b);
        stroke(tint(aqua,.12),2.45)
      }
      g.setLineDash([11,7]);g.lineDashOffset=-t*59;
      g.beginPath();g.moveTo(...a);g.quadraticCurveTo(541,258,...b);stroke(tint(aqua,.97),2.9);
      g.setLineDash([]);
      for(let i=0;i<5;i++){
        const p=(t*.42+i*.2)%1,q=1-p;
        const x=q*q*a[0]+2*q*p*541+p*p*b[0],y=q*q*a[1]+2*q*p*258+p*p*b[1];
        glow(x,y,13,11,aqua,.72);disk(x,y,2.2,'#dcffff')
      }
      tag(537,221,'通信泄漏','Data leakage','255,156,139',true);
      g.restore()
    }
    drone(...D,t,leak);phoneUser(...T,aqua,t,1.07);
    tag(750,51,'感知目标 · 无人机','UAV target');
    line([[607,380],[607,363],[664,326]],tint(aqua,.67),1.6);
    tag(607,406,'通信用户','Mobile user');
    tag(489,110,'雷达波束','Radar beam',gold,true);
    tag(490,339,'通信波束','Data beam',aqua,true);
  }
  function split(t){
    const n=['₁','₂','₃'];
    const half=Math.min(126,Math.max(119,48/sx));
    rect(504-half,54,2*half,221,14,'#081b35f5','#739dc99c',1.5);
    tag(504,82,'消息拆分','Message split',pale);
    for(let k=0;k<3;k++){
      const y=124+k*41;
      const h=ease((t-.25*k)/.88);
      const c=colors[k];
      tag(504-half*.76,y,'W'+n[k],'W'+n[k],c);
      tag(504-half*.36,y,'→','→',pale);
      g.save();g.globalAlpha=.25+.75*h;
      tag(504+half*(.11-.09*h),y,'C'+n[k],'C'+n[k],mint);
      tag(504+half*(.64+.11*h),y,'P'+n[k],'P'+n[k],c);
      tag(504+half*.38,y,'+','+',pale);
      g.restore()
    }
    g.save();g.globalAlpha=.28+.72*ease((t-1.1)/.68);
    tag(504,248,'C₁ C₂ C₃ → C','C₁ C₂ C₃ → C',mint);
    g.restore()
  }
  function rsma(t,stage,elapsed){
    const phones=[[650,128,.65],[748,269,.75],[566,358,.79]];
    const ids=['₁','₂','₃'];
    // The common stream is broadcast once over the whole sector. Private
    // beams share its time/frequency resource. SIC is local to each phone.
    if(stage!==0){
      const phi=-.324,theta=.54;
      g.save();g.translate(...A);g.beginPath();g.moveTo(0,0);g.arc(0,0,493,phi,theta);g.closePath();
      const fan=g.createRadialGradient(0,0,45,0,0,498);
      fan.addColorStop(0,tint(mint,.026));fan.addColorStop(.61,tint(mint,.21));fan.addColorStop(1,tint(mint,.015));
      g.fillStyle=fan;g.fill();
      for(let i=0;i<6;i++){
        const u=(i/6+t*.18)%1;
        const r=60+432*u;
        oval(0,0,r,r,0,tint(mint,.74*sin(u*Math.PI)),2.8,phi,theta);
        for(let k=0;k<5;k++)disk(r*cos(phi+.2*k),r*sin(phi+.2*k),2,tint(mint,.66*sin(u*Math.PI)))
      }
      g.restore();
      phones.forEach(([x,y],i)=>{
        beam([x,y],21,colors[i],0,t+i*.16,.84,(i-1)*.24);
        // One common wavefront reaches each receiver at a different distance.
        const d=Math.hypot(x-A[0],y-A[1]);
        for(let j=0;j<6;j++){
          const r=60+432*((j/6+t*.18)%1);
          if(r>d||r<80)continue;
          const [px,py]=lerp(A,[x,y],r/d);
          glow(px,py,14,14,mint,.96);disk(px,py,3.5,'#84ffb7');
          if(r>d-37)oval(x,y,32,32,0,tint(mint,(d-r)/37),3)
        }
      });
    }
    phones.forEach(([x,y,s],i)=>phoneUser(x,y,colors[i],t,s,i));
    const centers=[[654,52],[800,427],[474,438]];
    for(let k=0;k<3;k++){
      const [x,y]=centers[k];
      const id=ids[k],number=k+1;
      if(stage<2)tag(x,y,'用户 '+number,'User '+number,colors[k]);
      else{
        const status=elapsed<2?['解 C','Decode C']:elapsed<4?['消除 C','Cancel C']:['C'+id+' + P'+id,'C'+id+' + P'+id];
        tag(x,y,...status,elapsed<4?mint:colors[k],true);
      }
    }
    if(stage===0)split(elapsed);
    else{
      tag(484,88,'公共流 C','Common C',mint,true);
      for(let k=0;k<3;k++){
        const [x,y]=lerp(A,phones[k],k===2?.52:.59);
        tag(x,y+[-10,0,22][k],'P'+ids[k],'P'+ids[k],colors[k],true)
      }
    }
  }
  // Cache the skyline and the foreground obstruction at the canvas resolution.
  function street(){
    seed=29;
    g.fillStyle=grad(0,0,0,620,'#06142a','#103866','#437597','#132f4d');
    g.fillRect(0,0,1000,620);
    glow(705,318,540,290,'114,172,233',.35);
    for(let k=0;k<150;k++)disk(rand()*1000,rand()*280,rand()*1.6,tint(pale,.12+.51*rand()));
    for(let row=0;row<2;row++){
      for(let x=-20;x<1000;){
        const w=25+rand()*59,h=55+rand()*180-row*36,y=425-h;
        const fill=row?'#123357':'#325986';
        rect(x,y,w,h,0,fill);
        if(rand()>.5)rect(x+w*.24,y-16,w*.52,17,0,fill);
        if(rand()>.6)line([[x+w/2,y],[x+w/2,y-35]],fill,3);
        for(let j=y+12;j<415;j+=14)for(let i=x+5;i<x+w-7;i+=10){
          if(rand()>.34)rect(i,j,5,5,0,tint(rand()<.19?gold:pale,.06+.26*rand()))
        }
        x+=w+4
      }
    }
    g.fillStyle=grad(0,404,0,620,'#1a405f','#0f2946','#081a2e');g.fillRect(0,404,1000,216);
    for(let i=-9;i<=9;i++)line([[517+i*41,404],[517+i*116,620]],'#639fce39',1.2);
    for(const y of [405,421,445,481,529,596])line([[0,y],[1000,y]],'#94cffb36',1.35);
    // The smart surface sits on a taller facade behind the obstructing building.
    function building(x,y,w,h,d,windows,lit){
      const front=grad(0,y,0,y+h,lit?'#294e76':'#183860','#102e54','#0a1a30');
      const side=grad(x+w,0,x+w+d,0,'#132948','#0c213d');
      const roof=[[x,y],[x+d,y-d*.37],[x+w+d,y-d*.37],[x+w,y]];
      polygon([[x,y+h],[x+w,y+h],[x+w+d,y+h-d*.37],[x+w+d+65,y+h+14],[x+43,y+h+14]],'#05162c6e');
      polygon([[x+w,y],[x+w+d,y-d*.37],[x+w+d,y+h-d*.37],[x+w,y+h]],side,'#5382a5',1);
      rect(x,y,w,h,0,front,'#5a88af',1);
      polygon(roof,'#45749b','#7eb8df',1.8);
      const step=(w-16)/windows;
      for(let i=0;i<windows;i++){
        const X=x+8+i*step;
        for(let j=0;j<Math.floor((h-26)/27);j++){
          const Y=y+12+j*27,c=rand();
          rect(X,Y,step-4,18,1,c>.8?tint(gold,lit?.72:.31):tint('102,182,255',.08+c*.36));
          line([[X,Y+6],[X+step-4,Y+6]],'#071f365c',1.5)
        }
      }
      for(let i=1;i<4;i++){
        const X=x+w+d*i/4;
        line([[X,y-(X-x-w)*.37],[X,y+h-(X-x-w)*.37]],'#6ea7cd50',2.8)
      }
      for(let j=0;j<Math.floor((h-26)/27);j++){
        const Y=y+32+j*27;
        line([[x,Y],[x+w,Y],[x+w+d,Y-d*.37]],'#6294c34f',1.8)
      }
      line([[x,y+3],[x+w,y+3],[x+w+d,y+3-d*.37]],'#9ed7f4',2)
    }
    building(441,76,181,351,41,9,false);
    building(351,247,154,277,52,7,true);
    rect(391,484,70,39,0,'#0f3250','#598baf',1);
    for(let j=0;j<3;j++)rect(395+j*22,489,19,33,0,'#376787');
    line([[382,481],[469,481]],'#87c6e9',4);
    glow(425,491,100,55,aqua,.17);
    back.width=W;back.height=H;back.getContext('2d').drawImage(canvas,0,0)
  }
  function cityScene(t,stage){
    const array=[182,299],wall=[351,344],panel=[532,121],phones=[[693,390],[833,279]];
    const red='255,135,115';
    g.save();g.translate(-90,102);g.scale(.89,.89);tower(t);g.restore();
    tag(151,118,'基站','Base station',pale,false,21);
    // Blocked direct route, with a pulse that ends at the near wall.
    if(!stage){
      beam(wall,28,aqua,6,t,1,0,array);
      const h=(t*.8)%1;
      glow(...wall,58,58,red,.85);
      oval(...wall,16+29*h,16+29*h,0,tint(red,1-h),3);
      for(const i of [-1,1])line([[337,344+i*14],[365,344-i*14]],'#ffc0a8',5.5);
      tag(351,418,'楼房遮挡','Blocked',red,true,21)
    }else{
      beam(panel,38,aqua,6,t,1,0,array);
      if(stage===2){
        // A single common wavefront covers both handsets.
        g.save();g.translate(...panel);
        const a=.375,b=1.115;
        g.beginPath();g.moveTo(0,0);g.arc(0,0,393,a,b);g.closePath();
        const fan=g.createRadialGradient(0,0,14,0,0,393);
        fan.addColorStop(0,tint(mint,.07));fan.addColorStop(.77,tint(mint,.28));fan.addColorStop(1,tint(mint,0));
        g.fillStyle=fan;g.fill();
        for(let j=0;j<6;j++){
          const u=(t*.24+j/6)%1,r=28+345*u;
          oval(0,0,r,r,0,tint(mint,.87*sin(u*Math.PI)),3.4,a,b)
        }
        g.restore();
        beam(phones[1],20,colors[1],1,t,.95,0,panel);
      }
      beam(phones[0],stage===1?36:20,aqua,1,t,1,0,panel);
      // Light packets follow the same path length on either side of the reflector.
      for(let i=0;i<stage;i++){
        const target=phones[i],d1=Math.hypot(panel[0]-array[0],panel[1]-array[1]);
        const d2=Math.hypot(target[0]-panel[0],target[1]-panel[1]);
        for(let k=0;k<3;k++){
          const s=(t*245+k*238)%(d1+d2);
          const pos=s<d1?lerp(array,panel,s/d1):lerp(panel,target,(s-d1)/d2);
          glow(...pos,23,23,s<d1?aqua:colors[i],.96);disk(...pos,4,'#f5ffff')
        }
      }
      if(stage===2){
        line([[797,145],[797,167],[752,214]],tint(mint,.8),2);
        tag(796,108,'公共广播','Broadcast',mint,true,20)
      }
    }
    // Draw individual, independently tunable tiles of the reflector.
    rect(446,86,172,70,5,'#0d213a',tint(stage?aqua:pale,.82),2.5);
    for(let j=0;j<4;j++)for(let k=0;k<12;k++){
      const hi=stage?.39+.56*cos(t*4-k*.35-j*.15)**2:.24;
      rect(450+14*k,90+j*16,10.8,13,1.2,tint(stage?lilac:'105,164,210',hi),'#aecfff',.85)
    }
    if(stage)glow(...panel,98,54,lilac,.57);
    tag(533,40,'智能反射面','Smart reflector',pale,false,21);
    phones.forEach(([x,y],i)=>{
      const live=i<stage;
      phoneUser(x,y,colors[i],t,i?.86:1.02,i,live);
      if(live){
        const p=(t*.76)%1;
        oval(x,y,23+24*p,23+24*p,0,tint(colors[i],.89*(1-p)),3.4);
        if(stage===2)oval(x,y,26,30,0,tint(mint,.65),2.3)
      }
    });
    if(stage){
      line([[624,440],[624,427],[674,404]],tint(aqua,.85),2);
      if(stage===1)tag(624,475,'已接收','Received',aqua,true,20);
      else{
        tag(624,475,'消息 1','Msg 1',aqua,true,20);
        tag(877,498,'消息 2','Msg 2',colors[1],true,20)
      }
    }
  }
  const spans=[[0,3.1,5.1,12],[0,4.4,6.6,14],[0,4.5,10.5,18.5],[0,3.4,7.8,14]];
  let held=-1, elapsed=0;
  function draw(){
    const t=time, stops=spans[topic], stage=held>=0?held:elapsed<stops[1]?0:elapsed<stops[2]?1:2;
    const sub=held<0?elapsed-stops[stage]:(elapsed-stops[stage])%(stops[stage+1]-stops[stage]);
    const f=stage===0?0:stage===2?1:ease(sub/(stops[2]-stops[1]));
    const key=topic===2&&stage===2?(sub<2?2:sub<4?3:4):stage;
    if(key!==phase){phase=key;onPhase(key)}
    g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,W,H);g.drawImage(back,0,0);
    g.scale(W/1000,H/620);g.lineJoin='round';g.lineCap='round';
    if(story){cityScene(t,stage);return}
    tower(t);
    if(topic===0)training(t,f);
    else if(topic===1)hybrid(t,f);
    else rsma(t,stage,sub);
    tag(302,52,'基站天线阵列','BS array',pale);
    line([[305,77],[305,100],[293,112]],'#95cdee',1.5);
    const mask=g.createLinearGradient(0,0,1000,0);
    mask.addColorStop(0,'transparent');mask.addColorStop(.16,'#000');mask.addColorStop(.899,'#000');mask.addColorStop(1,'transparent');
    g.globalCompositeOperation='destination-in';g.fillStyle=mask;g.fillRect(0,0,1000,620);
    const fade=g.createLinearGradient(0,0,0,620);
    fade.addColorStop(0,'transparent');fade.addColorStop(.04,'#000');fade.addColorStop(.81,'#000');fade.addColorStop(1,'transparent');
    g.fillStyle=fade;g.fillRect(0,0,1000,620);g.globalCompositeOperation='source-over'
  }
  function resize(){
    const scale=Math.min(devicePixelRatio||1,2);
    sx=canvas.clientWidth/1000;sy=canvas.clientHeight/620;
    if(!sx||!sy)return;
    W=canvas.width=Math.round(sx*1000*scale);H=canvas.height=Math.round(sy*620*scale);
    g.setTransform(W/1000,0,0,H/620,0,0);
    if(story)street();else background();
    draw()
  }
  function step(now){
    if(!playing||!shown)return;
    if(!last||now-last>=32){
      const stepTime=last?Math.min(.09,(now-last)/1000):0;last=now;
      time+=stepTime;elapsed+=stepTime;
      if(held<0&&elapsed>=spans[topic][3]){
        elapsed=0;
        if(auto&&onNext)onNext();
      }
      draw()
    }
    frame=requestAnimationFrame(step)
  }
  function update(){cancelAnimationFrame(frame);last=0;if(shown&&playing)frame=requestAnimationFrame(step)}
  elapsed=story?(matchMedia("(prefers-reduced-motion: reduce)").matches?8:0):5.5;resize();
  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([entry])=>{shown=entry.isIntersecting;update()},{threshold:.08}).observe(canvas);
  return {
    choose(n,reset=true,manual=false){
      topic=n;held=-1;if(manual)auto=false;
      if(reset)elapsed=playing?0:spans[n][2]+5;
      phase=-1;draw()
    },
    seek(index){elapsed=spans[topic][index];held=-1;phase=-1;draw()},
    inspect(index){
      auto=false;held=index;elapsed=index<0?0:spans[topic][index]+(playing?0:1.6);
      phase=-1;draw()
    },
    language(en){english=en;phase=-1;draw()},
    play(go){playing=go;update()}
  }
}
