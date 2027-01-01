(() => {
'use strict';
const $=id=>document.getElementById(id);
const icon=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>';
const doi=i=>'https://doi.org/10.1109/'+papers[i-1][4];
const chapters=[...document.querySelectorAll('.chapter')];
// Author affiliations on the project papers, following PDF numbering.
const joint=new Set([4,5,6,8,10,13]);
const studies=[
  {
    id:13, fig:'5', venue:'ICC Workshops 2026', x:[-5,-2.5,0,2.5,5,7.5,10], unit:'dB', ticks:[-16,-14,-12,-10,-8,-6], at:2,
    lead:['<strong>波束训练</strong>要先找到能接收信号的阵元。在 30 GHz 近场仿真中，联合分析多条传播路径，让弱信号下的信道估计更准确，为波束聚焦提供依据。',
          '<strong>Beam training</strong> starts by finding which elements receive a signal. In a 30 GHz near-field simulation, combining observations from multiple paths improved channel estimates even when one path faded.'],
    phases:[['逐径估计','联合识别可见区域','共享可见区域'],['Separate paths','Combining observations','Shared visibility']],
    type:['近场信道估计  /  30 GHz','Near-field estimation  /  30 GHz'],
    title:['怎样从微弱信号中找到有效阵元？','Which elements can see a weak signal?'],
    how:['电波可能只照到超大规模智能反射面（XL-RIS）的一部分。研究团队先按角度和时延分离路径，再让共享可见区域的路径相互补充，找出能接收信号的单元。这为近场波束训练筛选候选方向和距离提供了依据。',
         'A wave may reach only part of an extra-large reconfigurable intelligent surface (XL-RIS). The estimator separates paths by angle and delay, then pools evidence from paths that illuminate the same region. The resulting channel estimate helps narrow the set of beam directions and distances.'],
    setup:['30 GHz 载频，1 GHz 带宽，128 个子载波，4 × 256 个反射单元。该算例验证近场训练所需的信道估计方法。','30 GHz carrier, 1 GHz bandwidth, 128 subcarriers and a 4 × 256 surface. This simulation tests a channel estimator that supports beam training.'],
    methods:['逐径估计分别判断每条路径的可见区域。联合估计利用多条路径共有的可见区域。归一化均方误差（NMSE）越低，信道估计越准确。','Independent estimation treats each path separately. Joint estimation uses their shared visibility region. A lower normalized mean square error (NMSE) means a more accurate estimate.'],
    y:['信道估计误差 NMSE (dB)','Channel NMSE (dB)'], slider:['信噪比','SNR'],
    option:['观测方式','Estimation'], choices:[],
    names:[['联合估计','逐径估计'],['Joint','Separate']],
    data:[[[-10.7,-12.7,-13.5,-14,-14.5,-14.7,-14.8],[-7.7,-8.8,-10.1,-10.9,-11.4,-11.8,-12.2]]],
    note:['图 5 的图题和正文说明横轴为信噪比，原图横轴文字与图 4 互换。这里按图题和正文读取。约 3 dB 来自论文对图 4 收敛结果的总结，指标为信道估计误差。','The horizontal labels in Figs. 4 and 5 appear interchanged. Following the caption and discussion, Fig. 5 is plotted against SNR. The headline of about 3 dB is the authors’ summary of channel estimation gains in Fig. 4.']
  },{
    id:15, fig:'3', venue:'GLOBECOM 2025', x:[25,30,35,40,45], unit:'dBm', ticks:[0,0.5,1,1.5,2,2.5,3,3.5], at:3,
    lead:['<strong>混合预编码优化</strong>让模拟波束与数字权值协同工作。在太赫兹近场仿真中，复值神经网络仅用 4 条射频链，就能达到与 16 条射频链基准相近的保密速率。',
          '<strong>Hybrid precoding</strong> coordinates analog beams and digital weights. In near-field THz simulations, a complex-valued network with four RF chains achieved secrecy rates comparable to a 16-chain baseline.'],
    phases:[['分别设计波束','联合优化模拟与数字权值','保密波束聚焦'],['Separate design','Joint optimization','Secure focusing']],
    type:['近场通感一体化  /  0.4–0.4385 THz','Near-field ISAC  /  0.4–0.4385 THz'],
    title:['少用射频链，也能保持保密速率吗？','Can fewer RF chains preserve secrecy rates?'],
    how:['系统既要探测目标，也要防止目标窃听。复值神经网络（CVNN）联合设计模拟波束和感知波形，再通过低维矩阵分解构造数字预编码器。训练时同时考虑保密速率和目标定位精度约束。',
         'The sensing target could also listen in. A complex-valued neural network (CVNN) designs the analog beams and sensing waveform together. A low-dimensional factorization supplies the digital precoder. Training balances secrecy rate with a constraint on localization accuracy.'],
    setup:['3 个基站协同服务 3 名用户并感知 3 个目标，每站 128 根天线。可切换 3 个或 6 个子载波。','Three base stations with 128 antennas each serve three users and sense three targets. Choose three or six subcarriers.'],
    methods:['比较 4 条射频链的 CVNN 与 16 条射频链的交替最小化算法（AltMin）。保密速率越高越好。论文中仅用 4 条射频链的 AltMin 在这组条件下保密速率为零。','Compare CVNN with 4 RF chains against alternating minimization (AltMin) with 16. Higher secrecy rates are better. In this experiment AltMin using only 4 chains achieved zero secrecy rate.'],
    y:['可达保密速率 (bit/s/Hz)','Secrecy rate (bit/s/Hz)'], slider:['发射功率','Transmit power'],
    option:['子载波数','Subcarriers'], choices:[3,6],
    names:[['CVNN · 4 条','AltMin · 16 条'],['CVNN · 4 RF','AltMin · 16 RF']],
    data:[[[.67,1.39,1.99,2.72,3],[.84,1.39,1.78,1.9,1.85]],[[.39,.88,1.55,2.28,2.53],[.46,.86,1.23,1.39,1.35]]],
    note:['图 3 的两组曲线按子载波数配对，射频链数从 16 变为 4。不同功率下两种方法各有差异，低功率点的 CVNN 速率可能略低。','Curves in Fig. 3 are matched by subcarrier count. The comparison changes the number of RF chains from 16 to 4. At low power CVNN can deliver a slightly lower secrecy rate.']
  },{
    id:1, fig:'4(a)', venue:'IEEE Network 2026', x:[3,4,5,6], unit:'', ticks:[20,40,60,80,100,120,140], at:3,
    lead:['<strong>多用户复用</strong>让多个用户共享频谱。基站切换流体天线的发射位置，避开强干扰区域。在每小区 6 名用户的仿真中，传完全部数据的时间缩短约四成。',
          '<strong>Multi-user multiplexing</strong> lets users share spectrum. Switching antenna ports helps avoid interference. In a six-user-per-cell simulation, serving all users took about 40% less time.'],
    phases:[['固定端口传输','切换发射端口','多用户协同传输'],['Fixed ports','Switching ports','Coordinated delivery']],
    type:['多小区协作  /  20 MHz 带宽','Multi-cell cooperation  /  20 MHz bandwidth'],
    title:['怎样让所有用户更快收到数据？','How soon can every user finish?'],
    how:['相邻基站共用频谱时，最慢的用户往往决定何时能传完数据。流体天线可以切换发射端口，避开信号衰落和干扰较强的位置。基站还能预测用户状态，提前安排接下来几轮传输。',
         'When nearby cells share spectrum, the last user to finish sets the total delivery time. Fluid antennas switch ports to avoid deep fades and interference. Each base station can also predict user states to plan future transmissions.'],
    setup:['4 个小区，每小区边长 50 米，每站 100 个候选端口，带宽 20 MHz，每时隙 10 毫秒。这里展示多小区仿真。','Four 50 m square cells, 100 candidate ports per station, 20 MHz bandwidth and 10 ms per slot. This is a multi-cell simulation.'],
    methods:['在相同预测步数下比较固定天线与流体天线。传完所有用户数据所需时隙越少越好。预测步数为 0 表示每时隙反馈。','Compare fixed and fluid antennas over the same prediction horizon. Fewer slots mean faster delivery to all users. Zero prediction steps means feedback in every slot.'],
    y:['总传输时间（时隙）','Total delivery time (slots)'], slider:['每小区用户数','Users per cell'],
    option:['预测步数','Prediction steps'], choices:[0,5,10],
    names:[['流体天线','固定天线'],['Fluid antennas','Fixed antennas']],
    data:[[[38,47,58,65],[50,64,82,106]],[[39,51,60,71],[55,70,90,116]],[[42,54,64,79],[59,76,96,124]]],
    note:['图 4(a) 在相同预测步数下对比两类天线。约 40% 是论文对 6 名用户场景的概括。交互读数由对应曲线的时隙数计算，不包含额外控制信令耗时。','Fig. 4(a) compares antenna types at the same prediction horizon. About 40% is the paper’s summary for six users. The interactive percentages use the plotted slot counts and exclude additional control signaling time.']
  }
];
let lang=0,topic=0,filter=-1,expanded=false,variant=0,idx=studies[0].at;
const pick=pair=>pair[lang], tr=(zh,en)=>lang?en:zh;
const label=i=>chapters[i].querySelector('.topic').textContent;
const motion=matchMedia('(prefers-reduced-motion: reduce)');
let running=!motion.matches;
let sweepOn=running,visiblePlot=false,clock=0;
function playback(go){
  clearInterval(clock);
  sweepOn=go;
  const name=go?tr('暂停曲线播放','Pause chart playback'):tr('自动播放曲线','Play chart');
  $('sweep').setAttribute('aria-label',name);
  $('sweep').title=name;
  $('sweep').innerHTML=icon(go?'stop':'start');
  $('readout').setAttribute('aria-live',go?'off':'polite');
  if(!go||!visiblePlot||document.hidden)return;
  clock=setInterval(()=>{
    idx=(idx+1)%studies[topic].x.length;
    $('point').value=idx;
    chart();
  },2400);
}
$('sweep').onclick=()=>playback(!sweepOn);
new IntersectionObserver(([entry])=>{
  visiblePlot=entry.isIntersecting;
  playback(sweepOn);
},{threshold:.55}).observe($('chart'));
document.addEventListener('visibilitychange',()=>playback(sweepOn));
const field=createField($('field'),stage=>{
  $('modeText').textContent=tr('原理示意 · ','Illustration · ')+studies[topic].phases[lang][stage];
},()=>choose((topic+1)%3,false));
function player(){
  field.play(running);
  const desc=running?tr('暂停动画','Pause animation'):tr('播放动画','Play animation');
  $('play').innerHTML=icon(running?'stop':'start');
  $('play').setAttribute('aria-label',desc);$('play').title=desc;
}
$('play').onclick=()=>{running=!running;player()};
motion.addEventListener('change',e=>{if(e.matches){running=false;player();field.choose(topic);playback(false)}});
function buttons(id,start,last,chosen,call){
  const box=$(id);
  if(!box.children.length){
    for(let i=start;i<=last;i++){
      const b=document.createElement('button');b.onclick=()=>call(i);box.append(b);
    }
  }
  [...box.children].forEach((b,k)=>{
    const i=k+start;
    b.textContent=i===3?tr('两校合著','Joint papers'):i<0?tr('全部','All'):label(i);
    b.setAttribute('aria-pressed',i===chosen);
  });
}
function choose(n,manual=true){
  topic=n;variant=0;idx=studies[n].at;
  field.choose(topic,true,manual);study();
}
chapters.forEach((b,i)=>b.onclick=()=>choose(i));
function study(){
  const s=studies[topic];
  chapters.forEach((el,i)=>el.setAttribute('aria-pressed',i===topic));
  buttons('study',0,2,topic,choose);
  $('lead').innerHTML=pick(s.lead);
  for(const [id,name] of Object.entries({type:'type',caseTitle:'title',how:'how',setup:'setup',methods:'methods',axis:'y',xLabel:'slider',variantText:'option'}))$(id).textContent=pick(s[name]);
  $('source').href=doi(s.id);$('source').innerHTML=s.venue+tr(' · 图 ',' · Fig. ')+s.fig+icon('out');
  $('point').max=s.x.length-1;$('point').value=idx;
  $('point').setAttribute('aria-label',pick(s.slider));
  $('variantLabel').hidden=!s.choices.length;
  $('variant').replaceChildren(...s.choices.map((n,i)=>new Option(n,i)));
  $('variant').selectedIndex=variant;
  $('notes').textContent=tr('曲线按原论文仿真图近似读数重绘，连线仅用于展示趋势。','Data points are approximate readings of published simulation plots. Connecting lines show trends. ')+pick(s.note);
  $('chart').setAttribute('aria-label',pick(s.y)+' / '+pick(s.slider));
  renderData();playback(sweepOn);
}
function renderData(){
  const s=studies[topic],names=pick(s.names);
  $('legend').innerHTML=names.map(n=>'<span><i></i>'+n+'</span>').join('');
  const [a,b]=s.data[variant];
  $('values').innerHTML='<table><thead><tr><th>'+pick(s.slider)+' '+s.unit+'</th><th>'+names[0]+'</th><th>'+names[1]+'</th></tr></thead><tbody>'+
    s.x.map((v,i)=>'<tr><td>'+v+'</td><td>'+a[i]+'</td><td>'+b[i]+'</td></tr>').join('')+'</tbody></table>';
  chart(true);
}
let geometry;
function chart(animate=false){
  const svg=$('chart'),s=studies[topic], [a,b]=s.data[variant];
  const w=svg.clientWidth,h=svg.clientHeight,l=34,r=w-17,top=19,bottom=h-30;
  if(w<100)return;
  const X=i=>l+i*(r-l)/(s.x.length-1);
  const low=s.ticks[0],hi=s.ticks[s.ticks.length-1];
  const Y=v=>top+(hi-v)*(bottom-top)/(hi-low);
  const active=X(idx);
  geometry={left:l,right:r};
  const line=(x,y,x2,y2,color)=>'<line x1="'+x+'" x2="'+x2+'" y1="'+y+'" y2="'+y2+'" stroke="'+color+'"/>';
  const text=(x,y,t,alignment='middle')=>'<text x="'+x+'" y="'+y+'" text-anchor="'+alignment+'">'+t+'</text>';
  let markup='';
  for(const y of s.ticks)markup+=line(l,Y(y),r,Y(y),'#e4ebef')+text(l-9,Y(y)+4,y,'end');
  s.x.forEach((val,i)=>{markup+=text(X(i),bottom+21,val)});
  markup+=line(active,top,active,bottom,'#9aafbe');
  for(const [j,row] of [b,a].entries()){
    const col=j?'#007c91':'#7886bd';
    const pts=row.map((val,i)=>X(i)+','+Y(val)).join(' ');
    markup+='<g><polyline points="'+pts+'" stroke-width="'+(j?3:2.2)+'" stroke="'+col+'" '+(j?'':'stroke-dasharray="5 5"')+'/>';
    row.forEach((val,i)=>{
      const pos=' cx="'+X(i)+'" cy="'+Y(val)+'"';
      if(i===idx)markup+='<circle '+pos+' r="11" fill="'+col+'" opacity=".12"/>';
      markup+='<circle '+pos+' r="'+(i===idx?5:3.4)+'" stroke-width="2.1" fill="'+(i===idx?col:'white')+'" stroke="'+col+'"/>';
    });
    markup+='</g>';
  }
  svg.innerHTML=markup;
  if(animate&&!motion.matches)svg.querySelectorAll('g').forEach(group=>group.animate(
    [{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0 0 0)'}],{duration:670,easing:'ease-out'}));
  const current=s.x[idx]+(s.unit?' '+s.unit:'');
  $('xValue').textContent=current;
  $('point').setAttribute('aria-valuetext',current);
  const diff=a[idx]-b[idx],abs=Math.abs(diff);
  const delta=[abs.toFixed(1)+' dB',abs.toFixed(2)+' bit/s/Hz',Math.round(100*abs/b[idx])+'%'][topic];
  const desc=topic===0?tr('误差降低','Lower NMSE'):topic===2?tr('用时缩短','Time saved'):
    diff>0?tr('速率提高','Rate gain'):diff<0?tr('速率降低','Rate loss'):tr('速率差','Rate gap');
  const names=pick(s.names);
  const vals=[[names[1],b[idx]],[names[0],a[idx]],[desc,delta]];
  $('readout').innerHTML=vals.map(([name,value])=>'<div><small>'+name+'</small><b>≈ '+value+'</b></div>').join('');
}
$('variant').onchange=e=>{variant=+e.target.value;playback(false);renderData()};
$('point').oninput=e=>{playback(false);idx=+e.target.value;chart()};
$('point').onpointerdown=()=>playback(false);
function cursor(event){
  if(!geometry)return;
  if(sweepOn)playback(false);
  const x=event.clientX-$('chart').getBoundingClientRect().left;
  const i=Math.round(Math.min(1,Math.max(0,(x-geometry.left)/(geometry.right-geometry.left)))*($('point').max));
  if(i!==idx){idx=i;$('point').value=i;chart()}
}
$('chart').onpointermove=cursor;$('chart').onpointerdown=cursor;
new ResizeObserver(()=>chart()).observe($('chart'));
function catalog(){
  buttons('filters',-1,3,filter,i=>{filter=i;expanded=false;catalog()});
  const order=[13,15,1,4,5,6,8,10,18,11,7,2,3,9,12,14,16,17].filter(i=>filter===3?joint.has(i):filter<0||papers[i-1][0]===filter);
  $('count').textContent=order.length;
  const list=$('list');list.replaceChildren();
  for(const i of order.slice(0,expanded?18:6)){
    const [group,year,title,venue]=papers[i-1];
    const a=document.createElement('a');a.className='entry';a.href=doi(i);a.target='_blank';a.rel='noopener';
    a.innerHTML='<span class="id">'+String(i).padStart(2,'0')+'</span><div><h4 lang="en"></h4><p class="summary"></p><p class="venue"></p></div><span class="theme">'+label(group)+'</span>'+icon('out');
    a.querySelector('h4').textContent=title;a.querySelector('.venue').textContent=venue+'  ·  '+year;
    a.querySelector('.summary').textContent=pick(summaries[i-1]);
    if(joint.has(i)){
      const badge=document.createElement('span');badge.className='joint';
      badge.textContent=tr('两校合著','Xidian × UCL');
      a.querySelector('.venue').append(badge);
    }
    list.append(a);
  }
  $('more').hidden=order.length<=6;
  $('more').innerHTML=expanded?tr('收起论文','Show fewer'):tr('查看全部 18 篇论文','Show all 18 papers')+icon('down');
}
$('more').onclick=()=>{expanded=!expanded;catalog();if(!expanded)$('papers').scrollIntoView()};
function translate(){
  document.documentElement.lang=tr('zh-CN','en');
  document.title=tr('太赫兹可靠通信 | 西安电子科技大学与伦敦大学学院联合研究成果','Reliable THz Communications | Joint research by Xidian University and University College London');
  document.querySelectorAll('[data-en]').forEach(el=>{
    if(!el.dataset.zh)el.dataset.zh=el.textContent;
    el.textContent=lang?el.dataset.en:el.dataset.zh;
  });
  document.querySelector('.chapters').setAttribute('aria-label',tr('研究方向','Research topics'));
  $('study').setAttribute('aria-label',tr('选择仿真','Simulation'));
  $('filters').setAttribute('aria-label',tr('筛选论文','Filter publications'));
  $('lang').setAttribute('aria-label',tr('English','切换至中文'));
  field.language(lang===1);study();catalog();player();
}
$('lang').onclick=()=>{lang=1-lang;translate()};
translate();
})();
