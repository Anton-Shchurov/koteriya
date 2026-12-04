var e=1.24,t=[-1,-1,1,-1,-1,1,-1,1,1,-1,1,1];function n(e,n,r,i,a,o,s,c,l=0){let u=Math.min(l/12,1);for(let l=0;l<12;l+=2){let d=t[l],f=t[l+1];e[n++]=r+d*a,e[n++]=i+f*o,e[n++]=d,e[n++]=f,e[n++]=s,e[n++]=c,e[n++]=u}return n}var r=1167360,i=(e,t,n)=>Math.min(Math.max(e,t),n),a=e=>90+e*e*5.5,o=class{width;height;limits;random;drops=[];stamps=[];counts=[0,0,0];toStatic=0;toRunner=0;target={statics:0,runners:0,trails:0};scale=1;constructor(e,t,n,r=Math.random){this.width=e,this.height=t,this.limits=n,this.random=r,this.retarget(),this.fill()}setLimits(e){this.limits=e,this.retarget()}resize(e,t){let n=this.width<=0||this.height<=0;this.width=e,this.height=t,this.retarget();for(let n of this.drops)(n.x>e+n.r||n.y>t+n.r)&&(n.dead=!0);this.sweep(),n&&this.fill()}retarget(){let e=this.width*this.height/r;this.scale=this.width<720?.85:1,this.target={statics:Math.round(this.limits.statics*i(e,.2,1.5)),runners:Math.round(this.limits.runners*i(this.width/1536,.3,1.3)),trails:Math.round(this.limits.trails*i(e,.3,1.5))}}fill(){if(!(this.width<=0||this.height<=0)){for(let e=0;e<this.target.statics;e++){let e=this.addStatic();e.age=this.random()*e.life*.9}for(let e=0;e<this.target.runners*.45;e++)this.addRunner()}}add(e,t,n,r,i){let a={kind:e,x:t,y:n,r,vx:0,vy:0,age:0,life:i,hold:0,drift:0,turn:0,gap:0,mark:0,dead:!1};return this.drops.push(a),this.counts[e]++,a}addStatic(){let e=this.random(),t=(1.1+4.6*e*e*e)*this.scale;return this.add(0,this.random()*this.width,this.random()*this.height,t,14+this.random()*40)}addRunner(){let e=(5.2+this.random()*4.2)*this.scale,t=this.height*(this.random()*this.random()*1.05-.05),n=this.add(1,this.random()*this.width,t,e,1/0);return n.hold=.4+this.random()*5.5,n}kill(e){e.dead||(e.dead=!0,this.counts[e.kind]--)}sweep(){let e=0;for(let t of this.drops)t.dead||(this.drops[e++]=t);this.drops.length=e,this.counts[0]=this.counts[1]=this.counts[2]=0;for(let e of this.drops)this.counts[e.kind]++}step(e){if(e<=0||this.width<=0||this.height<=0)return;let{target:t}=this;for(this.toStatic+=e*t.statics/30;this.toStatic>=1;)this.toStatic--,this.counts[0]<t.statics&&this.addStatic();for(this.toRunner+=e*t.runners/11;this.toRunner>=1;)this.toRunner--,this.counts[1]<t.runners&&this.addRunner();let n=this.drops.length;for(let t=0;t<n;t++){let n=this.drops[t];n.dead||(n.age+=e,n.kind===1?this.run(n,e):n.age>=n.life&&this.kill(n))}for(let e=0;e<n;e++){let t=this.drops[e];if(!(t.dead||t.kind!==1))for(let e=0;e<n;e++){let n=this.drops[e];if(n.dead||n===t||n.kind===2)continue;let r=n.x-t.x,i=n.y-t.y,a=t.r+n.r*.6;r*r+i*i>a*a||n.kind===1&&n.y>t.y||(t.r=Math.min(Math.sqrt(t.r*t.r+n.r*n.r*.9),13*this.scale),n.kind===1&&(t.vy=Math.max(t.vy,n.vy)),t.hold*=.55,this.kill(n))}}this.sweep()}run(e,t){let{random:n}=this,r=a(e.r);if(e.hold>0)e.hold-=t,e.vy*=Math.exp(-t*16),e.hold<=0&&(e.vy=Math.max(e.vy,r*.22));else{e.vy+=(r-e.vy)*(1-Math.exp(-t*2.4));let i=1.7/(1+e.r/5*(e.r/5));n()<t*i&&(e.hold=.2+n()*n()*2.8)}e.turn-=t,e.turn<=0&&(e.turn=.08+n()*.45,e.drift=(n()*2-1)*.5),e.vx+=(e.drift*e.vy-e.vx)*(1-Math.exp(-t*9));let i=e.vy*t;if(e.x+=e.vx*t,e.y+=i,i>.01){for(e.gap-=i;e.gap<=0;)this.trail(e),e.gap+=Math.max(e.r*(.35+n()*n()*1.5),1.5);for(e.mark-=i;e.mark<=0;)this.stamps.push({x:e.x+(n()-.5)*e.r*.5,y:e.y-e.r*.4,r:e.r*(.75+n()*.75)}),e.mark+=Math.max(e.r*.55,3);e.r-=i*.0042}e.y-e.r*2>this.height?this.kill(e):e.r<3*this.scale&&(this.counts[1]--,this.counts[0]++,e.kind=0,e.vx=e.vy=0,e.life=e.age+6+n()*14)}trail(e){let{random:t}=this,n=t()<.11;if(!n&&this.counts[2]>=this.target.trails)return;let r=t(),i=e.r*(n?.34+r*.2:.13+r*r*.32),a=n?3.5+t()*5:.45+t()*1.7;this.add(2,e.x+(t()-.5)*e.r*.5,e.y-e.r*(.85+t()*.4),i,a)}settle(){for(let e of this.drops)e.kind===2&&e.life<3&&this.kill(e),e.vx=e.vy=0;this.sweep()}get floats(){return this.drops.length*42}write(t,r){for(let i of this.drops){if(i.dead)continue;let a=i.r,o=i.r,s=0,c=1;if(i.kind===1){let e=Math.min(i.vy/700,.5);a=i.r*(1-e*.18),o=i.r*(1+e),s=.1+Math.min(i.vy/350,1)*.42}else{let e=1-i.age/i.life;i.kind===2?a=o=i.r*Math.sqrt(Math.max(e,0)):(c=Math.min(i.age/.3,1),a=o=i.r*Math.min(1,e*i.life/2.5))}a<=.05||(r=n(t,r,i.x,i.y,a*e,o*e,s,c,a))}return r}};function s(e){let t=e|0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var c=`
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = aPos * .5 + .5;
  gl_Position = vec4(aPos, 0., 1.);
}`,l=`
precision highp float;
varying vec2 vUv;
uniform float uAspect;
uniform float uTime;
uniform float uScroll;
uniform float uBlur;

// Хеш на целых числах: с fract(sin()) соседние клетки на части видеокарт не сходятся, и огни режет по швам
float perm(float x) { return mod((34. * x + 1.) * x, 289.); }
float rnd(vec2 p) {
  p = mod(p, 289.);
  return perm(perm(perm(p.x) + p.y) + 17.) / 289.;
}

// Цвета вывесок и фонарей
vec3 neon(float h) {
  vec3 c = vec3(1., .1, .2);
  c = mix(c, vec3(1., .22, .72), step(.24, h));
  c = mix(c, vec3(.16, .82, 1.), step(.44, h));
  c = mix(c, vec3(1., .62, .2), step(.62, h));
  c = mix(c, vec3(.78, .86, 1.), step(.84, h));
  return c;
}

vec3 light(vec2 f, vec2 o, vec2 cid, float blur, float density) {
  float h = rnd(cid);
  if (h > density) return vec3(0.);
  float g = rnd(cid.yx + vec2(101., 37.));
  vec2 c = o + .5 + (vec2(fract(g * 7.31), fract(h * 23.17 + g * 3.1)) - .5) * .8;
  float d = length(f - c);
  float r = mix(.03, .46, blur) * (.55 + .9 * fract(g * 3.73 + h));
  float disc = smoothstep(r, r * mix(.35, .86, blur), d);
  float rim = smoothstep(r * .7, r * .98, d) * disc;
  float tw = .78 + .22 * sin(uTime * (.6 + 2.4 * h) + h * 60.);
  return neon(g) * (disc + rim * .5 * blur) * tw;
}

// Четыре ближайшие клетки: хватает, пока диск не шире 0,6 клетки
vec3 lights(vec2 p, float scale, float blur, vec2 seed, float density) {
  p *= scale;
  vec2 id = floor(p), f = fract(p);
  vec2 side = step(.5, f) - 1.;
  vec3 acc = vec3(0.);
  for (int j = 0; j <= 1; j++) {
    for (int i = 0; i <= 1; i++) {
      vec2 o = side + vec2(float(i), float(j));
      acc += light(f, o, id + o + seed, blur, density);
    }
  }
  return acc * mix(2.6, .2, sqrt(blur));
}

#ifdef WIDE
vec3 lightsWide(vec2 p, float scale, float blur, vec2 seed, float density) {
  p *= scale;
  vec2 id = floor(p), f = fract(p);
  vec3 acc = vec3(0.);
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 o = vec2(float(i), float(j));
      acc += light(f, o, id + o + seed, blur, density);
    }
  }
  return acc * mix(2.6, .2, sqrt(blur));
}
#else
#define lightsWide lights
#endif

void main() {
  vec2 uv = vUv;
  float blur = uBlur;
  vec2 p = vec2(uv.x * uAspect, uv.y + uScroll * .05);

  vec3 col = mix(vec3(.006, .008, .02), vec3(.03, .014, .04), smoothstep(0., .8, uv.y));
  col += vec3(.55, .1, .2) * exp(-pow((uv.y - .36) * 3., 2.)) * .12;

  float band = smoothstep(.04, .3, uv.y) * smoothstep(1.05, .5, uv.y);
  col += lightsWide(p + vec2(uTime * .003, 0.), 4.2, blur, vec2(3., 71.), .56) * band * .55;
  col += lights(p + vec2(-uTime * .005, .21), 8., blur * .8, vec2(131., 17.), .52) * band * .4;
  col += lights(p + vec2(0., .4), 15., blur * .55, vec2(211., 157.), .4) * band * .26;

  gl_FragColor = vec4(sqrt(clamp(col * .5, 0., 1.)), 1.);
}`,u=`
precision highp float;
varying vec2 vUv;
uniform sampler2D uFrom;
uniform sampler2D uTo;
uniform float uMix;
uniform vec2 uShift;
uniform float uAspect;
uniform float uTime;
uniform float uScroll;
uniform float uFigure;
uniform float uBlur;

vec3 read(vec4 c) { return c.rgb * c.rgb * 2.; }

void main() {
  vec2 uv = vUv;
  float blur = uBlur;
  float asp = uAspect;
  vec2 p = vec2(uv.x * asp, uv.y + uScroll * .05);

  vec3 col = mix(read(texture2D(uFrom, uv + vec2(0., uShift.x))), read(texture2D(uTo, uv + vec2(0., uShift.y))), uMix);

  // Машины: фары в одну сторону, стоп-сигналы в другую
  for (int k = 0; k < 3; k++) {
    float fk = float(k);
    float dir = mod(fk, 2.) * 2. - 1.;
    float x = fract(uTime * (.035 + .02 * fk) * dir + fk * .37) * (asp + .8) - .4;
    vec2 c = vec2(x, .2 + .035 * fk);
    float r = mix(.012, .09, blur);
    vec3 lc = dir > 0. ? vec3(1., .95, .8) : vec3(1., .08, .1);
    float e = mix(2.4, .35, blur);
    col += lc * e * (smoothstep(r, r * .5, length(p - c)) + smoothstep(r, r * .5, length(p - c - vec2(.05, 0.))));
  }

  // Красная вывеска справа вверху
  vec2 sp = p - vec2(asp * .8, .7);
  col += vec3(1., .06, .14) * exp(-dot(sp, sp) * mix(60., 7., blur)) * (.85 + .15 * sin(uTime * 2.3)) * mix(1.6, .55, blur);

  // Тот, кто стоит снаружи. Виден только как тёмное пятно не в фокусе.
  vec2 fp = p - vec2(asp * .68, 0.);
  float seg = clamp(fp.y, -.2, .33);
  float body = length(vec2(fp.x, fp.y - seg)) - .075;
  float head = length(fp - vec2(0., .45)) - .043;
  float sd = min(body, head);
  float soft = mix(.035, .09, blur);
  col *= 1. - uFigure * smoothstep(soft, -soft, sd) * .96;

  gl_FragColor = vec4(sqrt(clamp(col * .5, 0., 1.)), 1.);
}`,d=`
attribute vec2 aAt;
attribute vec2 aQ;
attribute vec3 aShape;
uniform vec2 uView;
uniform vec2 uShift;
varying vec2 vQ;
varying vec3 vShape;
void main() {
  vQ = aQ;
  vShape = aShape;
  vec2 p = (aAt + uShift) / uView;
  gl_Position = vec4(p.x * 2. - 1., 1. - p.y * 2., 0., 1.);
}`,f=`
precision mediump float;
varying vec2 vQ;
varying vec3 vShape;
void main() {
  vec2 q = vQ;
  q.x *= 1. + vShape.x * max(-q.y, 0.) * 1.7;
  float r2 = dot(q, q);
  float a = smoothstep(1., .32, r2) * vShape.y;
  gl_FragColor = vec4(q * .5 + .5, vShape.z, a);
}`,p=`
precision mediump float;
varying vec2 vQ;
varying vec3 vShape;
void main() {
  gl_FragColor = vec4(smoothstep(1., .1, dot(vQ, vQ)) * vShape.y);
}`,m=`
precision mediump float;
uniform vec4 uColor;
void main() {
  gl_FragColor = uColor;
}`,h=`
precision highp float;
varying vec2 vUv;
uniform sampler2D uFar;
uniform sampler2D uNear;
uniform sampler2D uWater;
uniform sampler2D uFog;
uniform sampler2D uText;
uniform sampler2D uNoise;
uniform vec2 uView;
uniform vec4 uTextBox;
uniform float uReveal;
uniform float uLens;
uniform float uTime;
uniform float uGrain;
uniform float uBlood;
uniform float uFlare;
uniform float uDim;
#ifdef SIGNS
// Знаки лежат в одной текстуре клетками 4 × 3. uSignBox: левый верхний угол клетки на экране, 1 / сторона,
// полуширина кромки. uSignArg: докуда дошло проявление, сила знака, резкость фронта, тёплый отсвет.
// uSignMore: угол клетки в текстуре и «дыхание» — насколько туман вокруг знака гуще.
// uSignFx — след движения, протёртый в тумане: вид (1 — росчерк, 2 — круг от удара, 3 — когти), докуда он
// дошёл (место вдоль пути или радиус круга, в долях клетки от её середины) и сила. След считается в клетке знака, а не лежит в маске тумана:
// он прокручивается вместе со страницей и не остаётся на экране, когда знак уехал.
uniform sampler2D uSigns;
uniform vec4 uSignBox[4];
uniform vec4 uSignArg[4];
uniform vec4 uSignMore[4];
uniform vec4 uSignFx[4];
#endif

vec3 city(vec4 c) { return c.rgb * c.rgb * 2.; }
// Зерно по точкам экрана. Без sin(): на больших координатах он теряет точность, и зерно ложится косой штриховкой
float grain(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * .1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

void main() {
  vec2 uv = vUv;
  vec2 px = vec2(uv.x, 1. - uv.y) * uView;
  float mist = texture2D(uNoise, px / 300. + .31).a;

  vec4 w = texture2D(uWater, uv);
  vec4 f = texture2D(uFog, uv);

  // Надпись пальцем проявляется слева направо. Её текстуру читаем только там, где она лежит
  float ink = 0.;
  float halo = 0.;
  vec2 tuv = (px - uTextBox.xy) * uTextBox.zw;
  if (tuv.x > 0. && tuv.x < 1. && tuv.y > 0. && tuv.y < 1.) {
    vec4 t = texture2D(uText, tuv);
    float shown = clamp((uReveal * 1.1 - t.g) * 10., 0., 1.);
    ink = t.r * shown;
    halo = t.b * shown;
  }
  float written = smoothstep(.34, .6, ink);
#ifdef SIGNS
  float warm = 0.;
  float breath = 0.;
  float mark = 0.;
  for (int i = 0; i < 4; i++) {
    vec4 box = uSignBox[i];
    vec2 s = (px - box.xy) * box.z;
    if (s.x > 0. && s.x < 1. && s.y > 0. && s.y < 1.) {
      vec4 arg = uSignArg[i];
      vec4 more = uSignMore[i];
      vec4 t = texture2D(uSigns, more.xy + s * vec2(.25, .333333));
      float shown = clamp((arg.x - t.g) * arg.z, 0., 1.);
      written = max(written, smoothstep(.47 - box.w, .47 + box.w, t.r * shown) * arg.y);
      float glow = t.b * shown * arg.y;
      halo = max(halo, glow);
      warm = max(warm, glow * arg.w);
      vec2 c = s * 2. - 1.;
      float round = max(1. - dot(c, c), 0.);
      breath = max(breath, more.z * round * round);
      vec4 fx = uSignFx[i];
      if (fx.z > 0.) {
        vec2 e = s - .5;
        float m;
        if (fx.x < 1.5) {
          // Росчерк: широкая полоса протёртого тумана наискось через знак, сверху справа вниз налево
          float along = dot(e, vec2(-.39, .92));
          float across = dot(e, vec2(.92, .39));
          m = (1. - smoothstep(.1, .25, abs(across))) * (1. - smoothstep(fx.y - .12, fx.y, along));
        } else if (fx.x < 2.5) {
          // Удар: туман слетает со стекла кругом от середины знака
          m = 1. - smoothstep(fx.y - .1, fx.y, length(e));
        } else {
          // Четыре борозды от когтей, слегка выгнутые
          float along = dot(e, vec2(-.5, .866));
          float across = dot(e, vec2(.866, .5)) - .035 * cos(along * 3.);
          float line = abs(fract(across / .12) - .5) * .12;
          m = (1. - smoothstep(.012, .03, line)) * step(abs(across), .24) * (1. - smoothstep(fx.y - .08, fx.y, along)) * (1. - smoothstep(.36, .6, abs(along)));
        }
        // К краю клетки след сходит на нет, и обрыва не видно
        mark = max(mark, m * fx.z * (1. - smoothstep(.4, .5, max(abs(e.x), abs(e.y)))));
      }
    }
  }
#endif

  // След руки — с чётким краем; след капли зарастает мягко, весь разом, а не сужается в волосок
  float rub = f.r * (.84 + .32 * mist);
  float wiped = max(smoothstep(.12, .55, rub), smoothstep(.03, .8, f.g) * .92);
#ifdef SIGNS
  wiped = max(wiped, mark * (.86 + .28 * mist));
#endif

  float drop = smoothstep(.42, .6, w.a);
  float big = w.b;
  vec2 q = (w.rg - .50196) * 2. / max(w.a, .35) * 1.2;
  float qq = min(dot(q, q), 1.4);

  // Капля — линза: картинка в ней перевёрнута и сжата, к краю сильнее
  vec2 bend = q * (.3 + .7 * qq) * uLens * drop;
  vec3 near = city(texture2D(uNear, uv - vec2(bend.x, -bend.y) / uView));
  vec3 far = city(texture2D(uFar, uv));

  vec3 misted = (far * .72 + vec3(.085, .1, .128)) * (1. + (mist - .5) * .14 * uGrain);
#ifdef SIGNS
  // На стекло дохнули: туман у знака гуще и светлее
  misted += vec3(.17, .185, .21) * breath * (.8 + .4 * mist);
#endif
  // Протёртое стекло: тот же город, но без молочной дымки — огни ярче и с чёткими краями
  vec3 col = mix(misted, near * .95 + far * .42, wiped);
  // Буквы темнее следа руки, а стекло вокруг них светлее: надпись читается поверх любых огней
  col += vec3(.8, .87, .97) * smoothstep(.1, 1., halo) * .22 * (1. - written);
#ifdef SIGNS
  col += vec3(1., .56, .2) * warm * .34 * (1. - written * .55);
#endif
  col = mix(col, near * .6 + far * .08, written);
  // Капля собирает свет города: в ней и резкие огни, и размытое зарево
  col = mix(col, near * .95 + far * .5 + vec3(.026, .03, .04), drop);

  // Кромка там, где стекло протёрто рукой: вода собирается у края
  float lip = smoothstep(.1, .36, rub) * (1. - smoothstep(.36, .72, rub)) * .085;
  col += vec3(.75, .84, .96) * lip * (1. - drop);

  // Объём капли: тонкая тёмная кромка (сверху гуще), светлый серп снизу, блик
  float edge = drop * (1. - smoothstep(.6, .92, w.a));
  float up = clamp(.5 - q.y * .7, 0., 1.);
  col *= 1. - edge * mix(.06, .5, big) * mix(.4, 1., up);
  float low = smoothstep(.1, .9, q.y) * smoothstep(.25, .8, qq);
  col += (far * 1.5 + vec3(.1, .12, .15)) * low * drop * .5;
  float spot = max(1. - length(q - vec2(-.34, -.42)) * 2.7, 0.);
  col += vec3(.9, .95, 1.) * spot * spot * drop * .5;

  // Настроение сцены
  col = mix(col, col * vec3(1.3, .32, .36) + vec3(.07, 0., .005), uBlood);
  col += vec3(1., .58, .18) * uFlare * .1 * (1. - uv.y * .5);
  // Приглушение сильнее всего гасит самые яркие огни — фары, вспышку после броска, красное зарево, —
  // а тёмное стекло трогает мало. Подложки под текстом нет (с 04.12.2026), и строка над фарой должна
  // читаться, а окно — оставаться живым. При uDim = 0 (первый экран главной) сцена не меняется
  float peak = max(col.r, max(col.g, col.b));
  col *= (1. - uDim * .45) / (1. + peak * uDim * 1.6);

  // Виньетка и зерно
  vec2 c = uv - .5;
  col *= 1. - dot(c, c) * 1.15;
  col += (grain(gl_FragCoord.xy + mod(floor(uTime * 60.), 61.) * vec2(13., 7.)) - .5) * .04 * uGrain;

  // Лёгкая гамма: дешевле pow(col, .9) и почти не отличается
  col = max(col, 0.);
  gl_FragColor = vec4(mix(col, sqrt(col), .17), 1.);
}`;function g(e,t,n,r,i,a){let o=(r,i)=>r>=0&&i>=0&&r<t&&i<n&&e[i*t+r]>=128,s=Math.min(Math.max(i/150,.7),1.25),c=[];for(let e=0;e<n;e++)for(let n=0;n<t;n++){if(!o(n,e))continue;let t=(o(n-1,e)?0:-1)+ +!o(n+1,e),r=(o(n,e-1)?0:-1)+ +!o(n,e+1);(t||r||!o(n-1,e)||!o(n,e-1))&&c.push(n,e,t,r)}let l=c.length/4,u=Array.from({length:l},(e,t)=>t);for(let e=l-1;e>0;e--){let t=Math.floor(a()*(e+1));[u[e],u[t]]=[u[t],u[e]]}let d=[],f=Math.max(i*.05,5)/r,p=new Set,m=Math.ceil(t/f)+1;for(let e of u){let t=c[e*4],n=c[e*4+1],i=c[e*4+2],o=c[e*4+3],l=Math.floor(n/f)*m+Math.floor(t/f);if(p.has(l))continue;p.add(l);let u=o>0;if(a()>(u?.85:.5))continue;let h=a(),g=(.8+1.9*h*h)*s*(u?1.25:1),_=Math.hypot(i,o)||1;d.push({x:t*r+i/_*g*.5,y:n*r+o/_*g*.5,r:g})}let h=[],g=Math.max(Math.round(i*.035/r),1),_=i*.32,v=Math.min(Math.max(Math.round(t*r/i*1.5),2),9);for(let e of u){if(h.length>=v)break;let t=c[e*4],n=c[e*4+1];if(c[e*4+3]<=0)continue;let l=!0;for(let e=-g;e<=g&&l;e++)l=!o(t+e,n+2)&&!o(t+e,n+1+g);if(!l)continue;let u=t*r,d=n*r;h.some(e=>Math.abs(e.x-u)<_)||h.push({x:u,y:d,r:(2.5+a()*1.7)*s,length:i*(.3+a()*.85),delay:1.5+a()*9,speed:26+a()*46})}return{beads:d,drips:h}}function _(e,t,n){let r=[],i=document.createRange(),a=document.createElement(`canvas`).getContext(`2d`);if(!a)return null;for(let t of e){let e=getComputedStyle(t),n=parseFloat(e.fontSize),o=`${e.fontStyle} ${e.fontWeight} ${n}px ${e.fontFamily}`;a.font=o;let s=a.measureText(`Щ`).fontBoundingBoxAscent||n*.8,c=document.createTreeWalker(t,NodeFilter.SHOW_TEXT);for(let t=c.nextNode();t;t=c.nextNode())for(let a of(t.nodeValue??``).matchAll(/\S+/g)){i.setStart(t,a.index),i.setEnd(t,a.index+a[0].length);let c=i.getBoundingClientRect();c.width&&r.push({text:a[0],x:c.left+window.scrollX,top:c.top+window.scrollY,width:c.width,height:c.height,baseline:c.top+window.scrollY+s,font:o,size:n,spacing:e.letterSpacing})}}if(!r.length)return null;let o=Math.max(...r.map(e=>e.size)),c=o*.3,l=Math.floor(Math.min(...r.map(e=>e.x))-c),u=Math.floor(Math.min(...r.map(e=>e.top))-c),d=Math.ceil(Math.max(...r.map(e=>e.x+e.width))+c),f=Math.ceil(Math.max(...r.map(e=>e.top+e.height))+c),p=d-l,m=f-u,h=Math.min(t,2048/p,2048/m),_=JSON.stringify([r.map(e=>[e.text,Math.round(e.x),Math.round(e.top),Math.round(e.width),e.font]),h]);if(n?.key===_)return n;let v=document.createElement(`canvas`);v.width=Math.max(Math.ceil(p*h),2),v.height=Math.max(Math.ceil(m*h),2);let y=v.getContext(`2d`,{willReadFrequently:!0});if(!y)return null;y.fillStyle=`#000`,y.fillRect(0,0,v.width,v.height),y.setTransform(h,0,0,h,-l*h,-u*h),r.forEach((e,t)=>{let n=Math.round(255*t/r.length),i=Math.round(255*(t+1)/r.length),a=y.createLinearGradient(e.x,0,e.x+e.width,0);a.addColorStop(0,`rgb(0, ${n}, 0)`),a.addColorStop(1,`rgb(0, ${i}, 0)`),y.fillStyle=a,y.fillRect(e.x-c,e.top-c,e.width+c*2,e.height+c*2)}),y.globalCompositeOperation=`lighter`,y.fillStyle=y.strokeStyle=y.shadowColor=`#f00`,y.textBaseline=`alphabetic`,y.lineJoin=`round`;for(let e of r)y.font=e.font,`letterSpacing`in y&&(y.letterSpacing=e.spacing===`normal`?`0px`:e.spacing),y.lineWidth=e.size*.016,y.shadowBlur=e.size*.012*h,y.fillText(e.text,e.x,e.baseline),y.shadowBlur=0,y.strokeText(e.text,e.x,e.baseline);y.fillStyle=y.shadowColor=`#00f`;for(let e of r)y.font=e.font,`letterSpacing`in y&&(y.letterSpacing=e.spacing===`normal`?`0px`:e.spacing),y.shadowBlur=e.size*.05*h,y.fillText(e.text,e.x,e.baseline);y.shadowBlur=0;let ee=y.getImageData(0,0,v.width,v.height).data,b=new Uint8Array(v.width*v.height);for(let e=0;e<b.length;e++)b[e]=ee[e*4];let x=7;for(let e of r)for(let t of e.text)x=Math.imul(x,31)+t.codePointAt(0)|0;return{canvas:v,x:l,y:u,width:p,height:m,key:_,...g(b,v.width,v.height,1/h,o,s(x))}}var v=class{random;beads=[];drips=[];constructor(e=Math.random){this.random=e}update(e){this.beads=e?.beads??[];let t=e?.drips??[];this.drips=t.map((e,t)=>{let n=this.drips[t];return n?{...n,seed:e,run:Math.min(n.run,e.length),tails:[]}:{seed:e,phase:0,left:e.delay,span:e.delay,run:0,v:0,hold:0,gap:0,tails:[]}})}settle(){for(let e of this.drips)Object.assign(e,{phase:3,left:1/0,span:1,run:e.seed.length,v:0,tails:[]})}step(e){let{random:t}=this;for(let n of this.drips){for(let t of n.tails)t.age+=e;if(n.tails.length&&n.tails[0].age>=n.tails[0].life&&(n.tails=n.tails.filter(e=>e.age<e.life)),n.phase===2){let{seed:r}=n;n.hold>0?(n.hold-=e,n.v*=Math.exp(-e*12)):(n.v+=(r.speed-n.v)*(1-Math.exp(-e*2)),t()<e*1.3&&(n.hold=.15+t()*1.4));let i=n.v*e;for(n.run+=i,n.gap-=i;n.gap<=0;){if(n.gap+=r.r*(.35+t()*.3),n.tails.length>=70)continue;let e=t()<.1;n.tails.push({x:r.x+(t()-.5)*r.r*.4,y:r.y+n.run-r.r*.8,r:r.r*(e?.42+t()*.14:.24+t()*.16),age:0,life:e?5+t()*5:1.6+t()*3})}n.run>=r.length&&(n.run=r.length,n.phase=3,n.left=n.span=4+t()*6)}else n.left-=e,n.left>0||(n.phase===0?(n.phase=1,n.left=n.span=2.5+t()*3,n.run=0):n.phase===1?(n.phase=2,n.v=0,n.hold=0,n.gap=0):n.phase===3?(n.phase=4,n.left=n.span=2.2):(n.phase=0,n.left=n.span=5+t()*12))}}get floats(){let e=this.beads.length;for(let t of this.drips)e+=t.tails.length+1;return e*42}write(e,t,r,i){if(i<=0)return t;let a=1.24,o=i*(r.width+60)-30;for(let r of this.beads){let i=Math.min(Math.max((o-r.x)/30,0),1);i>0&&(t=n(e,t,r.x,r.y,r.r*a,r.r*a,0,i,r.r))}if(i<1)return t;for(let r of this.drips){let{seed:i}=r;for(let i of r.tails){let r=i.r*Math.sqrt(Math.max(1-i.age/i.life,0))*a;r>.06&&(t=n(e,t,i.x,i.y,r,r,0,1,r/a))}if(r.phase===0)continue;let o=1;r.phase===1&&(o=.3+.7*(1-r.left/r.span)),r.phase===4&&(o=Math.max(r.left/r.span,0));let s=Math.min(r.v/110,.4),c=i.r*o*a;t=n(e,t,i.x,i.y+r.run,c*(1-s*.15),c*(1+s),.12+s*.7,1,c/a)}return t}},y=4,ee=3,b=null,x=()=>b,te=[{dpr:1.25,near:.5,far:.18,water:.7,cityMs:1e3/30,rain:{statics:620,runners:17,trails:800},rest:1},{dpr:1,near:.5,far:.18,water:.7,cityMs:1e3/30,rain:{statics:560,runners:16,trails:700},rest:.9},{dpr:.85,near:.45,far:.18,water:.6,cityMs:1e3/24,rain:{statics:420,runners:13,trails:500},rest:.7},{dpr:.7,near:.45,far:.2,water:.6,cityMs:50,rain:{statics:280,runners:9,trails:300},rest:.5}],ne=.68,S=te.length,re=1/3,ie=40,ae=1e3/60-2.2,oe=8,se=40,ce=1500,le=.4,ue=`koteriya:glass-level`,de=3600,C=(e,t,n)=>Math.min(Math.max(e,t),n);function fe(e){let t=new Uint8Array(e*e*4);for(let n=0;n<3;n++){let r=e/8,i=Float32Array.from({length:r*r},()=>Math.random()),a=(e,t)=>i[t%r*r+e%r];for(let i=0;i<e;i++)for(let o=0;o<e;o++){let s=o/e*r,c=i/e*r,l=Math.floor(s),u=Math.floor(c),d=(s-l)*(s-l)*(3-2*(s-l)),f=(c-u)*(c-u)*(3-2*(c-u)),p=a(l,u)+(a(l+1,u)-a(l,u))*d,m=a(l,u+1)+(a(l+1,u+1)-a(l,u+1))*d;t[(i*e+o)*4+n]=Math.round((p+(m-p)*f)*255)}}let n=Float32Array.from({length:e*e},()=>Math.random()),r=(t,r)=>n[(r+e)%e*e+(t+e)%e];for(let n=0;n<e;n++)for(let i=0;i<e;i++){let a=r(i-1,n)+r(i+1,n)+r(i,n-1)+r(i,n+1),o=r(i-1,n-1)+r(i+1,n-1)+r(i-1,n+1)+r(i+1,n+1),s=(r(i,n)*4+a*2+o)/16;t[(n*e+i)*4+3]=Math.round(C(.5+(s-.5)*2.4,0,1)*255)}return t}function w(e){let t=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,r=e.getContext(`webgl`,{antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:`low-power`});if(!r)return null;let i=(e,t)=>{let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),r.getShaderParameter(n,r.COMPILE_STATUS)?n:(r.isContextLost()||console.error(r.getShaderInfoLog(n)),null)},a=(e,t,n)=>{let a=i(r.VERTEX_SHADER,e),o=i(r.FRAGMENT_SHADER,t);if(!a||!o)return null;let s=r.createProgram();if(r.attachShader(s,a),r.attachShader(s,o),n.forEach((e,t)=>r.bindAttribLocation(s,t,e)),r.linkProgram(s),!r.getProgramParameter(s,r.LINK_STATUS))return r.isContextLost()||console.error(r.getProgramInfoLog(s)),null;let c=new Map;return{id:s,u:e=>(c.has(e)||c.set(e,r.getUniformLocation(s,e)),c.get(e))}},s=e=>{let t=r.createTexture();return r.bindTexture(r.TEXTURE_2D,t),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,e),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,e),t},g=()=>({fbo:r.createFramebuffer(),tex:s(r.CLAMP_TO_EDGE),w:0,h:0}),x,w=[],pe,me,he,T,ge,_e,ve,ye,be,xe,Se,Ce,E=null,D=null,O=null,we=new Map,Te=[`uFar`,`uNear`,`uWater`,`uFog`,`uText`,`uNoise`],Ee=(e,t)=>{!O||e<0||e>=12||(r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,O),r.texSubImage2D(r.TEXTURE_2D,0,e%y*256,Math.floor(e/y)*256,256,256,r.RGBA,r.UNSIGNED_BYTE,t))},De=()=>{if(D=a(c,`#define SIGNS\n${h}`,[`aPos`]),!D)return!1;r.useProgram(D.id),[...Te,`uSigns`].forEach((e,t)=>r.uniform1i(D.u(e),t)),r.activeTexture(r.TEXTURE0),O=s(r.CLAMP_TO_EDGE),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,y*256,ee*256,0,r.RGBA,r.UNSIGNED_BYTE,null);for(let[e,t]of we)Ee(e,t);return!0},Oe=()=>{let e=[a(c,l,[`aPos`]),a(c,`#define WIDE\n${l}`,[`aPos`]),a(c,u,[`aPos`]),a(d,f,[`aAt`,`aQ`,`aShape`]),a(d,p,[`aAt`,`aQ`,`aShape`]),a(c,m,[`aPos`]),a(c,h,[`aPos`])];if(e.some(e=>!e))return!1;let[t,n]=e;[,,x,pe,me,he,T]=e,ge=r.createBuffer(),r.bindBuffer(r.ARRAY_BUFFER,ge),r.bufferData(r.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),r.STATIC_DRAW),_e=r.createBuffer(),ve=g(),ye=g(),be=g(),xe=g();let i=(e,t,n)=>({lights:e,blur:t,out:n,from:g(),to:g(),fromTime:0,toTime:0,fromScroll:0,toScroll:0,valid:!1});return w=[i(n,.92,ye),i(t,.58,ve)],Se=s(r.CLAMP_TO_EDGE),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,new Uint8Array([0,0,0,255])),Ce=s(r.REPEAT),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,256,256,0,r.RGBA,r.UNSIGNED_BYTE,fe(256)),r.useProgram(x.id),r.uniform1i(x.u(`uFrom`),0),r.uniform1i(x.u(`uTo`),1),r.useProgram(T.id),Te.forEach((e,t)=>r.uniform1i(T.u(e),t)),r.disable(r.DEPTH_TEST),D=null,O=null,E&&!De()&&(E=null),!0};if(!Oe())return null;let ke=e=>{r.useProgram(e.id),r.bindBuffer(r.ARRAY_BUFFER,ge),r.enableVertexAttribArray(0),r.disableVertexAttribArray(1),r.disableVertexAttribArray(2),r.vertexAttribPointer(0,2,r.FLOAT,!1,0,0)},Ae=e=>{r.useProgram(e.id),r.bindBuffer(r.ARRAY_BUFFER,_e);for(let e=0;e<3;e++)r.enableVertexAttribArray(e),r.vertexAttribPointer(e,e===2?3:2,r.FLOAT,!1,28,e*8);r.uniform2f(e.u(`uView`),j,M)},k=t=>{r.bindFramebuffer(r.FRAMEBUFFER,t?t.fbo:null),r.viewport(0,0,t?t.w:e.width,t?t.h:e.height)},A={level:0,frames:0,cost:0,tail:0,vsync:0,wipes:0,signs:0,still:t};e.__glass=A;let j=0,M=0,N=0,P=!1;try{let e=sessionStorage.getItem(ue);P=e!==null,N=C(Number(e??0)||0,0,S)}catch{}let je=()=>te[Math.min(N,S-1)],F=new o(0,0,je().rain),I=new v,L=new Float32Array(43008),Me=e=>{L.length<e&&(L=new Float32Array(Math.ceil(e/4096)*4096+10752))},Ne=[],R=null,Pe=0,Fe=0,z={blood:0,flare:0,dim:0},B={blood:0,flare:0,dim:0,figure:0},Ie=0,V=[],H=!1,Le=null,U=!1,W=!1,G=0,Re=!1,ze=performance.now(),Be=ze,Ve=-1e9,He=0,Ue=0,We=!1,Ge=0,K=1e3/60,q=[],Ke=0,qe=!1,Je=!1,Ye=0,J=(e,t,n)=>{t=Math.max(Math.round(t),2),n=Math.max(Math.round(n),2),(e.w!==t||e.h!==n)&&(e.w=t,e.h=n,r.bindTexture(r.TEXTURE_2D,e.tex),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,t,n,0,r.RGBA,r.UNSIGNED_BYTE,null),r.bindFramebuffer(r.FRAMEBUFFER,e.fbo),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,e.tex,0))},Xe=()=>{let t=je(),n=Math.min(window.devicePixelRatio||1,t.dpr),r=Math.max(Math.round(j*n),1),i=Math.max(Math.round(M*n),1);e.width!==r&&(e.width=r),e.height!==i&&(e.height=i),J(ve,r*t.near,i*t.near),J(ye,r*t.far,i*t.far);for(let e of w)J(e.from,e.out.w,e.out.h),J(e.to,e.out.w,e.out.h),e.valid=!1;J(be,r*t.water,i*t.water),J(xe,j*re,M*re),Ve=-1e9,F.setLimits(t.rain),F.resize(j,M)},Ze=()=>{Ge=Math.max(document.documentElement.scrollHeight-window.innerHeight,0);let t=e.clientWidth,n=e.clientHeight;return t===j&&n===M?!1:(j=t,M=n,Xe(),!0)},Qe=()=>{r.bindTexture(r.TEXTURE_2D,Se),R?r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,R.canvas):r.texImage2D(r.TEXTURE_2D,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,new Uint8Array([0,0,0,255]))},$e=()=>{let e=Ne.length?_(Ne,Math.min(window.devicePixelRatio||1,1.25),R):null;e!==R&&(R=e,I.update(R),tt()&&I.settle(),W||Qe())},et=e=>Fe>0?C((e-Pe)/Fe,0,1):1,Y=(i,a,o=!1,s=15)=>{if(W||j<=0||M<=0)return;let c=je(),l=t?12:(i-ze)/1e3,u=window.scrollX,d=window.scrollY,f=E?E.layout(u,d,j,M):0;if(s&1){r.disable(r.BLEND);let e=j/M,t=C(d,0,Ge)/M;if(w.forEach((n,i)=>{if(n.valid&&l<n.toTime)return;let a=(i,a)=>{ke(n.lights),r.uniform1f(n.lights.u(`uAspect`),e),r.uniform1f(n.lights.u(`uTime`),a),r.uniform1f(n.lights.u(`uScroll`),t),r.uniform1f(n.lights.u(`uBlur`),n.blur),k(i),r.drawArrays(r.TRIANGLES,0,3)};!n.valid||l-n.toTime>le?(a(n.from,l),n.fromTime=l,n.fromScroll=t,n.toTime=l+le*(.5+.5*i)):([n.from,n.to]=[n.to,n.from],n.fromTime=n.toTime,n.fromScroll=n.toScroll,n.toTime+=le),a(n.to,n.toTime),n.toScroll=t,n.valid=!0}),o||i-Ve>=c.cityMs-2){Ve=i,ke(x),r.uniform1f(x.u(`uAspect`),e),r.uniform1f(x.u(`uTime`),l),r.uniform1f(x.u(`uScroll`),t),r.uniform1f(x.u(`uFigure`),B.figure);for(let e of w)r.activeTexture(r.TEXTURE1),r.bindTexture(r.TEXTURE_2D,e.to.tex),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,e.from.tex),r.uniform1f(x.u(`uMix`),C((l-e.fromTime)/(e.toTime-e.fromTime),0,1)),r.uniform2f(x.u(`uShift`),(t-e.fromScroll)*.05,(t-e.toScroll)*.05),r.uniform1f(x.u(`uBlur`),e.blur),k(e.out),r.drawArrays(r.TRIANGLES,0,3)}}r.enable(r.BLEND),r.blendFunc(r.ONE,r.ONE),k(xe),He+=a*1e3;let p=s&2?Math.min(Math.floor(He/ie),255):0;p>0&&(He-=p*ie,ke(he),r.blendEquation(r.FUNC_REVERSE_SUBTRACT),r.uniform4f(he.u(`uColor`),p*1.01/255,p*2.02/255,0,0),r.drawArrays(r.TRIANGLES,0,3),r.blendEquation(r.FUNC_ADD));let m=E&&s&2?E.trail:null,h=V.length/3,g=F.stamps.length+(m?m.length/4:0);if(s&2&&h+g>0){Me((h+g)*42);let e=0;for(let t=0;t<V.length;t+=3)e=n(L,e,V[t],V[t+1],V[t+2],V[t+2],0,.5);for(let t of F.stamps)e=n(L,e,t.x,t.y,t.r,t.r,0,.55);if(m)for(let t=0;t<m.length;t+=4)e=n(L,e,m[t],m[t+1],m[t+2],m[t+2],0,m[t+3]);V.length=0,F.stamps.length=0,m&&(m.length=0),Ae(me),r.uniform2f(me.u(`uShift`),0,0),r.bufferData(r.ARRAY_BUFFER,L.subarray(0,e),r.DYNAMIC_DRAW),r.colorMask(!0,!1,!1,!1),h&&r.drawArrays(r.TRIANGLES,0,h*6),r.colorMask(!1,!0,!1,!1),g&&r.drawArrays(r.TRIANGLES,h*6,g*6),r.colorMask(!0,!0,!0,!0)}let _=et(i);if(s&4){k(be),r.clearColor(.50196,.50196,0,0),r.clear(r.COLOR_BUFFER_BIT),r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA),Me(F.floats+I.floats+(f?E.floats:0));let e=F.write(L,0),t=R?I.write(L,e,R,_):e,n=f?E.write(L,t):t;Ae(pe),r.bufferData(r.ARRAY_BUFFER,L.subarray(0,n),r.DYNAMIC_DRAW),r.uniform2f(pe.u(`uShift`),0,0),e&&r.drawArrays(r.TRIANGLES,0,e/7),n>t&&r.drawArrays(r.TRIANGLES,t/7,(n-t)/7),R&&t>e&&(r.uniform2f(pe.u(`uShift`),R.x-u,R.y-d),r.drawArrays(r.TRIANGLES,e/7,(t-e)/7))}if(r.disable(r.BLEND),!(s&8))return;k(null);let v=f&&D&&O?D:T;ke(v),[ye.tex,ve.tex,be.tex,xe.tex,Se,Ce].forEach((e,t)=>{r.activeTexture(r.TEXTURE0+t),r.bindTexture(r.TEXTURE_2D,e)}),v!==T&&(r.activeTexture(r.TEXTURE0+Te.length),r.bindTexture(r.TEXTURE_2D,O),r.uniform4fv(v.u(`uSignBox[0]`),E.boxes),r.uniform4fv(v.u(`uSignArg[0]`),E.args),r.uniform4fv(v.u(`uSignMore[0]`),E.mores),r.uniform4fv(v.u(`uSignFx[0]`),E.fxs)),r.activeTexture(r.TEXTURE0),r.uniform2f(v.u(`uView`),j,M),R?r.uniform4f(v.u(`uTextBox`),R.x-u,R.y-d,1/R.width,1/R.height):r.uniform4f(v.u(`uTextBox`),0,0,0,0),r.uniform1f(v.u(`uReveal`),_),r.uniform1f(v.u(`uLens`),C(M*.15,60,120)),r.uniform1f(v.u(`uTime`),l),r.uniform1f(v.u(`uGrain`),e.width<j*Math.min(window.devicePixelRatio||1,1.25)-1?.5:1),r.uniform1f(v.u(`uBlood`),B.blood),r.uniform1f(v.u(`uFlare`),B.flare),r.uniform1f(v.u(`uDim`),B.dim),r.drawArrays(r.TRIANGLES,0,3),A.frames++,A.signs=f,Ye=d},X=()=>!U&&!t&&!W&&N<S&&!document.hidden,tt=()=>t||N>=S,nt=(t,n=t)=>{let r=C(t,0,S)!==N;if(N=C(t,0,S),A.level=N,A.still=tt(),e.toggleAttribute(`data-still`,A.still),P)try{sessionStorage.setItem(ue,String(C(n,0,S)))}catch{}j>0&&r&&Xe(),N>=S&&(F.settle(),I.settle(),$())},rt=(e,t=15)=>{let n=new Uint8Array(4),i=()=>{k(null),r.readPixels(0,0,1,1,r.RGBA,r.UNSIGNED_BYTE,n)};Y(e,0,!0,t),i();let a=performance.now();for(let n=0;n<3;n++)Y(e,0,n===1,t);return i(),(performance.now()-a)/3},it=e=>(A.cost=rt(e),A.cost>oe?!1:!qe||(A.tail=rt(e,8),A.tail<=K-1)),at=e=>{let t=N;if(!it(e)){let e=window.devicePixelRatio||1,n=t=>Math.min(e,t.dpr)**2,r=e=>ne*n(e)/n(te[0])+.31999999999999995*e.rest,i=je(),a=N+1;for(;a<S;){let e=te[a],t=A.cost*r(e)/r(i)<=oe,o=!qe||A.tail*n(e)/n(i)<=K-1;if(t&&o)break;a++}t=a}nt(t),A.frames=0},ot=new Float32Array(512),Z=0,st=0,ct=0,lt=0,ut=0,dt=e=>{if(e<ut)return;if(!st){st=ct=e,Z=0;return}if(Z<ot.length&&(ot[Z++]=e-ct),ct=e,e-st<3e3)return;let t=ot.subarray(0,Z).sort()[Z>>1]??0;st=0,lt=t>24&&t<200?lt+1:0,lt<2||(lt=0,it(e)?ut=e+3e4:nt(N+1,Math.min(N+1,S-1)))},ft=e=>{let t=1-Math.exp(-e*2.6);B.blood+=(z.blood-B.blood)*t,B.flare+=(z.flare-B.flare)*t,B.dim+=(z.dim-B.dim)*t,B.figure+=(Ie-B.figure)*(1-Math.exp(-e*.9))},pt=e=>{if(G=requestAnimationFrame(pt),dt(e),!We&&(Ue>0&&q.length<400&&q.push(e-Ke),Ke=e,++Ue>=se&&e-ze>=ce&&(We=!0,q.sort((e,t)=>e-t),K=A.vsync=C(q[Math.floor(q.length/5)]??K,4,34),qe=K<12,!P&&(P=!0,at(e),!X())))){$();return}if(Je){Je=!1,Y(e,0,!1,8);return}let t=A.signs>0&&window.scrollY!==Ye;if(e-Be<ae){t&&Y(e,0,!1,8);return}let n=Math.min((e-Be)/1e3,.1);Be=e,ft(n),F.step(n),R&&et(e)>=1&&I.step(n),E?.frame(e,n),qe&&!t?(Y(e,n,!1,7),Je=!0):Y(e,n)},Q=()=>{Re||U||W||document.hidden||(Re=!0,requestAnimationFrame(e=>{Re=!1,U||W||X()||(Object.assign(B,z,{figure:0}),E?.frame(e,0),Y(e,0,!0))}))},$=()=>{let e=X();e&&!G?(Be=performance.now(),st=0,Je=!1,G=requestAnimationFrame(pt)):!e&&G&&(cancelAnimationFrame(G),G=0),e||(H=!1,Q())},mt=(e,t)=>{let n=Le??{x:e,y:t},r=Math.min(Math.ceil(Math.hypot(e-n.x,t-n.y)/6),80);for(let i=1;i<=Math.max(r,1);i++){let a=i/Math.max(r,1);V.length<de&&V.push(n.x+(e-n.x)*a,n.y+(t-n.y)*a,25)}Le={x:e,y:t},A.wipes++};window.addEventListener(`pointerdown`,e=>{e.pointerType!==`touch`&&e.button===0&&X()&&(H=!0,Le=null,mt(e.clientX,e.clientY))},{passive:!0}),window.addEventListener(`pointermove`,e=>{H&&(e.pointerType===`touch`||!(e.buttons&1)?H=!1:mt(e.clientX,e.clientY))},{passive:!0});let ht=()=>H=!1;window.addEventListener(`pointerup`,ht),window.addEventListener(`pointercancel`,ht),window.addEventListener(`blur`,ht),window.addEventListener(`dragstart`,ht);let gt=()=>{Ze(),$e(),X()||Q()};if(new ResizeObserver(gt).observe(e),new ResizeObserver(gt).observe(document.body),window.addEventListener(`resize`,gt),window.addEventListener(`scroll`,()=>{X()||Q()},{passive:!0}),document.addEventListener(`visibilitychange`,$),e.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),W=!0,$()}),e.addEventListener(`webglcontextrestored`,()=>{W=!Oe(),W||(j=M=0,Ze(),Qe(),$())}),A.probe=(e,t=15)=>(P=!0,nt(e),rt(performance.now(),t)),nt(N),Ze(),t||N>=S){for(let e=0;e<160;e++)F.step(.05),e===110&&(F.stamps.length=0);F.settle(),I.settle()}return $(),b={setMood(e){Object.assign(z,e),X()||Q()},pulse(e,t=1){X()&&(B[e]=Math.max(B[e],t))},setFigure(e){Ie=e},setText(e){Ne=e,$e(),X()||Q()},setPaused(e){e!==U&&(U=e,$())},reveal(e){Pe=performance.now(),Fe=X()?e:0,X()||Q()},wipe(e){if(X())for(let t=0;t+2<e.length&&V.length<de;t+=3)V.push(e[t],e[t+1],e[t+2])},snapshot(t){return W||U||j===0?!1:(Y(performance.now(),0,!1,8),t(e),!0)},setSigns(e){return e&&!W&&!D&&!De()?!1:(E=e,E||(A.signs=0),X()||Q(),!0)},signCell(e,t){we.set(e,t),W||Ee(e,t),X()||Q()},animated:X}}export{s as a,n as i,w as n,g as r,x as t};