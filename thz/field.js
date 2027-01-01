/* Animated schematic. Coordinates describe a projection, never measured data. */
function createField(canvas, onPhase, onNext) {
  const g = canvas.getContext('2d');
  const back = document.createElement('canvas');
  const tau = Math.PI*2, sin = Math.sin, cos = Math.cos;
  let topic=0, english=false, time=0, playing=true, shown=true, auto=true, frame=0, last=0;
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
  const A=[285,318];
  function tile(u,v,d=0){
    return [A[0]+(u-.5)*144+(v-.5)*12+d,A[1]+(u-.5)*79+(v-.5)*247-d*.33];
  }
  function panel(x,y,w,h,d,fill,border,lw=1){
    polygon([tile(x,y,d),tile(x+w,y,d),tile(x+w,y+h,d),tile(x,y+h,d)],fill,border,lw)
  }
  function array(t,f){
    glow(286,459,162,62,blue,.32);
    oval(282,477,123,33,-.02,tint(aqua,.18));
    oval(282,477,95,24,-.02,tint(aqua,.24));
    for(let layer=-26;layer<0;layer+=2){
      panel(-.03,-.022,1.06,1.044,layer,'#081d36',layer%8===0?'#498fd4':'#144880',1.6)
    }
    panel(-.03,-.022,1.06,1.044,0,'#0a2847','#8edaff',1.7);
    panel(-.015,-.013,1.03,1.026,1,'#07182f','#216aa7');
    for(let j=0;j<16;j++)for(let i=0;i<10;i++){
      const u=i/10,v=j/16;
      const q=sin(1.4*t+u*3.9+v*7)*.5+.5;
      const active=topic===0?(j>2&&j<13&&i>1&&i<9&&!(j===5&&i<4)):
        topic===1?(j%4<3):(j%5<4&&(j+i*2)%5!==1);
      let c=topic===2?[aqua,lilac,gold][Math.floor(j/6)]:aqua;
      const power=active?(.22+.5*q+.2*f):.018;
      panel(u+.008,v+.005,.084,.052,1,'#0e3a61',tint(blue,.68));
      panel(u+.014,v+.01,.072,.042,2,tint(c,power),tint(pale,power*.85),.85)
    }
    for(let i=0;i<4;i++){
      const [x,y]=tile(i%2,Math.floor(i/2));
      glow(x,y,6,6,pale,.9)
    }
  }
  function beam(end,radius,col,amplitude,shift,t,amount,offset=0){
    const [x,y]=end,origin=tile(.5,.5+offset,7);
    const dx=x-origin[0],dy=y-origin[1],len=Math.hypot(dx,dy),theta=Math.atan2(dy,dx);
    g.save();g.translate(...origin);g.rotate(theta);g.globalCompositeOperation='lighter';
    const wave=(p)=>shift*sin(p*Math.PI*.84);
    const width=p=>radius*(1-p)**1.08+(1.5+amplitude)*p+9*sin(Math.PI*p);
    const px=p=>len*p;
    const py=(p,k)=>wave(p)+width(p)*k;
    for(let j=0;j<4;j++){
      const k=.21+j*.26;
      const grad=g.createLinearGradient(0,0,len,0);
      grad.addColorStop(0,tint(col,.018*amount));grad.addColorStop(.6,tint(col,.065*amount));grad.addColorStop(1,tint(col,.14*amount));
      const shape=[];
      for(let i=0;i<=30;i++)shape.push([px(i/30),py(i/30,k)]);
      for(let i=30;i>=0;i--)shape.push([px(i/30),py(i/30,-k)]);
      polygon(shape,grad)
    }
    for(let i=0;i<55;i++){
      const [a,b,c]=sparks[i];
      const k=(a-.5)*2;
      const from=(b-.5)*92;
      g.beginPath();
      g.moveTo(from,py(0,k));g.bezierCurveTo(len*.28,py(.26,k)+10*sin(i*7+t),len*.66,py(.6,k)+wave(.6)*.25,len,py(1,k));
      stroke(tint(col,amount*(.035+.23*c**3)),.55+c*.75)
    }
    for(let i=0;i<8;i++){
      const p=(i/8+t*.125)%1;
      const r=width(p);
      const a=sin(p*Math.PI)**.66*amount;
      oval(px(p),wave(p),r*.32,r,0,tint(col,.33*a),1.15);
      oval(px(p),wave(p),r*.32,r,0,tint(pale,.49*a),1.65,-1.35,1.35)
    }
    for(let i=0;i<Math.round(310*amount);i++){
      const [a,b,c,d]=sparks[i];
      const p=(a+t*(.125+.23*b))%1;
      const k=2*c-1;
      const X=px(p),Y=py(p,k);
      const alpha=(.24+.68*d)*sin(p*Math.PI)**.4;
      path([[X,Y],[X+1+d**7*13,Y-k*2*d**7]]);
      stroke(tint(i%4===0?pale:col,alpha),.8+1.25*d**4)
    }
    glow(len*.75,wave(.75),len*.43,15,col,.18*amount);
    g.restore()
  }
  function user(x,y,c,intensity,t){
    const a=.5+.5*intensity, base=480-(x-650)*.15;
    g.setLineDash([3,5]);path([[x,y+10],[x,base]]);
    stroke(tint(c,.43),1);g.setLineDash([]);
    glow(x,base,65,18,c,.18);
    for(let i=0;i<3;i++)oval(x,base,13+i*11,4+i*3,0,tint(c,.65-i*.16));
    g.save();g.globalCompositeOperation='lighter';
    glow(x,y,79,79,c,a*.8);glow(x,y,84,3,c,a);glow(x,y,3,57,c,a);
    for(let i=0;i<3;i++){
      const p=(i/3+t*.28)%1;
      const r=16+p*52;
      oval(x,y,r,r,0,tint(c,(1-p)*.68*a),1.2)
    }
    for(let i=0;i<4;i++)oval(x,y,30,30,0,tint(pale,.89),1.6,i*tau/4+t*.22,i*tau/4+t*.22+.38);
    oval(x,y,12,12,0,tint(c,a),1.8);
    g.beginPath();g.arc(x,y,5+2*intensity,0,tau);g.fillStyle='#fff';g.fill();
    g.restore()
  }
  function label(x,y,txt,c,side){
    const px=Math.min(20,Math.max(12,canvas.clientWidth/75));
    const ww=38*side;
    path([[x,y],[x+ww,y-39],[x+ww+side*24,y-39]]);stroke(tint(c,.72),1.25);
    g.save();g.translate(x+ww+side*32,y-39);g.scale(1/sx,1/sy);
    g.font='500 '+px+'px "Segoe UI","Microsoft YaHei",sans-serif';
    g.textAlign=side>0?'left':'right';g.textBaseline='middle';
    g.shadowColor='#061425';g.shadowBlur=4;g.fillStyle=tint(pale,.95);g.fillText(txt,0,0);g.restore()
  }
  function draw(){
    const t=time, p=Math.min(1,Math.max(0,(t-2.6)/2));
    const f=p*p*(3-2*p), mode=f<.05?0:f<.98?1:2;
    if(mode!==phase){phase=mode;onPhase(phase)}
    g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,W,H);g.drawImage(back,0,0);
    g.scale(W/1000,H/620);
    const T=[764,213];
    if(topic!==2){
      for(let i=1;i<=4;i++){
        const r=105*i;
        oval(...A,r,r,-.25,tint(blue,.27),1.05,-.45,.48)
      }
      for(let j=-3;j<=3;j++){
        const th=-.212+j*.138;
        g.setLineDash([4,8]);path([A,[A[0]+cos(th)*570,A[1]+sin(th)*570]]);stroke(tint(blue,.4),1);g.setLineDash([])
      }
    }
    array(t,f);
    if(topic===0){
      const off=(1-f)*126*sin(2.65*t);
      // A sweep and the paths jointly recovered from a visible sub-aperture.
      for(const s of [-1,1]){
        const bend=s*(80+sin(t)*11);
        g.beginPath();g.moveTo(...tile(.55,.5+.25*s));g.quadraticCurveTo(566,268+bend*2,...T);
        stroke(tint(aqua,.14+.36*f),1.2);
        for(let i=0;i<26;i++){
          const h=(i/26+t*.14)%1;
          const x=mix(A[0],T[0],h), y=mix(A[1]+60*s,T[1],h)+4*h*(1-h)*bend;
          g.fillStyle=tint(aqua,.25+.65*f);g.fillRect(x,y,2,2)
        }
      }
      beam([T[0],T[1]+off],92,aqua,30*(1-f),off*.22,t,1);
      user(...T,aqua,f,t);
      label(715,181,english?'Target user':'目标用户',aqua,-1)
    }else if(topic===1){
      for(let j=-1;j<=1;j++){
        const col=[lilac,aqua,gold][j+1];
        beam([T[0],T[1]+j*124*(1-f)],36,col,16*(1-f),j*24,t,.77,j*.26);
      }
      user(...T,aqua,f,t);
      label(753,155,english?'User':'合法用户',aqua,-1);
      user(697,392,gold,.3,t);
      label(665,409,english?'Target':'感知目标',gold,-1)
    }else{
      const points=[[709,133],[800,274],[648,408]];
      points.forEach(([x,y],i)=>{
        const c=[aqua,lilac,gold][i];
        beam([x,y],35,c,42*(1-f),(i-1)*-108*(1-f),t,.81,(i-1)*.25);
        user(x,y,c,f,t);
        label(x-25,y-20,(english?'User ':'用户 ')+(i+1),c,-1)
      });
    }
    label(248,148,topic===0?'XL-RIS':(english?'Array':'天线阵列'),blue,1);
    const mask=g.createLinearGradient(0,0,1000,0);
    mask.addColorStop(0,'transparent');mask.addColorStop(.19,'#000');mask.addColorStop(.89,'#000');mask.addColorStop(1,'transparent');
    g.globalCompositeOperation='destination-in';g.fillStyle=mask;g.fillRect(0,0,1000,620);
    const fade=g.createLinearGradient(0,0,0,620);
    fade.addColorStop(0,'transparent');fade.addColorStop(.1,'#000');fade.addColorStop(.79,'#000');fade.addColorStop(1,'transparent');
    g.fillStyle=fade;g.fillRect(0,0,1000,620);g.globalCompositeOperation='source-over'
  }
  function resize(){
    const scale=Math.min(devicePixelRatio||1,2);
    sx=canvas.clientWidth/1000;sy=canvas.clientHeight/620;
    if(!sx||!sy)return;
    W=canvas.width=Math.round(sx*1000*scale);H=canvas.height=Math.round(sy*620*scale);
    g.setTransform(W/1000,0,0,H/620,0,0);background();draw()
  }
  function step(now){
    if(!playing||!shown)return;
    if(!last||now-last>=32){
      time+=last?Math.min(.09,(now-last)/1000):0;last=now;
      if(time>=12){time=0;if(auto)onNext()}
      draw()
    }
    frame=requestAnimationFrame(step)
  }
  function update(){cancelAnimationFrame(frame);last=0;if(shown&&playing)frame=requestAnimationFrame(step)}
  time=4.8;resize();
  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([entry])=>{shown=entry.isIntersecting;update()},{threshold:.08}).observe(canvas);
  return {
    choose(n,reset=true,manual=false){topic=n;if(manual)auto=false;if(reset)time=playing?0:5;phase=-1;draw()},
    language(en){english=en;phase=-1;draw()},
    play(go){playing=go;update()}
  }
}
