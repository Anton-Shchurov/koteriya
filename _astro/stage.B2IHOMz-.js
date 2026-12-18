import{h as e,s as t}from"./settings.wgFmKzk9.js";import{t as n}from"./glass.C5EgdD9U.js";var r=.94,i=Math.cos(Math.PI/5),a=r*(1-i)/(1+i),o=.364,s=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],c=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],l=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],u=e=>{let t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]},d=(e,t)=>{let n=e*Math.PI/5;return[Math.cos(n),t,Math.sin(n)]},f=[1,7,3,9,5],p=e=>e===9?10:9-e;function m(e,t,n,r,i){let a=[r[0]+(t[0]-r[0])*o,r[1]+(t[1]-r[1])*o,r[2]+(t[2]-r[2])*o],d=u(l(s(n,t),s(i,t)));c(d,a)<0&&(d=[-d[0],-d[1],-d[2]]);let f=u(s(t,r)),p=l(f,d),[m,h]=c(s(n,a),p)<0?[n,i]:[i,n];return{value:e,corners:[t,m,r,h],normal:d,center:a,right:p,up:f}}var h=(()=>{let e=[0,r,0],t=[0,-.94,0],n=[];for(let t=0;t<5;t++)n.push(m(f[t],e,d(2*t,a),d(2*t+1,-a),d(2*t+2,a)));for(let e=0;e<5;e++){let r=2*e+6;n.push(m(p(f[e]),t,d(r-1,-a),d(r,a),d(r+1,-a)))}return n})(),g=e=>h.find(t=>t.value===e)??h[0],_=(e,t)=>{let n=s(t,e.center);return[c(n,e.right),c(n,e.up)]},v=(()=>{let e=h[0],[t,n,r]=e.corners,i=_(e,n);return{apex:_(e,t)[1],side:[Math.abs(i[0]),i[1]],far:_(e,r)[1]}})();function y(e,t){let[n,r,i,a]=e,[o,s,c,l]=t;return[a*o+n*l+r*c-i*s,a*s-n*c+r*l+i*o,a*c+n*s-r*o+i*l,a*l-n*o-r*s-i*c]}function b(e,t){let[n,r,i]=u(e),a=Math.sin(t/2);return[n*a,r*a,i*a,Math.cos(t/2)]}function x(e,t){let[n,r,i,a]=e,o=[n,r,i],s=l(o,t),c=[s[0]*2,s[1]*2,s[2]*2],u=l(o,c);return[t[0]+a*c[0]+u[0],t[1]+a*c[1]+u[1],t[2]+a*c[2]+u[2]]}function ee(e,t=new Float32Array(9)){let[n,r,i,a]=e;return t[0]=1-2*(r*r+i*i),t[1]=2*(n*r+i*a),t[2]=2*(n*i-r*a),t[3]=2*(n*r-i*a),t[4]=1-2*(n*n+i*i),t[5]=2*(r*i+n*a),t[6]=2*(n*i+r*a),t[7]=2*(r*i-n*a),t[8]=1-2*(n*n+r*r),t}function S(e,t,n){let[r,i,a]=e,[o,s,c]=t,[l,u,d]=n,f=r+s+d,p;if(f>0){let e=Math.sqrt(f+1)*2;p=[(u-c)/e,(a-l)/e,(o-i)/e,e/4]}else if(r>s&&r>d){let e=Math.sqrt(1+r-s-d)*2;p=[e/4,(i+o)/e,(a+l)/e,(u-c)/e]}else if(s>d){let e=Math.sqrt(1+s-r-d)*2;p=[(i+o)/e,e/4,(c+u)/e,(a-l)/e]}else{let e=Math.sqrt(1+d-r-s)*2;p=[(a+l)/e,(c+u)/e,e/4,(o-i)/e]}let m=Math.hypot(...p);return[p[0]/m,p[1]/m,p[2]/m,p[3]/m]}var C=e=>{let t=g(e);return S(t.right,t.up,t.normal)};function w(){let e=new Float32Array(360),t=new Uint16Array(60);return h.forEach((n,r)=>{n.corners.forEach((t,i)=>{let[a,o]=_(n,t);e.set([...t,...n.normal,a,o,n.value],(r*4+i)*9)});let i=r*4;t.set([i,i+1,i+2,i,i+2,i+3],r*6)}),{vertices:e,indices:t}}var T={fly:250,bounce1:170,bounce2:120,spread:300,step:40,pause:50,gather:250,lift:170,drop:200,rebound:130,wobble:260};function E(e){let t=e|0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var D=(e,t,n)=>e+(t-e)*n,O=(e,t,n)=>({x:D(e.x,t.x,n),y:D(e.y,t.y,n)}),k=e=>Math.min(Math.max(e,0),1),A=e=>e*e*(3-2*e);function j(e,t,n,r){let i=n*1.2,a=t.right-t.left-i*2,o=t.bottom-t.top-i*2,s=n*2.3;if(a<=0||o<=0||(a+s)*(o+s)<e*s*s*1.7)return null;let c=[];for(let l=0;l<e;l++){let e=null,l=-1;for(let n=0;n<40;n++){let n={x:t.left+i+r()*a,y:t.top+i+r()*o},u=c.reduce((e,t)=>Math.min(e,Math.hypot(n.x-t.x,n.y-t.y)),1/0);if(u>l&&(e=n,l=u),u>=s*1.15)break}if(!e||l<n*2.08)return null;c.push(e)}return c}var M=(e,t)=>{let n=e.from??e.slot,r=(t()-.5)*.2;return{value:e.value,hunger:e.hunger,kind:`stay`,marks:[0,0,0,0],points:[n,n,n,n],heights:[0,0,0],axis:[1,0,0],spin:0,wobbleAxis:[1,0,0],yawSpot:r,yaw:r,gatherAt:0,gatherMs:0,slot:e.slot}},N=e=>{let t=e()*Math.PI*2;return[Math.cos(t),Math.sin(t),0]};function P(e,t,n){let r=e.filter(e=>Math.hypot(e.points[3].x-e.slot.x,e.points[3].y-e.slot.y)>.5);if(!r.length)return t;let i=Math.min(12,60/r.length),a=[...r].sort((e,t)=>e.slot.y-t.slot.y||e.slot.x-t.slot.x);return a.forEach((e,r)=>{e.gatherAt=t+r*i,e.gatherMs=n-(a.length-1)*i}),t+n}function F({dice:e,area:t,origin:n,radius:r,seed:i}){let a=E(i),o=e.length,s=o>2?j(o,t,r,a):null,c=e.map((e,t)=>t).sort((t,n)=>e[t].slot.x-e[n].slot.x),l=[];if(s){let e=[...s].sort((e,t)=>e.x-t.x);c.forEach((t,n)=>l[t]=e[n])}let u=e.map((e,t)=>({index:t,key:+!!e.hunger+a()*.99})).sort((e,t)=>e.key-t.key),d=o>1?Math.min(T.step,T.spread/(o-1)):0,f=[];return u.forEach(({index:t},i)=>{let o=e[t],c=l[t]??o.slot,u=i*d,p={x:n.x+(a()-.5)*r*5,y:n.y},m=[u,u+T.fly,u+T.fly+T.bounce1,u+T.fly+T.bounce1+T.bounce2],h=c.x-p.x,g=-(c.y-p.y),_=Math.hypot(h,g)||1,v=N(a),y=[-g/_+v[0]*.55,h/_+v[1]*.55,(a()-.5)*.7],b=(a()-.5)*.2;f[t]={value:o.value,hunger:o.hunger,kind:`throw`,marks:m,points:[p,O(p,c,.62),O(p,c,.88),c],heights:[2+a()*.6,.5+a()*.22,.17+a()*.08],axis:y,spin:(2.1+a()*1.2)*Math.PI*2,wobbleAxis:N(a),yawSpot:s?(a()-.5)*.9:b,yaw:b,gatherAt:0,gatherMs:0,slot:o.slot}}),{dice:f,settled:P(f,Math.max(...f.map(e=>e.marks[3]))+T.pause,T.gather)}}function te({dice:e,radius:t,seed:n}){let r=E(n),i=0,a=e.map(e=>{if(!e.fresh)return M(e,r);let n=e.from??e.slot,a=i++*50,o={x:n.x+(r()-.5)*t*.8,y:n.y+(r()-.5)*t*.5},s=(r()-.5)*.2;return{value:e.value,hunger:e.hunger,kind:`lift`,marks:[a,a+T.lift,a+T.lift+T.drop,a+T.lift+T.drop+T.rebound],points:[n,O(n,o,.5),o,o],heights:[1.5+r()*.4,.26+r()*.1,0],axis:[N(r)[0],N(r)[1],(r()-.5)*.6],spin:(1.6+r()*.9)*Math.PI*2,wobbleAxis:N(r),yawSpot:(r()-.5)*.5,yaw:s,gatherAt:0,gatherMs:0,slot:e.slot}});return{dice:a,settled:P(a,Math.max(0,...a.map(e=>e.marks[3]))+T.pause,T.gather-30)}}function ne(e,t){let{marks:n,points:r,heights:i}=e,a=r[3],o=0,s=0;if(e.kind!==`stay`&&t<n[3]){let c=t<n[1]?0:t<n[2]?1:2,l=k((t-n[c])/(n[c+1]-n[c]));a=O(r[c],r[c+1],l),o=e.kind===`throw`?c===0?i[0]*(1-l**1.3):4*i[c]*l*(1-l):c===0?i[0]*(1-(1-l)**2):c===1?i[0]*(1-l*l):4*i[1]*l*(1-l);let u=k((t-n[0])/(n[3]-n[0]));s=e.spin*(1-u)**2}let c=e.yawSpot;if(e.gatherMs>0&&t>e.gatherAt){let n=A(k((t-e.gatherAt)/e.gatherMs));a=O(r[3],e.slot,n),c=D(e.yawSpot,e.yaw,n)}else e.gatherMs===0&&e.kind===`stay`&&(a=e.slot);let l=y(b([0,0,1],c),C(e.value));s&&(l=y(b(e.axis,s),l));let u=t-n[3];return e.kind!==`stay`&&u>0&&u<T.wobble&&(l=y(b(e.wobbleAxis,.15*Math.exp(-u/70)*Math.sin(u/21)),l)),{x:a.x,y:a.y,z:o,q:l}}function re(e){let t=[];for(let n of e.dice)n.kind===`throw`?t.push({at:n.marks[1],...n.points[1],power:1},{at:n.marks[2],...n.points[2],power:.55},{at:n.marks[3],...n.points[3],power:.3}):n.kind===`lift`&&t.push({at:n.marks[2],...n.points[2],power:.7},{at:n.marks[3],...n.points[3],power:.3});return t.sort((e,t)=>e.at-t.at)}var I=`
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
}`,L=`
uniform vec3 uK1;
uniform vec3 uK2;
float kite(vec2 p) {
  vec2 q = vec2(abs(p.x), p.y);
  return min(dot(uK1.xy, q) + uK1.z, dot(uK2.xy, q) + uK2.z);
}`,R=`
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
}`,ie=`
precision mediump float;
varying vec3 vN;
varying vec2 vLocal;
uniform vec3 uTint;
uniform float uShade;
uniform float uLine;
${L}
${R}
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
}`,ae=`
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
}`,oe=e=>`${e?`#extension GL_OES_standard_derivatives : enable
#define DERIVATIVES
`:``}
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
uniform float uSymbols;
uniform float uOne;
uniform float uTen;
uniform vec3 uOff;
uniform float uLit;
${L}
${R}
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

  // Знак крупнее цифры: грань с ним больше ничем не занята, а мелкие детали знака иначе сливаются
  float size = uDigit * (uSymbols > 0.5 ? 1.14 : 1.0);
  vec2 q = vec2(vLocal.x, -vLocal.y) / (size * 2.0) + 0.5;
  float inside = step(0.0, q.x) * step(q.x, 1.0) * step(0.0, q.y) * step(q.y, 1.0);
  float i = floor(vValue - 0.5);
  // Знаки вместо цифр: грани 2–5 пустые (клетка 16), 6–9 — знак успеха (17), единица и десятка — по кости:
  // единица — пусто или череп (19), десятка — знак десятки (18), десятки Голода (20) или успеха у испытания
  if (uSymbols > 0.5) i = i < 0.5 ? uOne : i < 4.5 ? 16.0 : i < 8.5 ? 17.0 : uTen;
  vec2 cell = vec2(mod(i, 8.0), floor(i / 8.0 + 0.01));
  vec2 at = (cell + q) / vec2(8.0, 4.0);
  vec4 glyph = texture2D(uDigits, at) * inside * facing;
  float m = glyph.r;
  // Знак — неоновая трубка в хрустале. В синем канале таблицы лежит размытая копия рисунка: по ней видна
  // середина штриха (там трубка горит добела) и склон у края (стекло трубки ловит свет окна).
  // Склон переводится в оси экрана, поэтому свет падает слева сверху, как бы кость ни легла.
  vec2 e = vec2(3.0 / 2048.0, 3.0 / 1024.0);
  vec2 gq = vec2(
    texture2D(uDigits, at + vec2(e.x, 0.0)).b - texture2D(uDigits, at - vec2(e.x, 0.0)).b,
    texture2D(uDigits, at + vec2(0.0, e.y)).b - texture2D(uDigits, at - vec2(0.0, e.y)).b
  ) * inside * facing;
#ifdef DERIVATIVES
  vec2 qx = dFdx(q);
  vec2 qy = dFdy(q);
  vec2 slope = vec2(dot(gq, qx), dot(gq, qy)) / max(length(qx), 0.00001);
#else
  vec2 slope = vec2(gq.x, -gq.y);
#endif
  float lf = dot(slope, vec2(-0.64, 0.77)) * 2.6;
  // Тёмная подложка: кайма вплотную к знаку и тень шире — знак читается и на светлой грани
  float plate = max(smoothstep(0.04, 0.42, glyph.b) * 0.9, glyph.g * 0.82) * (1.0 - m);
  col *= 1.0 - plate;
  a = a * (1.0 - plate) + plate;
  float tube = smoothstep(0.5, 0.98, glyph.b);
  // Погасшая трубка — матовое стекло; горящая — добела в середине штриха, цветом по краю
  vec3 off = uOff * (0.62 + 0.3 * tube);
  vec3 on = mix(uInk * 1.15, vec3(1.0), 0.55 + 0.45 * tube);
  vec3 light = mix(off, on, uLit);
  light *= 1.0 - clamp(-lf, 0.0, 1.0) * 0.45;
  light += vec3(1.0) * clamp(lf, 0.0, 1.0) * (0.22 + 0.28 * uLit);
  col = mix(col, light, m);
  a = mix(a, 1.0, m);
  // Ореол: свет знака расходится по грани
  float bloom = glyph.g * (1.0 - m);
  col += uInk * bloom * bloom * 0.9 * uLit;
  gl_FragColor = vec4(min(col, vec3(a)), clamp(a, 0.0, 1.0));
}`,se=`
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
}`,ce=`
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
}`,le=`
attribute vec2 aPos;
attribute vec2 aAcross;
uniform vec2 uView;
varying vec2 vAcross;
void main() {
  vAcross = aAcross;
  gl_Position = vec4(aPos.x / uView.x * 2.0 - 1.0, 1.0 - aPos.y / uView.y * 2.0, 0.0, 1.0);
}`,ue=`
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
}`,de=150,z=512,B=256,V=e=>Math.min(Math.max(e,0),1),H=e=>e*e*(3-2*e),U=(e,t,n)=>e+(t-e)*n,fe=[.06,.08,.11],pe=[.5,.02,.05],W=[.6,.85,1],G=[1,.84,.56],K=[1,.1,.14],me=[.62,.68,.75],he=[1,.35,.44],q=(e,t)=>{let n=e-t*37%4*30;return n<0?0:n<40?.8:n<85?.05:n<120?1:n<170?.15:n<290?1:n<320?.5:1},ge=(()=>{let e=x(C(10),g(10).center);return(t,n)=>({x:e[0]+t,y:-(e[1]+n)})})();function _e(e,t){let n=t[0]-e[0],r=t[1]-e[1],i=Math.hypot(n,r),a=r/i,o=-n/i;return-(a*e[0]+o*e[1])<0&&(a=-a,o=-o),[a,o,-(a*e[0]+o*e[1])]}function J(){let r=document.createElement(`canvas`),i=r.getContext(`webgl`,{alpha:!0,premultipliedAlpha:!0,antialias:!0,depth:!1,stencil:!1});if(!i)return null;let a=!!i.getExtension(`OES_standard_derivatives`),o={frames:0,running:!1};window.__dice=o;let s=!1,c,l,u,d,f,p,m,h,g,_,x=0,S=(e,t,n)=>{let r=i.createProgram();for(let[n,a]of[[i.VERTEX_SHADER,e],[i.FRAGMENT_SHADER,t]]){let e=i.createShader(n);if(i.shaderSource(e,a),i.compileShader(e),!i.getShaderParameter(e,i.COMPILE_STATUS))return i.isContextLost()||console.error(i.getShaderInfoLog(e)),null;i.attachShader(r,e)}if(n.forEach((e,t)=>i.bindAttribLocation(r,t,e)),i.linkProgram(r),!i.getProgramParameter(r,i.LINK_STATUS))return i.isContextLost()||console.error(i.getProgramInfoLog(r)),null;let a=new Map;return{id:r,u(e){return a.has(e)||a.set(e,i.getUniformLocation(r,e)),a.get(e)}}},T=()=>{let e=i.createTexture();return i.bindTexture(i.TEXTURE_2D,e),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,i.LINEAR),e},D=t(document.documentElement),O=`/koteriya`.replace(/\/$/,``),k=new Map,A=()=>{},j=e=>{let t=k.get(e);return t||(t=new Image,t.decoding=`async`,t.onload=()=>A(),t.src=e,k.set(e,t)),t.complete&&t.naturalWidth>0?t:null},M=document.createElement(`canvas`),N=()=>{let t=24.064,n=10.24,r=8192,i=document.createElement(`canvas`);i.width=2048,i.height=1024;let a=i.getContext(`2d`);a.fillStyle=`#000`,a.fillRect(0,0,i.width,i.height),a.font=`800 243.2px "Golos Text Variable", system-ui, sans-serif`,a.textAlign=`center`,a.textBaseline=`alphabetic`,a.globalCompositeOperation=`lighter`;for(let e=1;e<=10;e++){let i=String(e),o=a.measureText(i),s=e===10?.74:1,c=e===10?.84:1,l=(e-1)%8*256+128,u=Math.floor((e-1)/8)*256+128+(o.actualBoundingBoxAscent-o.actualBoundingBoxDescent)/2*s;a.save(),a.translate(l,u),a.scale(s*c,s),a.shadowColor=`#0f0`,a.shadowBlur=t,a.fillStyle=`#0f0`,a.fillText(i,0,0),a.fillText(i,0,0),a.shadowColor=`#00f`,a.shadowBlur=n,a.shadowOffsetX=-8192,a.fillText(i,r/(s*c),0),a.shadowOffsetX=0,a.shadowColor=`transparent`,a.shadowBlur=0,a.fillStyle=`#f00`,a.fillText(i,0,0),a.restore()}if(D!==`digits`){let i=230.4;M.width=M.height=256;let o=M.getContext(`2d`);[`win`,`crit`,`beast`,`messy`].forEach((s,c)=>{let l=j(e(O,D,s));if(!l)return;let u=e=>(o.globalCompositeOperation=`source-over`,o.clearRect(0,0,256,256),o.drawImage(l,25.599999999999994/2,25.599999999999994/2,i,i),o.globalCompositeOperation=`source-in`,o.fillStyle=e,o.fillRect(0,0,256,256),M),d=(c+1)*256;a.save(),a.beginPath(),a.rect(d,512,256,256),a.clip(),a.shadowColor=`#0f0`,a.shadowBlur=t,u(`#0f0`),a.drawImage(M,d,512),a.drawImage(M,d,512),a.shadowColor=`#00f`,a.shadowBlur=n,a.shadowOffsetX=-8192,a.drawImage(M,d+r,512),a.shadowOffsetX=0,a.shadowColor=`transparent`,a.shadowBlur=0,u(`#f00`),a.drawImage(M,d,512),a.restore()})}return i},P=document.createElement(`canvas`);P.width=z,P.height=B;let L=P.getContext(`2d`),R=()=>{let e=E(18),t=L.createLinearGradient(0,0,0,B);t.addColorStop(0,`#0b111b`),t.addColorStop(1,`#141a26`),L.globalAlpha=1,L.fillStyle=t,L.fillRect(0,0,z,B);for(let t=0;t<70;t++){let n=e()*z,r=e()*B,i=5+e()*16,a=L.createRadialGradient(n,r,0,n,r,i);a.addColorStop(0,[`#ffb54a`,`#6fb6dc`,`#d9f1ff`,`#ff2343`][t%4]),a.addColorStop(1,`transparent`),L.globalAlpha=.25+e()*.4,L.fillStyle=a,L.fillRect(n-i,r-i,i*2,i*2)}L.globalAlpha=1},J=`none`,ve=()=>{let e=n()?.snapshot(e=>L.drawImage(e,0,0,z,B))??!1;if(!e){if(J===`lights`)return;R()}J=e?`glass`:`lights`,i.bindTexture(i.TEXTURE_2D,_),i.texImage2D(i.TEXTURE_2D,0,i.RGB,i.RGB,i.UNSIGNED_BYTE,P)},ye=()=>{let e=[S(I,ie,[`aPos`,`aNormal`,`aLocal`,`aValue`]),S(I,ae,[`aPos`,`aNormal`,`aLocal`,`aValue`]),S(I,oe(a),[`aPos`,`aNormal`,`aLocal`,`aValue`]),S(se,ce,[`aPos`,`aUV`,`aColor`,`aKind`]),S(le,ue,[`aPos`,`aAcross`])];if(e.some(e=>!e))return!1;[c,l,u,d,f]=e;let t=w();x=t.indices.length,p=i.createBuffer(),i.bindBuffer(i.ARRAY_BUFFER,p),i.bufferData(i.ARRAY_BUFFER,t.vertices,i.STATIC_DRAW),m=i.createBuffer(),i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,m),i.bufferData(i.ELEMENT_ARRAY_BUFFER,t.indices,i.STATIC_DRAW),h=i.createBuffer(),g=T(),i.texImage2D(i.TEXTURE_2D,0,i.RGB,i.RGB,i.UNSIGNED_BYTE,N()),i.generateMipmap(i.TEXTURE_2D),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR_MIPMAP_LINEAR),_=T(),J=`none`,ve();let n=_e([0,v.apex],v.side),r=_e(v.side,[0,v.far]);for(let e of[c,u])i.useProgram(e.id),i.uniform3fv(e.u(`uK1`),n),i.uniform3fv(e.u(`uK2`),r),i.uniform1i(e.u(`uBg`),0);for(let e of[c,u])i.useProgram(e.id),i.uniform3f(e.u(`uNeon`),1,.2,.36);return i.uniform1i(u.u(`uDigits`),1),i.uniform1f(u.u(`uDigit`),.5),i.frontFace(i.CCW),i.blendFunc(i.ONE,i.ONE_MINUS_SRC_ALPHA),!0};if(!ye())return null;r.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),s=!0}),r.addEventListener(`webglcontextrestored`,()=>{s=!ye()});let be=()=>{if(!s){i.bindTexture(i.TEXTURE_2D,g),i.texImage2D(i.TEXTURE_2D,0,i.RGB,i.RGB,i.UNSIGNED_BYTE,N()),i.generateMipmap(i.TEXTURE_2D);for(let e of Y.values())e.active||Q(e,1/0,performance.now())}};A=be,document.fonts?.load(`800 96px "Golos Text Variable"`).then(be,()=>{}),new MutationObserver(()=>{let e=t(document.documentElement);e!==D&&(D=e,be())}).observe(document.documentElement,{attributes:!0,attributeFilter:[`data-dice`]});let Y=new Map,xe=0,Se=e=>{for(let t=e.parentElement;t&&t!==document.body;t=t.parentElement){let e=getComputedStyle(t);if(e.overflowX!==`visible`||e.overflowY!==`visible`)return t}return null},Ce=e=>{let{box:t,canvas:n}=e,r=e.dice[0]?.el;if(!r)return;n.style.height=`0`;let i=t.getBoundingClientRect(),a=r.offsetWidth||48,o=Se(t),s=o?o.getBoundingClientRect():{left:0,right:document.documentElement.clientWidth,top:-1/0,bottom:1/0},c=t.nextElementSibling instanceof HTMLElement&&t.nextElementSibling.matches(`.g-result`)?t.nextElementSibling:null,l=c?Math.min(c.getBoundingClientRect().bottom-i.bottom,340):a;o&&(l=Math.min(l,o.getBoundingClientRect().top-o.scrollTop+o.scrollHeight-i.bottom));let u={top:Math.round(a),left:Math.round(Math.max(0,Math.min(a*.8,i.left-s.left))),right:Math.round(Math.max(0,Math.min(a*.8,s.right-i.right))),bottom:Math.round(Math.max(l,0))};e.width=Math.round(i.width)+u.left+u.right,e.height=Math.round(i.height)+u.top+u.bottom,e.dpr=Math.min(window.devicePixelRatio||1,2),e.side=a,e.radius=a*.5,Object.assign(n.style,{left:`${-u.left}px`,top:`${-u.top}px`,width:`${e.width}px`,height:`${e.height}px`});let d=Math.round(e.width*e.dpr),f=Math.round(e.height*e.dpr);(n.width!==d||n.height!==f)&&(n.width=d,n.height=f);for(let t of e.dice){let e=t.el.getBoundingClientRect();t.slot={x:e.left+e.width/2-i.left+u.left,y:e.top+e.height/2-i.top+u.top}}},we=(e,t)=>{let n=new Map(e.dice.map(e=>[e.index,e])),r=[...e.box.querySelectorAll(`:scope > .g-die`)];e.dice=t.map((e,t)=>{let i=n.get(e.index);return{...e,value:e.value??10,el:r[t],slot:{x:0,y:0},at:i?.at??{x:0,y:0},yaw:i?.yaw??0}})},Te=e=>{let t=document.createElement(`canvas`);t.className=`g-dice__stage`,t.setAttribute(`aria-hidden`,`true`);let n={box:e,canvas:t,ctx:t.getContext(`2d`),dpr:1,width:0,height:0,side:48,radius:24,dice:[],plan:null,impacts:[],start:0,end:0,thrown:null,seed:1,streams:[],moveFrom:null,moveStart:0,active:!1,wiped:{impacts:0,claws:0},observer:new ResizeObserver(()=>{if(!n.dice.length||!n.canvas.isConnected)return;let{width:e,side:t}=n,r=n.dice.map(e=>({...e.slot}));Ce(n),n.width===e&&n.side===t&&n.dice.every((e,t)=>Math.abs(e.slot.x-r[t].x)+Math.abs(e.slot.y-r[t].y)<.5)||ze(n)})};return n.observer.observe(e),Y.set(e,n),n},Ee=e=>{e.canvas.parentElement!==e.box&&e.box.prepend(e.canvas)},De=e=>e.dice.some(e=>e.cracked)?2300:e.dice.some(e=>e.blackened)?2200:e.dice.some(e=>e.pair!==null)?800:490,Oe=e=>{let t=E(e.seed^20973);e.streams=[];let n=e.radius;for(let r of e.dice){if(!r.cracked)continue;let i=ge(.02,v.far),a=ge(.5,.1),o=[{x:i.x,y:i.y-.04,share:.72+t()*.28,wide:1,delay:120},{x:a.x+.05,y:a.y+.1,share:.3+t()*.3,wide:.72,delay:420}];for(let i of o){let a=r.slot.y+i.y*n;e.streams.push({x:r.slot.x+i.x*n,y:a,length:Math.max(n*.9,Math.min(e.height-6-a,n*7)*i.share),delay:i.delay,wide:i.wide,phase:[t()*6.28,t()*6.28]})}}},ke=e=>{if(!e.dice.filter(e=>e.blackened).length)return[];let t=e.radius,n=e.dice.map(e=>e.slot.x),r=e.dice.map(e=>e.slot.y),i=(Math.min(...n)+Math.max(...n))/2,a=(Math.min(...r)+Math.max(...r))/2,o=Math.min(Math.max(Math.max(...n)-Math.min(...n)+t*3,t*7),e.width-t),s=.42,c={x:Math.cos(s),y:Math.sin(s)},l={x:-c.y,y:c.x},u=E(e.seed^49571);return[-1.5,-.5,.5,1.5].map(e=>{let n=.78+u()*.22,r=(u()-.5)*t*.8,s=[];for(let u=0;u<=26;u++){let d=u/26,f=(d-.5)*o*n+r,p=Math.sin(d*Math.PI)*t*.5,m=e*t*.62+p;s.push({x:i+c.x*f+l.x*m,y:a+c.y*f+l.y*m,w:Math.sin(d*Math.PI)**.6*t*.13})}return s})},X=new Float32Array(4096),Z=0,Ae=e=>{if(Z+e<=X.length)return;let t=new Float32Array(Math.max(X.length*2,Z+e));t.set(X),X=t},je=(e,t,n,r,i,a)=>{Ae(60);for(let[o,s]of[[-1,-1],[1,-1],[-1,1],[-1,1],[1,-1],[1,1]])X.set([e+o*n,t+s*n,o,s,...r,i,a],Z),Z+=10},Me=e=>{if(Z){i.useProgram(d.id),i.uniform2f(d.u(`uView`),e[0],e[1]),i.bindBuffer(i.ARRAY_BUFFER,h),i.bufferData(i.ARRAY_BUFFER,X.subarray(0,Z),i.DYNAMIC_DRAW);for(let[e,t,n]of[[0,2,0],[1,2,8],[2,4,16],[3,2,32]])i.enableVertexAttribArray(e),i.vertexAttribPointer(e,t,i.FLOAT,!1,40,n);i.drawArrays(i.TRIANGLES,0,Z/10),Z=0}},Ne=e=>{Ae((e.length-1)*24);let t=t=>{let n=e[Math.max(t-1,0)],r=e[Math.min(t+1,e.length-1)],i=Math.hypot(r.x-n.x,r.y-n.y)||1;return{x:-(r.y-n.y)/i,y:(r.x-n.x)/i}};for(let n=0;n<e.length-1;n++){let r=e[n],i=e[n+1],a=t(n),o=t(n+1),s=r.fade??1,c=i.fade??1,l=(e,t,n,r)=>[e.x+t.x*e.w*n,e.y+t.y*e.w*n,n,r];X.set([...l(r,a,-1,s),...l(r,a,1,s),...l(i,o,-1,c),...l(i,o,-1,c),...l(r,a,1,s),...l(i,o,1,c)],Z),Z+=24}},Pe=(e,t,n)=>{Z&&=(i.useProgram(f.id),i.uniform2f(f.u(`uView`),e[0],e[1]),i.uniform1f(f.u(`uMode`),t),i.uniform4fv(f.u(`uColor`),n),i.bindBuffer(i.ARRAY_BUFFER,h),i.bufferData(i.ARRAY_BUFFER,X.subarray(0,Z),i.DYNAMIC_DRAW),i.enableVertexAttribArray(0),i.vertexAttribPointer(0,2,i.FLOAT,!1,16,0),i.enableVertexAttribArray(1),i.vertexAttribPointer(1,2,i.FLOAT,!1,16,8),i.disableVertexAttribArray(2),i.disableVertexAttribArray(3),i.drawArrays(i.TRIANGLES,0,Z/4),0)},Fe=new Float32Array(9),Q=(e,t,n)=>{if(s||!e.dice.length||!e.canvas.width)return;let{dpr:a,plan:d}=e,f=e.canvas.width,h=e.canvas.height;(r.width<f||r.height<h)&&(r.width=Math.max(r.width,f),r.height=Math.max(r.height,h));let v=[f,h],S=e.radius*a,w=d?d.settled:0,T=t-w,O=H(V((T+110)/300)),k=e.moveFrom?H(V((n-e.moveStart)/de)):1;i.viewport(0,0,f,h),i.enable(i.SCISSOR_TEST),i.scissor(0,0,f,h),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.enable(i.BLEND),i.disable(i.CULL_FACE);let A=e.dice.map((n,r)=>{let i=n.slot.x,o=n.slot.y,s=0,c,l=d?.dice[r];if(l&&t<w+300){let e=ne(l,t);({x:i,y:o,z:s,q:c}=e)}else{c=y(b([0,0,1],l?.yaw??n.yaw),C(n.value));let t=e.moveFrom?.get(n.index);t&&k<1&&(i=U(t.x,i,k),o=U(t.y,o,k))}return n.el.getAttribute(`aria-pressed`)===`true`&&(s+=.3),n.at={x:i,y:o},l&&(n.yaw=l.yaw),{die:n,x:i*a,y:o*a,z:s,q:c}}),j=e.streams.length?e.streams:null;if(j){for(let t of j){let n=V((T-t.delay)/1700);if(n<=0)continue;let r=t.length*(1-(1-n)**2.4+.03*Math.sin(n*9)*(1-n)),i=e.radius*.14*t.wide,o=Math.max(e.radius*.075*t.wide,1.1),s=[],c=Math.max(Math.ceil(r/5),2);for(let n=0;n<=c;n++){let l=r*n/c,u=Math.sin(l*.021+t.phase[0])*e.radius*.16+Math.sin(l*.055+t.phase[1])*e.radius*.05,d=Math.min(l/(e.radius*.5),1),f=r-l,p=o*(.6+.4*(l/t.length));f<i*3&&(p=U(i,p,H(V((f-i)/(i*2))))),f<i&&(p=i*Math.sqrt(Math.max(1-(1-f/i)**2,.02)));let m=Math.max(1-.6*(l/t.length),V(1-f/(i*4)));s.push({x:(t.x+u*d)*a,y:(t.y+l)*a,w:Math.max(p*a,.8),fade:m})}Ne(s)}Pe(v,0,[.56,.02,.06,.96])}for(let{die:e,x:t,y:n,z:r}of A){je(t+r*S*.22,n+S*.1+r*S*.5,S*(1.22+r*.4),[0,0,0,.5/(1+r)],0,.3);let i=e.state===`success`||e.state===`ten`,a=e.kind===`hunger`&&e.state===`fail`,o=i||a?q(T,e.index):0;if(o>0){let r=e.kind===`hunger`?K:e.pair===null?W:G,i=o*(e.state===`ten`?.5:a?.2:.3);je(t,n,S*2,[r[0]*i,r[1]*i,r[2]*i,i*.5],2,0)}}Me(v),i.activeTexture(i.TEXTURE1),i.bindTexture(i.TEXTURE_2D,g),i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,_),i.bindBuffer(i.ARRAY_BUFFER,p),i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,m);for(let[e,t,n]of[[0,3,0],[1,3,12],[2,2,24],[3,1,32]])i.enableVertexAttribArray(e),i.vertexAttribPointer(e,t,i.FLOAT,!1,36,n);let M=e.canvas.getBoundingClientRect(),N=J===`glass`?document.querySelector(`[data-glass]`)?.getBoundingClientRect():null,P=N?.width?[(M.left-N.left)/N.width,(M.top-N.top)/N.height,1/(a*N.width),1/(a*N.height)]:[.1,.1,.8/f,.8/h],F=[S*P[2]*1.1,S*P[3]*1.1];i.enable(i.CULL_FACE);let te=T>0&&T<1800?.5-.5*Math.cos(T/600*Math.PI*2):0,re=H(V((T-40)/260)),I=H(V(T/380));for(let{die:e,x:t,y:n,z:r,q:a}of[...A].sort((e,t)=>e.z-t.z)){let o=e.kind===`hunger`,s=e.state===`success`||e.state===`ten`,d=e.state===`fail`||e.state===`one`,p=o&&e.state===`fail`,m=1-(d&&!p?.42*O:0),g=s||e.state===`plain`||o&&e.state===`one`?q(T,e.index):0,_=s?g*.3*(e.state===`ten`?e.pair===null?1:1.2:o?1:.75):p?q(T,e.index)*.3*.85:0,v=e.el.getAttribute(`aria-pressed`)===`true`;ee(a,Fe);let y=(e,a)=>{i.useProgram(e.id),i.uniformMatrix3fv(e.u(`uRot`),!1,Fe),i.uniform3f(e.u(`uAt`),t,n,r),i.uniform1f(e.u(`uSize`),S),i.uniform2f(e.u(`uView`),f,h),i.uniform1f(e.u(`uShrink`),a),i.uniform1f(e.u(`uShade`),m)};y(c,1),i.uniform4fv(c.u(`uBgBox`),P),i.uniform1f(c.u(`uHeight`),h),i.uniform2fv(c.u(`uBend`),F),i.uniform3fv(c.u(`uTint`),o?[1,.76,.76]:[.8,.88,.98]),i.uniform1f(c.u(`uLine`),1.4/S),i.cullFace(i.FRONT),i.drawElements(i.TRIANGLES,x,i.UNSIGNED_SHORT,0),y(l,o?.78:.72),i.uniform1f(l.u(`uInner`),o?.78:.72),i.uniform3fv(l.u(`uCore`),o?pe:fe),i.uniform1f(l.u(`uCoreAlpha`),o?.96:.4),i.uniform3fv(l.u(`uGlow`),o?K:e.pair===null?W:G),i.uniform1f(l.u(`uGlowAmt`),_),i.uniform1f(l.u(`uBlack`),e.blackened?I:0),i.uniform1f(l.u(`uPulse`),e.blackened?te:0),i.cullFace(i.BACK),i.drawElements(i.TRIANGLES,x,i.UNSIGNED_SHORT,0),y(u,1),i.uniform4fv(u.u(`uBgBox`),P),i.uniform1f(u.u(`uHeight`),h),i.uniform2fv(u.u(`uBend`),F),i.uniform3fv(u.u(`uInk`),o?K:e.pair===null?W:G),i.uniform3fv(u.u(`uOff`),o?he:me),i.uniform1f(u.u(`uLit`),g),i.uniform1f(u.u(`uSymbols`),+(D!==`digits`&&e.state!==`plain`)),i.uniform1f(u.u(`uOne`),o&&!e.check?19:16),i.uniform1f(u.u(`uTen`),e.check?17:o?20:18),i.uniform3fv(u.u(`uSheen`),v?[1.5,1.6,1.7]:o?[1,.72,.74]:[.75,.88,1]),i.uniform1f(u.u(`uLine`),1.3/S),i.uniform1f(u.u(`uCrack`),e.cracked?re:0),i.drawElements(i.TRIANGLES,x,i.UNSIGNED_SHORT,0)}i.disable(i.CULL_FACE);for(let e of[2,3])i.disableVertexAttribArray(e);if(d&&Number.isFinite(t)){for(let n of e.impacts){let e=(t-n.at)/260;if(e<=0||e>=1)continue;let r=n.power*(1-e)**2*.32;je(n.x*a,n.y*a,S*(1+e*.9),[.75*r,.88*r,r,r*.6],1,.82)}Me(v)}if(T>0){let n=V(1-T/560),r=Number.isFinite(t)?Math.floor(t/55):0;for(let{die:t}of A){if(t.pair===null||t.index>t.pair)continue;let i=e.dice.find(e=>e.index===t.pair);if(!i)continue;let o=E(e.seed^t.index*977^(n>0?r*131:0)),s=t.at,c=i.at,l=Math.hypot(c.x-s.x,c.y-s.y)||1,u={x:(c.x-s.x)/l,y:(c.y-s.y)/l},d=e.radius*.5,f=l-d*2,p=[];for(let t=0;t<=9;t++){let r=t/9,i=(o()-.5)*e.radius*(.26+n*.3)*Math.sin(r*Math.PI);p.push({x:(s.x+u.x*(d+f*r)-u.y*i)*a,y:(s.y+u.y*(d+f*r)+u.x*i)*a,w:e.radius*(.16+n*.16)*a,fade:Math.sin(r*Math.PI)**.5})}Ne(p)}Pe(v,1,[1,.86,.6,.7+n*.3]);let i=V((T-120)/300),o=V(1-(T-300)/700);if(i>0&&o>0){for(let t of ke(e)){let e=t.slice(0,Math.max(Math.ceil(t.length*i),2));Ne(e.map((t,n)=>({x:t.x*a,y:t.y*a,w:Math.max(t.w*a*1.6,1),fade:(.35+.65*(n/e.length))*o})))}Pe(v,1,[1,.25,.3,.9])}}i.disable(i.SCISSOR_TEST),e.ctx.clearRect(0,0,f,h),e.ctx.drawImage(r,0,r.height-h,f,h,0,0,f,h),o.frames++},Ie=(e,t)=>{let r=n();if(!r||!e.plan)return;let i=e.canvas.getBoundingClientRect(),a=[];for(;e.wiped.impacts<e.impacts.length&&e.impacts[e.wiped.impacts].at<=t;){let t=e.impacts[e.wiped.impacts++];a.push(i.left+t.x,i.top+t.y,e.radius*(.45+t.power*.3))}for(let[n,r]of e.plan.dice.entries())if(r.gatherMs>0&&t>r.gatherAt&&t<r.gatherAt+r.gatherMs+40){let t=e.dice[n];a.push(i.left+t.at.x,i.top+t.at.y,e.radius*.6)}let o=V((t-e.plan.settled-120)/300);if(o>0){let t=ke(e),n=Math.ceil((t[0]?.length??0)*o);for(let r=e.wiped.claws;r<n;r++)for(let e of t){let t=e[r];t.w>.5&&a.push(i.left+t.x,i.top+t.y,Math.max(t.w*1.5,3))}e.wiped.claws=Math.max(e.wiped.claws,n)}a.length&&r.wipe(a)},Le=e=>{xe=0;let t=[],n=!1;for(let r of Y.values()){if(!r.active)continue;let i=e-r.start,a=r.moveFrom!==null&&e-r.moveStart<de;i>=r.end&&!a?(r.active=!1,r.moveFrom=null,Q(r,1/0,e)):(Ie(r,i),Q(r,i,e),n=!0),r.thrown&&r.plan&&i>=r.plan.settled&&(t.push(r.thrown),r.thrown=null)}o.running=n,n&&(xe=requestAnimationFrame(Le));for(let e of t)e.settle()},Re=()=>{o.running=!0,xe||=requestAnimationFrame(Le)},ze=e=>{e.active=!1,e.moveFrom=null,e.start=-1e9,Q(e,1/0,performance.now());let{thrown:t}=e;e.thrown=null,t?.settle()},$={play(e,t,n,r){if(s)return $.clear(e),!1;let i=Y.get(e)??Te(e);i.thrown?.settle(),Ee(i),we(i,t);let a=new Map(i.dice.map(e=>[e.index,{...e.at}]));if(Ce(i),!i.canvas.width||!i.canvas.height)return $.clear(e),!1;e.setAttribute(`data-live`,`on`),ve();let o=performance.now();i.seed=Math.floor(o*7)^i.dice.reduce((e,t)=>e*31+t.value+t.index*7,17)|0;let c=i.radius,l=n===`all`,u=i.dice.map(e=>({value:e.value,hunger:e.kind===`hunger`,slot:e.slot,from:l?void 0:a.get(e.index),fresh:l||n.includes(e.index)}));return i.plan=l?F({dice:u,area:{left:0,top:c*.2,right:i.width,bottom:i.height},origin:{x:i.width*.5,y:i.height+c*2.4},radius:c,seed:i.seed}):te({dice:u,radius:c,seed:i.seed}),i.impacts=re(i.plan),i.wiped={impacts:0,claws:0},Oe(i),i.start=o,i.end=i.plan.settled+De(i),i.thrown=r,i.moveFrom=null,i.active=!0,r.skip=()=>{i.thrown===r&&ze(i)},Q(i,0,o),Re(),!0},refresh(e,t){let n=Y.get(e);if(!n)return!1;if(s)return $.clear(e),!1;Ee(n);let r=new Map(n.dice.map(e=>[e.index,{...e.at}]));if(t){if(t.length!==n.dice.length||t.some(e=>e.value===null))return $.clear(e),!1;we(n,t)}Ce(n),t&&Oe(n),e.setAttribute(`data-live`,`on`);let i=performance.now();return n.active||(t||(n.moveFrom=r,n.moveStart=i,n.active=!0,n.start=-1e9,n.end=0,Re()),Q(n,1/0,i)),!0},clear(e){let t=Y.get(e);e.removeAttribute(`data-live`),t&&(t.thrown?.settle(),t.observer.disconnect(),t.canvas.remove(),Y.delete(e))}};return $}export{J as createStage};