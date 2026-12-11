(() => {
  'use strict';
  const root = document.documentElement;
  const home = !!document.querySelector('.home-page');
  const casePage = !!document.querySelector('.case-page');
  if (!home && !casePage) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const coarse = matchMedia('(pointer:coarse)').matches;
  const canvas = document.createElement('canvas');
  canvas.id = 'spectrum-flow';
  canvas.setAttribute('aria-hidden', 'true');
  canvas.hidden = true;
  const prefs = {palette:0, opacity:home?.50:.20, grain:home?.05:.020, cell:10, custom:true, scrollFlow:true, paused:reduced.matches};
  const gl = canvas.getContext('webgl', {alpha:false, antialias:false, depth:false, stencil:false, powerPreference:'low-power'});
  if (!gl) return;
  const vertex = 'attribute vec2 pos; void main(){gl_Position=vec4(pos,0.,1.);}';
  const field = `
    precision highp float;
    uniform vec2 size, screenSize, pointer, lagPointer;
    uniform float compositionShift;
    uniform float wakePower, scrollPhase, scrollEnergy;
    uniform float t, palette, strength;
    float hash(vec2 p){
      vec3 q=fract(vec3(p.xyx)*.1031);
      q+=dot(q,q.yzx+33.33);
      return fract((q.x+q.y)*q.z);
    }
    float noise(vec2 p){
      vec2 i=floor(p), f=fract(p);
      vec2 u=f*f*f*(f*(f*6.-15.)+10.);
      return mix(mix(hash(i),hash(i+vec2(1.,0.)),u.x),
        mix(hash(i+vec2(0.,1.)),hash(i+1.),u.x),u.y)*2.-1.;
    }
    float fractal(vec2 p){return noise(p)*.58+noise(p*2.03+13.7)*.29+noise(p*4.11-7.3)*.13;}
    // Analytic derivatives of the implicit density field.
    vec3 drop(vec2 p,vec2 c,float mass){
      vec2 d=p-c; float r=dot(d,d)+.009;
      return vec3(mass/r,-2.*mass*d/(r*r));
    }
    vec3 spectral(float h){
      return clamp(abs(fract(h+vec3(0.,.666667,.333333))*6.-3.)-1.,0.,1.);
    }
    float band(float a,float b,float w){float v=(a-b)/w;return exp(-v*v);}
    void main(){
      vec2 uv=gl_FragCoord.xy/size;
      vec2 n=uv*vec2(screenSize.x/screenSize.y,1.);
      float s=t*.026;
      // Scroll controls the shape itself, rather than translating a background image.
      float q=scrollPhase;
      float energy=clamp(scrollEnergy,-1.,1.);
      vec2 warpUV=n+vec2(.34*sin(q*.55),q*.38);
      vec2 drift=vec2(.082*sin(q*.72),.116*sin(q*.49+1.1)-.116*sin(1.1));
      vec2 off=uv-pointer;
      float distanceToPointer=length(off);
      float interaction=1.-smoothstep(0.,.265,distanceToPointer);
      float studio=step(1.5,palette);
      // A soft wake lies along the segment between current and delayed pointer.
      vec2 segment=lagPointer-pointer;
      float along=clamp(dot(off,segment)/(dot(segment,segment)+.0001),0.,1.);
      vec2 delta=off-along*segment;
      float wake=exp(-dot(delta,delta)/.0052)*wakePower*(.35+.65*along)*studio;
      vec2 normal=off/max(distanceToPointer,.0002);
      vec2 flow=vec2(fractal(warpUV*1.35+vec2(s*.4,2.4)),
                     fractal(warpUV*2.2+vec2(11.6,-s*.45)));
      vec2 micro=vec2(noise(n*5.2+s*.25),noise(n*4.1-s*.31+17.));
      vec2 p=uv+flow*.145+micro*.019+drift;
      // Offset the implicit composition 25 CSS pixels left, not the canvas.
      p.x += compositionShift;
      // A broad travelling fold: the scroll impulse settles into the next shape.
      float fold=sin((uv.y*.88+uv.x*.27)*6.28318-q*1.36);
      p+=vec2(.052*sin(uv.y*5.2+q*.82),.068*fold)*sin(q*.54);
      p+=vec2(.034*sin(uv.y*7.5-q),.036*cos(uv.x*5.4+q))*energy;
      // Refraction pushes the contour away and bends it around the pointer.
      p+=normal*interaction*(.132+.019*sin(distanceToPointer*28.-t*.15));
      // Studio: a slightly oblique flow and a lingering fold, not a cursor-following blob.
      p+=studio*vec2(.048*sin((p.y-.5)*5.3+s*.35),.034*sin(p.x*6.2+s*.29));
      p+=wake*segment*.17;
      vec3 density=vec3(0.);
      density+=drop(p,vec2(.33+.20*sin(s*.65),.51+.27*cos(s*.52)),.034);
      density+=drop(p,vec2(.69+.19*cos(s*.62),.44+.20*sin(s*.73)),.031);
      density+=drop(p,vec2(.49+.24*sin(s*.51),.70+.17*cos(s*.62)),.026);
      density+=drop(p,vec2(.38+.17*cos(s*.91),.28+.20*sin(s*.64)),.023);
      density+=drop(p,vec2(.59+.22*sin(s*.43),.60+.17*cos(s*.55)),.025);
      density+=drop(p,vec2(.36+.22*cos(s*.66),.55+.21*sin(s*.43)),.018);
      density+=drop(p,vec2(.52+.15*sin(s*.83),.39+.20*cos(s*.37)),.020);
      density+=drop(p,vec2(.44+.21*cos(s*.55),.64+.15*sin(s*.76)),.014);
      float a=density.x*.86;
      float normalLight=pow(smoothstep(0.,18.,length(density.yz)),.57);
      float breakup=.78+.22*noise(p*15.+s*.3);
      float outer=smoothstep(.38,.85,a)*(1.-smoothstep(.85,1.52,a));
      float ribbon=smoothstep(.77,1.48,a)*(1.-smoothstep(1.48,3.8,a));
      float strands=(band(a,1.22,.19)*.65+band(a,1.88,.27)*.46);
      float light=(ribbon*.68+strands*.90)*(.40+.95*normalLight)*breakup+outer*.27;
      float thin=band(a,1.20,.135)*normalLight;
      float sparkle=pow(clamp(.5+.5*noise(p*26.+s*1.8),0.,1.),4.)*thin;
      float hue=fract(p.x*.91+p.y*.63+a*.14+s*.27+fractal(p*5.3+s*.2)*.24+q*.037);
      vec3 rainbow=mix(vec3(.08,.07,.07),spectral(hue),.94);
      vec3 rose=mix(vec3(.29,.12,.95),vec3(1.,.12,.53),.5+.5*sin(hue*6.283));
      rose=mix(rose,vec3(1.,.74,.90),pow(.5+.5*cos(hue*9.7),7.)*.55);
      vec3 c=mix(rainbow,rose,step(.5,palette));
      // Pearlescent charcoal / lavender / rose: pink is revealed by motion.
      float sheen=.5+.5*sin(hue*6.28318);
      vec3 pearl=mix(vec3(.43,.39,.62),vec3(.90,.89,.97),pow(sheen,1.8));
      pearl=mix(pearl,vec3(.64,.41,.76),.56*(.5+.5*cos(hue*12.566)));
      float reveal=clamp(interaction*.87+wake*.65,0.,1.);
      vec3 signature=mix(pearl,vec3(1.,.24,.60),reveal*.94);
      c=mix(c,signature,studio);
      vec3 col=c*light+vec3(1.,.94,.91)*thin*thin*.22+vec3(1.)*sparkle*.85;
      // A low-key folded contour in the opposite half balances the large field.
      float fil=p.x-(.135+.085*sin(p.y*4.7+q*.62+s*.22)+.04*sin(p.y*10.2-q*.51));
      float filament=(band(fil,0.,.022)*.34+band(fil,.034,.023)*.19)
          *(.62+.38*noise(p*10.2+q*.3))
          *smoothstep(.0,.13,uv.y)*(1.-smoothstep(.79,1.,uv.y));
      vec3 filamentColor=mix(spectral(hue+.17),c,step(.5,palette));
      col+=filamentColor*filament;
      // This is additive illumination, not a minor brightness multiplier.
      float cursorLight=interaction*normalLight;
      col+=c*cursorLight*mix(1.8,1.22,studio)+vec3(1.)*cursorLight*interaction*mix(1.25,.36,studio);
      col+=studio*vec3(1.,.26,.62)*wake*(.24+.64*normalLight);
      gl_FragColor=vec4(clamp(col,0.,1.),1.);
    }
  `;
  const post = `
    precision highp float;
    uniform sampler2D fieldTex, glyphTex;
    uniform vec2 resolution, grid, cell;
    uniform float t, strength, grainStrength, palette, customGlyphs, heroFocus, caseFocus, themeMode;
    uniform vec3 themeBase;
    float rnd(vec2 p){
      vec3 q=fract(vec3(p.xyx)*.1031);
      q+=dot(q,q.yzx+33.33);
      return fract((q.x+q.y)*q.z);
    }
    void main(){
      vec2 xy=gl_FragCoord.xy, uv=xy/resolution;
      vec2 id=floor(xy/cell), local=fract(xy/cell);
      vec3 f=texture2D(fieldTex,(id+.5)/grid).rgb;
      float luma=dot(f,vec3(.299,.587,.114));
      float level=clamp(floor(pow(luma,mix(1.08,.88,step(.5,customGlyphs)))*10.),0.,9.);
      float studio=step(1.5,palette);
      // Reserve the four-point sparkle for rare bright cells.
      float custom=step(.5,customGlyphs);
      // Mix rare signature stars and targeting marks among bright cells.
      if(custom>.5 && level>=9. && rnd(id+93.)>.25)level=8.;
      if(custom>.5 && level==8. && rnd(id+19.)>.57)level=7.;
      vec2 glyph=vec2((level+local.x)/10.,(custom+1.-local.y)*.5);
      float ink=texture2D(glyphTex,glyph).r;
      float lightMask=smoothstep(.012,.082,luma);
      float a=(rnd(id+13.)-.5)*mix(mix(1.50,.55,step(.5,palette)),.23,studio);
      vec3 grey=vec3(dot(f,vec3(.299,.587,.114)));
      vec3 axis=vec3(.5773503);
      vec3 rotated=f*cos(a)+cross(axis,f)*sin(a)+axis*dot(axis,f)*(1.-cos(a));
      rotated=mix(grey,rotated,.83+.34*rnd(id+17.));
      float variation=.83+.36*rnd(id+37.);
      vec3 glyphColor=clamp(rotated,0.,1.)*ink*lightMask*variation*1.8;
      glyphColor+=f*ink*smoothstep(.76,1.,luma)*.32;
      float vignette=1.-.23*smoothstep(.24,.74,length(uv-.5));
      float focusWidth=mix(.43,.235,smoothstep(.7,1.4,resolution.x/resolution.y));
      float mobile=1.-smoothstep(.72,1.15,resolution.x/resolution.y);
      float focus=1.-mix(.44,.86,mobile)*heroFocus*exp(-pow(abs(uv.x-.5)/mix(focusWidth,.49,mobile),4.)-pow(abs(uv.y-.49)/mix(.35,.39,mobile),4.));
      // Leave the central reading column visually calm in case studies.
      float caseWidth=mix(.285,.48,mobile);
      focus*=1.-caseFocus*.64*exp(-pow(abs(uv.x-.5)/caseWidth,6.));
      // Fine, continuously changing pixel grain, including the dark areas.
      float grain=0.;
      if(grainStrength>0.) grain=(rnd(floor(xy)+vec2(floor(t*60.)*19.17,floor(t*60.)*7.31))-.5)*2.*grainStrength;
      vec3 base=themeBase;
      float amount=strength*vignette*focus*mix(1.,1.30,custom);
      vec3 col=base+glyphColor*amount+grain;
      if(themeMode>.5){
        // Extract the source hue instead of mixing every mark into pale grey.
        float peak=max(rotated.r,max(rotated.g,rotated.b));
        float low=min(rotated.r,min(rotated.g,rotated.b));
        float delta=max(peak-low,.001);
        float hueAngle=peak==rotated.r?(rotated.g-rotated.b)/delta:
                       peak==rotated.g?2.+(rotated.b-rotated.r)/delta:
                       4.+(rotated.r-rotated.g)/delta;
        float h6=fract(hueAngle/6.)*6.;
        if(peak-low<.035)h6=fract(uv.x*.8+uv.y*.6+t*.012)*6.;
        // White: Rose & cobalt (approved palette).
        vec3 a0=vec3(0.84705882,0.10588235,0.44705882);
        vec3 a1=vec3(0.93333333,0.42745098,0.52941176);
        vec3 a2=vec3(0.74901961,0.20392157,0.49019608);
        vec3 a3=vec3(0.20000000,0.28235294,0.72941176);
        vec3 a4=vec3(0.09803922,0.24705882,0.77254902);
        vec3 a5=vec3(0.41176471,0.16470588,0.71372549);
        if(themeMode>1.5){
          // Pink: Black cherry (approved palette).
          a0=vec3(0.18823529,0.04705882,0.12549020);
          a1=vec3(0.30588235,0.06666667,0.17254902);
          a2=vec3(0.21568627,0.06666667,0.15686275);
          a3=vec3(0.12549020,0.07058824,0.12156863);
          a4=vec3(0.16078431,0.06274510,0.17647059);
          a5=vec3(0.27058824,0.07058824,0.18431373);
        }
        vec3 pigment;
        if(h6<1.)pigment=mix(a0,a1,h6);
        else if(h6<2.)pigment=mix(a1,a2,h6-1.);
        else if(h6<3.)pigment=mix(a2,a3,h6-2.);
        else if(h6<4.)pigment=mix(a3,a4,h6-3.);
        else if(h6<5.)pigment=mix(a4,a5,h6-4.);
        else pigment=mix(a5,a0,h6-5.);
        float coverage=clamp(ink*lightMask*variation*peak*2.85,0.,1.);
        float opacity=clamp(coverage*amount*mix(1.82,2.10,step(1.5,themeMode)),0.,.94);
        col=mix(base,pigment,opacity)+grain*.55;
      }
      gl_FragColor=vec4(clamp(col,0.,1.),1.);
    }
  `;
  function shader(type,src){const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s;}
  function program(src,uniforms){const p=gl.createProgram();const v=shader(gl.VERTEX_SHADER,vertex),f=shader(gl.FRAGMENT_SHADER,src);gl.attachShader(p,v);gl.attachShader(p,f);gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));const u={};for(const k of uniforms)u[k]=gl.getUniformLocation(p,k);return {p,u,loc:gl.getAttribLocation(p,'pos')};}
  const quad=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,quad);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
  let p1,p2;
  try {p1=program(field,['size','screenSize','pointer','lagPointer','wakePower','compositionShift','scrollPhase','scrollEnergy','t','palette','strength']);p2=program(post,['fieldTex','glyphTex','resolution','grid','cell','t','strength','grainStrength','palette','customGlyphs','heroFocus','caseFocus','themeMode','themeBase']);}catch(e){console.warn('Spectrum Flow unavailable:',e);return;}
  const atlas=document.createElement('canvas');atlas.width=320;atlas.height=96;
  const ctx=atlas.getContext('2d');ctx.fillStyle='#000';ctx.fillRect(0,0,320,96);ctx.fillStyle='#fff';ctx.font='bold 43px ui-monospace, Menlo, monospace';ctx.textAlign='center';ctx.textBaseline='middle';
  [...' .:-=+*#%@'].forEach((ch,i)=>ctx.fillText(ch,i*32+16,24));
  // Studio symbol atlas: designed marks rather than dense keyboard characters.
  function mark(i,draw){ctx.save();ctx.translate(i*32+16,72);ctx.lineWidth=3.0;ctx.strokeStyle='#fff';ctx.fillStyle='#fff';ctx.lineCap='round';ctx.lineJoin='round';draw();ctx.restore();}
  function dot(x,y,r){ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();}
  function line(x1,y1,x2,y2){ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();}
  mark(1,()=>dot(0,0,2.1));
  mark(2,()=>{dot(-5,0,2.);dot(5,0,2.);});
  mark(3,()=>line(-7,0,7,0));
  mark(4,()=>line(-13,0,13,0));
  mark(5,()=>{line(-12,0,12,0);line(0,-7,0,7);});
  mark(6,()=>{line(-9,-9,9,9);line(-9,9,9,-9);dot(0,0,2.2);});
  mark(7,()=>{ctx.beginPath();ctx.moveTo(0,-10);ctx.lineTo(9,0);ctx.lineTo(0,10);ctx.lineTo(-9,0);ctx.closePath();ctx.stroke();});
  mark(8,()=>{line(-10,-5,-10,-11);line(-10,-11,-4,-11);line(4,-11,10,-11);line(10,-11,10,-5);line(-10,5,-10,11);line(-10,11,-4,11);line(4,11,10,11);line(10,11,10,5);dot(0,0,3.8);});
  mark(9,()=>{ctx.beginPath();ctx.moveTo(0,-16);ctx.quadraticCurveTo(2,-3,13,0);ctx.quadraticCurveTo(2,3,0,16);ctx.quadraticCurveTo(-2,3,-13,0);ctx.quadraticCurveTo(-2,-3,0,-16);ctx.fill();});
  function tex(){const x=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,x);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);return x;}
  const glyph=tex();gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,atlas);
  const texture=tex();gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);
  const fb=gl.createFramebuffer();let w=0,h=0,gw=0,gh=0,cw=0,ch=0;
  let x=.5,y=.5,tx=.5,ty=.5,lx=.5,ly=.5,wakePower=0;
  let scrollPhase=0,scrollEnergy=0,dirty=true,last=0,elapsed=0,enabled=false,raf=0,timer=0,lastInput=-1e9,lost=false;
  let viewWidth=0,viewHeight=0,themeMode=0,themeBase=[9/255,9/255,11/255],currentTheme='';
  function baseColor(theme){
    if(theme==='dark')return [9/255,9/255,11/255];
    if(theme==='pink')return [237/255,46/255,142/255];
    const value=getComputedStyle(root).getPropertyValue('--bg').trim();
    const hex=value.match(/^#([0-9a-f]{6}|[0-9a-f]{3})$/i);
    if(hex){
      const str=hex[1].length===3?[...hex[1]].map(c=>c+c).join(''):hex[1];
      return [0,2,4].map(i=>parseInt(str.slice(i,i+2),16)/255);
    }
    return [246/255,248/255,251/255];
  }
  function resize(){
    viewWidth=Math.max(1,innerWidth);viewHeight=Math.max(1,innerHeight);
    // Cap total output work even on Retina and 4K. Case pages are lower cost.
    const max=coarse?480000:home?1000000:600000;
    const ratio=Math.min(devicePixelRatio||1,coarse?1:1.25,Math.sqrt(max/(viewWidth*viewHeight)));
    w=Math.max(1,Math.floor(viewWidth*ratio));h=Math.max(1,Math.floor(viewHeight*ratio));
    canvas.width=w;canvas.height=h;
    cw=prefs.cell*.62*ratio;ch=prefs.cell*ratio;
    gw=Math.ceil(w/cw);gh=Math.ceil(h/ch);
    gl.bindTexture(gl.TEXTURE_2D,texture);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gw,gh,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
    gl.bindFramebuffer(gl.FRAMEBUFFER,fb);
    gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,texture,0);
    if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('Framebuffer incomplete');
    gl.bindFramebuffer(gl.FRAMEBUFFER,null);dirty=true;
    canvas.dataset.renderSize=w+'x'+h;
    canvas.dataset.fieldSize=gw+'x'+gh;
  }
  function use(o){gl.useProgram(o.p);gl.bindBuffer(gl.ARRAY_BUFFER,quad);gl.enableVertexAttribArray(o.loc);gl.vertexAttribPointer(o.loc,2,gl.FLOAT,false,0,0);}
  function render(now){const dt=Math.min(.2,Math.max(0,(now-last)/1000));last=now;
    if(!prefs.paused){
      elapsed+=dt;
      const scrollTarget=prefs.scrollFlow?Math.max(0,window.scrollY)/Math.max(1,innerHeight):0;
      const scrollEase=1-Math.exp(-dt/.29);
      const oldPhase=scrollPhase;
      scrollPhase+=(scrollTarget-scrollPhase)*scrollEase;
      const velocity=Math.max(-1,Math.min(1,(scrollPhase-oldPhase)/Math.max(dt,.001)*.22));
      scrollEnergy+=(velocity-scrollEnergy)*(1-Math.exp(-dt/.17));
    }
    const ease=1-Math.exp(-dt/0.165);x+=(tx-x)*ease;y+=(ty-y)*ease;
    const lagEase=1-Math.exp(-dt/.48);lx+=(x-lx)*lagEase;ly+=(y-ly)*lagEase;
    const targetWake=Math.min(1,Math.hypot(x-lx,y-ly)*6.5);
    wakePower+=(targetWake-wakePower)*(1-Math.exp(-dt/.23));
    gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.viewport(0,0,gw,gh);use(p1);gl.uniform2f(p1.u.size,gw,gh);gl.uniform2f(p1.u.screenSize,w,h);gl.uniform1f(p1.u.compositionShift,25/viewWidth);gl.uniform2f(p1.u.pointer,x,y);gl.uniform2f(p1.u.lagPointer,lx,ly);gl.uniform1f(p1.u.wakePower,wakePower);gl.uniform1f(p1.u.scrollPhase,scrollPhase);gl.uniform1f(p1.u.scrollEnergy,scrollEnergy);gl.uniform1f(p1.u.t,elapsed);gl.uniform1f(p1.u.palette,prefs.palette);gl.uniform1f(p1.u.strength,prefs.opacity);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,w,h);use(p2);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,texture);gl.uniform1i(p2.u.fieldTex,0);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,glyph);gl.uniform1i(p2.u.glyphTex,1);gl.uniform2f(p2.u.resolution,w,h);gl.uniform2f(p2.u.grid,gw,gh);gl.uniform2f(p2.u.cell,cw,ch);gl.uniform1f(p2.u.t,elapsed);gl.uniform1f(p2.u.strength,prefs.opacity);gl.uniform1f(p2.u.grainStrength,prefs.grain);gl.uniform1f(p2.u.palette,prefs.palette);gl.uniform1f(p2.u.customGlyphs,prefs.custom?1:0);gl.uniform1f(p2.u.caseFocus,casePage?1:0);gl.uniform1f(p2.u.themeMode,themeMode);gl.uniform3fv(p2.u.themeBase,themeBase);gl.uniform1f(p2.u.heroFocus,home?1-Math.min(1,Math.max(0,(window.scrollY/Math.max(1,viewHeight)-.25)/.85)):0);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);dirty=false;}
  function stop(){
    if(raf)cancelAnimationFrame(raf);
    if(timer)clearTimeout(timer);
    raf=timer=0;
  }
  function frame(now){
    raf=0;
    if(!enabled||document.hidden||lost)return;
    if(root.classList.contains('theme-wave-active')){timer=setTimeout(()=>{timer=0;wake();},100);return;}
    const active=now-lastInput<1050;
    const fps=home?(coarse?(active?24:10):(active?45:15)):(coarse?(active?18:8):(active?24:10));
    // Use real elapsed time; idle animation never runs at display refresh.
    const interval=1000/fps;
    if(!prefs.paused && now-last < interval-1){
      timer=setTimeout(()=>{timer=0;wake();},Math.max(1,interval-(now-last)-4));return;
    }
    if(!prefs.paused||dirty)render(now);
    if(canvas.dataset.fpsCap!==String(fps))canvas.dataset.fpsCap=String(fps);
    if(!prefs.paused){timer=setTimeout(()=>{timer=0;wake();},Math.max(0,1000/fps-8));}
  }
  function wake(){
    if(!raf&&!timer&&enabled&&!document.hidden&&!lost)raf=requestAnimationFrame(frame);
  }
  function markInput(){
    if(!enabled||prefs.paused)return;
    const now=performance.now(), wasIdle=now-lastInput>=1050;
    lastInput=now;
    if(wasIdle&&timer){clearTimeout(timer);timer=0;}
    wake();
  }
  function setTheme(){
    const theme=root.dataset.theme||'dark';
    const next=['dark','light','pink'].includes(theme)&&!lost;
    if(next===enabled && theme===currentTheme)return;
    const wasEnabled=enabled;
    currentTheme=theme;enabled=next;canvas.hidden=!enabled;
    root.classList.toggle('spectrum-flow-active',enabled);
    if(!enabled){stop();return;}
    themeMode=theme==='dark'?0:theme==='light'?1:2;
    themeBase=baseColor(theme);
    // The chosen palette has a separate intensity for the homepage and case study.
    const themeSettings={
      dark:{name:'Spectrum',opacity:home?.50:.20,grain:home?.05:.02},
      light:{name:'Rose & cobalt',opacity:home?.85:.20,grain:0},
      pink:{name:'Black cherry',opacity:home?.85:.20,grain:0}
    }[theme];
    prefs.opacity=themeSettings.opacity;
    prefs.grain=themeSettings.grain;
    canvas.dataset.palette=themeSettings.name;
    canvas.dataset.intensity=String(prefs.opacity);
    canvas.dataset.grain=String(prefs.grain);
    root.style.setProperty('--spectrum-base',themeBase.map(v=>Math.round(v*255)).join(', '));
    canvas.dataset.theme=theme;
    last=performance.now();dirty=true;
    if(prefs.paused)scrollPhase=Math.max(0,window.scrollY)/Math.max(1,innerHeight);
    try{if(!wasEnabled)resize();render(last);wake();}
    catch(e){enabled=false;lost=true;canvas.hidden=true;root.classList.remove('spectrum-flow-active');stop();console.warn('Spectrum Flow fallback:',e);}
  }
  canvas.dataset.intensity=String(prefs.opacity);
  canvas.dataset.grain=String(prefs.grain);
  canvas.dataset.glyphSize=String(prefs.cell);
  document.body.prepend(canvas);
  new MutationObserver(setTheme).observe(root,{attributes:true,attributeFilter:['data-theme']});
  addEventListener('resize',()=>{if(!enabled)return;resize();markInput();wake();},{passive:true});
  if(!coarse)addEventListener('pointermove',e=>{if(prefs.paused)return;tx=e.clientX/Math.max(1,viewWidth);ty=1-e.clientY/Math.max(1,viewHeight);markInput();},{passive:true});
  addEventListener('scroll',markInput,{passive:true});
  reduced.addEventListener('change',()=>{prefs.paused=reduced.matches;dirty=true;stop();wake();});
  document.addEventListener('visibilitychange',()=>{stop();if(!document.hidden){last=performance.now();wake();}});
  addEventListener('pagehide',stop);
  addEventListener('pageshow',()=>{last=performance.now();wake();});
  canvas.addEventListener('webglcontextlost',()=>{lost=true;enabled=false;canvas.hidden=true;root.classList.remove('spectrum-flow-active');stop();});
  setTheme();
})();
