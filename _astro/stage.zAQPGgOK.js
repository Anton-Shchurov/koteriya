import{t as e}from"./glass.Bnf0i4kb.js";var t=.94,n=Math.cos(Math.PI/5),r=t*(1-n)/(1+n),i=.364,a=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],o=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],s=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],c=e=>{let t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]},l=(e,t)=>{let n=e*Math.PI/5;return[Math.cos(n),t,Math.sin(n)]},u=[1,7,3,9,5],d=e=>e===9?10:9-e;function f(e,t,n,r,l){let u=[r[0]+(t[0]-r[0])*i,r[1]+(t[1]-r[1])*i,r[2]+(t[2]-r[2])*i],d=c(s(a(n,t),a(l,t)));o(d,u)<0&&(d=[-d[0],-d[1],-d[2]]);let f=c(a(t,r)),p=s(f,d),[m,h]=o(a(n,u),p)<0?[n,l]:[l,n];return{value:e,corners:[t,m,r,h],normal:d,center:u,right:p,up:f}}var p=(()=>{let e=[0,t,0],n=[0,-.94,0],i=[];for(let t=0;t<5;t++)i.push(f(u[t],e,l(2*t,r),l(2*t+1,-r),l(2*t+2,r)));for(let e=0;e<5;e++){let t=2*e+6;i.push(f(d(u[e]),n,l(t-1,-r),l(t,r),l(t+1,-r)))}return i})(),m=e=>p.find(t=>t.value===e)??p[0],h=(e,t)=>{let n=a(t,e.center);return[o(n,e.right),o(n,e.up)]},g=(()=>{let e=p[0],[t,n,r]=e.corners,i=h(e,n);return{apex:h(e,t)[1],side:[Math.abs(i[0]),i[1]],far:h(e,r)[1]}})();function _(e,t){let[n,r,i,a]=e,[o,s,c,l]=t;return[a*o+n*l+r*c-i*s,a*s-n*c+r*l+i*o,a*c+n*s-r*o+i*l,a*l-n*o-r*s-i*c]}function v(e,t){let[n,r,i]=c(e),a=Math.sin(t/2);return[n*a,r*a,i*a,Math.cos(t/2)]}function y(e,t){let[n,r,i,a]=e,o=[n,r,i],c=s(o,t),l=[c[0]*2,c[1]*2,c[2]*2],u=s(o,l);return[t[0]+a*l[0]+u[0],t[1]+a*l[1]+u[1],t[2]+a*l[2]+u[2]]}function b(e,t=new Float32Array(9)){let[n,r,i,a]=e;return t[0]=1-2*(r*r+i*i),t[1]=2*(n*r+i*a),t[2]=2*(n*i-r*a),t[3]=2*(n*r-i*a),t[4]=1-2*(n*n+i*i),t[5]=2*(r*i+n*a),t[6]=2*(n*i+r*a),t[7]=2*(r*i-n*a),t[8]=1-2*(n*n+r*r),t}function x(e,t,n){let[r,i,a]=e,[o,s,c]=t,[l,u,d]=n,f=r+s+d,p;if(f>0){let e=Math.sqrt(f+1)*2;p=[(u-c)/e,(a-l)/e,(o-i)/e,e/4]}else if(r>s&&r>d){let e=Math.sqrt(1+r-s-d)*2;p=[e/4,(i+o)/e,(a+l)/e,(u-c)/e]}else if(s>d){let e=Math.sqrt(1+s-r-d)*2;p=[(i+o)/e,e/4,(c+u)/e,(a-l)/e]}else{let e=Math.sqrt(1+d-r-s)*2;p=[(a+l)/e,(c+u)/e,e/4,(o-i)/e]}let m=Math.hypot(...p);return[p[0]/m,p[1]/m,p[2]/m,p[3]/m]}var S=e=>{let t=m(e);return x(t.right,t.up,t.normal)};function C(){let e=new Float32Array(360),t=new Uint16Array(60);return p.forEach((n,r)=>{n.corners.forEach((t,i)=>{let[a,o]=h(n,t);e.set([...t,...n.normal,a,o,n.value],(r*4+i)*9)});let i=r*4;t.set([i,i+1,i+2,i,i+2,i+3],r*6)}),{vertices:e,indices:t}}var w={fly:250,bounce1:170,bounce2:120,spread:300,step:40,pause:50,gather:250,lift:170,drop:200,rebound:130,wobble:260};function T(e){let t=e|0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var E=(e,t,n)=>e+(t-e)*n,D=(e,t,n)=>({x:E(e.x,t.x,n),y:E(e.y,t.y,n)}),O=e=>Math.min(Math.max(e,0),1),k=e=>e*e*(3-2*e);function A(e,t,n,r){let i=n*1.2,a=t.right-t.left-i*2,o=t.bottom-t.top-i*2,s=n*2.3;if(a<=0||o<=0||(a+s)*(o+s)<e*s*s*1.7)return null;let c=[];for(let l=0;l<e;l++){let e=null,l=-1;for(let n=0;n<40;n++){let n={x:t.left+i+r()*a,y:t.top+i+r()*o},u=c.reduce((e,t)=>Math.min(e,Math.hypot(n.x-t.x,n.y-t.y)),1/0);if(u>l&&(e=n,l=u),u>=s*1.15)break}if(!e||l<n*2.08)return null;c.push(e)}return c}var j=(e,t)=>{let n=e.from??e.slot,r=(t()-.5)*.2;return{value:e.value,hunger:e.hunger,kind:`stay`,marks:[0,0,0,0],points:[n,n,n,n],heights:[0,0,0],axis:[1,0,0],spin:0,wobbleAxis:[1,0,0],yawSpot:r,yaw:r,gatherAt:0,gatherMs:0,slot:e.slot}},M=e=>{let t=e()*Math.PI*2;return[Math.cos(t),Math.sin(t),0]};function N(e,t,n){let r=e.filter(e=>Math.hypot(e.points[3].x-e.slot.x,e.points[3].y-e.slot.y)>.5);if(!r.length)return t;let i=Math.min(12,60/r.length),a=[...r].sort((e,t)=>e.slot.y-t.slot.y||e.slot.x-t.slot.x);return a.forEach((e,r)=>{e.gatherAt=t+r*i,e.gatherMs=n-(a.length-1)*i}),t+n}function P({dice:e,area:t,origin:n,radius:r,seed:i}){let a=T(i),o=e.length,s=o>2?A(o,t,r,a):null,c=e.map((e,t)=>t).sort((t,n)=>e[t].slot.x-e[n].slot.x),l=[];if(s){let e=[...s].sort((e,t)=>e.x-t.x);c.forEach((t,n)=>l[t]=e[n])}let u=e.map((e,t)=>({index:t,key:+!!e.hunger+a()*.99})).sort((e,t)=>e.key-t.key),d=o>1?Math.min(w.step,w.spread/(o-1)):0,f=[];return u.forEach(({index:t},i)=>{let o=e[t],c=l[t]??o.slot,u=i*d,p={x:n.x+(a()-.5)*r*5,y:n.y},m=[u,u+w.fly,u+w.fly+w.bounce1,u+w.fly+w.bounce1+w.bounce2],h=c.x-p.x,g=-(c.y-p.y),_=Math.hypot(h,g)||1,v=M(a),y=[-g/_+v[0]*.55,h/_+v[1]*.55,(a()-.5)*.7],b=(a()-.5)*.2;f[t]={value:o.value,hunger:o.hunger,kind:`throw`,marks:m,points:[p,D(p,c,.62),D(p,c,.88),c],heights:[2+a()*.6,.5+a()*.22,.17+a()*.08],axis:y,spin:(2.1+a()*1.2)*Math.PI*2,wobbleAxis:M(a),yawSpot:s?(a()-.5)*.9:b,yaw:b,gatherAt:0,gatherMs:0,slot:o.slot}}),{dice:f,settled:N(f,Math.max(...f.map(e=>e.marks[3]))+w.pause,w.gather)}}function F({dice:e,radius:t,seed:n}){let r=T(n),i=0,a=e.map(e=>{if(!e.fresh)return j(e,r);let n=e.from??e.slot,a=i++*50,o={x:n.x+(r()-.5)*t*.8,y:n.y+(r()-.5)*t*.5},s=(r()-.5)*.2;return{value:e.value,hunger:e.hunger,kind:`lift`,marks:[a,a+w.lift,a+w.lift+w.drop,a+w.lift+w.drop+w.rebound],points:[n,D(n,o,.5),o,o],heights:[1.5+r()*.4,.26+r()*.1,0],axis:[M(r)[0],M(r)[1],(r()-.5)*.6],spin:(1.6+r()*.9)*Math.PI*2,wobbleAxis:M(r),yawSpot:(r()-.5)*.5,yaw:s,gatherAt:0,gatherMs:0,slot:e.slot}});return{dice:a,settled:N(a,Math.max(0,...a.map(e=>e.marks[3]))+w.pause,w.gather-30)}}function ee(e,t){let{marks:n,points:r,heights:i}=e,a=r[3],o=0,s=0;if(e.kind!==`stay`&&t<n[3]){let c=t<n[1]?0:t<n[2]?1:2,l=O((t-n[c])/(n[c+1]-n[c]));a=D(r[c],r[c+1],l),o=e.kind===`throw`?c===0?i[0]*(1-l**1.3):4*i[c]*l*(1-l):c===0?i[0]*(1-(1-l)**2):c===1?i[0]*(1-l*l):4*i[1]*l*(1-l);let u=O((t-n[0])/(n[3]-n[0]));s=e.spin*(1-u)**2}let c=e.yawSpot;if(e.gatherMs>0&&t>e.gatherAt){let n=k(O((t-e.gatherAt)/e.gatherMs));a=D(r[3],e.slot,n),c=E(e.yawSpot,e.yaw,n)}else e.gatherMs===0&&e.kind===`stay`&&(a=e.slot);let l=_(v([0,0,1],c),S(e.value));s&&(l=_(v(e.axis,s),l));let u=t-n[3];return e.kind!==`stay`&&u>0&&u<w.wobble&&(l=_(v(e.wobbleAxis,.15*Math.exp(-u/70)*Math.sin(u/21)),l)),{x:a.x,y:a.y,z:o,q:l}}function I(e){let t=[];for(let n of e.dice)n.kind===`throw`?t.push({at:n.marks[1],...n.points[1],power:1},{at:n.marks[2],...n.points[2],power:.55},{at:n.marks[3],...n.points[3],power:.3}):n.kind===`lift`&&t.push({at:n.marks[2],...n.points[2],power:.7},{at:n.marks[3],...n.points[3],power:.3});return t.sort((e,t)=>e.at-t.at)}var L=`
attribute vec3 aPos;
attribute vec3 aNormal;
attribute vec2 aLocal;
attribute float aValue;
uniform mat3 uRot;
uniform vec3 uAt;
uniform float uSize;
uniform vec2 uView;
uniform float uShrink;
varying vec3 vN;
varying vec3 vP;
varying vec2 vLocal;
varying float vValue;
void main() {
  vec3 p = uRot * (aPos * uShrink);
  vN = uRot * aNormal;
  vP = p;
  vLocal = aLocal;
  vValue = aValue;
  vec2 px = uAt.xy + vec2(p.x, -p.y) * uSize * (1.0 + uAt.z * ${.2.toFixed(2)});
  gl_Position = vec4(px.x / uView.x * 2.0 - 1.0, 1.0 - px.y / uView.y * 2.0, 0.0, 1.0);
}`,R=`
uniform vec3 uK1;
uniform vec3 uK2;
float kite(vec2 p) {
  vec2 q = vec2(abs(p.x), p.y);
  return min(dot(uK1.xy, q) + uK1.z, dot(uK2.xy, q) + uK2.z);
}`,z=`
uniform sampler2D uBg;
uniform vec4 uBgBox;
uniform float uHeight;
uniform vec2 uBend;
uniform vec3 uNeon;
varying vec3 vP;
vec2 screen() {
  return vec2(gl_FragCoord.x, uHeight - gl_FragCoord.y) * uBgBox.zw + uBgBox.xy;
}
vec3 eye() {
  return normalize(vec3(-vP.xy * 0.42, 1.0));
}
vec3 env(vec3 d) {
  // Свет идёт вдоль стекла: его ловят скошенные грани, а верхняя, с числом, остаётся чистой
  float lamp = dot(d, vec3(-0.63, 0.75, -0.18));
  float key = smoothstep(0.7, 0.93, lamp);
  float soft = smoothstep(0.0, 0.9, lamp);
  float neon = smoothstep(0.62, 0.92, dot(d, vec3(0.8, -0.52, -0.3)));
  float cyan = smoothstep(0.75, 0.95, dot(d, vec3(0.66, 0.7, 0.28)));
  return vec3(0.88, 0.95, 1.0) * (key * 1.7 + soft * 0.12) + uNeon * neon * 0.9 + vec3(0.3, 0.75, 0.9) * cyan * 0.5 + vec3(0.02, 0.028, 0.04) * (1.0 + max(d.y, 0.0));
}`,te=`
precision mediump float;
varying vec3 vN;
varying vec2 vLocal;
uniform vec3 uTint;
uniform float uShade;
uniform float uLine;
${R}
${z}
void main() {
  vec3 n = normalize(vN);
  vec3 v = eye();
  vec2 uv = screen();
  vec2 bend = (n.xy + vP.xy * 0.35) * uBend;
  vec3 bg = vec3(texture2D(uBg, uv + bend).r, texture2D(uBg, uv + bend * 1.18).g, texture2D(uBg, uv + bend * 1.36).b);
  float grazing = 1.0 - abs(dot(n, v));
  float mirror = smoothstep(0.3, 0.55, grazing);
  vec3 inner = env(reflect(-v, -n));
  vec3 col = mix(bg * 0.8 + vec3(0.01, 0.013, 0.018), inner * 0.9, mirror) * uTint;
  float edge = 1.0 - smoothstep(0.0, uLine * 1.5, kite(vLocal));
  col += vec3(0.55, 0.68, 0.8) * edge * 0.2;
  gl_FragColor = vec4(col * uShade, 1.0);
}`,ne=`
precision mediump float;
varying vec3 vN;
varying vec3 vP;
uniform vec3 uCore;
uniform float uCoreAlpha;
uniform vec3 uGlow;
uniform float uGlowAmt;
uniform float uBlack;
uniform float uPulse;
uniform float uShade;
uniform float uInner;
void main() {
  vec3 flatN = normalize(vN);
  vec3 ball = normalize(vec3(vP.xy / uInner, 0.55));
  vec3 n = normalize(mix(flatN, ball, 0.65));
  float rr = dot(vP.xy, vP.xy) / (uInner * uInner * 0.9);
  float thick = sqrt(max(1.0 - rr, 0.0));
  vec3 light = vec3(-0.42, 0.66, 0.62);
  float diff = clamp(dot(n, light), 0.0, 1.0);
  vec3 col = uCore * (0.35 + 0.5 * diff) * mix(2.6, 0.55, thick);
  float spec = pow(clamp(dot(reflect(-light, n), vec3(0.0, 0.0, 1.0)), 0.0, 1.0), 42.0);
  col += vec3(1.0, 0.88, 0.88) * spec * 0.75 * uCoreAlpha;
  vec3 dead = vec3(0.012, 0.0, 0.006) + vec3(0.6, 0.0, 0.07) * ((1.0 - thick) * 0.45 + uPulse * (0.2 + 0.8 * (1.0 - thick)));
  col = mix(col, dead + vec3(0.5, 0.45, 0.45) * spec * 0.4, uBlack);
  col = col * uShade + uGlow * uGlowAmt * (0.2 + 0.9 * thick * thick) + vec3(1.0, 0.7, 0.5) * uGlowAmt * pow(thick, 7.0) * 0.35;
  float a = clamp(uCoreAlpha * smoothstep(0.0, 0.3, thick) + uGlowAmt * thick * 0.5, 0.0, 1.0);
  gl_FragColor = vec4(min(col, vec3(1.6)) * a, a);
}`,re=`
precision mediump float;
varying vec3 vN;
varying vec2 vLocal;
varying float vValue;
uniform sampler2D uDigits;
uniform vec3 uInk;
uniform vec3 uSheen;
uniform float uLine;
uniform float uShade;
uniform float uCrack;
uniform float uDigit;
${R}
${z}
float seg(vec2 p, vec2 a, vec2 b) {
  vec2 pa = p - a;
  vec2 ba = b - a;
  return length(pa - ba * clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0));
}
void main() {
  vec3 n = normalize(vN);
  vec3 v = eye();
  float ndv = clamp(dot(n, v), 0.0, 1.0);
  float fres = 0.05 + 0.95 * pow(1.0 - ndv, 4.0);
  vec3 r = reflect(-v, n);
  vec3 mirror = env(r) + texture2D(uBg, screen() - r.xy * uBend * 1.6).rgb * 0.8;
  vec3 col = mirror * (fres + 0.3);
  float edge = 1.0 - smoothstep(0.0, uLine, kite(vLocal));
  col += uSheen * edge * (0.22 + 0.55 * dot(mirror, vec3(0.33)) + 0.5 * fres);
  col *= uShade;
  float a = clamp(max(fres * 0.85, max(col.r, max(col.g, col.b))), 0.0, 1.0);
  float facing = smoothstep(0.74, 0.93, n.z);

  if (uCrack > 0.0) {
    vec2 p = vLocal;
    float c = min(seg(p, vec2(0.02, -0.5), vec2(0.17, -0.3)), seg(p, vec2(0.17, -0.3), vec2(0.37, -0.16)));
    c = min(c, seg(p, vec2(0.37, -0.16), vec2(0.5, 0.1)));
    c = min(c, min(seg(p, vec2(0.17, -0.3), vec2(-0.1, -0.24)), seg(p, vec2(0.37, -0.16), vec2(0.46, -0.3))));
    float line = (1.0 - smoothstep(0.0, uLine * 1.3, c)) * uCrack * facing;
    float seep = (1.0 - smoothstep(0.0, 0.11, c)) * uCrack * facing;
    col = col * (1.0 - line) + vec3(0.95, 0.05, 0.1) * seep * 0.5;
    a = a * (1.0 - line) + line + seep * 0.25;
  }

  vec2 q = vec2(vLocal.x, -vLocal.y) / (uDigit * 2.0) + 0.5;
  float inside = step(0.0, q.x) * step(q.x, 1.0) * step(0.0, q.y) * step(q.y, 1.0);
  float i = floor(vValue - 0.5);
  vec2 cell = vec2(mod(i, 8.0), floor(i / 8.0 + 0.01));
  vec4 glyph = texture2D(uDigits, (cell + q) / vec2(8.0, 2.0)) * inside * facing;
  float halo = glyph.g * 0.7;
  col *= 1.0 - halo;
  a = a * (1.0 - halo) + halo;
  col = col * (1.0 - glyph.r) + uInk * glyph.r;
  a = a * (1.0 - glyph.r) + glyph.r;
  gl_FragColor = vec4(min(col, vec3(a)), clamp(a, 0.0, 1.0));
}`,ie=`
attribute vec2 aPos;
attribute vec2 aUV;
attribute vec4 aColor;
attribute vec2 aKind;
uniform vec2 uView;
varying vec2 vUV;
varying vec4 vColor;
varying vec2 vKind;
void main() {
  vUV = aUV;
  vColor = aColor;
  vKind = aKind;
  gl_Position = vec4(aPos.x / uView.x * 2.0 - 1.0, 1.0 - aPos.y / uView.y * 2.0, 0.0, 1.0);
}`,ae=`
precision mediump float;
varying vec2 vUV;
varying vec4 vColor;
varying vec2 vKind;
void main() {
  float d = length(vUV);
  float a;
  if (vKind.x < 0.5) a = 1.0 - smoothstep(vKind.y, 1.0, d);
  else if (vKind.x < 1.5) a = smoothstep(vKind.y - 0.16, vKind.y, d) * (1.0 - smoothstep(vKind.y, vKind.y + 0.07, d));
  else a = pow(max(1.0 - d, 0.0), 2.0);
  gl_FragColor = vColor * a;
}`,oe=`
attribute vec2 aPos;
attribute vec2 aAcross;
uniform vec2 uView;
varying vec2 vAcross;
void main() {
  vAcross = aAcross;
  gl_Position = vec4(aPos.x / uView.x * 2.0 - 1.0, 1.0 - aPos.y / uView.y * 2.0, 0.0, 1.0);
}`,se=`
precision mediump float;
varying vec2 vAcross;
uniform vec4 uColor;
uniform float uMode;
void main() {
  float x = vAcross.x;
  if (uMode < 0.5) {
    float h = sqrt(max(1.0 - x * x, 0.0));
    vec3 col = uColor.rgb * (0.3 + 0.7 * h);
    col += vec3(1.0, 0.72, 0.72) * smoothstep(0.22, 0.0, abs(x + 0.4)) * 0.42 * h;
    float a = smoothstep(1.0, 0.72, abs(x)) * uColor.a * vAcross.y;
    gl_FragColor = vec4(col * a, a);
  } else {
    float core = pow(max(1.0 - abs(x), 0.0), 5.0);
    float glow = pow(max(1.0 - abs(x), 0.0), 1.6) * 0.4;
    float a = clamp(core + glow, 0.0, 1.0) * uColor.a * vAcross.y;
    gl_FragColor = vec4(mix(uColor.rgb, vec3(1.0), core) * a, a);
  }
}`,ce=150,B=512,V=256,H=e=>Math.min(Math.max(e,0),1),U=e=>e*e*(3-2*e),W=(e,t,n)=>e+(t-e)*n,le=(e,t,n)=>[W(e[0],t[0],n),W(e[1],t[1],n),W(e[2],t[2],n)],ue=[.06,.08,.11],de=[.5,.02,.05],fe=[.6,.85,1],pe=[1,.84,.56],me=[1,.1,.14],he=[1,1,1],ge=[.62,.68,.75],_e=[1,.35,.44],G=(()=>{let e=y(S(10),m(10).center);return(t,n)=>({x:e[0]+t,y:-(e[1]+n)})})();function ve(e,t){let n=t[0]-e[0],r=t[1]-e[1],i=Math.hypot(n,r),a=r/i,o=-n/i;return-(a*e[0]+o*e[1])<0&&(a=-a,o=-o),[a,o,-(a*e[0]+o*e[1])]}function K(){let t=document.createElement(`canvas`),n=t.getContext(`webgl`,{alpha:!0,premultipliedAlpha:!0,antialias:!0,depth:!1,stencil:!1});if(!n)return null;let r={frames:0,running:!1};window.__dice=r;let i=!1,a,o,s,c,l,u,d,f,p,m,h=0,y=(e,t,r)=>{let i=n.createProgram();for(let[r,a]of[[n.VERTEX_SHADER,e],[n.FRAGMENT_SHADER,t]]){let e=n.createShader(r);if(n.shaderSource(e,a),n.compileShader(e),!n.getShaderParameter(e,n.COMPILE_STATUS))return n.isContextLost()||console.error(n.getShaderInfoLog(e)),null;n.attachShader(i,e)}if(r.forEach((e,t)=>n.bindAttribLocation(i,t,e)),n.linkProgram(i),!n.getProgramParameter(i,n.LINK_STATUS))return n.isContextLost()||console.error(n.getProgramInfoLog(i)),null;let a=new Map;return{id:i,u(e){return a.has(e)||a.set(e,n.getUniformLocation(i,e)),a.get(e)}}},x=()=>{let e=n.createTexture();return n.bindTexture(n.TEXTURE_2D,e),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),e},w=()=>{let e=document.createElement(`canvas`);e.width=1024,e.height=256;let t=e.getContext(`2d`);t.fillStyle=`#000`,t.fillRect(0,0,e.width,e.height),t.font=`800 121.6px "Golos Text Variable", system-ui, sans-serif`,t.textAlign=`center`,t.textBaseline=`alphabetic`,t.globalCompositeOperation=`lighter`;for(let e=1;e<=10;e++){let n=String(e),r=t.measureText(n),i=e===10?.74:1,a=e===10?.84:1,o=(e-1)%8*128+64,s=Math.floor((e-1)/8)*128+64+(r.actualBoundingBoxAscent-r.actualBoundingBoxDescent)/2*i;t.save(),t.translate(o,s),t.scale(i*a,i),t.shadowColor=`#0f0`,t.shadowBlur=12,t.fillStyle=`#0f0`,t.fillText(n,0,0),t.fillText(n,0,0),t.shadowColor=`transparent`,t.shadowBlur=0,t.fillStyle=`#f00`,t.fillText(n,0,0),t.restore()}return e},E=document.createElement(`canvas`);E.width=B,E.height=V;let D=E.getContext(`2d`),O=()=>{let e=T(18),t=D.createLinearGradient(0,0,0,V);t.addColorStop(0,`#0b111b`),t.addColorStop(1,`#141a26`),D.globalAlpha=1,D.fillStyle=t,D.fillRect(0,0,B,V);for(let t=0;t<70;t++){let n=e()*B,r=e()*V,i=5+e()*16,a=D.createRadialGradient(n,r,0,n,r,i);a.addColorStop(0,[`#ffb54a`,`#6fb6dc`,`#d9f1ff`,`#ff2343`][t%4]),a.addColorStop(1,`transparent`),D.globalAlpha=.25+e()*.4,D.fillStyle=a,D.fillRect(n-i,r-i,i*2,i*2)}D.globalAlpha=1},k=`none`,A=()=>{let t=e()?.snapshot(e=>D.drawImage(e,0,0,B,V))??!1;if(!t){if(k===`lights`)return;O()}k=t?`glass`:`lights`,n.bindTexture(n.TEXTURE_2D,m),n.texImage2D(n.TEXTURE_2D,0,n.RGB,n.RGB,n.UNSIGNED_BYTE,E)},j=()=>{let e=[y(L,te,[`aPos`,`aNormal`,`aLocal`,`aValue`]),y(L,ne,[`aPos`,`aNormal`,`aLocal`,`aValue`]),y(L,re,[`aPos`,`aNormal`,`aLocal`,`aValue`]),y(ie,ae,[`aPos`,`aUV`,`aColor`,`aKind`]),y(oe,se,[`aPos`,`aAcross`])];if(e.some(e=>!e))return!1;[a,o,s,c,l]=e;let t=C();h=t.indices.length,u=n.createBuffer(),n.bindBuffer(n.ARRAY_BUFFER,u),n.bufferData(n.ARRAY_BUFFER,t.vertices,n.STATIC_DRAW),d=n.createBuffer(),n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,d),n.bufferData(n.ELEMENT_ARRAY_BUFFER,t.indices,n.STATIC_DRAW),f=n.createBuffer(),p=x(),n.texImage2D(n.TEXTURE_2D,0,n.RGB,n.RGB,n.UNSIGNED_BYTE,w()),n.generateMipmap(n.TEXTURE_2D),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR_MIPMAP_LINEAR),m=x(),k=`none`,A();let r=ve([0,g.apex],g.side),i=ve(g.side,[0,g.far]);for(let e of[a,s])n.useProgram(e.id),n.uniform3fv(e.u(`uK1`),r),n.uniform3fv(e.u(`uK2`),i),n.uniform1i(e.u(`uBg`),0);for(let e of[a,s])n.useProgram(e.id),n.uniform3f(e.u(`uNeon`),1,.2,.36);return n.uniform1i(s.u(`uDigits`),1),n.uniform1f(s.u(`uDigit`),.5),n.frontFace(n.CCW),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA),!0};if(!j())return null;t.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),i=!0}),t.addEventListener(`webglcontextrestored`,()=>{i=!j()}),document.fonts?.load(`800 96px "Golos Text Variable"`).then(()=>{if(!i){n.bindTexture(n.TEXTURE_2D,p),n.texImage2D(n.TEXTURE_2D,0,n.RGB,n.RGB,n.UNSIGNED_BYTE,w()),n.generateMipmap(n.TEXTURE_2D);for(let e of M.values())e.active||Q(e,1/0,performance.now())}});let M=new Map,N=0,R=e=>{for(let t=e.parentElement;t&&t!==document.body;t=t.parentElement){let e=getComputedStyle(t);if(e.overflowX!==`visible`||e.overflowY!==`visible`)return t}return null},z=e=>{let{box:t,canvas:n}=e,r=e.dice[0]?.el;if(!r)return;n.style.height=`0`;let i=t.getBoundingClientRect(),a=r.offsetWidth||48,o=R(t),s=o?o.getBoundingClientRect():{left:0,right:document.documentElement.clientWidth,top:-1/0,bottom:1/0},c=t.nextElementSibling instanceof HTMLElement&&t.nextElementSibling.matches(`.g-result`)?t.nextElementSibling:null,l=c?Math.min(c.getBoundingClientRect().bottom-i.bottom,340):a;o&&(l=Math.min(l,o.getBoundingClientRect().top-o.scrollTop+o.scrollHeight-i.bottom));let u={top:Math.round(a),left:Math.round(Math.max(0,Math.min(a*.8,i.left-s.left))),right:Math.round(Math.max(0,Math.min(a*.8,s.right-i.right))),bottom:Math.round(Math.max(l,0))};e.width=Math.round(i.width)+u.left+u.right,e.height=Math.round(i.height)+u.top+u.bottom,e.dpr=Math.min(window.devicePixelRatio||1,2),e.side=a,e.radius=a*.5,Object.assign(n.style,{left:`${-u.left}px`,top:`${-u.top}px`,width:`${e.width}px`,height:`${e.height}px`});let d=Math.round(e.width*e.dpr),f=Math.round(e.height*e.dpr);(n.width!==d||n.height!==f)&&(n.width=d,n.height=f);for(let t of e.dice){let e=t.el.getBoundingClientRect();t.slot={x:e.left+e.width/2-i.left+u.left,y:e.top+e.height/2-i.top+u.top}}},K=(e,t)=>{let n=new Map(e.dice.map(e=>[e.index,e])),r=[...e.box.querySelectorAll(`:scope > .g-die`)];e.dice=t.map((e,t)=>{let i=n.get(e.index);return{...e,value:e.value??10,el:r[t],slot:{x:0,y:0},at:i?.at??{x:0,y:0},yaw:i?.yaw??0}})},ye=e=>{let t=document.createElement(`canvas`);t.className=`g-dice__stage`,t.setAttribute(`aria-hidden`,`true`);let n={box:e,canvas:t,ctx:t.getContext(`2d`),dpr:1,width:0,height:0,side:48,radius:24,dice:[],plan:null,impacts:[],start:0,end:0,thrown:null,seed:1,streams:[],moveFrom:null,moveStart:0,active:!1,wiped:{impacts:0,claws:0},observer:new ResizeObserver(()=>{if(!n.dice.length||!n.canvas.isConnected)return;let{width:e,side:t}=n,r=n.dice.map(e=>({...e.slot}));z(n),n.width===e&&n.side===t&&n.dice.every((e,t)=>Math.abs(e.slot.x-r[t].x)+Math.abs(e.slot.y-r[t].y)<.5)||Ae(n)})};return n.observer.observe(e),M.set(e,n),n},be=e=>{e.canvas.parentElement!==e.box&&e.box.prepend(e.canvas)},xe=e=>e.dice.some(e=>e.cracked)?2300:e.dice.some(e=>e.blackened)?2200:e.dice.some(e=>e.pair!==null)?800:420,Se=e=>{let t=T(e.seed^20973);e.streams=[];let n=e.radius;for(let r of e.dice){if(!r.cracked)continue;let i=G(.02,g.far),a=G(.5,.1),o=[{x:i.x,y:i.y-.04,share:.72+t()*.28,wide:1,delay:120},{x:a.x+.05,y:a.y+.1,share:.3+t()*.3,wide:.72,delay:420}];for(let i of o){let a=r.slot.y+i.y*n;e.streams.push({x:r.slot.x+i.x*n,y:a,length:Math.max(n*.9,Math.min(e.height-6-a,n*7)*i.share),delay:i.delay,wide:i.wide,phase:[t()*6.28,t()*6.28]})}}},Ce=e=>{if(!e.dice.filter(e=>e.blackened).length)return[];let t=e.radius,n=e.dice.map(e=>e.slot.x),r=e.dice.map(e=>e.slot.y),i=(Math.min(...n)+Math.max(...n))/2,a=(Math.min(...r)+Math.max(...r))/2,o=Math.min(Math.max(Math.max(...n)-Math.min(...n)+t*3,t*7),e.width-t),s=.42,c={x:Math.cos(s),y:Math.sin(s)},l={x:-c.y,y:c.x},u=T(e.seed^49571);return[-1.5,-.5,.5,1.5].map(e=>{let n=.78+u()*.22,r=(u()-.5)*t*.8,s=[];for(let u=0;u<=26;u++){let d=u/26,f=(d-.5)*o*n+r,p=Math.sin(d*Math.PI)*t*.5,m=e*t*.62+p;s.push({x:i+c.x*f+l.x*m,y:a+c.y*f+l.y*m,w:Math.sin(d*Math.PI)**.6*t*.13})}return s})},q=new Float32Array(4096),J=0,we=e=>{if(J+e<=q.length)return;let t=new Float32Array(Math.max(q.length*2,J+e));t.set(q),q=t},Y=(e,t,n,r,i,a)=>{we(60);for(let[o,s]of[[-1,-1],[1,-1],[-1,1],[-1,1],[1,-1],[1,1]])q.set([e+o*n,t+s*n,o,s,...r,i,a],J),J+=10},Te=e=>{if(J){n.useProgram(c.id),n.uniform2f(c.u(`uView`),e[0],e[1]),n.bindBuffer(n.ARRAY_BUFFER,f),n.bufferData(n.ARRAY_BUFFER,q.subarray(0,J),n.DYNAMIC_DRAW);for(let[e,t,r]of[[0,2,0],[1,2,8],[2,4,16],[3,2,32]])n.enableVertexAttribArray(e),n.vertexAttribPointer(e,t,n.FLOAT,!1,40,r);n.drawArrays(n.TRIANGLES,0,J/10),J=0}},X=e=>{we((e.length-1)*24);let t=t=>{let n=e[Math.max(t-1,0)],r=e[Math.min(t+1,e.length-1)],i=Math.hypot(r.x-n.x,r.y-n.y)||1;return{x:-(r.y-n.y)/i,y:(r.x-n.x)/i}};for(let n=0;n<e.length-1;n++){let r=e[n],i=e[n+1],a=t(n),o=t(n+1),s=r.fade??1,c=i.fade??1,l=(e,t,n,r)=>[e.x+t.x*e.w*n,e.y+t.y*e.w*n,n,r];q.set([...l(r,a,-1,s),...l(r,a,1,s),...l(i,o,-1,c),...l(i,o,-1,c),...l(r,a,1,s),...l(i,o,1,c)],J),J+=24}},Z=(e,t,r)=>{J&&=(n.useProgram(l.id),n.uniform2f(l.u(`uView`),e[0],e[1]),n.uniform1f(l.u(`uMode`),t),n.uniform4fv(l.u(`uColor`),r),n.bindBuffer(n.ARRAY_BUFFER,f),n.bufferData(n.ARRAY_BUFFER,q.subarray(0,J),n.DYNAMIC_DRAW),n.enableVertexAttribArray(0),n.vertexAttribPointer(0,2,n.FLOAT,!1,16,0),n.enableVertexAttribArray(1),n.vertexAttribPointer(1,2,n.FLOAT,!1,16,8),n.disableVertexAttribArray(2),n.disableVertexAttribArray(3),n.drawArrays(n.TRIANGLES,0,J/4),0)},Ee=new Float32Array(9),Q=(e,c,l)=>{if(i||!e.dice.length||!e.canvas.width)return;let{dpr:f,plan:g}=e,y=e.canvas.width,x=e.canvas.height;(t.width<y||t.height<x)&&(t.width=Math.max(t.width,y),t.height=Math.max(t.height,x));let C=[y,x],w=e.radius*f,E=g?g.settled:0,D=c-E,O=U(H((D+110)/300)),A=e.moveFrom?U(H((l-e.moveStart)/ce)):1;n.viewport(0,0,y,x),n.enable(n.SCISSOR_TEST),n.scissor(0,0,y,x),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),n.enable(n.BLEND),n.disable(n.CULL_FACE);let j=e.dice.map((t,n)=>{let r=t.slot.x,i=t.slot.y,a=0,o,s=g?.dice[n];if(s&&c<E+300){let e=ee(s,c);({x:r,y:i,z:a,q:o}=e)}else{o=_(v([0,0,1],s?.yaw??t.yaw),S(t.value));let n=e.moveFrom?.get(t.index);n&&A<1&&(r=W(n.x,r,A),i=W(n.y,i,A))}return t.el.getAttribute(`aria-pressed`)===`true`&&(a+=.3),t.at={x:r,y:i},s&&(t.yaw=s.yaw),{die:t,x:r*f,y:i*f,z:a,q:o}}),M=e.streams.length?e.streams:null;if(M){for(let t of M){let n=H((D-t.delay)/1700);if(n<=0)continue;let r=t.length*(1-(1-n)**2.4+.03*Math.sin(n*9)*(1-n)),i=e.radius*.14*t.wide,a=Math.max(e.radius*.075*t.wide,1.1),o=[],s=Math.max(Math.ceil(r/5),2);for(let n=0;n<=s;n++){let c=r*n/s,l=Math.sin(c*.021+t.phase[0])*e.radius*.16+Math.sin(c*.055+t.phase[1])*e.radius*.05,u=Math.min(c/(e.radius*.5),1),d=r-c,p=a*(.6+.4*(c/t.length));d<i*3&&(p=W(i,p,U(H((d-i)/(i*2))))),d<i&&(p=i*Math.sqrt(Math.max(1-(1-d/i)**2,.02)));let m=Math.max(1-.6*(c/t.length),H(1-d/(i*4)));o.push({x:(t.x+l*u)*f,y:(t.y+c)*f,w:Math.max(p*f,.8),fade:m})}X(o)}Z(C,0,[.56,.02,.06,.96])}for(let{die:e,x:t,y:n,z:r}of j)if(Y(t+r*w*.22,n+w*.1+r*w*.5,w*(1.22+r*.4),[0,0,0,.5/(1+r)],0,.3),(e.state===`success`||e.state===`ten`)&&O>0){let r=e.kind===`hunger`?me:e.pair===null?fe:pe,i=O*(e.state===`ten`?.5:.3);Y(t,n,w*2,[r[0]*i,r[1]*i,r[2]*i,i*.5],2,0)}Te(C),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,p),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,m),n.bindBuffer(n.ARRAY_BUFFER,u),n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,d);for(let[e,t,r]of[[0,3,0],[1,3,12],[2,2,24],[3,1,32]])n.enableVertexAttribArray(e),n.vertexAttribPointer(e,t,n.FLOAT,!1,36,r);let N=e.canvas.getBoundingClientRect(),P=k===`glass`?document.querySelector(`[data-glass]`)?.getBoundingClientRect():null,F=P?.width?[(N.left-P.left)/P.width,(N.top-P.top)/P.height,1/(f*P.width),1/(f*P.height)]:[.1,.1,.8/y,.8/x],I=[w*F[2]*1.1,w*F[3]*1.1];n.enable(n.CULL_FACE);let L=D>0&&D<1800?.5-.5*Math.cos(D/600*Math.PI*2):0,R=U(H((D-40)/260)),z=U(H(D/380));for(let{die:e,x:t,y:r,z:i,q:c}of[...j].sort((e,t)=>e.z-t.z)){let l=e.kind===`hunger`,u=e.state===`success`||e.state===`ten`,d=e.state===`fail`||e.state===`one`,f=1-(d?.42*O:0),p=u?O*(e.state===`ten`?e.pair===null?1:1.2:.75):0,m=e.el.getAttribute(`aria-pressed`)===`true`;b(c,Ee);let g=(e,a)=>{n.useProgram(e.id),n.uniformMatrix3fv(e.u(`uRot`),!1,Ee),n.uniform3f(e.u(`uAt`),t,r,i),n.uniform1f(e.u(`uSize`),w),n.uniform2f(e.u(`uView`),y,x),n.uniform1f(e.u(`uShrink`),a),n.uniform1f(e.u(`uShade`),f)};g(a,1),n.uniform4fv(a.u(`uBgBox`),F),n.uniform1f(a.u(`uHeight`),x),n.uniform2fv(a.u(`uBend`),I),n.uniform3fv(a.u(`uTint`),l?[1,.76,.76]:[.8,.88,.98]),n.uniform1f(a.u(`uLine`),1.4/w),n.cullFace(n.FRONT),n.drawElements(n.TRIANGLES,h,n.UNSIGNED_SHORT,0),g(o,l?.78:.72),n.uniform1f(o.u(`uInner`),l?.78:.72),n.uniform3fv(o.u(`uCore`),l?de:ue),n.uniform1f(o.u(`uCoreAlpha`),l?.96:.4),n.uniform3fv(o.u(`uGlow`),l?me:e.pair===null?fe:pe),n.uniform1f(o.u(`uGlowAmt`),p),n.uniform1f(o.u(`uBlack`),e.blackened?z:0),n.uniform1f(o.u(`uPulse`),e.blackened?L:0),n.cullFace(n.BACK),n.drawElements(n.TRIANGLES,h,n.UNSIGNED_SHORT,0),g(s,1),n.uniform4fv(s.u(`uBgBox`),F),n.uniform1f(s.u(`uHeight`),x),n.uniform2fv(s.u(`uBend`),I),n.uniform3fv(s.u(`uInk`),d?le(he,l?_e:ge,O):he),n.uniform3fv(s.u(`uSheen`),m?[1.5,1.6,1.7]:l?[1,.72,.74]:[.75,.88,1]),n.uniform1f(s.u(`uLine`),1.3/w),n.uniform1f(s.u(`uCrack`),e.cracked?R:0),n.drawElements(n.TRIANGLES,h,n.UNSIGNED_SHORT,0)}n.disable(n.CULL_FACE);for(let e of[2,3])n.disableVertexAttribArray(e);if(g&&Number.isFinite(c)){for(let t of e.impacts){let e=(c-t.at)/260;if(e<=0||e>=1)continue;let n=t.power*(1-e)**2*.32;Y(t.x*f,t.y*f,w*(1+e*.9),[.75*n,.88*n,n,n*.6],1,.82)}Te(C)}if(D>0){let t=H(1-D/560),n=Number.isFinite(c)?Math.floor(c/55):0;for(let{die:r}of j){if(r.pair===null||r.index>r.pair)continue;let i=e.dice.find(e=>e.index===r.pair);if(!i)continue;let a=T(e.seed^r.index*977^(t>0?n*131:0)),o=r.at,s=i.at,c=Math.hypot(s.x-o.x,s.y-o.y)||1,l={x:(s.x-o.x)/c,y:(s.y-o.y)/c},u=e.radius*.5,d=c-u*2,p=[];for(let n=0;n<=9;n++){let r=n/9,i=(a()-.5)*e.radius*(.26+t*.3)*Math.sin(r*Math.PI);p.push({x:(o.x+l.x*(u+d*r)-l.y*i)*f,y:(o.y+l.y*(u+d*r)+l.x*i)*f,w:e.radius*(.16+t*.16)*f,fade:Math.sin(r*Math.PI)**.5})}X(p)}Z(C,1,[1,.86,.6,.7+t*.3]);let r=H((D-120)/300),i=H(1-(D-300)/700);if(r>0&&i>0){for(let t of Ce(e)){let e=t.slice(0,Math.max(Math.ceil(t.length*r),2));X(e.map((t,n)=>({x:t.x*f,y:t.y*f,w:Math.max(t.w*f*1.6,1),fade:(.35+.65*(n/e.length))*i})))}Z(C,1,[1,.25,.3,.9])}}n.disable(n.SCISSOR_TEST),e.ctx.clearRect(0,0,y,x),e.ctx.drawImage(t,0,t.height-x,y,x,0,0,y,x),r.frames++},De=(t,n)=>{let r=e();if(!r||!t.plan)return;let i=t.canvas.getBoundingClientRect(),a=[];for(;t.wiped.impacts<t.impacts.length&&t.impacts[t.wiped.impacts].at<=n;){let e=t.impacts[t.wiped.impacts++];a.push(i.left+e.x,i.top+e.y,t.radius*(.45+e.power*.3))}for(let[e,r]of t.plan.dice.entries())if(r.gatherMs>0&&n>r.gatherAt&&n<r.gatherAt+r.gatherMs+40){let n=t.dice[e];a.push(i.left+n.at.x,i.top+n.at.y,t.radius*.6)}let o=H((n-t.plan.settled-120)/300);if(o>0){let e=Ce(t),n=Math.ceil((e[0]?.length??0)*o);for(let r=t.wiped.claws;r<n;r++)for(let t of e){let e=t[r];e.w>.5&&a.push(i.left+e.x,i.top+e.y,Math.max(e.w*1.5,3))}t.wiped.claws=Math.max(t.wiped.claws,n)}a.length&&r.wipe(a)},Oe=e=>{N=0;let t=[],n=!1;for(let r of M.values()){if(!r.active)continue;let i=e-r.start,a=r.moveFrom!==null&&e-r.moveStart<ce;i>=r.end&&!a?(r.active=!1,r.moveFrom=null,Q(r,1/0,e)):(De(r,i),Q(r,i,e),n=!0),r.thrown&&r.plan&&i>=r.plan.settled&&(t.push(r.thrown),r.thrown=null)}r.running=n,n&&(N=requestAnimationFrame(Oe));for(let e of t)e.settle()},ke=()=>{r.running=!0,N||=requestAnimationFrame(Oe)},Ae=e=>{e.active=!1,e.moveFrom=null,e.start=-1e9,Q(e,1/0,performance.now());let{thrown:t}=e;e.thrown=null,t?.settle()},$={play(e,t,n,r){if(i)return $.clear(e),!1;let a=M.get(e)??ye(e);a.thrown?.settle(),be(a),K(a,t);let o=new Map(a.dice.map(e=>[e.index,{...e.at}]));if(z(a),!a.canvas.width||!a.canvas.height)return $.clear(e),!1;e.setAttribute(`data-live`,`on`),A();let s=performance.now();a.seed=Math.floor(s*7)^a.dice.reduce((e,t)=>e*31+t.value+t.index*7,17)|0;let c=a.radius,l=n===`all`,u=a.dice.map(e=>({value:e.value,hunger:e.kind===`hunger`,slot:e.slot,from:l?void 0:o.get(e.index),fresh:l||n.includes(e.index)}));return a.plan=l?P({dice:u,area:{left:0,top:c*.2,right:a.width,bottom:a.height},origin:{x:a.width*.5,y:a.height+c*2.4},radius:c,seed:a.seed}):F({dice:u,radius:c,seed:a.seed}),a.impacts=I(a.plan),a.wiped={impacts:0,claws:0},Se(a),a.start=s,a.end=a.plan.settled+xe(a),a.thrown=r,a.moveFrom=null,a.active=!0,r.skip=()=>{a.thrown===r&&Ae(a)},Q(a,0,s),ke(),!0},refresh(e,t){let n=M.get(e);if(!n)return!1;if(i)return $.clear(e),!1;be(n);let r=new Map(n.dice.map(e=>[e.index,{...e.at}]));if(t){if(t.length!==n.dice.length||t.some(e=>e.value===null))return $.clear(e),!1;K(n,t)}z(n),t&&Se(n),e.setAttribute(`data-live`,`on`);let a=performance.now();return n.active||(t||(n.moveFrom=r,n.moveStart=a,n.active=!0,n.start=-1e9,n.end=0,ke()),Q(n,1/0,a)),!0},clear(e){let t=M.get(e);e.removeAttribute(`data-live`),t&&(t.thrown?.settle(),t.observer.disconnect(),t.canvas.remove(),M.delete(e))}};return $}export{K as createStage};