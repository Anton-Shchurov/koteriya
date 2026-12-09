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
uniform float uInk;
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

  // След руки — с чётким краем
  float rub = f.r * (.84 + .32 * mist);
  float hand = smoothstep(.12, .55, rub);

  // Надпись пальцем проявляется слева направо. Её текстуру читаем только там, где она лежит.
  // Где рука протёрла стекло, букв нет: писать не на чем. Туман вернётся — вернутся и они,
  // если надпись не стёрли целиком (тогда uInk уводит её всю)
  float ink = 0.;
  float halo = 0.;
  vec2 tuv = (px - uTextBox.xy) * uTextBox.zw;
  if (tuv.x > 0. && tuv.x < 1. && tuv.y > 0. && tuv.y < 1.) {
    vec4 t = texture2D(uText, tuv);
    float shown = clamp((uReveal * 1.1 - t.g) * 10., 0., 1.) * uInk * (1. - hand);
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

  // След капли зарастает мягко, весь разом, а не сужается в волосок
  float wiped = max(hand, smoothstep(.03, .8, f.g) * .92);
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
}`;function g(e,t,n,r,i){let a=Math.max(Math.ceil(t*r/i),1),o=Math.max(Math.ceil(n*r/i),1),s=new Uint8Array(a*o);for(let c=0;c<n;c++){let n=Math.min(Math.floor(c*r/i),o-1)*a;for(let o=0;o<t;o++)e[c*t+o]>=128&&(s[n+Math.min(Math.floor(o*r/i),a-1)]=1)}return{columns:a,rows:o,cell:i,letters:s}}var _=.45,v=class{grid;back;level;count;touched=!1;constructor(e,t){this.grid=e,this.back=t,this.level=new Float32Array(e.letters.length);let n=0;for(let t of e.letters)n+=t;this.count=n}stamp(e,t,n,r){let{columns:i,rows:a,cell:o}=this.grid;if(e+n<0||t+n<0||e-n>i*o||t-n>a*o)return;let s=Math.max(Math.floor((e-n)/o),0),c=Math.min(Math.floor((e+n)/o),i-1),l=Math.max(Math.floor((t-n)/o),0),u=Math.min(Math.floor((t+n)/o),a-1);for(let a=l;a<=u;a++)for(let l=s;l<=c;l++){let s=((l+.5)*o-e)/n,c=((a+.5)*o-t)/n,u=Math.min(Math.max((1-s*s-c*c)/.9,0),1);if(u<=0)continue;let d=a*i+l;this.level[d]=Math.min(this.level[d]+r*u*u*(3-2*u),1),this.touched=!0}}step(e){if(!this.touched)return;let{level:t}=this,n=this.back*e,r=!1;for(let e=0;e<t.length;e++)t[e]<=0||(t[e]=Math.max(t[e]-n,0),r=!0);this.touched=r}get gone(){if(!this.touched||!this.count)return 0;let{letters:e}=this.grid,t=0;for(let n=0;n<e.length;n++)e[n]&&this.level[n]>=_&&t++;return t/this.count}get clear(){if(!this.touched)return 0;let{letters:e}=this.grid,t=0;for(let n=0;n<e.length;n++)e[n]&&this.level[n]>t&&(t=this.level[n]);return t}};function y(e,t,n,r,i,a){let o=(r,i)=>r>=0&&i>=0&&r<t&&i<n&&e[i*t+r]>=128,s=Math.min(Math.max(i/150,.7),1.25),c=[];for(let e=0;e<n;e++)for(let n=0;n<t;n++){if(!o(n,e))continue;let t=(o(n-1,e)?0:-1)+ +!o(n+1,e),r=(o(n,e-1)?0:-1)+ +!o(n,e+1);(t||r||!o(n-1,e)||!o(n,e-1))&&c.push(n,e,t,r)}let l=c.length/4,u=Array.from({length:l},(e,t)=>t);for(let e=l-1;e>0;e--){let t=Math.floor(a()*(e+1));[u[e],u[t]]=[u[t],u[e]]}let d=[],f=Math.max(i*.05,5)/r,p=new Set,m=Math.ceil(t/f)+1;for(let e of u){let t=c[e*4],n=c[e*4+1],i=c[e*4+2],o=c[e*4+3],l=Math.floor(n/f)*m+Math.floor(t/f);if(p.has(l))continue;p.add(l);let u=o>0;if(a()>(u?.85:.5))continue;let h=a(),g=(.8+1.9*h*h)*s*(u?1.25:1),_=Math.hypot(i,o)||1;d.push({x:t*r+i/_*g*.5,y:n*r+o/_*g*.5,r:g})}let h=[],g=Math.max(Math.round(i*.035/r),1),_=i*.32,v=Math.min(Math.max(Math.round(t*r/i*1.5),2),9);for(let e of u){if(h.length>=v)break;let t=c[e*4],n=c[e*4+1];if(c[e*4+3]<=0)continue;let l=!0;for(let e=-g;e<=g&&l;e++)l=!o(t+e,n+2)&&!o(t+e,n+1+g);if(!l)continue;let u=t*r,d=n*r;h.some(e=>Math.abs(e.x-u)<_)||h.push({x:u,y:d,r:(2.5+a()*1.7)*s,length:i*(.3+a()*.85),delay:1.5+a()*9,speed:26+a()*46})}return{beads:d,drips:h}}var ee=2e5,te=1/4;function b(e,t,n){let r=[],i=document.createRange(),a=document.createElement(`canvas`).getContext(`2d`);if(!a)return null;for(let t of e){let e=getComputedStyle(t),n=parseFloat(e.fontSize),o=`${e.fontStyle} ${e.fontWeight} ${n}px ${e.fontFamily}`;a.font=o;let s=a.measureText(`Щ`).fontBoundingBoxAscent||n*.8,c=document.createTreeWalker(t,NodeFilter.SHOW_TEXT);for(let t=c.nextNode();t;t=c.nextNode())for(let a of(t.nodeValue??``).matchAll(/\S+/g)){i.setStart(t,a.index),i.setEnd(t,a.index+a[0].length);let c=i.getBoundingClientRect();c.width&&r.push({text:a[0],x:c.left+window.scrollX,top:c.top+window.scrollY,width:c.width,height:c.height,baseline:c.top+window.scrollY+s,font:o,size:n,spacing:e.letterSpacing})}}if(!r.length)return null;let o=Math.max(...r.map(e=>e.size)),c=o*.3,l=Math.floor(Math.min(...r.map(e=>e.x))-c),u=Math.floor(Math.min(...r.map(e=>e.top))-c),d=Math.ceil(Math.max(...r.map(e=>e.x+e.width))+c),f=Math.ceil(Math.max(...r.map(e=>e.top+e.height))+c),p=d-l,m=f-u,h=Math.min(t,2048/p,2048/m,Math.sqrt(ee/(p*m))),_=JSON.stringify([r.map(e=>[e.text,Math.round(e.x),Math.round(e.top),Math.round(e.width),e.font]),h]);if(n?.key===_)return n;let v=document.createElement(`canvas`);v.width=Math.max(Math.ceil(p*h),2),v.height=Math.max(Math.ceil(m*h),2);let b=v.getContext(`2d`,{willReadFrequently:!0});if(!b)return null;b.fillStyle=`#000`,b.fillRect(0,0,v.width,v.height),b.setTransform(h,0,0,h,-l*h,-u*h),r.forEach((e,t)=>{let n=Math.round(255*t/r.length),i=Math.round(255*(t+1)/r.length),a=b.createLinearGradient(e.x,0,e.x+e.width,0);a.addColorStop(0,`rgb(0, ${n}, 0)`),a.addColorStop(1,`rgb(0, ${i}, 0)`),b.fillStyle=a,b.fillRect(e.x-c,e.top-c,e.width+c*2,e.height+c*2)}),b.globalCompositeOperation=`lighter`,b.fillStyle=`#f00`,b.textBaseline=`alphabetic`;for(let e of r){b.font=e.font,`letterSpacing`in b&&(b.letterSpacing=e.spacing===`normal`?`0px`:e.spacing);let t=(e.size*.016+Math.max(90-e.size,0)*.045)/2;b.fillText(e.text,e.x,e.baseline);for(let n=0;n<6;n++)b.fillText(e.text,e.x+Math.cos(n*Math.PI/3)*t,e.baseline+Math.sin(n*Math.PI/3)*t)}let x=document.createElement(`canvas`),S=h*te;x.width=Math.max(Math.ceil(p*S),2),x.height=Math.max(Math.ceil(m*S),2);let C=x.getContext(`2d`,{willReadFrequently:!0});if(C){C.setTransform(S,0,0,S,-l*S,-u*S),C.fillStyle=C.shadowColor=`#00f`,C.textBaseline=`alphabetic`;let e=`filter`in C;for(let t of r){C.font=t.font,`letterSpacing`in C&&(C.letterSpacing=t.spacing===`normal`?`0px`:t.spacing);let n=t.size*.025*S;e?(C.filter=`blur(${n}px)`,C.fillText(t.text,t.x,t.baseline),C.filter=`none`):C.shadowBlur=n*2,C.fillText(t.text,t.x,t.baseline)}b.setTransform(1,0,0,1,0,0),b.drawImage(x,0,0,x.width,x.height,0,0,x.width/S*h,x.height/S*h)}let ne=b.getImageData(0,0,v.width,v.height).data,w=new Uint8Array(v.width*v.height);for(let e=0;e<w.length;e++)w[e]=ne[e*4];let T=7;for(let e of r)for(let t of e.text)T=Math.imul(T,31)+t.codePointAt(0)|0;let re=y(w,v.width,v.height,1/h,o,s(T)),E=g(w,v.width,v.height,1/h,Math.max(o*.08,6));return{canvas:v,x:l,y:u,width:p,height:m,key:_,text:r.map(e=>e.text).join(` `),grid:E,...re}}var x=class{random;beads=[];drips=[];text=null;constructor(e=Math.random){this.random=e}update(e){this.beads=e?.beads??[];let t=e?.drips??[],n=e?.text===this.text;this.text=e?.text??null,this.drips=t.map((e,t)=>{let r=n?this.drips[t]:void 0;return r?{...r,seed:e,run:Math.min(r.run,e.length),tails:[]}:{seed:e,phase:0,left:e.delay,span:e.delay,run:0,v:0,hold:0,gap:0,tails:[]}})}settle(){for(let e of this.drips)Object.assign(e,{phase:3,left:1/0,span:1,run:e.seed.length,v:0,tails:[]})}step(e){let{random:t}=this;for(let n of this.drips){for(let t of n.tails)t.age+=e;if(n.tails.length&&n.tails[0].age>=n.tails[0].life&&(n.tails=n.tails.filter(e=>e.age<e.life)),n.phase===2){let{seed:r}=n;n.hold>0?(n.hold-=e,n.v*=Math.exp(-e*12)):(n.v+=(r.speed-n.v)*(1-Math.exp(-e*2)),t()<e*1.3&&(n.hold=.15+t()*1.4));let i=n.v*e;for(n.run+=i,n.gap-=i;n.gap<=0;){if(n.gap+=r.r*(.35+t()*.3),n.tails.length>=70)continue;let e=t()<.1;n.tails.push({x:r.x+(t()-.5)*r.r*.4,y:r.y+n.run-r.r*.8,r:r.r*(e?.42+t()*.14:.24+t()*.16),age:0,life:e?5+t()*5:1.6+t()*3})}n.run>=r.length&&(n.run=r.length,n.phase=3,n.left=n.span=4+t()*6)}else n.left-=e,n.left>0||(n.phase===0?(n.phase=1,n.left=n.span=2.5+t()*3,n.run=0):n.phase===1?(n.phase=2,n.v=0,n.hold=0,n.gap=0):n.phase===3?(n.phase=4,n.left=n.span=2.2):(n.phase=0,n.left=n.span=5+t()*12))}}get floats(){let e=this.beads.length;for(let t of this.drips)e+=t.tails.length+1;return e*42}write(e,t,r,i,a=1){if(i<=0||a<=.02)return t;let o=1.24,s=i*(r.width+60)-30;for(let r of this.beads){let i=Math.min(Math.max((s-r.x)/30,0),1)*a;i>0&&(t=n(e,t,r.x,r.y,r.r*o,r.r*o,0,i,r.r))}if(i<1)return t;for(let r of this.drips){let{seed:i}=r;for(let i of r.tails){let r=i.r*Math.sqrt(Math.max(1-i.age/i.life,0))*o;r>.06&&(t=n(e,t,i.x,i.y,r,r,0,a,r/o))}if(r.phase===0)continue;let s=1;r.phase===1&&(s=.3+.7*(1-r.left/r.span)),r.phase===4&&(s=Math.max(r.left/r.span,0));let c=Math.min(r.v/110,.4),l=i.r*s*o;t=n(e,t,i.x,i.y+r.run,l*(1-c*.15),l*(1+c),.12+c*.7,a,l/o)}return t}},S=4,C=3,ne=null,w=()=>ne,T=[{dpr:1.25,near:.5,far:.18,water:.7,cityMs:1e3/30,rain:{statics:620,runners:17,trails:800},rest:1},{dpr:1,near:.5,far:.18,water:.7,cityMs:1e3/30,rain:{statics:560,runners:16,trails:700},rest:.9},{dpr:.85,near:.45,far:.18,water:.6,cityMs:1e3/24,rain:{statics:420,runners:13,trails:500},rest:.7},{dpr:.7,near:.45,far:.2,water:.6,cityMs:50,rain:{statics:280,runners:9,trails:300},rest:.5}],re=.68,E=T.length,ie=1/3,ae=40,oe=1.01,se=oe/255*(1e3/ae),ce=.5,le=1e3/60-2.2,ue=8,de=40,fe=1500,pe=.4,me=`koteriya:glass-level`,he=4800,D=(e,t,n)=>Math.min(Math.max(e,t),n),ge=`input, textarea, select, button, label, summary, [contenteditable]`;function _e(e,t){let n=null,r=0;if(`caretPositionFromPoint`in document){let i=document.caretPositionFromPoint(e,t);i&&({offsetNode:n,offset:r}=i)}else if(`caretRangeFromPoint`in document){let i=document.caretRangeFromPoint(e,t);i&&({startContainer:n,startOffset:r}=i)}if(!n||n.nodeType!==Node.TEXT_NODE)return!1;for(let e=n.parentElement;e;e=e.parentElement){let t=getComputedStyle(e);if(e.matches(`a[href]`)||(t.userSelect||t.webkitUserSelect)===`none`)return!1}let i=document.createRange(),a=n.textContent?.length??0;for(let o of[r-1,r])if(!(o<0||o>=a)){i.setStart(n,o),i.setEnd(n,o+1);for(let n of i.getClientRects())if(e>=n.left-1&&e<=n.right+1&&t>=n.top&&t<=n.bottom)return!0}return!1}function ve(e){let t=new Uint8Array(e*e*4);for(let n=0;n<3;n++){let r=e/8,i=Float32Array.from({length:r*r},()=>Math.random()),a=(e,t)=>i[t%r*r+e%r];for(let i=0;i<e;i++)for(let o=0;o<e;o++){let s=o/e*r,c=i/e*r,l=Math.floor(s),u=Math.floor(c),d=(s-l)*(s-l)*(3-2*(s-l)),f=(c-u)*(c-u)*(3-2*(c-u)),p=a(l,u)+(a(l+1,u)-a(l,u))*d,m=a(l,u+1)+(a(l+1,u+1)-a(l,u+1))*d;t[(i*e+o)*4+n]=Math.round((p+(m-p)*f)*255)}}let n=Float32Array.from({length:e*e},()=>Math.random()),r=(t,r)=>n[(r+e)%e*e+(t+e)%e];for(let n=0;n<e;n++)for(let i=0;i<e;i++){let a=r(i-1,n)+r(i+1,n)+r(i,n-1)+r(i,n+1),o=r(i-1,n-1)+r(i+1,n-1)+r(i-1,n+1)+r(i+1,n+1),s=(r(i,n)*4+a*2+o)/16;t[(n*e+i)*4+3]=Math.round(D(.5+(s-.5)*2.4,0,1)*255)}return t}function O(e){let t=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,r=e.getContext(`webgl`,{antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:`low-power`});if(!r)return null;let i=(e,t)=>{let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),r.getShaderParameter(n,r.COMPILE_STATUS)?n:(r.isContextLost()||console.error(r.getShaderInfoLog(n)),null)},a=(e,t,n)=>{let a=i(r.VERTEX_SHADER,e),o=i(r.FRAGMENT_SHADER,t);if(!a||!o)return null;let s=r.createProgram();if(r.attachShader(s,a),r.attachShader(s,o),n.forEach((e,t)=>r.bindAttribLocation(s,t,e)),r.linkProgram(s),!r.getProgramParameter(s,r.LINK_STATUS))return r.isContextLost()||console.error(r.getProgramInfoLog(s)),null;let c=new Map;return{id:s,u:e=>(c.has(e)||c.set(e,r.getUniformLocation(s,e)),c.get(e))}},s=e=>{let t=r.createTexture();return r.bindTexture(r.TEXTURE_2D,t),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,e),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,e),t},g=()=>({fbo:r.createFramebuffer(),tex:s(r.CLAMP_TO_EDGE),w:0,h:0}),_,y=[],ee,te,w,O,k,ye,A,be,xe,Se,Ce,we,j=null,M=null,N=null,Te=new Map,Ee=[`uFar`,`uNear`,`uWater`,`uFog`,`uText`,`uNoise`],P=(e,t)=>{!N||e<0||e>=12||(r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,N),r.texSubImage2D(r.TEXTURE_2D,0,e%S*256,Math.floor(e/S)*256,256,256,r.RGBA,r.UNSIGNED_BYTE,t))},De=()=>{if(M=a(c,`#define SIGNS\n${h}`,[`aPos`]),!M)return!1;r.useProgram(M.id),[...Ee,`uSigns`].forEach((e,t)=>r.uniform1i(M.u(e),t)),r.activeTexture(r.TEXTURE0),N=s(r.CLAMP_TO_EDGE),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,S*256,C*256,0,r.RGBA,r.UNSIGNED_BYTE,null);for(let[e,t]of Te)P(e,t);return!0},Oe=()=>{let e=[a(c,l,[`aPos`]),a(c,`#define WIDE\n${l}`,[`aPos`]),a(c,u,[`aPos`]),a(d,f,[`aAt`,`aQ`,`aShape`]),a(d,p,[`aAt`,`aQ`,`aShape`]),a(c,m,[`aPos`]),a(c,h,[`aPos`])];if(e.some(e=>!e))return!1;let[t,n]=e;[,,_,ee,te,w,O]=e,k=r.createBuffer(),r.bindBuffer(r.ARRAY_BUFFER,k),r.bufferData(r.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),r.STATIC_DRAW),ye=r.createBuffer(),A=g(),be=g(),xe=g(),Se=g();let i=(e,t,n)=>({lights:e,blur:t,out:n,from:g(),to:g(),fromTime:0,toTime:0,fromScroll:0,toScroll:0,valid:!1});return y=[i(n,.92,be),i(t,.58,A)],Ce=s(r.CLAMP_TO_EDGE),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,new Uint8Array([0,0,0,255])),we=s(r.REPEAT),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,256,256,0,r.RGBA,r.UNSIGNED_BYTE,ve(256)),r.useProgram(_.id),r.uniform1i(_.u(`uFrom`),0),r.uniform1i(_.u(`uTo`),1),r.useProgram(O.id),Ee.forEach((e,t)=>r.uniform1i(O.u(e),t)),r.disable(r.DEPTH_TEST),M=null,N=null,j&&!De()&&(j=null),!0};if(!Oe())return null;let ke=e=>{r.useProgram(e.id),r.bindBuffer(r.ARRAY_BUFFER,k),r.enableVertexAttribArray(0),r.disableVertexAttribArray(1),r.disableVertexAttribArray(2),r.vertexAttribPointer(0,2,r.FLOAT,!1,0,0)},Ae=e=>{r.useProgram(e.id),r.bindBuffer(r.ARRAY_BUFFER,ye);for(let e=0;e<3;e++)r.enableVertexAttribArray(e),r.vertexAttribPointer(e,e===2?3:2,r.FLOAT,!1,28,e*8);r.uniform2f(e.u(`uView`),L,R)},F=t=>{r.bindFramebuffer(r.FRAMEBUFFER,t?t.fbo:null),r.viewport(0,0,t?t.w:e.width,t?t.h:e.height)},I={level:0,frames:0,cost:0,tail:0,vsync:0,wipes:0,signs:0,still:t};e.__glass=I;let L=0,R=0,z=0,je=!1;try{let e=sessionStorage.getItem(me);je=e!==null,z=D(Number(e??0)||0,0,E)}catch{}let Me=()=>T[Math.min(z,E-1)],B=new o(0,0,Me().rain),V=new x,H=new Float32Array(43008),Ne=e=>{H.length<e&&(H=new Float32Array(Math.ceil(e/4096)*4096+10752))},Pe=[],U=null,W=null,Fe=0,Ie=0,Le={blood:0,flare:0,dim:0},G={blood:0,flare:0,dim:0,figure:0,ink:1},Re=0,K=1,q=[],ze=!1,Be=null,J=!1,Y=!1,Ve=0,He=!1,Ue=performance.now(),We=Ue,Ge=-1e9,Ke=0,qe=0,Je=!1,Ye=0,Xe=1e3/60,Ze=[],Qe=0,$e=!1,et=!1,tt=0,nt=(e,t,n)=>{t=Math.max(Math.round(t),2),n=Math.max(Math.round(n),2),(e.w!==t||e.h!==n)&&(e.w=t,e.h=n,r.bindTexture(r.TEXTURE_2D,e.tex),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,t,n,0,r.RGBA,r.UNSIGNED_BYTE,null),r.bindFramebuffer(r.FRAMEBUFFER,e.fbo),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,e.tex,0))},rt=()=>{let t=Me(),n=Math.min(window.devicePixelRatio||1,t.dpr),r=Math.max(Math.round(L*n),1),i=Math.max(Math.round(R*n),1);e.width!==r&&(e.width=r),e.height!==i&&(e.height=i),nt(A,r*t.near,i*t.near),nt(be,r*t.far,i*t.far);for(let e of y)nt(e.from,e.out.w,e.out.h),nt(e.to,e.out.w,e.out.h),e.valid=!1;nt(xe,r*t.water,i*t.water),nt(Se,L*ie,R*ie),Ge=-1e9,B.setLimits(t.rain),B.resize(L,R)},it=()=>{Ye=Math.max(document.documentElement.scrollHeight-window.innerHeight,0);let t=e.clientWidth,n=e.clientHeight;return t===L&&n===R?!1:(L=t,R=n,rt(),!0)},at=()=>{r.bindTexture(r.TEXTURE_2D,Ce),U?r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,U.canvas):r.texImage2D(r.TEXTURE_2D,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,new Uint8Array([0,0,0,255]))},ot=()=>{let e=Pe.length?b(Pe,Math.min(window.devicePixelRatio||1,1.25),U):null;e!==U&&(U=e,W=U?new v(U.grid,se):null,V.update(U),ct()&&V.settle(),Y||at())},st=e=>Ie>0?D((e-Fe)/Ie,0,1):1,X=(i,a,o=!1,s=15)=>{if(Y||L<=0||R<=0)return;let c=Me(),l=t?12:(i-Ue)/1e3,u=window.scrollX,d=window.scrollY,f=j?j.layout(u,d,L,R):0;if(s&1){r.disable(r.BLEND);let e=L/R,t=D(d,0,Ye)/R;if(y.forEach((n,i)=>{if(n.valid&&l<n.toTime)return;let a=(i,a)=>{ke(n.lights),r.uniform1f(n.lights.u(`uAspect`),e),r.uniform1f(n.lights.u(`uTime`),a),r.uniform1f(n.lights.u(`uScroll`),t),r.uniform1f(n.lights.u(`uBlur`),n.blur),F(i),r.drawArrays(r.TRIANGLES,0,3)};!n.valid||l-n.toTime>pe?(a(n.from,l),n.fromTime=l,n.fromScroll=t,n.toTime=l+pe*(.5+.5*i)):([n.from,n.to]=[n.to,n.from],n.fromTime=n.toTime,n.fromScroll=n.toScroll,n.toTime+=pe),a(n.to,n.toTime),n.toScroll=t,n.valid=!0}),o||i-Ge>=c.cityMs-2){Ge=i,ke(_),r.uniform1f(_.u(`uAspect`),e),r.uniform1f(_.u(`uTime`),l),r.uniform1f(_.u(`uScroll`),t),r.uniform1f(_.u(`uFigure`),G.figure);for(let e of y)r.activeTexture(r.TEXTURE1),r.bindTexture(r.TEXTURE_2D,e.to.tex),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,e.from.tex),r.uniform1f(_.u(`uMix`),D((l-e.fromTime)/(e.toTime-e.fromTime),0,1)),r.uniform2f(_.u(`uShift`),(t-e.fromScroll)*.05,(t-e.toScroll)*.05),r.uniform1f(_.u(`uBlur`),e.blur),F(e.out),r.drawArrays(r.TRIANGLES,0,3)}}r.enable(r.BLEND),r.blendFunc(r.ONE,r.ONE),F(Se),Ke+=a*1e3;let p=s&2?Math.min(Math.floor(Ke/ae),255):0;p>0&&(Ke-=p*ae,ke(w),r.blendEquation(r.FUNC_REVERSE_SUBTRACT),r.uniform4f(w.u(`uColor`),p*oe/255,p*oe*2/255,0,0),r.drawArrays(r.TRIANGLES,0,3),r.blendEquation(r.FUNC_ADD));let m=j&&s&2?j.trail:null,h=q.length/4,g=B.stamps.length+(m?m.length/4:0);if(s&2&&h+g>0){Ne((h+g)*42);let e=0;for(let t=0;t<q.length;t+=4)e=n(H,e,q[t],q[t+1],q[t+2],q[t+2],0,q[t+3]),U&&W?.stamp(q[t]+u-U.x,q[t+1]+d-U.y,q[t+2],q[t+3]);for(let t of B.stamps)e=n(H,e,t.x,t.y,t.r,t.r,0,.55);if(m)for(let t=0;t<m.length;t+=4)e=n(H,e,m[t],m[t+1],m[t+2],m[t+2],0,m[t+3]);q.length=0,B.stamps.length=0,m&&(m.length=0),Ae(te),r.uniform2f(te.u(`uShift`),0,0),r.bufferData(r.ARRAY_BUFFER,H.subarray(0,e),r.DYNAMIC_DRAW),r.colorMask(!0,!1,!1,!1),h&&r.drawArrays(r.TRIANGLES,0,h*6),r.colorMask(!1,!0,!1,!1),g&&r.drawArrays(r.TRIANGLES,h*6,g*6),r.colorMask(!0,!0,!0,!0)}let v=st(i);if(s&4){F(xe),r.clearColor(.50196,.50196,0,0),r.clear(r.COLOR_BUFFER_BIT),r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA),Ne(B.floats+V.floats+(f?j.floats:0));let e=B.write(H,0),t=U?V.write(H,e,U,v,G.ink):e,n=f?j.write(H,t):t;Ae(ee),r.bufferData(r.ARRAY_BUFFER,H.subarray(0,n),r.DYNAMIC_DRAW),r.uniform2f(ee.u(`uShift`),0,0),e&&r.drawArrays(r.TRIANGLES,0,e/7),n>t&&r.drawArrays(r.TRIANGLES,t/7,(n-t)/7),U&&t>e&&(r.uniform2f(ee.u(`uShift`),U.x-u,U.y-d),r.drawArrays(r.TRIANGLES,e/7,(t-e)/7))}if(r.disable(r.BLEND),!(s&8))return;F(null);let b=f&&M&&N?M:O;ke(b),[be.tex,A.tex,xe.tex,Se.tex,Ce,we].forEach((e,t)=>{r.activeTexture(r.TEXTURE0+t),r.bindTexture(r.TEXTURE_2D,e)}),b!==O&&(r.activeTexture(r.TEXTURE0+Ee.length),r.bindTexture(r.TEXTURE_2D,N),r.uniform4fv(b.u(`uSignBox[0]`),j.boxes),r.uniform4fv(b.u(`uSignArg[0]`),j.args),r.uniform4fv(b.u(`uSignMore[0]`),j.mores),r.uniform4fv(b.u(`uSignFx[0]`),j.fxs)),r.activeTexture(r.TEXTURE0),r.uniform2f(b.u(`uView`),L,R),U?r.uniform4f(b.u(`uTextBox`),U.x-u,U.y-d,1/U.width,1/U.height):r.uniform4f(b.u(`uTextBox`),0,0,0,0),r.uniform1f(b.u(`uReveal`),v),r.uniform1f(b.u(`uInk`),G.ink),r.uniform1f(b.u(`uLens`),D(R*.15,60,120)),r.uniform1f(b.u(`uTime`),l),r.uniform1f(b.u(`uGrain`),e.width<L*Math.min(window.devicePixelRatio||1,1.25)-1?.5:1),r.uniform1f(b.u(`uBlood`),G.blood),r.uniform1f(b.u(`uFlare`),G.flare),r.uniform1f(b.u(`uDim`),G.dim),r.drawArrays(r.TRIANGLES,0,3),I.frames++,I.signs=f,tt=d},Z=()=>!J&&!t&&!Y&&z<E&&!document.hidden,ct=()=>t||z>=E,lt=(t,n=t)=>{let r=D(t,0,E)!==z;if(z=D(t,0,E),I.level=z,I.still=ct(),e.toggleAttribute(`data-still`,I.still),je)try{sessionStorage.setItem(me,String(D(n,0,E)))}catch{}L>0&&r&&rt(),z>=E&&(B.settle(),V.settle(),$())},ut=(e,t=15)=>{let n=new Uint8Array(4),i=()=>{F(null),r.readPixels(0,0,1,1,r.RGBA,r.UNSIGNED_BYTE,n)};X(e,0,!0,t),i();let a=performance.now();for(let n=0;n<3;n++)X(e,0,n===1,t);return i(),(performance.now()-a)/3},dt=e=>(I.cost=ut(e),I.cost>ue?!1:!$e||(I.tail=ut(e,8),I.tail<=Xe-1)),ft=e=>{let t=z;if(!dt(e)){let e=window.devicePixelRatio||1,n=t=>Math.min(e,t.dpr)**2,r=e=>re*n(e)/n(T[0])+.31999999999999995*e.rest,i=Me(),a=z+1;for(;a<E;){let e=T[a],t=I.cost*r(e)/r(i)<=ue,o=!$e||I.tail*n(e)/n(i)<=Xe-1;if(t&&o)break;a++}t=a}lt(t),I.frames=0},pt=new Float32Array(512),mt=0,ht=0,gt=0,_t=0,vt=0,yt=e=>{if(e<vt)return;if(!ht){ht=gt=e,mt=0;return}if(mt<pt.length&&(pt[mt++]=e-gt),gt=e,e-ht<3e3)return;let t=pt.subarray(0,mt).sort()[mt>>1]??0;ht=0,_t=t>24&&t<200?_t+1:0,_t<2||(_t=0,dt(e)?vt=e+3e4:lt(z+1,Math.min(z+1,E-1)))},bt=e=>{let t=1-Math.exp(-e*2.6);G.blood+=(Le.blood-G.blood)*t,G.flare+=(Le.flare-G.flare)*t,G.dim+=(Le.dim-G.dim)*t,G.figure+=(Re-G.figure)*(1-Math.exp(-e*.9)),G.ink=Math.abs(K-G.ink)<.004?K:G.ink+(K-G.ink)*(1-Math.exp(-e*3.2))},xt=e=>{if(Ve=requestAnimationFrame(xt),yt(e),!Je&&(qe>0&&Ze.length<400&&Ze.push(e-Qe),Qe=e,++qe>=de&&e-Ue>=fe&&(Je=!0,Ze.sort((e,t)=>e-t),Xe=I.vsync=D(Ze[Math.floor(Ze.length/5)]??Xe,4,34),$e=Xe<12,!je&&(je=!0,ft(e),!Z())))){$();return}if(et){et=!1,X(e,0,!1,8);return}let t=I.signs>0&&window.scrollY!==tt;if(e-We<le){t&&X(e,0,!1,8);return}let n=Math.min((e-We)/1e3,.1);We=e,bt(n),B.step(n),W?.step(n),U&&st(e)>=1&&V.step(n),j?.frame(e,n),$e&&!t?(X(e,n,!1,7),et=!0):X(e,n)},Q=()=>{He||J||Y||document.hidden||(He=!0,requestAnimationFrame(e=>{He=!1,J||Y||Z()||(Object.assign(G,Le,{figure:0,ink:K}),j?.frame(e,0),X(e,0,!0))}))},$=()=>{let e=Z();e&&!Ve?(We=performance.now(),ht=0,et=!1,Ve=requestAnimationFrame(xt)):!e&&Ve&&(cancelAnimationFrame(Ve),Ve=0),e||(ze=!1,document.documentElement.classList.remove(`g-wiping`),Q())},St=(e,t)=>{let n=Be??{x:e,y:t},r=Math.min(Math.ceil(Math.hypot(e-n.x,t-n.y)/6),80);for(let i=1;i<=Math.max(r,1);i++){let a=i/Math.max(r,1);q.length<he&&q.push(n.x+(e-n.x)*a,n.y+(t-n.y)*a,25,ce)}Be={x:e,y:t},I.wipes++},Ct=document.documentElement;window.addEventListener(`pointerdown`,e=>{if(e.pointerType===`touch`||e.button!==0||!Z())return;let t=!!(e.target instanceof Element?e.target:null)?.closest(ge);(t||!_e(e.clientX,e.clientY))&&(ze=!0,Be=null,St(e.clientX,e.clientY),t||(Ct.classList.add(`g-wiping`),document.getSelection()?.removeAllRanges()))},{passive:!0}),document.addEventListener(`selectstart`,e=>{Ct.classList.contains(`g-wiping`)&&e.preventDefault()});let wt=()=>{ze=!1,Ct.classList.remove(`g-wiping`)};window.addEventListener(`pointermove`,e=>{ze&&(e.pointerType===`touch`||!(e.buttons&1)?wt():St(e.clientX,e.clientY))},{passive:!0}),window.addEventListener(`pointerup`,wt),window.addEventListener(`pointercancel`,wt),window.addEventListener(`blur`,wt),window.addEventListener(`dragstart`,wt);let Tt=()=>{it(),ot(),Z()||Q()};if(new ResizeObserver(Tt).observe(e),new ResizeObserver(Tt).observe(document.body),window.addEventListener(`resize`,Tt),window.addEventListener(`scroll`,()=>{Z()||Q()},{passive:!0}),document.addEventListener(`visibilitychange`,$),e.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),Y=!0,$()}),e.addEventListener(`webglcontextrestored`,()=>{Y=!Oe(),Y||(L=R=0,it(),at(),$())}),I.probe=(e,t=15)=>(je=!0,lt(e),ut(performance.now(),t)),lt(z),it(),t||z>=E){for(let e=0;e<160;e++)B.step(.05),e===110&&(B.stamps.length=0);B.settle(),V.settle()}return $(),ne={setMood(e){Object.assign(Le,e),Z()||Q()},pulse(e,t=1){Z()&&(G[e]=Math.max(G[e],t))},setFigure(e){Re=e},setText(e){Pe=e,ot(),Z()||Q()},setPaused(e){e!==J&&(J=e,$())},reveal(e){Fe=performance.now(),Ie=Z()?e:0,K=G.ink=1,Z()||Q()},eraseText(){K=0,Z()||Q()},textWipe(){return U&&W&&Z()?{gone:W.gone,clear:W.clear}:null},wipe(e,t=ce){if(Z())for(let n=0;n+2<e.length&&q.length<he;n+=3)q.push(e[n],e[n+1],e[n+2],t)},snapshot(t){return Y||J||L===0?!1:(X(performance.now(),0,!1,8),t(e),!0)},setSigns(e){return e&&!Y&&!M&&!De()?!1:(j=e,j||(I.signs=0),Z()||Q(),!0)},signCell(e,t){Te.set(e,t),Y||P(e,t),Z()||Q()},animated:Z}}var k=e=>`Знак ${e} — успех, со звёздами — десятка, с клыками — десятка Голода, череп — единица Голода`,ye=[{id:`ankh`,name:`Анкх`,about:`Как на костях издателя: анкх — успех, анкх со звёздами — десятка, анкх с клыками — десятка Голода, череп — единица Голода`},{id:`brujah`,name:`Бруха`,about:k(`клана Бруха`),group:`clan`},{id:`ventrue`,name:`Вентру`,about:k(`клана Вентру`),group:`clan`},{id:`gangrel`,name:`Гангрел`,about:k(`клана Гангрел`),group:`clan`},{id:`malkavian`,name:`Малкавиане`,about:k(`клана Малкавиан`),group:`clan`},{id:`nosferatu`,name:`Носферату`,about:k(`клана Носферату`),group:`clan`},{id:`toreador`,name:`Тореадор`,about:k(`клана Тореадор`),group:`clan`},{id:`tremere`,name:`Тремер`,about:k(`клана Тремер`),group:`clan`},{id:`caitiff`,name:`Каитифы`,about:k(`каитифов`),group:`clan`},{id:`thin-blood`,name:`Слабокровные`,about:k(`слабокровных`),group:`clan`}],A=`ankh`,be=ye.map(({id:e})=>e),xe=(e,t)=>t===`beast`?`skull`:t===`win`?e:`${e}-${t}`,Se=(e,t,n)=>`${e}/dice/${xe(t,n)}.svg`,Ce=`koteriya:reading`,we=[1,2,3,4,5],j={large:2,larger:3},M=[{id:`paint`,name:`Краска`,about:`Потёки краски на стене подворотни`},{id:`ustav`,name:`Устав`,about:`Письмо старых церковных книг`},{id:`epitaph`,name:`Эпитафия`,about:`Буквы, высеченные на камне склепа`},{id:`rave`,name:`Рейв`,about:`Афиша ночного клуба`},{id:`marker`,name:`Маркер`,about:`Надпись маркером от руки`}].map(({id:e})=>e),N=`paint`,Te=`rave`,Ee=[`digits`,...be],P={text:1,font:N,quiet:!1,dice:A};function De(e){if(!e)return{...P};let t;try{t=JSON.parse(e)}catch{return{...P}}if(!t||typeof t!=`object`)return{...P};let{text:n,font:r,quiet:i,plain:a,dice:o}=t,s=typeof n==`string`?j[n]:n;return{text:we.includes(s)?s:1,font:M.includes(r)?r:a===!0?Te:N,quiet:i===!0,dice:Ee.includes(o)?o:A}}function Oe(e){let t={};return e.text!==P.text&&(t.text=e.text),e.font!==P.font&&(t.font=e.font),e.quiet&&(t.quiet=!0),e.dice!==P.dice&&(t.dice=e.dice),Object.keys(t).length>0?JSON.stringify(t):null}function ke(e){return{"data-text":e.text===P.text?void 0:String(e.text),"data-font":e.font===P.font?void 0:e.font,"data-quiet":e.quiet?``:void 0,"data-dice":e.dice===P.dice?void 0:e.dice}}var Ae=e=>{let t=e.getAttribute(`data-dice`);return t&&Ee.includes(t)?t:P.dice},F=`koteriya:fx`,I=`fx`;function L(e){let t=e.getItem(F);if(t===null){let n=e.getItem(I);n!==null&&(e.setItem(F,n),e.removeItem(I),t=n)}return t!==`off`}var R=.8;function z(e,t){return t?{blood:e.blood/2,flare:e.flare/2,dim:Math.max(e.dim,R)}:e}export{s as _,De as a,Oe as c,ye as d,Se as f,n as g,y as h,Ae as i,ke as l,O as m,Ce as n,z as o,w as p,we as r,L as s,F as t,A as u};