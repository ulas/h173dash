ui={__name:"LineChart",props:{series:{type:Array,default:()=>[]},yLeft:{type:Object,default:()=>({min:0,max:1})},yRight:{type:Object,default:null},height:{type:Number,default:280}},setup(e){
/* h173dash LineChart v2: yumusak egri (monoton kubik), renk gecisli dolgu,
   uzerine gelince deger, otomatik eksen. Vue render fonksiyonu (X=createVNode). */
const W=640,L=42,TOP=10,BOT=26,t=e,hov=ge(null),box=ge(null),uid="lc"+(++window.__h173lc||(window.__h173lc=1));
const H=O(()=>t.height),R2=O(()=>t.yRight?42:14),RX=O(()=>W-R2.value),BY=O(()=>H.value-BOT);
const live=O(()=>t.series.filter(s=>s.data.some(p=>p[1]!=null&&isFinite(p[1]))));
const ts=O(()=>{const a=new Set;for(const s of t.series)for(const p of s.data)p[0]!=null&&a.add(p[0]);return[...a].sort((x,y)=>x-y)});
const t0=O(()=>ts.value.length?ts.value[0]:0),t1=O(()=>ts.value.length?ts.value[ts.value.length-1]:1),span=O(()=>t1.value-t0.value||1);
const ok=O(()=>ts.value.length>1);
const X_=v=>L+(v-t0.value)/span.value*(RX.value-L);
function nice(lo,hi,zero,minSpan){if(!isFinite(lo)||!isFinite(hi))return null;if(zero&&lo>=0)lo=0;if(minSpan&&hi-lo<minSpan){const c=(hi+lo)/2;lo=c-minSpan/2;hi=c+minSpan/2;if(zero&&lo<0){hi-=lo;lo=0}}if(hi-lo<1e-9){hi+=1;lo-=zero&&lo<=0?0:1}
 const pad=(hi-lo)*.12;hi+=pad;if(!(zero&&lo===0))lo-=pad;
 const raw=(hi-lo)/4,mag=Math.pow(10,Math.floor(Math.log10(raw))),f=raw/mag,st=(f<=1?1:f<=2?2:f<=2.5?2.5:f<=5?5:10)*mag;
 lo=Math.floor(lo/st)*st;hi=Math.ceil(hi/st)*st;if(zero&&lo<0&&t.yLeft&&t.yLeft.min>=0)lo=0;
 const k=[];for(let v=lo;v<=hi+st/2;v+=st)k.push(+v.toFixed(6));return{min:lo,max:hi,ticks:k,step:st}}
function axisOf(side){const ss=live.value.filter(s=>(s.axis==="right"&&t.yRight?"right":"left")===side);const vs=ss.flatMap(s=>s.data.map(p=>p[1]).filter(v=>v!=null&&isFinite(v)));
 const fb=side==="right"?t.yRight:t.yLeft;if(!vs.length)return fb?nice(fb.min,fb.max,fb.min>=0):null;
 return nice(Math.min(...vs),Math.max(...vs),fb?fb.min>=0:false,fb&&fb.min<0?(fb.max-fb.min)/4:0)}
const AL=O(()=>axisOf("left")),AR=O(()=>t.yRight?axisOf("right"):null);
const Y_=side=>{const a=side==="right"&&AR.value?AR.value:AL.value;const d=(a.max-a.min)||1;return v=>BY.value-(v-a.min)/d*(BY.value-TOP)};
const segs=s=>{const y=Y_(s.axis==="right"&&t.yRight?"right":"left"),out=[];let c=[];for(const[x,v]of s.data){if(v==null||!isFinite(v)){c.length&&out.push(c);c=[];continue}c.push([X_(x),y(v)])}c.length&&out.push(c);return out};
/* monoton kubik (Fritsch-Carlson): olculen degerleri asan tepe/cukur cizmez */
function curve(p){const n=p.length;if(n<2)return n?`M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`:"";const d=[],m=[];
 for(let i=0;i<n-1;i++){const dx=p[i+1][0]-p[i][0]||1e-6;d.push((p[i+1][1]-p[i][1])/dx)}
 m[0]=d[0];m[n-1]=d[n-2];for(let i=1;i<n-1;i++)m[i]=d[i-1]*d[i]<=0?0:(d[i-1]+d[i])/2;
 for(let i=0;i<n-1;i++){if(d[i]===0){m[i]=m[i+1]=0;continue}const a=m[i]/d[i],b=m[i+1]/d[i],s=a*a+b*b;if(s>9){const q=3/Math.sqrt(s);m[i]=q*a*d[i];m[i+1]=q*b*d[i]}}
 let r=`M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`;for(let i=0;i<n-1;i++){const h=(p[i+1][0]-p[i][0])/3;r+=` C${(p[i][0]+h).toFixed(1)} ${(p[i][1]+m[i]*h).toFixed(1)} ${(p[i+1][0]-h).toFixed(1)} ${(p[i+1][1]-m[i+1]*h).toFixed(1)} ${p[i+1][0].toFixed(1)} ${p[i+1][1].toFixed(1)}`}return r}
const line=s=>segs(s).map(curve).join(" ");
const area=s=>segs(s).map(c=>curve(c)+` L${c[c.length-1][0].toFixed(1)} ${BY.value} L${c[0][0].toFixed(1)} ${BY.value} Z`).join(" ");
const filled=O(()=>{const f=live.value.filter(s=>s.area);return f.length?f:live.value.slice(0,1)});
const hh=v=>{const d=new Date(v);return String(d.getHours()).padStart(2,"0")+":"+String(d.getMinutes()).padStart(2,"0")};
const hms=v=>{const d=new Date(v);return hh(v)+":"+String(d.getSeconds()).padStart(2,"0")};
const xt=O(()=>{if(!ok.value)return[];const r=[];for(let i=0;i<=4;i++){const v=t0.value+span.value*i/4;r.push({v,x:X_(v)})}return r});
const fmt=(v,a)=>v==null?"–":(a&&a.step<1?v.toFixed(1):Math.abs(v)>=100?Math.round(v)+"":(+v.toFixed(2))+"");
const last=s=>{for(let i=s.data.length-1;i>=0;i--)if(s.data[i][1]!=null)return s.data[i][1];return null};
const valAt=(s,tm)=>{const p=s.data.find(q=>q[0]===tm);return p?p[1]:null};
function move(ev){const el=box.value;if(!el||!ok.value)return;const r=el.getBoundingClientRect();const vx=(ev.clientX-r.left)/r.width*W;
 if(vx<L-8||vx>RX.value+8){hov.value=null;return}let best=0,bd=1e18;ts.value.forEach((v,i)=>{const dd=Math.abs(X_(v)-vx);if(dd<bd){bd=dd;best=i}});hov.value=best}
return()=>{const C=X,kids=[];const A1=AL.value,A2=AR.value;
 kids.push(C("div",{class:"mb-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs"},t.series.map(s=>{const v=last(s),has=v!=null,dashed=s.dash||s.axis==="right"&&t.yRight;
  const sw={background:dashed?`repeating-linear-gradient(90deg,${s.color} 0 4px,transparent 4px 6px)`:s.color};if(!has)sw.opacity=.4;
  return C("span",{key:s.name,class:"inline-flex items-center gap-1.5 "+(has?"text-ink-soft":"text-ink-mut")},[C("span",{class:"inline-block h-2 w-3 rounded-sm",style:sw}),s.name+" ",has?C("b",{class:"tabular-nums text-ink"},fmt(v)):C("span",null,"veri yok")])})));
 if(!ok.value||!A1){kids.push(C("p",{class:"py-16 text-center text-sm text-ink-mut"},"Veri toplanıyor… (grafik birkaç örnek sonra dolar)"));return C("div",null,kids)}
 const yl=Y_("left"),yr=A2?Y_("right"):null,svg=[];
 svg.push(C("defs",null,filled.value.map((s,i)=>C("linearGradient",{id:uid+"g"+i,x1:"0",x2:"0",y1:"0",y2:"1"},[C("stop",{offset:"0%","stop-color":s.color,"stop-opacity":".32"}),C("stop",{offset:"100%","stop-color":s.color,"stop-opacity":"0"})]))));
 for(const v of A1.ticks){const y=yl(v);svg.push(C("line",{x1:L,x2:RX.value,y1:y,y2:y,stroke:"rgba(60,60,60,.09)","stroke-width":"1"}),C("text",{x:L-6,y:y+3,"text-anchor":"end","font-size":"10",fill:"#6A6A6A"},fmt(v,A1)))}
 if(A2)for(const v of A2.ticks)svg.push(C("text",{x:RX.value+6,y:yr(v)+3,"text-anchor":"start","font-size":"10",fill:"#6A6A6A"},fmt(v,A2)));
 for(const p of xt.value)svg.push(C("text",{x:p.x,y:BY.value+16,"text-anchor":"middle","font-size":"10",fill:"#6A6A6A"},hh(p.v)));
 filled.value.forEach((s,i)=>svg.push(C("path",{d:area(s),fill:`url(#${uid}g${i})`,stroke:"none"})));
 for(const s of live.value)svg.push(C("path",{d:line(s),fill:"none",stroke:s.color,"stroke-width":"2","stroke-dasharray":s.dash||s.axis==="right"&&t.yRight?"6 4":null,"stroke-linejoin":"round","stroke-linecap":"round","vector-effect":"non-scaling-stroke"}));
 let tip=null;const hi=hov.value;
 if(hi!=null&&ts.value[hi]!=null){const tm=ts.value[hi],x=X_(tm);
  svg.push(C("line",{x1:x,x2:x,y1:TOP,y2:BY.value,stroke:"rgba(33,33,33,.35)","stroke-width":"1","stroke-dasharray":"3 3"}));
  const rows=[];for(const s of live.value){const v=valAt(s,tm);if(v==null)continue;const y=(s.axis==="right"&&yr?yr:yl)(v);
   svg.push(C("circle",{cx:x,cy:y,r:"3.5",fill:"#fff",stroke:s.color,"stroke-width":"2"}));
   rows.push(C("div",{style:{display:"flex",alignItems:"center",gap:"6px",lineHeight:"1.6"}},[C("span",{style:{width:"8px",height:"8px",borderRadius:"50%",background:s.color,flex:"none"}}),C("span",{style:{color:"#3C3C3C"}},s.name),C("b",{style:{marginLeft:"auto",paddingLeft:"14px",fontVariantNumeric:"tabular-nums",color:"#212121"}},fmt(v))]))}
  const left=x/W*100;const pos={position:"absolute",top:"8px",zIndex:10,pointerEvents:"none",minWidth:"9.5rem",padding:"8px 12px",borderRadius:"10px",border:"1px solid rgba(33,33,33,.12)",background:"rgba(255,255,255,.96)",boxShadow:"0 6px 18px rgba(33,33,33,.12)",fontSize:"12px"};if(left>60)pos.right=(100-left)+2+"%";else pos.left=left+2+"%";
  tip=C("div",{style:pos},[C("div",{style:{fontWeight:600,marginBottom:"4px",color:"#212121",fontVariantNumeric:"tabular-nums"}},hms(tm)),...rows])}
 kids.push(C("div",{style:{position:"relative"},onPointerleave:()=>{hov.value=null}},[C("svg",{ref:box,viewBox:`0 0 ${W} ${H.value}`,class:"w-full",style:{height:H.value+"px",maxHeight:"58vh",touchAction:"pan-y",userSelect:"none",cursor:"crosshair"},onPointermove:move,onPointerdown:move},svg),tip]));
 return C("div",null,kids)}}}
