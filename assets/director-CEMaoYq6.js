const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./london-district-1VrC33mN.js","./three.module-CeVBJVoU.js","./liquid-pass-ydJb9jFh.js","./water-DwLwTTV0.js","./rolldown-runtime-DK3Fl9T5.js","./index-DmhtpOXj.js","./index-D1WYIuml.css","./terrestrial-reflection-CcsL5jZQ.js","./bodies-CgISoPnV.js"])))=>i.map(i=>d[i]);
import{AmbientLight as e,BufferAttribute as t,BufferGeometry as n,CircleGeometry as r,Color as i,CylinderGeometry as a,DataTexture as o,DirectionalLight as s,DynamicDrawUsage as c,Float32BufferAttribute as l,Group as u,HalfFloatType as d,IcosahedronGeometry as f,InstancedBufferAttribute as p,InstancedBufferGeometry as m,InstancedMesh as h,LineBasicMaterial as g,LineLoop as _,LineSegments as v,MathUtils as y,Matrix4 as b,Mesh as x,MeshBasicMaterial as S,MeshPhongMaterial as C,MeshStandardMaterial as w,Object3D as T,OrthographicCamera as E,PerspectiveCamera as D,PlaneGeometry as O,Points as k,Quaternion as ee,Raycaster as te,RedFormat as ne,RepeatWrapping as A,RingGeometry as j,Scene as re,ShaderMaterial as M,SphereGeometry as N,TextureLoader as P,TorusGeometry as F,UnsignedByteType as I,Vector2 as L,Vector3 as R,Vector4 as ie,WebGLRenderTarget as ae,WebGLRenderer as oe}from"./three.module-CeVBJVoU.js";import{a as se,c as z,d as ce,i as le,l as B,n as V,o as ue,r as de,s as fe,u as pe}from"./index-DmhtpOXj.js";import{a as me,c as he,d as H,i as ge,l as U,m as W,n as _e,o as G,p as K,t as ve,u as q}from"./water-DwLwTTV0.js";import{n as ye,t as be}from"./field-BLcISEV2.js";import{i as xe}from"./earth-B5E4yVB2.js";import{t as Se}from"./forest-figure-DMCqRHNh.js";function Ce(e){let t=e?576:320,n=e?56:32,r=new O(1,1,t,n),i=r.attributes.position,a=r.attributes.uv,o=e=>new R(1.426*Math.cos(e),1.356*Math.sin(e),.195*Math.sin(2*e+.52)+.06*Math.sin(3*e-.1)),s=new R(0,0,1),c=new R,l=new R;for(let e=0;e<=t;e++){let r=Math.PI*2*e/t,u=o(r),d=o(r+25e-5).sub(o(r-25e-5)).normalize();c.crossVectors(d,s).normalize().applyAxisAngle(d,1.03*Math.sin(r*2-.23)+.63*Math.cos(r+.68)),l.crossVectors(c,d).normalize();let f=.123+.062*Math.sin(2*r+.6)+.021*Math.cos(r-.48),p=e=>Math.sign(e)*Math.abs(e)**.72;for(let r=0;r<=n;r++){let o=r*Math.PI*2/n,s=u.clone().addScaledVector(c,f*p(Math.cos(o))).addScaledVector(l,.072*p(Math.sin(o))),d=r*(t+1)+e;i.setXYZ(d,s.x,s.y,s.z),a.setXY(d,e/t,r/n)}}r.computeVertexNormals();let u=r.attributes.normal;function d(e,t){let n=new R().fromBufferAttribute(u,e).add(new R().fromBufferAttribute(u,t)).normalize();u.setXYZ(e,n.x,n.y,n.z),u.setXYZ(t,n.x,n.y,n.z)}for(let e=0;e<=n;e++)d(e*(t+1),e*(t+1)+t);for(let e=0;e<=t;e++)d(e,n*(t+1)+e);return r.computeBoundingSphere(),r}var we=`
 varying vec3 N,V,L;
 varying vec2 st;
 void main(){
   vec4 v=modelViewMatrix*vec4(position,1.);
   V=-v.xyz;N=normalMatrix*normal;st=uv;L=position;
   gl_Position=projectionMatrix*v;
 }
`,Te=`
 uniform float time,umbra,spread,drive,hasPlate;
 uniform vec3 key;
 uniform sampler2D plate;
 uniform vec2 size;
 uniform sampler2D inlays;
 varying vec3 N,V,L;varying vec2 st;
 float strip(float d,float s){return exp(-d*d/(s*s));}
 float fine(float x,float w){
   return 1.-smoothstep(w*.35,w+fwidth(x),abs(x));
 }
 vec3 boxlight(vec3 r){
    float u=r.x+.42*r.z+.16*sin(time*.34);
    float v=r.y+.31*r.x+.14*cos(time*.17);
    float hl=strip(u+.6,.14)*.33+strip(u+.63,.026)*.96+strip(u+.575,.012)*.76;
    float soft=strip(v-.62,.26)*.19+strip(v-.52,.07)*.74+strip(v-.46,.021)*.63;
    float blue=strip(u-.62,.17)+strip(v+.45,.046)*.5;
    float amber=strip(v+.88,.23)+strip(u-.18,.086)*.61;
    return vec3(.74,1.,.97)*(hl+soft)+vec3(.19,.52,.95)*blue*.89+
       vec3(.99,.76,.49)*amber*.79+vec3(.77,.94,1.25)*pow(max(0.,dot(r,normalize(vec3(-.38,.72,.55)))),96.)*.87;
 }
 void main(){
   vec3 view=normalize(V),n=normalize(N);
   if(dot(n,view)<0.)n=-n;
   vec3 ref=reflect(-view,n);
   float incidence=max(0.,dot(view,n));
   float rim=pow(1.-incidence,2.4);
   float phase=st.x*6.2831853;
   float cut=st.y;
   float shine=.5+.5*sin(phase*2.-time*.31+1.14);
   float warmth=pow(.5+.5*cos(phase*2.+1.8-time*.18),2.);
   float facing=clamp(.5+.5*dot(normalize(L.xy),normalize(key.xy)),0.,1.);
   vec3 cold=vec3(.28,.78,.91),warm=vec3(1.,.65,.35);
   vec3 metal=mix(mix(cold,vec3(.7,.69,.99),shine),warm,.75*warmth+.2*umbra);
   vec3 prismatic=.6+.4*cos(6.283185*(vec3(.03,.31,.6)+
       1.02*incidence+.36*sin(phase*3.-.24*time)+.035*ref.y));
   vec3 box=boxlight(ref);
   vec3 rev=boxlight(reflect(-view,normalize(n+vec3(.09,-.035,.027))));
   vec2 screen=gl_FragCoord.xy/max(size,vec2(1.));
   vec3 ray=refract(-view,n,.667);
   vec2 bend=(ray.xy+view.xy)*.147*vec2(size.y/max(size.x,1.),1.);
   vec3 transmit=vec3(.0);
   if(hasPlate>.5){
     transmit=vec3(texture2D(plate,screen+bend*1.063).r,texture2D(plate,screen+bend).g,texture2D(plate,screen+bend*.935).b);
     transmit+=texture2D(plate,screen-bend*.7).rgb*.18;
   }
   vec3 glass=vec3(.018,.029,.036)+metal*(.012+.043*shine);
   glass+=transmit*vec3(.81,.93,.95)*(.66-.46*rim);
   float bevel=pow(abs(cos(cut*6.2831853)),6.);
   float light=(.42+.58*facing)*(.62+.38*shine);
   glass+=box*(.095+.59*rim+.47*bevel)*light;
   glass+=rev*metal*.13*light;
   glass+=prismatic*(.083+.52*rim)*(.42+box)*light;
   glass+=pow(rim,1.5)*vec3(.57,.79,.92)*(.11+.57*shine)*light;
   float inner=strip(cut-.29,.053)+strip(cut-.82,.044);
   float rails=fine(cut-.177,.0032)+fine(cut-.195,.0019)+fine(cut-.405,.0023)+fine(cut-.912,.0041);
   glass+=metal*(.105*inner+.49*rails)*(.19+.77*shine)*(.49+box);
   // Thirteen engraved marks occupy a single run on the front facet.
   float meter=st.x*${z.length}.,sector=floor(meter);
   float state=texture2D(inlays,vec2((min(sector,${z.length-1}.)+.5)/${z.length}.,.5)).r*255.;
   vec2 marks=vec2((fract(meter)-.5)*5.1,(cut-.28)*4.2);
   float slot=length(vec2(marks.x,max(abs(marks.y)-.051,0.)));
   float pin=fine(slot,.037);
   float lip=fine(slot-.051,.011);
   vec3 diode=mix(vec3(.84,.93,.99),vec3(.34,.9,1.),step(.5,state));
   diode=mix(diode,vec3(.72,1.,.60),step(1.5,state));
   float energy=step(.5,state)*.97+drive*.22+umbra*.2;
   glass=mix(glass,diode*(.038+energy),pin);
   glass+=diode*(lip*.32+exp(-slot*13.)*energy*.45);
   float tick=abs(fract(st.x*312.)-.5);
   glass+=vec3(.43,.59,.65)*fine(tick,.086)*fine(cut-.385,.019)*(.12+.4*shine);
   float shaft=pow(max(0.,cos(phase-2.15+.36*sin(time*.33)+umbra*1.8)),13.);
   float thread=sin(phase*4.+time*.6+cut*5.);
   float lime=strip(ref.y+.24+.07*thread,.093)*(.34+.66*warmth);
   glass+=vec3(.61,.84,.31)*lime*(.05+.73*bevel+.26*rim);
   glass+=mix(vec3(.66,.9,1.),vec3(1.,.81,.57),umbra)*shaft*(.21+.36*bevel+.68*rim)*(.44+.58*box);
   gl_FragColor=vec4(glass*(1.-.74*spread),1.);
 }`;function Ee(e,t,n){let r=n.quality!==`performance`,i=new u;e.add(i);let a=new Uint8Array(z.length),s=U(),c=U(new o(a,z.length,1,ne));c.value.needsUpdate=!0;let l={plate:U(null),size:U(new L(1,1)),hasPlate:U()},d=new M({uniforms:{...t,...l,inlays:c,drive:s},vertexShader:we,fragmentShader:Te,side:1}),f=he(i,Ce(r),d),p=null;function m(e,t,r,o,u,d,m,h){let g=window.atlasPaths;if(g!==p){p=g;for(let[e,t]of z.entries())a[e]=g?.done?.includes(t.id)?2:+!!g?.saved?.includes(t.id);c.value.needsUpdate=!0}s.value=m,f.visible=n.fx!==`off`,f.layers.set(n.quality===`performance`?0:6),n.quality===`performance`&&(l.hasPlate.value=0,l.plate.value=null),i.rotation.set(.28-.21*u+.075*Math.sin(e*.22)-.46*h,-.41+.33*o+.115*Math.cos(e*.17)-.28*Math.sin(r*.62)+.82*h,.37+.057*Math.sin(e*.26)+t*.39+.19*h,`YXZ`),f.rotation.z=e*.064+r*.18+.35*(1-d)+t*.58,i.scale.setScalar(1+t*.82+m*.006)}return m.dispose=()=>c.value.dispose(),m.optical=l,m}function De(e,t,n={}){let r=new u,i=new u;r.add(i);let a=U(),o=U(W(-.8,.48,-1.31).normalize()),s=[],c={time:e,key:o,spread:a,umbra:U(0)},l=Ee(r,c,n),d=new P,f=!1;for(let[e,n]of[[`city`,`earth_night.jpg`],[`cloud`,`earth_clouds.png`],[`terrain`,`earth-elevation.jpg`]]){let r=d.load(`./earth/`+n,()=>{f||t()});r.wrapS=A,r.anisotropy=4,c[e]=U(r),s.push(r)}he(i,new N(1,168,100),new M({uniforms:c,vertexShader:`varying vec3 v,n;varying vec2 q;
 void main(){vec4 p=modelViewMatrix*vec4(position,1.);v=-p.xyz;n=normalMatrix*normal;q=uv;gl_Position=projectionMatrix*p;}`,fragmentShader:`varying vec3 v,n; varying vec2 q;uniform sampler2D city,cloud,terrain;uniform vec3 key;uniform float time,spread,umbra;
 void main(){
   vec3 N=normalize(n),V=normalize(v);
   float eye=clamp(dot(N,V),0.,1.),l=dot(N,key);
   float rim=1.-eye;
   vec2 st=q+vec2(.0004*time,0.);
   vec3 cityTex=texture2D(city,q).rgb;
   float land=texture2D(terrain,q).r;
   float cirrus=texture2D(cloud,st).r;
   float slope=texture2D(terrain,q+vec2(.001,-.001)).r-land;
   float cut=clamp(l+slope*.32,0.,1.);
   float penumbra=smoothstep(-.31,.16,l);
   float shadow=texture2D(cloud,st+vec2(.002,.001)).r;
   float cityLights=clamp((cityTex.r-.42*cityTex.b-.009)*2.75,0.,1.);
   float spreadCity=texture2D(city,q,2.6).r;
   cityLights=mix(cityLights,clamp(3.6*(cityTex.r-spreadCity)+.27*cityLights,0.,1.),.61);
   vec3 midnight=vec3(.011,.021,.035)+vec3(.053,.121,.166)*max(0.,land-.32);
   vec3 day=mix(vec3(.035,.135,.2),vec3(.26,.37,.37),smoothstep(.48,.84,land));
   vec3 earth=mix(midnight,day*min(1.,.17+cut*2.7),penumbra)*(1.-shadow*.5);
   float sea=1.-smoothstep(.41,.54,land);
   earth+=vec3(.95,.83,.62)*sea*pow(max(0.,dot(reflect(-V,N),key)),28.)*.81;
   vec3 silver=vec3(.75,.88,.95)*(.11+max(0.,l+.12)*1.51);
   earth=mix(earth,silver,cirrus*cirrus*(.35+.5*penumbra));
   earth+=vec3(1.,.76,.44)*pow(cityLights,1.07)*(1.-smoothstep(-.46,.04,l))*(1.-cirrus*.55)*1.4;
   float side=smoothstep(-.72,.53,l);
   vec3 daylight=mix(vec3(.07,.26,.48),vec3(.34,.63,.71),side);
   daylight=mix(daylight,vec3(.82,.37,.095),umbra);
   earth+=daylight*pow(max(0.,rim),2.75)*(.1+.55*side)+vec3(.77,.91,1.)*pow(rim,12.)*side;
   earth+=vec3(.18,.33,.41)*pow(rim,.74)*penumbra;
   float towards=pow(max(0.,dot(normalize(N.xy),normalize(key.xy))),36.);
   earth+=vec3(1.2,.82,.54)*towards*pow(rim,3.);
   float edge=smoothstep(.10,.21,fract(q.y*112.+q.x*36.));
   float dissolve=smoothstep(.14,.72,spread)*(1.-smoothstep(.46,.89,land+.24*cirrus+.12*edge));
   gl_FragColor=vec4(earth*(1.-dissolve)+vec3(.14,.55,.78)*dissolve*cityLights,1.);
 }`}));let p=he(r,new N(1.33,120,72),new M({side:1,transparent:!0,depthWrite:!1,blending:2,uniforms:c,vertexShader:`varying vec3 p,c;void main(){vec4 v=modelViewMatrix*vec4(position,1.);p=v.xyz;c=modelViewMatrix[3].xyz;gl_Position=projectionMatrix*v;}`,fragmentShader:`uniform vec3 key;uniform float umbra;varying vec3 p,c;void main(){
     vec3 ray=normalize(p),d=ray*dot(ray,c)-c;
     float h=max(0.,length(d)-1.);vec3 n=normalize(d);
     float k=dot(n,key);float side=.031+.97*smoothstep(-.44,.49,k);
     float hot=pow(max(0.,dot(normalize(n.xy),normalize(key.xy))),44.);
     vec3 color=vec3(.07,.23,.31)*exp(-h*18.)+.47*vec3(.68,.93,1.)*exp(-h*115.);
     color=mix(color,color.bgr*vec3(1.24,.82,.46),umbra);
     color+=hot*vec3(.8,.39,.14)*exp(-h*10.);
     gl_FragColor=vec4(color*side*(1.-smoothstep(.17,.32,h)),1.);
   }`}));p.renderOrder=1;let m=new u;r.add(m);let h=G(`#ffe3be`,1.01,.93,1.45),g=G(`#d4eaef`,3.2,.044,1.05),_=G(`#ffdda7`,.12,.14,2);return m.add(h,g,_),{root:r,optical:l.optical,dispose(){f=!0,l.dispose(),s.forEach(e=>e.dispose())},update(e,t,n,r,s,u,d,f){c.umbra.value=f,a.value=t,l(e,t,n,r,s,u,d,f);let p=2.36+.19*Math.sin(e*.155)+.15*r-.47*(1-u)-2.03*f,_=Math.cos(p),v=Math.sin(p);o.value.set(_,v,-1.44+.32*Math.sin(e*.26)+1.18*f).normalize(),i.rotation.set(.35+.13*s+.1*Math.sin(.25*e),-1.84+.036*e+n-.61*f,-.18+r*.074);let y=1/Math.max(1.02,u*5.1+2.22-2.73*f),b=Math.sqrt(1-y*y);m.position.set(_*b*1.016,v*b*1.016,y+.03),h.material.opacity=(.64+.17*Math.sin(.6*e)+d*.88)*(1-t),g.material.opacity=(1-t)*(.33+.13*Math.sin(e*.81))}}}var Oe=`
 uniform float time,swirl,umbra,open,pulse,fade;
 vec3 stem(float s,float side){
   float twist=s*2.33+swirl*.24+umbra*.96+.14*sin(time*.33+s*1.7);
   float r=1.33-.29*s+.088*sin(s*3.+time*.16);
   return vec3(side*r*cos(twist)+s*.17,s*-3.85-.23,
           side*r*sin(twist)*.73-.57+.13*sin(time*.33));
 }
`;function ke(e,r){let i=new u,a=r?14500:32e3,o=H(17426),s=new Float32Array(a*3),c=new Float32Array(a*4),d=()=>o()+o()+o()+o()-2;for(let e=0;e<a;e++)s.set([d(),d(),d()],e*3),c.set([o(),o(),o(),o()],e*4);let f=new n;f.setAttribute(`position`,new t(s,3)),f.setAttribute(`seed`,new t(c,4));let p={depthWrite:!1,transparent:!0,blending:2,uniforms:e},m=new k(f,new M({...p,vertexShader:Oe+`
 attribute vec4 seed;
 varying vec3 hue;
 varying float coc,opacity;
 uniform vec3 strike,trail[7];
 uniform float pixels,aspect;
 void main(){
    float side=seed.w<.5?-1.:1.;
    float v=fract(seed.x-time*(.016+.028*seed.y));
    float y=v*1.28;
    float conch=seed.z*31.4159+4.7*y+time*.29;
    vec3 pt=stem(y,side);
    float glow=.5+.5*sin(y*7.2-time*.71+seed.z);
    float width=.275+.415*glow+.68*pow(seed.y,6.)+.05*sin(conch);
    vec3 off=vec3(position.x+cos(conch)*.34,position.y*.54,position.z*1.13+.29*sin(conch));
    pt+=off*width;
    float farDust=pow(fract(2.*seed.w),13.);
    pt+=vec3(position.x*2.,abs(position.y)*3.,2.65)*farDust;
    pt.z+=seed.x*open*3.4;
    vec4 eye=modelViewMatrix*vec4(pt,1.);
    vec2 screen=projectionMatrix[1][1]*eye.xy/max(.16,-eye.z);
    screen.x/=aspect;
    float pressure=0.;
    for(int i=0;i<7;i++){
       vec2 delta=(screen-trail[i].xy)*vec2(aspect,1.);
       float push=exp(-18.*dot(delta,delta))*trail[i].z;
       pressure+=push;
       eye.xy+=push*(delta*.73+vec2(-delta.y,delta.x)*.58);
    }
    vec2 radius=(screen-strike.xy)*vec2(aspect,1.);
    float dt=max(time-strike.z,0.);
    float wave=exp(-17.*abs(length(radius)-.95*(1.-exp(-3.3*dt)))-2.8*dt)*smoothstep(0.,.065,dt);
    eye.xy+=radius*wave*1.06;
    eye.z+=pressure*.16+wave*.49;
    float z=-eye.z;
    coc=smoothstep(1.36,4.3,abs(z-(7.58-2.62*umbra)));
    float grain=pow(seed.z,18.);
    float gold=smoothstep(.5,.73,.22*seed.y+.68*seed.z+.13*glow);
    hue=mix(vec3(.33,.78,.74),vec3(.9,.96,.46),gold);
    hue=mix(hue,vec3(.8,1.,.92),.31*glow+min(.31,pressure));
    float pulseLight=.38+.62*glow;
    float focus=exp(-dot(off,off)*.72);
    float beam=pow(abs(sin(5.15*y-time*.55+side*.79)),9.);
    float light=(.08+.52*focus+.21*grain)*(.24+.41*pulseLight+.43*beam);
    opacity=1.67*light*fade*smoothstep(.0,.26,v)*(1.-smoothstep(.81,1.,v));
    opacity*=smoothstep(.51,1.86,z)*(1.-.68*coc)*(.81+.19*sin(time*.81+position.y*47.));
    float pocket=1.-smoothstep(.63,1.11,aspect);
    opacity*=1.-pocket*(.23+.67*(1.-smoothstep(-.72,-.35,screen.y)));
    opacity*=(1.+pressure*.6+pulse+wave*1.37)*(1.-.86*open);
    gl_PointSize=clamp((1.27+seed.z*.91+grain*3.18+9.*coc*coc)*pixels*clamp(7.64/max(z,.2),.63,2.75),1.,32.);
    gl_Position=projectionMatrix*eye;
 }`,fragmentShader:`
 varying vec3 hue;varying float coc,opacity;
 void main(){
   vec2 d=gl_PointCoord*2.-1.;float r=length(d);
   float spot=exp(-12.*dot(d+.16,d+.16));
   float body=.38*exp(-3.6*r*r)+.39*exp(-7.*abs(r-.47))+.7*spot;
   float bokeh=(.21+.49*smoothstep(.41,.85,r))*(1.-smoothstep(.76,1.,r));
   gl_FragColor=vec4(hue+vec3(.34*spot),opacity*mix(body,bokeh,coc));
 }`}));m.frustumCulled=!1,m.renderOrder=4,i.add(m);let h=[];for(let e=0;e<2;e++)for(let t=0;t<3;t++)for(let n=0;n<210;n++)for(let r=0;r<2;r++)h.push((n+r)/210,e*2-1,t);let g=new n;g.setAttribute(`position`,new l(h,3));let _=new v(g,new M({...p,vertexShader:Oe+`
   varying vec3 c;
   void main(){
      float y=position.x,side=position.y,fiber=position.z;
      vec3 pt=stem(y,side);
      pt+=fiber*vec3(.037*cos(12.*y+time*.2),-.021,.09*sin(y*9.+time*.24));
      float l=pow(abs(cos(y*6.-time*.32+side)),14.);
      float outer=smoothstep(.0,.21,y)*(1.-smoothstep(.74,1.,y));
      c=mix(vec3(.56,.93,1.),vec3(1.,.81,.49),y)*fade*(.11+.48*l)*(1.-.37*fiber)*outer*(1.-open);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(pt,1.);
   }`,fragmentShader:`varying vec3 c;void main(){gl_FragColor=vec4(c,1.);}`}));return _.frustumCulled=!1,_.renderOrder=3,i.add(_),{root:i,density(e){f.setDrawRange(0,Math.min(a,Math.floor(a*e)))}}}var Ae=`
 uniform float umbra,time,open,fade,pulse,pixels,swirl,aspect;
 uniform vec3 trail[7];
 varying vec3 col;
 varying float strength,focus;
 vec4 current(vec4 a,float motes){
   float t=time*.19+swirl*.11+umbra*1.65,u=a.x,s=a.y,family=floor(a.w),seed=fract(a.w);
   float d=u*2.0-1.;
   float x=d*6.4;
   float valley=exp(-.33*x*x);
   float b=s-.5,parity=family<1.?1.:-1.;
   float z=family<1.?1.22:-1.5;
   x+=.52*b*cos(.6*x-.8*t);
   float w=.97*x+.6*sin(2.2*x+.64*t)+1.2*b-t*.77;
   float gate=sin(.71*x-.31*t+family*2.7+1.1*b);
   float ripple=sin(.48*x+.32*t+b*.8+family*.42);
   z+=1.76*ripple-.47*gate-.9*valley+1.12*b*cos(w);
   float curl=cos(2.4*ripple+.81*b+1.38*sin(.6*x-t*.4));
   float y=-.96-.52*valley+gate*.46+.22*cos(1.48*x+t*.45+b*2.)+.19*curl+.39*b;
   if(family>0.)y+=.95*ripple+.37;
   float stream=sin(b*74.+1.9*sin(x*.56+t)+ripple*2.);
   float heat=.5+.5*cos(x*1.3-1.24*t+s*2.13+family);
   float crest=pow(1.-abs(2.*b),9.)+.35*pow(.5+.5*stream,5.);
   float spread=(a.z-.5)*(.034+.91*pow(seed,4.)+.17*abs(b));
   vec3 p=vec3(x,y+.049*sin(w*3.4)+spread,z+spread);
   p.xy+=umbra*vec2(.16*b,.29*sin(2.6*a.x+seed*.17));
   p.y+=sin(w*1.3+t+seed)*spread*.47;
   p.z+=pow(seed,10.)*.69+.53*open;
   p.x*=mix(.55,1.,smoothstep(.53,1.45,aspect));
   vec4 cam=modelViewMatrix*vec4(p,1.);
   vec4 clip=projectionMatrix*cam;
   vec2 flow=vec2(0.);float lift=0.;
   for(int j=0;j<7;j++){
     vec2 q=clip.xy/max(.1,clip.w)-trail[j].xy;q.x*=aspect;
     float force=trail[j].z*exp(-dot(q,q)*11.);
     flow+=vec2(.35*q.x+.64*q.y,q.y-.5*q.x)*force;
     lift+=force;
   }
   cam.xy+=flow*(1.+.8*a.z);
   cam.z+=lift*(.4+seed*.75);
   cam.y+=open*open*seed*.34;
   float nearLens=1.-smoothstep(1.64,4.1,-cam.z);
   focus=nearLens;
   gl_PointSize=clamp(pixels*(1.21+seed*1.46+pow(seed,10.)*2.8)*(1.+nearLens*3.9+lift*.6),.7,30.);
   vec3 marine=mix(vec3(.04,.44,.61),vec3(.41,.9,.98),heat);
   vec3 flame=mix(vec3(.48,.27,.34),vec3(1.,.71,.38),heat);
   vec3 tone=mix(marine,flame,smoothstep(-.5,.72,sin(.75*x+1.01*t+b*2.5+family*1.2)));
   tone=mix(tone,vec3(1.,.52,.31),umbra*(.43+.42*seed));
   col=mix(tone,vec3(.81,.95,1.),.3*heat+.33*pow(seed,4.));
   float intensity=.23+.73*heat+.31*crest;
   strength=fade*(.123+open*.77+lift*.36)*(1.-smoothstep(.7,.99,abs(d)))*smoothstep(.41,1.94,-cam.z)*(.38+.61*intensity);
   strength*=mix(.45,1.,smoothstep(-.5,1.45,y+1.73));
   strength*=motes>.5?(.15+.78*pow(seed,2.)+.65*crest)*(.25+.77*a.z)*(.27+.73*pow(1.-nearLens,2.))*(.68+.31*sin(seed*9.+t*2.+x)+.31*lift):(.24+.49*crest);
   strength*=1.+pulse*.55;
   return projectionMatrix*cam;
 }
`;function je(e,r){let i=new u,a=H(4242),o=r?63e3:144e3,s=[],c=[],d=[];for(let e=0;e<o;e++){let e=a(),t=a();s.push(a(),t<.29?.5+(a()-.5)*.039:e,a(),+(a()>.55)+a())}let f=r?55:110;for(let e=0;e<f;e++){let t=a(),n=e%2+a()*.54;for(let r=0;r<=180;r++){d.push(r/180,t,.5,n);let i=e*181+r;r>0&&c.push(i-1,i)}}function p(r,a){let o=new n;o.setAttribute(`seed`,new l(r,4)),o.setAttribute(`position`,new t(new Float32Array(3*r.length/4),3)),a&&o.setIndex(c);let s=new M({transparent:!0,depthWrite:!1,blending:2,uniforms:e,vertexShader:Ae+`attribute vec4 seed;void main(){gl_Position=current(seed,`+(a?`0.`:`1.`)+`);}`,fragmentShader:`varying vec3 col;varying float strength,focus;
    void main(){`+(a?`gl_FragColor=vec4(col,.23*strength);`:`float r=2.*length(gl_PointCoord-.5);float light=mix(exp(-4.5*r*r),(.44+.56*smoothstep(.61,.87,r))*(1.-smoothstep(.8,.99,r)),focus);gl_FragColor=vec4(col,light*strength);`)+`}`}),u=a?new v(o,s):new k(o,s);return i.add(u),u.frustumCulled=!1,u.renderOrder=a?2:3,o}let m=p(s,!1);return p(d,!0),{root:i,density(e){m.setDrawRange(0,Math.floor(o*e))}}}function Me(e,r){let i=H(70451),a=r?102400:244e3,o=()=>i()+i()+i()-1.5,s=new Float32Array(a*4),c=new Float32Array(a*3);for(let e=0;e<a;e++){let t=i(),n=i()*K,r=i(),a=i();if(t<.37){let t=1.25+r*r*2.98+.013*o(),l=.36+.64*Math.cos(t*38)**2;c.set([t,n,o()*(.012+.025*r+.032*i()**6)],e*3),s.set([0,a,l*(.18+.82*i()),i()],e*4)}else t<.986?(c.set([(i()-.5)*15,o()*.075,(i()-.58)*9.4],e*3),s.set([1,a,i(),i()],e*4)):(c.set([(i()-.5)*12,(i()-.5)*7.4,i()*7.3-2.5],e*3),s.set([2,a,i(),i()],e*4))}let l=new n;l.setAttribute(`position`,new t(c,3)),l.setAttribute(`seed`,new t(s,4));let d=Array.from({length:7},()=>new R(10,10,0)),f=U(new R(0,0,-80)),p={time:e,strike:f,umbra:U(0),trail:U(d),pixels:U(1),open:U(0),fade:U(1),pulse:U(0),slant:U(-.29),bend:U(.24),aspect:U(1),swirl:U(0)},m=new M({transparent:!0,blending:2,depthWrite:!1,uniforms:p,vertexShader:`attribute vec4 seed;uniform vec3 trail[7];uniform vec3 strike;
  uniform float umbra,time,open,pixels,pulse,fade,aspect,slant,bend,swirl;
  varying vec3 tint;varying float opacity,blur;
  mat2 rotate(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
  void main(){
    float t=time*.206;vec3 p=position;float k=seed.x,heat=seed.z;
    float light=.35,size=1.1;
    float rare=pow(seed.y,12.);
    float cold=seed.w;
    if(k<.5){
      float radius=p.x,phase=p.y+t*.66/pow(radius,1.5)+swirl*.4;
      radius+=.034*sin(phase*2.+radius*4.+t*.16);
      p=vec3(radius*cos(phase),p.z+.023*sin(phase*3.+radius*2.+t*.2),radius*sin(phase));
      p.yz=rotate(bend)*p.yz;
      p.xy=rotate(slant)*p.xy;
      size=1.+1.8*rare+.34*seed.w;
      light=(.097+.56*rare)*(.18+heat)*(.83+.26*sin(phase*4.+radius*14.))*(1.12-smoothstep(1.66,4.56,radius)*.93);
      cold=clamp(.47+.22*sin(phase*2.+t*.18)+.47*seed.w,0.,1.);
    }else if(k<1.5){
      float a=.73*p.x+.65*p.z;
      float b=-.57*p.x+.83*p.z;
      float z0=p.z;
      float wave=.43*sin(a*1.36+.63*sin(b*1.51+t)+t)+.17*cos(a*2.18+b*1.24-t*.68)+.15*sin(b*2.65+.86*cos(a+t));
      float eddy=sin(.95*a+wave*2.9+t*1.1);
      p.x+=.19*eddy;
      p.y+=wave+.18*eddy+.04*cos(b*7.+sin(a*3.)*3.+t*2.)-.015*p.z*p.z;
      p.y+=.49*sin(p.x*.58-.9)+.34*cos(.31*p.z+.48)-1.54;
      float crest=pow(max(0.,.52+.47*cos(5.4*wave+a*1.67+t*.44)),5.);
      p.y+=rare*seed.w*.58;
      size=.85+1.3*rare+.71*heat;
      float bright=.51+.47*sin(a*.83-b*.53+t*.42);
      light=(.088+.5*crest+.64*rare)*(.17+heat*heat)*(.14+bright)*(.97-.54*smoothstep(.5,3.,z0));
      cold=clamp(.43+.36*cos(a*1.43+t*.16)+.44*seed.w,0.,1.);
    }else{
      p.xy+=.13*vec2(sin(p.x+t*1.28),cos(p.y+t*.95+seed.y*6.28));
      size=1.+rare*3.6; light=.12+.53*heat*heat;
    }
    vec4 eye=modelViewMatrix*vec4(p,1.);
    vec4 clip=projectionMatrix*eye;
    vec2 response=vec2(0.);
    float pressure=0.;
    for(int j=0;j<7;j++){
     vec2 dv=clip.xy/max(.1,clip.w)-trail[j].xy;dv.x*=aspect;
     float h=trail[j].z*exp(-dot(dv,dv)*15.);
     response+=h*vec2(dv.x-.33*dv.y,dv.y+.33*dv.x);
     pressure+=h;
    }
    // The pressure wave and the optical displacement share screen coordinates.
    float age=max(0.,time-strike.z);
    if(age<1.6){
      vec2 v=(clip.xy/max(clip.w,.1)-strike.xy)*vec2(aspect,1.);
      float d=length(v),r=(1.-exp(-age*3.4))*.87;
      float impulse=exp(-abs(d-r)*16.)*smoothstep(0.,.045,age)*exp(-age*2.9);
      float draw=exp(-d*d*8.)*sin(age*11.)*exp(-age*4.);
      response+=((v+.3*vec2(-v.y,v.x))/(d+.035))*(.44*impulse-.051*draw);
      pressure+=1.33*impulse;
    }
    eye.xy+=response*1.17;
    eye.z+=pressure*(.1+heat*.41);
    // Tidal acceleration peels particles off the plane as the camera crosses it.
    float field=open*open;
    eye.xy=rotate(umbra*.13*heat)*eye.xy;
    eye.xy=rotate(field*(heat-.28)*.82)*eye.xy;
    eye.z+=field*seed.w*1.41;
    float distanceToLens=-eye.z;
    float coc=abs(distanceToLens-5.15);
    blur=smoothstep(1.85,4.14,coc)*(.38+.62*seed.w);
    float twinkle=.77+.23*sin(t*4.+seed.y*62.);
    size*=pixels*clamp(5.51/max(.1,distanceToLens),.42,4.6);
    gl_PointSize=clamp(size*(1.+blur*1.45+pressure*.39),.72,27.);
    gl_Position=projectionMatrix*eye;
    tint=mix(vec3(.98,.59,.32),vec3(.31,.75,.91),smoothstep(.17,.7,cold));
    tint=mix(tint,vec3(.84,.92,1.),seed.y*.43);tint=mix(tint,vec3(.99,.61,.32),umbra*.7);
    if(k>1.5&&seed.z<.5)tint=vec3(.76,.74,.99);
    opacity=light*(.127+.73*open+min(.78,pressure*.66))*(k<.5?1.56:k>1.5?1.2:.79)*twinkle*(1.-.68*blur)*fade*(1.+pulse*.7+pressure*.97);
    opacity*=smoothstep(.46,1.84,distanceToLens)*(1.-smoothstep(8.,13.,distanceToLens));
  }`,fragmentShader:`varying vec3 tint;varying float opacity,blur;
 void main(){
   vec2 uv=(gl_PointCoord-.5)*2.;float d=length(uv);
   float c=1.26*exp(-4.5*d*d);
   float ring=(1.-smoothstep(.75,1.,d))*(.54+.33*smoothstep(.4,.84,d));
   gl_FragColor=vec4(tint,opacity*mix(c,ring,blur));
 }`}),h=new k(l,m);h.frustumCulled=!1,h.renderOrder=3;let g=new u,_=je(p,r),v=ke(p,r);g.add(h,_.root,v.root);let y=0,b=-100;return{u:p,particles:g,strike(e,t,n){f.value.set(e,t,n)},wake(e,t,n){n-b>.05&&(y=(y+1)%d.length,b=n),d[y].set(e,t,.75)},step(e){for(let t=0;t<d.length;t++)d[t].z*=Math.exp(-2.73*e)},setDensity(e){l.setDrawRange(0,Math.floor(a*e)),_.density(e),v.density(e)}}}var Ne=`
uniform vec4 bridge;
uniform vec3 fromTint,toTint;
uniform float foldSeed;
float hotLine(float x,float spread){return spread/(spread+x*x);}
vec3 foldLight(inout vec2 uv,inout vec2 fringe,vec2 aperture,vec2 scale,out float shadow){
   float t=bridge.y,m=bridge.x;
   vec2 ax=bridge.zw,up=vec2(-ax.y,ax.x);
   vec2 p=vec2(dot(aperture,ax),dot(aperture,up));
   p.y-=.037*sin(t*6.283185);
   float r=length(p),a=atan(p.y,p.x+.00001);
   float rad=(.068+.062*min(1.,scale.x))*(.24+.76*m);
   float s=r/rad;
   vec2 normal=p/max(r,.0001);
   float twist=m*.48*exp(-s*.92);
   float y=sin(twist),x=cos(twist);
   vec2 pulled=mat2(x,y,-y,x)*p-normal*m*rad*1.04/(.28+s);
   vec2 offset=pulled-p;
   uv+=(ax*offset.x+up*offset.y)/scale;
   float limb=abs(s-1.);
   float beam=hotLine(limb,.002);
   float flare=pow(max(0.,cos(a-.7+7.4*t)),8.)+.71*pow(max(0.,sin(a+5.5*t)),12.);
   fringe+=m*(ax*normal.x+up*normal.y)*(.0019*beam+.00038)/(scale*(.3+s));
   float l=abs(p.x);
   // Faint bridge across the pupil and split images of the disk above it.
   float phase=foldSeed-t*12.;
   float u=dot(p,p)+.0006;
   float caustic=p.y*(1.-rad*rad/u);
   float bend=.21*sin(t*6.283185)+.05;
   float bias=rad*bend*(1.+.28*sin(3.*a+phase));
   float q=abs(caustic-bias);
   float strands=sin(164.*q+phase+sin(8.*p.x+phase*.32)*1.32);
   float grain=.56+.22*strands+.14*sin(391.*q+phase*2.3)+.083*cos(q*1164.+phase*4.32);
   float veil=exp(-q*29.)*(.21+.79*grain)*smoothstep(.6,1.,s);
   float light=exp(-q*235.)*.65+hotLine(q,.000003)*.65+veil*.66;
   float plane=p.y-.013*sin(p.x*7.+t*4.3)*(.24+abs(p.x));
   float hairs=hotLine(plane,.0000012)+hotLine(plane+.006,.0000014)*.33;
   float streak=hairs+.17*exp(-70.*abs(plane))+.074*exp(-22.*abs(plane));
   float weight=exp(-l*(1.96+.66*(1.-m)));
   float hot=.36+.84*flare;
   float grid=sin(a*6.+phase*1.5+limb*32.);
   float sheet=beam*(.24+.73*hot)+exp(-limb*4.8)*(.092+.16*grain+.064*grid)*hot;
   vec3 front=mix(vec3(.78,.91,1.),fromTint,.61);
   vec3 tail=mix(vec3(.86,.95,.88),toTint,.73);
   vec3 glint=mix(front,tail,smoothstep(-.21,.21,p.x+.075*cos(a+phase)));
   vec3 c=glint*(sheet*.92+weight*light*.88*smoothstep(.55,.95,s));
   c+=mix(glint,vec3(1.,.974,.88),.4)*streak*weight*(.71+.19*grain);
   c+=vec3(.74,.93,1.)*(beam*flare*1.04+hotLine(limb-.094,.00024)*.22*hot);
   c+=vec3(.87,.56,.29)*hotLine(limb-.048,.00022)*hot*.33;
   shadow=m*(1.-smoothstep(.82,1.085,s));
   return c*m;
}
`;function Pe(e,t){let n=ve(e.domElement),r=e.extensions.has(`EXT_color_buffer_float`),a=new re,o=new E(-1,1,1,-1,0,1),s=new x(new O(2,2));s.frustumCulled=!1,a.add(s);let c=(e,t)=>new M({vertexShader:`varying vec2 v; void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`varying vec2 v;
`+e,uniforms:t,depthTest:!1,depthWrite:!1}),l=e=>({value:e}),u=l(new L),f=l(null),p=l(0),m=c(`
   uniform sampler2D image; uniform vec2 px;uniform float first;
   vec3 readLight(vec2 p){
     vec3 c=max(texture2D(image,p).rgb,0.);
     float y=max(c.r,max(c.g,c.b));
     return c*mix(1.,smoothstep(.23,.93,y),first);
   }
   void main(){
     vec2 d=px*.85; vec3 c=readLight(v)*.28;
     c+=.18*(readLight(v+d)+readLight(v-d)+readLight(v+vec2(-d.x,d.y))+readLight(v+vec2(d.x,-d.y)));
     gl_FragColor=vec4(min(c,vec3(5.)),1.);
   }`,{image:f,px:u,first:p}),h=l(null),g=l(1),_=l(new R(0,0,-100)),v=l(1),y=l(new R(0,0,-99)),b=l(null),S=l(0),C=l(1),w=l(0),T=l(0),D=l(1080),k=l(new ie(0,0,1,0)),ee=l(new i),te=l(new i),ne=l(0),A=Array.from({length:4},()=>l(null)),j=c(_e+Ne+`
   uniform sampler2D frame,l0,l1,l2,l3,previous;
   uniform float reveal,aspect;uniform vec3 probe,impact;
   uniform float age,amount,speed,opening,h;
   void main(){
     vec2 d=v-.5;
     float rr=dot(d,d);
     vec2 scale=vec2(aspect,1.);
     vec2 centre=d*scale;
     float dist=length(centre);
     float pull=speed*speed;
     float theta=.145*pull*exp(-dist*1.95);
     vec2 lensed=mat2(cos(theta),sin(theta),-sin(theta),cos(theta))*centre;
     lensed*=1.-.15*pull*dist/(.26+dist);
     vec2 offset=(lensed-centre)/scale;
     vec2 fringe=d*(rr*.0038+.0036*speed+.00034);
     vec2 p=v-probe.xy;
     float r=length(p*vec2(aspect,1.));
     float influence=exp(-4.*max(0.,age-probe.z))*opening;
     float edge=exp(-abs(r-.066)*64.)*influence;
     vec2 q0=v+offset+p*influence*(.12*exp(-r*r*270.)-.11*edge);
     vec2 struck=v-impact.xy;
     float len=length(struck*scale);
     float dt=age-impact.z;
     float front=.232*(1.-exp(-dt*4.8));
     float pulse=exp(-abs(len-front)*64.)*exp(-5.8*dt)*smoothstep(.0,.034,dt);
     vec2 impulse=struck/(len+.003)*pulse;
     q0+=impulse*.008;
     fringe+=impulse*.0014;
     fringe+=d*min(.007,.008*pull*dist);
     fringe+=p*edge*.074;
     vec2 delta=vec2(0.);
     waterBend(v,delta,fringe);
     q0+=delta;
     float obscure=0.;vec3 refracted=vec3(0.);
     if(bridge.x>.0001)refracted=foldLight(q0,fringe,centre,scale,obscure);
     vec3 c=vec3(texture2D(frame,q0+fringe).r,texture2D(frame,q0).g,texture2D(frame,q0-fringe).b);
     c+=edge*vec3(.015,.03,.03)+pulse*vec3(.018,.024,.026);
     if(speed>.065){
        vec2 travel=d*(.068*pull)*smoothstep(.0,.73,dist);
        vec3 smear=vec3(0.);
        for(int i=1;i<=5;i++)smear+=texture2D(frame,q0-travel*float(i)*.2).rgb*.2;
        c=mix(c,smear,min(.53,.58*pull));
     }
     vec3 a=texture2D(l0,q0).rgb*.16+texture2D(l1,q0).rgb*.28+texture2D(l2,q0).rgb*.45+texture2D(l3,q0).rgb*.78;
     vec3 streak=vec3(0.);
     for(int i=-3;i<=3;i++){
       float t=float(i);
       streak+=texture2D(l1,v+vec2(t*.013,0.)).rgb/(1.+abs(t));
     }
     c+=(a+streak*vec3(.019,.029,.04))*amount;
     if(bridge.x>.0001)c=c*(1.-.984*obscure)+refracted;
     // Keep black detail and let only the strongest highlights roll off.
     c=max(vec3(0.),c);
     vec3 toe=min(c,.68);
     c=toe+.32*(1.-exp(-max(c-.68,0.)*3.125));
     float y=dot(c,vec3(.23,.66,.11));
     c=mix(vec3(y),c,.855-.017*opening);
     c*=mix(vec3(.86,.99,1.08),vec3(1.03,1.,.98),smoothstep(.06,.6,y));
     c*=1.-(.44-.18*opening)*smoothstep(.10,.49,rr);
     float grain=fract(52.982*fract(dot(gl_FragCoord.xy+floor(age*19.)*vec2(47.91,12.37),vec2(.06711056,.00583715))));
     c+=(grain-.5)*(.024+.016*opening)*min(1.,h/650.);
     if(reveal<1.){
       float s=reveal;
       float w=smoothstep(.02,.96,s);
       float ring=smoothstep(-.25,.32,w*1.83-.28-length(d)*1.23);
       // Pull the outgoing view into the tunnel before the new scene opens.
       ring=max(ring,smoothstep(.22,.5,s));
       vec2 q=.5+(q0-.5)*(1.-.69*smoothstep(.04,.53,s));
       vec3 old=texture2D(previous,q).rgb;
       c=mix(old,c,ring);
       c+=vec3(.025,.072,.091)*sin(3.14159*ring);
     }
     gl_FragColor=vec4(c,1.);
   }`,{...n.uniforms,bridge:k,fromTint:ee,toTint:te,foldSeed:ne,probe:_,impact:y,aspect:v,previous:h,reveal:g,frame:b,l0:A[0],l1:A[1],l2:A[2],l3:A[3],age:S,amount:C,speed:w,opening:T,h:D}),N=null,P=null,F=[],oe=``;function se(){N&&(P||=new ae(N.width,N.height,{depthBuffer:!1}),h.value=null,g.value=1,s.material=j,e.setRenderTarget(P),e.render(a,o),e.setRenderTarget(null),h.value=P.texture)}let z=new L;function ce(){N?.dispose(),N=null,P?.dispose(),P=null,h.value=null,F.forEach(e=>e.dispose()),F=[],oe=``}function le(){e.getDrawingBufferSize(z);let n=z.x,i=z.y,a=t.quality===`cinematic`||n*i<25e5&&t.quality!==`balanced`?2:0,o=[n,i,a].join(`/`);if(o===oe)return;ce(),oe=o;let s=r?d:I;N=new ae(n,i,{depthBuffer:!0,type:s,samples:a}),D.value=i,F=[3,6,12,24].map((e,t)=>{let r=new ae(Math.max(2,Math.ceil(n/e)),Math.max(2,Math.ceil(i/e)),{depthBuffer:!1,type:s});return A[t].value=r.texture,r}),b.value=N.texture}return{hold:se,strike(e,t,n){y.value.set(.5+e*.5,.5+t*.5,n)},touch(e,t,n){_.value.set(.5+e*.5,.5+t*.5,n)},draw(r,i,c,l,d,_,y,b,x){if(n.update(Math.max(d,x?.bend.value||0)),k.value.x=0,x&&(k.value.set(x.bend.value,x.epoch.value,x.foldAxis.value.x,x.foldAxis.value.y),ee.value.copy(x.outgoing.value),te.value.copy(x.incoming.value),ne.value=x.seedAngle.value),t.fx===`off`||t.quality===`performance`){N&&ce(),y?y(i):e.render(r,i);return}le(),e.setRenderTarget(N),y?y(i):e.render(r,i);let E=N;if(s.material=m,b){let t=F[0];u.value.set(1/N.width,1/N.height),f.value=N.texture,p.value=0,e.setRenderTarget(t),e.render(a,o),b.plate.value=t.texture,b.size.value.set(N.width,N.height),b.hasPlate.value=1;let n=i.layers.mask,s=e.autoClear;try{i.layers.set(6),e.autoClear=!1,e.setRenderTarget(N),e.render(r,i)}finally{i.layers.mask=n,e.autoClear=s,b.plate.value=null}}for(let t of F)u.value.set(1/E.width,1/E.height),f.value=E.texture,p.value=+(E===N),e.setRenderTarget(t),e.render(a,o),E=t;S.value=c,v.value=i.aspect,g.value=h.value?_:1,T.value=+!!l,w.value=d,C.value=(l?.49:.385)*(t.fx===`low`?.48:t.fx===`high`?1.24:1),s.material=j,e.setRenderTarget(null),e.render(a,o)},dispose(){n.dispose(),ce(),s.geometry.dispose(),m.dispose(),j.dispose()}}}var Fe={performance:3,balanced:4,auto:5,high:6,cinematic:7};function J(e){let t=new Map;function n(){let n=Fe[e.quality]||Fe.auto;for(;t.size>n;){let e=t.keys().next().value,n=t.get(e);t.delete(e),n()}}return{visit(e,r){t.delete(e),t.set(e,r),n()},trim:n,clear(){t.clear()},get size(){return t.size}}}var Y=86,Ie=e=>3.49*Math.log(.068+e)+.27*Math.sin(8.2*e+.24)-.15;function Le(){let e=H(57611),r=()=>e()+e()+e()-1.5,i=54500,a=new Float32Array(i*3),o=new Float32Array(i*3),s=new Float32Array(i*2),c=[1,.76,.48],l=[1,.91,.82],u=[.42,.71,1],d=[1,.32,.46],f=[];for(let t=0;t<134;t++){let n=.186+.63*e();f.push([n,Ie(n)+t%2*Math.PI+r()*.44,e()<.19?d:u])}for(let t=0;t<i;t++){let n=e(),i=t*3,d=e()**6,p,m,h,g,_,v;if(n<.165)p=.205*e()**1.08,m=K*e(),h=r()*(.108-.33*p),g=e()<.68?c:l,_=d*.78,v=.44;else if(n<.51)p=.03+e()**.68*.93,m=K*e(),h=r()*(.016+.056*(p-.52)**2),g=e()<.62?l:u,_=d*.52,v=.25;else if(n<.87)p=.08+e()**.81*.84,m=Ie(p)+t%2*Math.PI+r()*(.25+.12/(p+.06))+(e()<.22?1.26:0),h=r()*(.014+.03*p),g=e()<.58?u:e()<.79?l:c,_=d,v=.46;else{let e=f[t%f.length];p=e[0]+r()*.03,m=e[1]+(Ie(p)-Ie(e[0]))*.78+r()*.063,h=r()*.029,g=e[2],_=d,v=.55}let y=1-Math.max(0,p-.62)*2.44;a[i]=Y*p*Math.cos(m),a[i+1]=Y*(h+.024*p*p*Math.sin(2*m+.48)),a[i+2]=Y*p*Math.sin(m)*(n<.165?.66:1);let b=(.38+d*1.41)*v*y;o[i]=b*g[0],o[i+1]=b*g[1],o[i+2]=b*g[2],s[2*t]=_,s[2*t+1]=p}let p=new n;return p.setAttribute(`position`,new t(a,3)),p.setAttribute(`color`,new t(o,3)),p.setAttribute(`seed`,new t(s,2)),p}var Re=`
 varying vec2 p;
 uniform sampler2D veil;
 uniform float weight;
 void main(){
    float r=length(p);
    float angle=atan(p.y,p.x);
    float arms=angle-(3.49*log(.068+r)+.27*sin(8.2*r+.24)-.15);
    vec3 current=texture2D(veil,p*1.24+.63).rgb-.5;
    vec3 fog=texture2D(veil,p*2.98+current.gr*.61).rgb-.5;
    vec3 grains=texture2D(veil,p*9.78+fog.br*.18).rgb-.5;
    vec3 dust=texture2D(veil,p*28.12+grains.gb*.33).rgb-.5;
    float gas=clamp(.55+current.b+fog.b*1.38+grains.r*1.31+dust.g*1.11,.01,1.3);
    float knotted=arms+.94*fog.r+.85*grains.b+.26*dust.r;
    float strand=pow(.5+.5*cos(knotted*2.),8.);
    float spine=pow(.5+.5*cos(knotted*2.+.34+grains.r*1.3),55.);
    float wisps=pow(.5+.5*cos(4.*knotted-.53),6.);
    float stream=pow(.5+.5*cos(2.*knotted-2.41+dust.r*2.6),11.);
    float spiral=pow(.5+.5*cos(arms*2.-.24),4.);
    float edge=1.-smoothstep(.53,.99,r+.37*current.g+.21*grains.r);
    float middle=smoothstep(.05,.29,r)*edge;
    float lane=clamp(1.-.87*spine*max(.3,.94-fog.r*2.5),.15,1.);
    vec3 gasTint=mix(vec3(.96,.71,.38),vec3(.33,.65,1.),smoothstep(.03,.56,r+current.r+grains.r));
    float ribbons=.44*strand+.19*wisps+.25*spiral+.265*stream;
    vec3 glow=gasTint*(ribbons*(.22+gas*gas*1.4)+.15*gas)*middle;
    float pink=smoothstep(.18,.42,current.r+grains.r+fog.g*1.7);
    glow+=vec3(1.,.20,.30)*pink*middle*ribbons*gas;
    vec3 warm=vec3(.97,.76,.55),core=vec3(1.22,1.1,.96);
    glow+=warm*(.23+gas*.32)*exp(-r*4.);
    glow+=mix(vec3(1.,.78,.56),vec3(.36,.67,1.),smoothstep(.16,.71,r))*.26*pow(.5+.5*cos(6.*arms+.18+.54*dust.r),7.)*middle*gas;
    glow*=mix(1.,lane,smoothstep(.033,.22,r));
    glow+=vec3(.74,.36,.11)*.48*exp(-length(p*vec2(1.,1.38))*10.);
    glow+=warm*.66*exp(-r*28.)+core*1.55*exp(-r*59.);
    float cover=1.-smoothstep(.45,1.,r);
    gl_FragColor=vec4(glow,weight*cover);
 }
`;function ze(e,t){let n=be(),r=new k(Le(),new M({vertexColors:!0,depthWrite:!1,blending:2,transparent:!0,uniforms:{density:{value:1},weight:{value:0}},vertexShader:`attribute vec2 seed; uniform float density,weight;varying vec3 hue;varying float size;
    void main(){
       float framing=clamp(1.48*projectionMatrix[1][1]/projectionMatrix[0][0],.54,1.);
       vec4 eye=modelViewMatrix*vec4(position*framing,1.);
       gl_Position=projectionMatrix*eye;
       float k=pow(seed.x,9.);
       size=density*(1.46+1.46*seed.x+5.*k)*clamp(158./max(1.,-eye.z),.93,2.);
       gl_PointSize=size;
       hue=color*weight*(.69+k*.55)*framing;
    }`,fragmentShader:`varying vec3 hue;varying float size;
    void main(){
      vec2 p=gl_PointCoord-.5;
      float r=dot(p,p);
      float flux=exp(-r*min(68.,size*5.+7.))+.19*exp(-r*17.);
      gl_FragColor=vec4(hue,flux);
    }`}));r.renderOrder=-6,r.onBeforeRender=e=>{let n=t.fx===`low`||t.quality===`performance`||t.fx===`off`,i=r.material.uniforms;r.geometry.setDrawRange(0,n?26500:54500),i.weight.value=r.material.opacity,i.density.value=y.clamp(e.domElement.height/960,.84,1.42)};let i=new M({side:2,forceSinglePass:!0,transparent:!0,depthWrite:!1,uniforms:{weight:{value:0},veil:{value:n}},vertexShader:`varying vec2 p;
    void main(){
      float framing=clamp(1.48*projectionMatrix[1][1]/projectionMatrix[0][0],.54,1.);
      p=(uv-.5)*vec2(2.,-2.);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position*framing,1.);
    }`,fragmentShader:Re});i.addEventListener(`dispose`,()=>n.dispose());let a=new x(new O(172,172),i);return a.rotation.x=-Math.PI/2,a.renderOrder=-7,a.onBeforeRender=()=>{i.uniforms.weight.value=i.opacity},e.add(r,a),r}function Be(e,r){let i=94e3,a=H(23342),o=new Float32Array(i*3),s=new Float32Array(i*2);for(let e=0;e<i;e++){let t=a(),n=t<.55?3.06+a()**1.45*19:t<.78?14.9+(a()+a()-1)*2.1:14+a()*28;o.set([n,a()*K,(a()+a()+a()-1.5)*(.16+.054*n)],e*3),s.set([a(),a()],e*2)}let c=new n;c.setAttribute(`position`,new t(o,3)),c.setAttribute(`seed`,new t(s,2));let l=U(1),u=U(-4),d=U(W(0,0,0)),f=U(0),p=new k(c,new M({transparent:!0,depthWrite:!1,blending:2,uniforms:{time:r,gain:l,radius:u,focusPoint:d,impulse:f},vertexShader:`
   attribute vec2 seed;uniform float time,gain,radius,impulse;uniform vec3 focusPoint;
   varying float intensity; varying vec3 col;
   void main(){
     float r=position.x,a=position.y+time*(.16/sqrt(r)+seed.y*.003);
     float settling=1.-smoothstep(9.,41.,r);
     float arc=.5+.5*cos(r*1.63-a*3.+.35*sin(a*4.+.84*r)+time*.077);
     float cold=smoothstep(3.,22.,r);
     float contour=exp(-abs(radius-r)*4.2);
     float h=position.z*(1.+.2*sin(6.*a-.13*time));
     vec3 pos=vec3(r*cos(a),h,r*sin(a));
     pos.y+=.5*cos(2.*a+r*.26)*cold;
     float pulse=exp(-abs(length(pos-focusPoint)-mod(time*5.,8.))*.71)*impulse;
     vec4 eye=modelViewMatrix*vec4(pos,1.);
     gl_Position=projectionMatrix*eye;
     float rare=seed.x*seed.x*seed.x*seed.x;
     gl_PointSize=clamp((.95+rare*1.91+contour*1.88)*62./max(1.,-eye.z),.84,8.);
     col=mix(vec3(1.,.62,.37),vec3(.37,.68,.96),cold);
     col=mix(col,vec3(.87,.96,1.),seed.y*.47);
     intensity=gain*settling*(.18+.8*rare)*(.092+.26*arc*arc+contour+pulse*.6);
     intensity*=.83+.17*sin(a*5.+seed.y*17.+time);
   }`,fragmentShader:`varying float intensity; varying vec3 col;
    void main(){vec2 s=gl_PointCoord-.5;gl_FragColor=vec4(col,intensity*exp(-dot(s,s)*13.));}`}));p.frustumCulled=!1,e.add(p);let m=G(`#ff9055`,44,19,.18),h=G(`#d2edf9`,60,.46,.36);e.add(m,h),m.position.set(0,0,-.21),h.position.set(0,.11,-.31);let g=G(`#90d6ff`,8,8,.34);return e.add(g),{update({overview:e,flight:t,settings:n,node:a,dt:o}){if(p.visible=m.visible=h.visible=(e||t)&&n.fx!==`off`,!p.visible){g.visible=!1;return}let s=a?.b.track||-1,c=o?1-Math.exp(-o*6):1;u.value=s,f.value+=(Number(!!a)-f.value)*c,a&&d.value.copy(a.pos),l.value=(e?.88:.24)*(n.fx===`low`?.61:1),p.geometry.setDrawRange(0,n.quality===`performance`?24e3:innerWidth<750?45e3:i),m.material.opacity=.25*l.value,h.material.opacity=l.value*(.39+.1*Math.cos(r.value*.74)),g.visible=!!a&&e,g.visible&&(g.position.copy(a.pos),g.scale.setScalar(a.b.r*9),g.material.opacity=f.value*.67)}}}var X=`
 uniform vec3 earth;
 uniform vec2 px;
 uniform float head;
 vec3 pointOnPath(vec3 start, float u) {
   vec3 chord=earth-start;
   float span=length(chord);
   if(span<.01){
     float a=u*6.2831853;
     return earth+vec3(2.16*cos(a),1.22*sin(a)+.43*cos(a),-1.72*sin(a));
   }
   vec3 rise=vec3(.08*chord.z, 2.18+.216*span, -.08*chord.x);
   return mix(start,earth,u)+4.*u*(1.-u)*rise;
 }`;function Ve(e,r,i){let a=new u;a.name=`Mission returns`,a.visible=!1,e.add(a);let o={earth:{value:r.earth.pos},origin:{value:new R},px:{value:new L},head:{value:.5},reveal:{value:1},density:{value:1}},s={uniforms:o,transparent:!0,depthTest:!0,depthWrite:!1,blending:2},l=new m().copy(new O(1,2,96)),d=new p(new Float32Array(4*Object.keys(r).length),4);d.setUsage(c),l.setAttribute(`originKind`,d),l.instanceCount=0;let f=new x(l,new M({...s,side:2,forceSinglePass:!0,vertexShader:X+`
     attribute vec4 originKind;
     varying vec3 coord;
     void main(){
       float u=position.x+.5;
       vec4 here=projectionMatrix*modelViewMatrix*vec4(pointOnPath(originKind.xyz,u),1.);
       vec4 nextP=projectionMatrix*modelViewMatrix*vec4(pointOnPath(originKind.xyz,u+.001),1.);
       vec2 chord=(nextP.xy*here.w-here.xy*nextP.w)/px;
       vec2 across=vec2(-chord.y,chord.x)/max(.00001,length(chord));
       float side=position.y*3.;
       here.xy+=across*side*px*here.w;
       coord=vec3(u,side,originKind.w);
       gl_Position=here;
     }`,fragmentShader:`
     varying vec3 coord;
     uniform float head,reveal;
     void main(){
       float d=abs(coord.y);
       float selected=step(1.5,coord.z);
       float finished=step(.5,coord.z)*(1.-selected);
       float wake=smoothstep(-.01,.02,head-coord.x)*(1.-smoothstep(.02,.24,head-coord.x));
       vec3 pearl=mix(vec3(1.,.63,.28),vec3(.86,.96,1.),smoothstep(.48,1.,coord.x));
       vec3 color=mix(mix(vec3(.45,.68,.86),vec3(.51,.93,.86),finished),pearl,selected);
       float stroke=exp(-d*d*2.21);
       float light=selected*(.45+.38*wake);
       float ink=stroke*(.16+.07*finished+light)+exp(-d*d*.46)*light*.15;
       float lift=mix(1.,1.-smoothstep(reveal-.08,reveal+.01,coord.x),selected);
       float dart=selected*exp(-abs(coord.x-reveal)*32.)*exp(-d*d*.41);
       gl_FragColor=vec4(color,ink*lift+dart*.39);
     }`}));f.frustumCulled=!1;let h=new ie;f.onBeforeRender=e=>{e.getCurrentViewport(h);let t=o.density.value=e.getPixelRatio();o.px.value.set(2*t/h.z,2*t/h.w)};let g=H(708),_=new Float32Array(120);for(let e=1;e<40;++e)_[e*3]=.01+.19*g(),_[e*3+1]=g()+g()-1,_[e*3+2]=g()+g()-1;let v=new n;v.setAttribute(`position`,new t(_,3));let y=new k(v,new M({...s,vertexShader:X+`
     uniform vec3 origin;
     uniform float density;
     varying float beacon,signalStrength;
     void main(){
       float u=head-position.x;
       beacon=1.-step(.001,position.x);
       vec4 p=projectionMatrix*modelViewMatrix*vec4(pointOnPath(origin,max(0.,u)),1.);
       p.xy+=px*position.yz*(2.+38.*position.x)*p.w;
       gl_Position=p;
       gl_PointSize=density*mix(2.2,19.,beacon);
       signalStrength=smoothstep(.0,.12,u)*(1.-smoothstep(.87,1.,u))*(1.-smoothstep(.0,.21,position.x));
     }`,fragmentShader:`
     varying float beacon,signalStrength;
     void main(){
       vec2 pos=gl_PointCoord-.5;
       float r=dot(pos,pos);
       float glow=exp(-r*29.)*.32+exp(-r*380.)*1.39;
       float alpha=mix(.72*exp(-r*12.),glow,beacon)*signalStrength;
       gl_FragColor=vec4(mix(vec3(1.,.63,.29),vec3(1.,.986,.91),exp(-r*140.)),alpha);
     }`}));y.frustumCulled=!1,y.renderOrder=1,a.add(f,y);let b=[],S=null,C=.3,w=!0;function T(e){let t=new Set(Array.isArray(e?.saved)?e.saved:[]),n=new Set(Array.isArray(e?.done)?e.done:[]),i=Object.hasOwn(r,e?.active)?r[e.active]:null;i!==S&&(C=.06,o.reveal.value=0),S=i,b=[];for(let e of Object.values(r)){let r=e.b.id;(e===S||t.has(r)||n.has(r))&&b.push({node:e,kind:e===S?2:+!!n.has(r)})}l.instanceCount=b.length,y.visible=!!S,w=!0}let E=e=>T(e.detail);return T(window.atlasPaths),window.addEventListener(`atlas:paths`,E),{update(e,t,n){if(a.visible=!!(e&&b.length),!a.visible){w=!0;return}if(w||n){for(let e=0;e<b.length;e++){let{node:t,kind:n}=b[e],r=t.pos;d.setXYZW(e,r.x,r.y,r.z,n)}d.needsUpdate=!0,w=!1}if(!S)return;o.origin.value.copy(S.pos);let r=i.reduced||i.fx===`off`;r||(C=(C+t*.192)%1),o.reveal.value=r?1.12:Math.min(1.12,o.reveal.value+t*1.52),o.head.value=r?.56:C,v.setDrawRange(0,r?1:i.fx===`low`?15:40)},dispose(){window.removeEventListener(`atlas:paths`,E),me(a)}}}function He(r,a,o){let l=new u;r.add(l);let d=J(o),p={},m=[],b=[],E=H(153),D=()=>E()+E()+E()-1.5,O=null,k=!1,te=!1,ne=new u;l.add(ne);let A=Be(ne,a),re=new x(new j(1.1,1.108,112),new S({color:12124159,transparent:!0,opacity:.64,side:2,depthWrite:!1}));l.add(re);for(let e of z){let t=new u;t.scale.setScalar(e.r),l.add(t);let r=e.angle*Math.PI/180,i=W(e.track*Math.cos(r),0,e.track*Math.sin(r));e.parent&&i.add(p[e.parent].root.position),t.position.copy(i);let a=he(t,new N(1,36,20),new C({color:e.tint,emissive:e.tint,emissiveIntensity:e.id===`sun`?1:.08}));if(p[e.id]={root:t,bin:null,b:e,pos:t.position,phase:r,placeholder:a},e.track){let t=new _(new n().setFromPoints(Array.from({length:280},(t,n)=>W(e.track*Math.cos(n*K/280),0,e.track*Math.sin(n*K/280)))),new g({color:e.parent?10861243:10928072,opacity:e.parent?.21:.245,transparent:!0,depthWrite:!1}));e.parent&&t.position.copy(p[e.parent].root.position),l.add(t),m.push({line:t,b:e})}let o=new x(new N(1.03,14,10),ge(`#fff`));o.visible=!1,o.userData.id=e.id,t.add(o),b.push(o)}let M=Ve(l,p,o),P=new s(16773340,2);P.position.set(-6,6,9),l.add(P,new e(16777215,.12));let F=new h(new f(1,0),new w({roughness:.96,flatShading:!0}),2e3),I=new T;for(let e=0;e<F.count;e++){let t=K*E(),n=15.55+D()*1.23,r=.012+E()**5*.089;I.position.set(n*Math.cos(t),D()*.73,n*Math.sin(t)),I.rotation.set(E()*6,E()*6,E()*6),I.scale.set(r,r*(.52+E()*.6),r*(.51+E()*.82)),I.updateMatrix(),F.setMatrixAt(e,I.matrix),F.setColorAt(e,new i().setHSL(.09+E()*.05,.22,.42+E()*.38))}ne.add(F);let L=new u;r.add(L);let R=ze(L,o);L.visible=!1;let ie=G(`#7cadff`,14,14,.32);p.earth.root.add(ie);let ae=G(`#fdb570`,12,9,.64);p.sun.root.add(ae);function oe(e,t){if(k){t.dispose();return}let n=p[e];n.placeholder.visible=!1,n.bin=t,n.root.add(t.group)}async function se(e,t){if(te)return;te=!0,O=e.saturnPass;for(let n of z.filter(e=>e.id!==`earth`)){let r=e.createBody(n.id,{quality:o.quality,reduced:o.reduced,onAsset:t,onDetail:d.visit});oe(n.id,r)}let n=await xe();if(k){n.dispose(),n.earth.material.dispose(),n.earth.geometry.dispose();return}let r=n.earth;r.rotation.set(.35,-1.3,.12,`XYZ`);let i=n.uniforms.sun.value,a=new ee;oe(`earth`,{group:r,mode(){},illuminate(e){i.copy(e).applyQuaternion(a.copy(r.quaternion).invert()).normalize()},umbra(e){e?n.uniforms.umbra.value.copy(e).applyQuaternion(a):n.uniforms.umbra.value.setScalar(0)},update(e,t,o){r.rotation.set(.35,-1.3+e*.019,.12),n.uniforms.drift.value=e*21e-5,i.copy(o).applyQuaternion(a.copy(r.quaternion).invert()).normalize()},dispose(){n.dispose(),r.material.dispose(),r.geometry.dispose()}})}function ce(e,t=1){let n=p[e];return n.pos.clone().add(W(.05,.35,t).multiplyScalar(n.b.r))}let B=W(0,0,1),V=W(-.84,.5,-.09).normalize(),ue=``,fe=0,pe=null,me=!1,U=1,_e=z.filter(e=>!e.parent&&e.period),ve=new Float32Array(_e.length*64*6),q=new Float32Array(ve.length),ye=new i(.98,.87,.55),be=new i(.4,.8,1);for(let e=0;e<ve.length/3;e++){let t=1-Math.floor(e/2)%64/64;(Math.floor(e/128)===2?ye:be).clone().multiplyScalar(.79*t**1.4).toArray(q,3*e)}let Se=new n;Se.setAttribute(`position`,new t(ve,3).setUsage(c)),Se.setAttribute(`color`,new t(q,3));let Ce=new v(Se,new g({transparent:!0,blending:2,depthWrite:!1,vertexColors:!0}));Ce.visible=!1,Ce.frustumCulled=!1,l.add(Ce);function we(e){if(e===pe&&me&&e!==null)return;if(e==null){pe=null,Ce.visible=!1;return}pe!==null&&e!==pe&&(U=Math.sign(e-pe)),pe=e,me=!0,fe=0;for(let e of Object.values(p)){let t=e.b;if(!t.period)continue;let n=le(t,pe);e.phase=n,e.pos.set(t.track*Math.cos(n),0,t.track*Math.sin(n)),t.parent&&e.pos.add(p[t.parent].pos)}if(o.fx===`off`)return;let t=0;for(let e of _e){let n=Math.min(1.98,K*92/de(e)),r=p[e.id].phase;for(let i=0;i<64;i++)for(let a=0;a<2;a++){let o=r+U*n*(i+a)/64;ve[t++]=e.track*Math.cos(o),ve[t++]=0,ve[t++]=e.track*Math.sin(o)}}Se.attributes.position.needsUpdate=!0,Ce.visible=!0}function Te(e,t,n,r,{overview:i=!1,flight:a=!1,peer:s=``,transfer:c=null,eclipse:l=!1,context:u=``,showRing:f=!0,galactic:h=0,spin:g=0,science:_=!1}={}){d.trim();let v=p[n],b=i?1:a?.24:0,x=o.reduced?0:e;g&&(fe+=t*g*.42);for(let e of Object.values(p)){let r=e.b,d=v===e||s===e.b.id;if(r.track&&g){let t=e.phase+fe*(r.parent?.48:1/Math.sqrt(r.track));e.pos.set(r.track*Math.cos(t),0,r.track*Math.sin(t)),r.parent&&e.pos.add(p[r.parent].pos)}let f=d||!i&&v?.b.parent===r.id;if(!e.restore){let a=i||d||u===`scale`?1:r.parent===n?.62:v?.b.parent===r.id?.55:.027,s=o.reduced||!t||!e.lens||u?1:1-Math.exp(-6*t);e.lens=(e.lens??1)+(a-(e.lens??1))*s,e.root.scale.setScalar(e.lens*r.r)}if(e.root.visible=!h||h<.6,u===`earthrise`&&![`moon`,`earth`].includes(r.id)&&(e.root.visible=!1),l&&(e.root.visible=!1),e.bin&&e.root.visible){if(B.copy(e.pos).negate().normalize(),!_){if(f?(B.copy(V),B.z+=r.id===`saturn`?.105:r.id===`earth`?.04:.295,(u===`surface`||u===`storm`||u===`site`)&&(B.z+=.26)):B.y+=.245,c&&(d||s===r.id)){let{direction:e,k:t,q:n}=c,i=r.id===s?e:-e,a=c.light.set(i,.19*i+.09,-.14).applyQuaternion(n);B.lerp(a,t*.86)}B.normalize()}e.lastLight||=B.clone(),a&&t&&!u&&!_&&!me&&!o.reduced&&B.lerp(e.lastLight,Math.exp(-6.4*t)).normalize(),e.lastLight.copy(B),e.bin.update(x,t,B,+!!f)}}M.update(i&&!a&&!l&&!u&&!h,t,g||me),me=!1,Ce.visible=pe!==null&&i&&!a&&o.fx!==`off`,ne.visible=!s&&!l&&!u&&(!v||i||a),A.update({overview:i,flight:a,settings:o,node:p[ue],dt:t}),F.rotation.y=x*.009;for(let{line:e,b:n}of m){n.parent&&e.position.copy(p[n.parent].pos),e.visible=!s&&f&&b>0&&!l;let r=(ue===n.id?.84:n.parent?.11:ue?.1:.25)*b;e.material.opacity=t?y.damp(e.material.opacity,r,7,t):r}if(re.visible=!!ue&&i,re.visible){let e=p[ue];re.position.copy(e.pos),re.quaternion.copy(r.quaternion),re.scale.setScalar(e.b.r*1.14)}L.visible=h>0,R.material.opacity=.61*h,L.rotation.y=e*.006,ie.visible=i,ae.visible=i}return{group:l,nodes:p,objects:b,setDay:we,setup:se,update:Te,galaxy:L,place:ce,hover(e){ue=e},pass(e){return O?.(e)},mode(e,t){p[e]?.bin?.mode(t)},dispose(){k=!0,d.clear(),M.dispose();for(let e of Object.values(p))e.bin?.dispose()}}}var{smoothstep:Ue,lerp:We}=y,Ge=Math.PI*2,Ke=(e,t,n)=>Ue(e,t,n),qe=e=>[`saturn`,`uranus`].includes(e.id);function Je(e,t,n){if(!e||!t||e.id===t.id)return null;let r=(t.index-e.index+n)%n,a=r===n/2?Math.sign(t.index-e.index):r>n/2?-1:1,o=e=>new i(e.tint).convertLinearToSRGB(),s=Math.min(r,n-r)/Math.max(1,n/2);return{a:e,b:t,direction:a,light:new R,source:o(e),target:o(t),duration:2.38+.39*s,tilt:.248+.128*Math.sin((t.index+e.index)*.87),phase:Ge*(.11*e.index+.137*t.index)}}function Ye(e,t,n,r){let{direction:i,tilt:a}=e.fold,o=a+.24*(.5-n)+Ke(1/r,1.02,1.5)*1.02,s=Math.sin(Math.PI*n),c=new b,l=new ee,u=new ee;l.setFromRotationMatrix(c.lookAt(e.from,e.look,e.up)),u.setFromRotationMatrix(c.lookAt(t.eye,t.center,t.up));let d=l.clone().slerp(u,Ke(n,.12,.88));d.multiply(new ee().setFromAxisAngle(new R(0,0,1),i*s*s*-.31));let f=e.from.clone().lerp(t.eye,Ke(n,0,1));return{eye:f,center:new R(0,0,-1).applyQuaternion(d).add(f),up:new R(0,1,0).applyQuaternion(d),fov:We(e.fov,t.fov,Ke(n,0,1))+s*s*12,a:l,b:u,angle:o,orientation:d,dest:t}}function Xe(e,r){let a=new L,o=new R,s=o.clone(),c=new ee,l=e=>({value:e}),u={bend:l(0),foldAxis:l(a),epoch:l(0),ratio:l(1),grain:l(1),outgoing:l(new i),incoming:l(new i),seedAngle:l(0)},d=H(321732),f=8192,p=new Float32Array(f*3);for(let e=0;e<p.length;e++)p[e]=d();let m=new n;m.setAttribute(`position`,new t(p,3));let h=new k(m,new M({uniforms:u,transparent:!0,depthWrite:!1,depthTest:!1,blending:2,vertexShader:`
   uniform float bend,epoch,ratio,grain,seedAngle;
   uniform vec3 outgoing,incoming;
   uniform vec2 foldAxis;
   varying vec3 light;
   varying float fade;
   void main(){
     float f=position.x,seed=position.z;
     float orbit=position.y*6.283185+seedAngle;
     float age=epoch-.5;
     float radius=.11+.92*f*f;
     float winding=orbit+age*(.76+.91/(radius+.067));
     float angle=winding+.21*sin(orbit*4.+radius*3.);
     vec3 p=vec3(cos(angle)*radius,(seed-.5)*(.025+.23*radius),sin(angle)*radius);
     // Turn the disk through edge-on. An inclined family shears away from it.
     float k=.24*sin(epoch*6.283185)+.062;
     if(seed>.84){p.y=(seed-.92)*.31;k+=.07+1.13*pow(f,2.);}
     float z=p.z*cos(k)-p.y*sin(k);
     float y=p.y*cos(k)+p.z*sin(k);
     vec2 q=vec2(p.x,y);
     float lens=1./(1.21-.78*z);
     q*=lens;
     q.y+=.034*sin(q.x*5.+seedAngle+age*4.)*f;
     q*=.48+.67*bend;
     q=mat2(foldAxis.x,foldAxis.y,-foldAxis.y,foldAxis.x)*q;
     q+=vec2(-foldAxis.y,foldAxis.x)*.037*sin(epoch*6.283185);
     gl_Position=vec4(2.*q/vec2(ratio,1.),0.,1.);
     float rare=pow(fract(seed*38.),19.);
     float spot=pow(.5+.5*sin(winding*3.+seedAngle+4.*age),3.);
     gl_PointSize=clamp(grain*(1.2+rare*3.1)*lens,1.,10.);
     light=mix(outgoing,incoming,smoothstep(-.6,.6,p.x));
     light=mix(light,vec3(.74,.94,1.),.21+rare*.5);
     fade=bend*(.23+.66*spot)*(.18+.72*rare+.18*seed)*smoothstep(-.73,.11,z);
   }`,fragmentShader:`varying vec3 light;varying float fade;
   void main(){vec2 d=gl_PointCoord-.5;gl_FragColor=vec4(light,fade*exp(-16.*dot(d,d)));}`}));h.visible=!1,h.frustumCulled=!1,h.renderOrder=50,e.add(h);let g=[];function _(){for(let e of g)e.root.position.copy(e.pos),e.root.scale.copy(e.scale),e.root.visible=e.visible;g.length=0}function v(e,t,n,r,i,l){let u=t<0,d=u?i:1-i,f=u?n.from:r.dest.eye,p=u?o:s,m=e.b.r;p.subVectors(e.root.position,f).applyQuaternion(c.copy(u?r.a:r.b).invert());let h=Ke(d,0,.68),g=Ke(d,.45,.81),_=(.745-.176*Ke(1/l,1.1,1.64))*h+(.62+l*.66)*g,v=Math.min(1,l*1.44),y=(qe(e.b)?.267:.384)*v,b=2*Math.tan(r.fov*Math.PI/360),x=m*Math.sqrt(1+1/(y*b)**2),S=t*_*x*b,C=.061*Math.sin(2*Math.PI*i)*x*b,w=Ke(d,.01,.49),T=Math.max(.01,-p.z),E=We(T,x,w);p.x=(p.x/T*(1-w)+(a.x*S-a.y*C)/x)*E,p.y=(p.y/T*(1-w)+(a.y*S+a.x*C)/x)*E,p.z=-E,e.root.position.copy(p.applyQuaternion(r.orientation)).add(r.eye),e.root.scale.setScalar(m),e.root.visible=d<.82}function b(e,t,n,i,o,s){let{fold:c}=e,l=Ke(i,.05,.48)*(1-Ke(i,.51,.94)),d=r.fx;a.set(Math.cos(t.angle),Math.sin(t.angle)).multiplyScalar(c.direction),u.bend.value=l*(d===`off`?0:d===`low`?.62:1),u.epoch.value=i,u.ratio.value=o,u.grain.value=y.clamp(s/680,.8,2.25),u.outgoing.value.copy(c.source),u.incoming.value.copy(c.target),u.seedAngle.value=c.phase,m.setDrawRange(0,d===`low`||r.quality===`performance`?2380:f),h.visible=u.bend.value>.001;let p=Ke(i,0,.17)*(1-Ke(i,.83,1));for(let r of Object.values(n)){let n=r.root,a=r.foldPose??={root:n,pos:new R,scale:new R};a.visible=n.visible,a.pos.copy(n.position),a.scale.copy(n.scale),g.push(a),r.b.id===c.a.id||r.b.id===c.b.id?v(r,r.b.id===c.a.id?-1:1,e,t,i,o):p>.998?n.visible=!1:n.scale.multiplyScalar(1-p)}return u}return{compose:b,restore:_,reset(){h.visible=!1,u.bend.value=0}}}var Ze=`
 uniform float elapsed, power, progress, ratio, gate, roll, advance, tint;
 uniform vec2 bearing;
 const float PI=3.14159265;
 const float TAU=6.2831853;
 mat2 spin2(float a){float x=cos(a),y=sin(a);return mat2(x,y,-y,x);}
 vec2 dir(float a){return vec2(cos(a),sin(a));}
 vec2 drift(float z){
    float t=elapsed*.86;
    return (bearing+gate*vec2(.114*sin(t+z*.22),.13*cos(t*.82+.25*z)))*smoothstep(.1,7.,z);
 }
 vec4 project(vec3 p){
    return vec4((p.xy+drift(p.z)*p.z)/vec2(ratio,1.),.1,p.z);
 }
 float vein(float a,float z){
    return .53*sin(3.*a+.32*z+elapsed*.95)+.31*cos(5.*a-.71*z-elapsed*.37)+.16*cos(8.*a-.45*z+elapsed);
 }
 vec3 iridescence(float w){
    vec3 cool=mix(vec3(.15,.53,.96),vec3(.36,.23,.84),tint);
    return mix(mix(cool,vec3(.67,1.,.94),smoothstep(.1,.67,w)),vec3(1.,.59,.27),smoothstep(.79,1.,w));
 }
`,Qe=e=>({value:e}),$e=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function et(e,t){let n=H(6502),r=new u;e.add(r);let i={elapsed:U(),power:U(),ratio:U(1),gate:U(),progress:U(),roll:U(),advance:U(),tint:U(),bearing:Qe(new L)};function a(e,t,n,a,o=2){let s=new M({uniforms:i,vertexShader:Ze+t,fragmentShader:Ze+n,transparent:!0,blending:o,depthTest:!1,depthWrite:!1,side:2,forceSinglePass:!0}),c=new x(e,s);return c.renderOrder=a,c.frustumCulled=!1,r.add(c),c}let o=a(new O(2,2),`
 varying vec2 point;
 void main(){
   point=position.xy*vec2(ratio,1.)-drift(17.);
   gl_Position=vec4(position.xy,0.,1.);
 }`,`
 varying vec2 point;
 void main(){
   vec2 p=point;
   float a=atan(p.y,p.x+.00001),d=length(p);
   float arrive=smoothstep(.48,.88,progress);
   float radius=.077+.043*(1.-gate)+arrive*arrive*.65;
   float x=a+roll-.5*advance;
   float warp=sin(3.*x+advance*.35)*.017+cos(2.*x-.1*advance)*.032;
   float edge=d-radius*(1.+warp);
   float streak=pow(.5+.5*sin(x+.45),3.);
   float heat=.22+.58*streak+.25*(.5+.5*cos(10.*x+72.*edge));
   float horizon=exp(-abs(edge)*175.)*.82+exp(-abs(edge)*37.)*.55;
   float core=exp(-length(vec2(p.x,p.y*3.8))*8.);
   float halo=exp(-abs(edge)*6.5);
   vec3 c=vec3(.002,.005,.016)+vec3(.046,.13,.22)*halo;
   c+=heat*horizon*mix(vec3(.23,.68,1.1),vec3(1.46,.78,.28),streak);
   c+=vec3(.38,.77,.96)*(.22+heat*.8)*exp(-abs(edge)*740.);
   c+=vec3(.6,.73,.96)*core*(.16+.6*arrive);
   c+=vec3(.7,.93,1.)*exp(-abs(p.y+.055*p.x)*540.-abs(p.x)*3.8)*(.15+arrive);
   c+=vec3(.97,.96,.81)*exp(-d*168.)*(.45+1.4*arrive);
   float openness=1.-smoothstep(.5,.79,progress)*(1.-smoothstep(-.11,.05,edge));
   gl_FragColor=vec4(c,gate*openness);
 }`,81,1),s=a(new O(1,1,248,132),`
 varying vec3 pos;varying vec2 sheet;
 void main(){
   float z=.28+18.*pow(uv.y,1.83);
   float a=uv.x*TAU;
   float n=vein(a,z);
   float angle=a+.142*z+roll+.102*sin(z*.66+elapsed)+.084*n;
   float r=1.27+.27*n+.1*cos(7.*a+z*.76)+.054*cos(18.*a-.75*z+elapsed);
   r+=.11*sin(2.6*z+advance*1.55+2.*a);
   r*=1.+.34*(1.-gate)+.95*smoothstep(.58,.9,progress);
   sheet=vec2(a,z);
   pos=vec3(dir(angle)*r,z);gl_Position=project(pos);
 }`,`
 varying vec3 pos;varying vec2 sheet;
 void main(){
   float a=sheet.x,z=sheet.y,t=elapsed;
   float field=vein(a,z);
   float w=a+field*.108+.063*cos(z*.73+2.*a+t);
   float q=z+advance;
   float sine=sin(w*21.+4.*field+.74*sin(z*.64+3.*a+t));
   float stripe=.5+.5*cos(7.*w+2.*field);
   float rib=pow(.5+.5*sin(q*2.87+3.*a+field*1.17),11.);
   float filament=abs(sine);
   float fibre=exp(-filament*11.)*(1.-smoothstep(.08,.95,fwidth(sine)));
   float marble=.5+.5*cos(47.*w+5.*sin(12.*a+z*.32+t)+z*.74);
   vec3 N=normalize(cross(dFdx(pos),dFdy(pos)));
   float rim=pow(1.-min(1.,abs(dot(normalize(pos),N))),3.);
   float energy=.48+.52*sin(5.*a+field+z*.34+elapsed*.76);
   vec3 dye=iridescence(.45+.37*sin(w*3.-.11*z+elapsed*.34)+.21*field);
   float light=(.045+.17*stripe+.105*marble)*(.46+rim);
   light+=fibre*(.16+.39*stripe)+.21*pow(max(0.,stripe),11.)+.24*rib*stripe;
   float depth=smoothstep(.24,.86,z)*(1.-smoothstep(10.,18.,z));
   gl_FragColor=vec4(dye*light,gate*depth*(.26+.71*energy)*.82);
 }`,82);function c(e,t){let r=new m,i=new O(1,1,1,t);r.index=i.index,r.attributes=i.attributes;let a=new Float32Array(e*4);for(let e=0;e<a.length;e++)a[e]=n();return r.setAttribute(`seed`,new p(a,4)),r.instanceCount=e,r}let l=a(c(520,76),`
 attribute vec4 seed;
 varying vec4 pigment;varying float side;
 void main(){
   float a=TAU*seed.x;
   float z=.3+16.5*pow(uv.y,1.65);
   float n=vein(a,z);
   float angle=a+roll+.14*z+.13*n+.03*sin(z*1.65+5.*a+elapsed);
   float width=(.0012+.009*pow(seed.y,9.))*(1.+z*.17);
   side=uv.x*2.-1.;
   float r=(.96+.24*n+.17*seed.z+.08*cos(z*.71+seed.y*2.))
    *(1.+.44*(1.-gate)+smoothstep(.58,.88,progress));
   vec2 p=dir(angle)*r+dir(angle+1.14)*width*side;
   float bell=.5+.5*cos((z+advance)*(.55+.19*seed.y)+seed.w*21.);
   float light=.017+.25*pow(bell,6.)+.26*pow(seed.w,6.);
   float edge=smoothstep(.38,1.21,z)*(1.-smoothstep(10.,16.,z));
   pigment=vec4(iridescence(seed.z),light*gate*edge*(.6+.4*sin(3.*a+elapsed+z*.33)));
   gl_Position=project(vec3(p,z));
 }`,`
 varying float side;varying vec4 pigment;
 void main(){gl_FragColor=vec4(pigment.rgb,pigment.a*(1.-abs(side)));}
 `,83),d=a(c(5200,5),`
 attribute vec4 seed;varying vec4 pigment;varying vec2 coord;
 void main(){
   float k=seed.w;
   float life=fract(seed.z+advance*(.086+.038*seed.x));
   float z=.075+(1.-life)*8.5;
   float tail=uv.y*power*(.11+.95*pow(k,5.))*(.56+gate*.8);
   float depth=z+tail;
   float a=seed.x*TAU+roll*.65+gate*(depth*.054+.047*sin(depth*.93+seed.y*TAU));
   float r=.16+2.9*pow(seed.y,.73);
   vec2 pos=dir(a)*r;
   float w=(.00041+.00148*pow(k,7.))*(.33+depth*.4);
   pos+=dir(a+1.57)*w*(2.*uv.x-1.);
   float density=smoothstep(.01,.18,life)*(1.-smoothstep(.937,1.,life));
   float light=power*power*(.13+.83*pow(k,4.))*(.44+.64*life);
   vec3 col=iridescence(fract(seed.y*10.));
   pigment=vec4(mix(col,vec3(.93,.99,1.),.18+.5*k),density*light);
   coord=uv;gl_Position=project(vec3(pos,depth));
 }`,`
 varying vec4 pigment;varying vec2 coord;
 void main(){
    float v=1.-abs(2.*coord.x-1.);
    gl_FragColor=vec4(pigment.rgb,pigment.a*v*(1.-coord.y)*smoothstep(0.,.055,coord.y)*1.7);
 }`,84);return r.visible=!1,(e,n,a,c,u,f)=>{let p=c>0&&!t.reduced&&t.fx!==`off`;if(r.visible=!!p&&e>.01&&e<.99,!r.visible)return;let m=t.quality===`performance`||t.fx===`low`,h=(m?.69:1)*c,g=$e(.12,.435,e)*(1-$e(.582,.91,e))*Math.min(1,c*1.55),_=$e(0,1,e);i.elapsed.value=n,i.power.value=Math.sin(Math.PI*e)**1.48*h,i.ratio.value=a,i.progress.value=e,i.gate.value=g,i.tint.value=u,i.roll.value=.19*u+.63*_+Math.sin(4*e)*.09,i.advance.value=(1.1*e+_*2.34)*(c>.85?5.9:2.45),i.bearing.value.set(f.x*.114,f.y*.089),d.geometry.instanceCount=m?1450:t.fx===`high`?5200:3500,l.geometry.instanceCount=m?144:t.fx===`high`?520:360,o.visible=s.visible=l.visible=g>.002}}function tt(e,t){let n=new u;e.add(n);let r=U(0);for(let e=0;e<5;e++){let i=new O(1,1,660,18),a=new M({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{time:t,phase:r,band:U(e)},vertexShader:`varying vec2 q;uniform float band,time,phase;varying float amp;
     void main(){
       float a=uv.x*6.28318530718;
       float t=time*.16+phase*3.;
       float u=sin(a*7.+cos(a*5.+t)*1.8+.33*band+t);
       float f=sin(a*15.+u+t*.7)*.018+.041*u;
       float p=.33+band*.038+f+.18*sin(a*2.+t*.6)+.017*uv.y*cos(25.*a);
       float h=1.012+uv.y*(.068+.031*abs(u)+.011*cos(a*17.+t));
       vec3 ray=vec3(sin(p)*cos(a),cos(p),sin(p)*sin(a));
       amp=.55+.45*sin(4.*a+band*.3+t);q=uv;
       gl_Position=projectionMatrix*modelViewMatrix*vec4(ray*h,1.);
     }`,fragmentShader:`varying vec2 q;uniform float band,time,phase;varying float amp;
      void main(){
       float a=q.x*6.2831853,t=time*.51+phase;
       float hair=.58+.21*sin(a*193.+cos(a*23.+t)*3.+t)+.21*sin(a*131.-t);
       float glow=smoothstep(.0,.14,q.y)*pow(clamp(1.-q.y,0.,1.),1.74);
       vec3 col=mix(vec3(.1,1.,.68),vec3(.3,.3,1.),smoothstep(.1,.72,q.y));
       col+=vec3(.92,.2,.59)*pow(max(q.y,0.),3.);
       gl_FragColor=vec4(col,glow*hair*(.26+.74*amp)*.92);
      }`}),o=new x(i,a);o.frustumCulled=!1,n.add(o)}return{hide(){n.visible=!1},draw(e,t,i){n.visible=!0,n.position.copy(e),n.rotation.set(.35,.12+.41*i,.1),n.scale.setScalar(t),r.value=i;let a=-.88+1.83*i,o=1.23+.12*Math.cos(K*i);return{eye:e.clone().add(W(Math.sin(a)*.75,o,Math.cos(a)*.75).multiplyScalar(t)),center:e.clone().add(W(-.16,.91,-.06).multiplyScalar(t)),up:W(0,1,0),fov:59}}}}var nt=e=>Math.min(1,Math.max(0,e)),Z=e=>nt(e)**2*(3-2*nt(e)),rt=y.lerp,it=W(0,1,0),Q=(e,t,n=45,r=it)=>({eye:e,center:t,fov:n,up:r});function at(e,t,o,s,c){let d=new u;e.add(d);let f={aurora:16,rings:15,eclipse:17,shadow:17,scale:24,earthrise:12,skim:14,sound:999999,flare:7,storm:13,pole:14,surface:9},p=he(d,new F(.014,9e-4,8,60),ge(16767634)),m=G(`#ffe0aa`,.11,.11,.7);p.add(m);let h=new re,g=new u,_=W(568,1.12,538);h.background=new i(529700),h.add(g),g.position.copy(_),g.scale.setScalar(100);let v,y=!1,b,x;async function S(){if(y)return;y=!0,b=Se(g,{suit:{value:W(.18,.86,1)},time:o}),b.root.scale.setScalar(.01),b.root.visible=!0,b.root.rotation.y=-1.1;let e=he(g,new r(.019,64),new M({transparent:!0,depthWrite:!1,blending:2,vertexShader:`varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 q;void main(){float r=length(q-.5);gl_FragColor=vec4(.19,.83,1.,.44*exp(-r*8.)+.3*exp(-220.*abs(r-.28)));}`}));e.rotation.x=-Math.PI/2;for(let e=1;e<=4;e++){let t=he(g,new j(.01*e,.01008*e,128),ge(4757141,.32/e));t.rotation.x=-Math.PI/2,t.position.y=-16e-5}let t=he(g,new j(.009,.00925,40),ge(7068609));t.rotation.x=-Math.PI/2;let n=he(g,new a(.012,.014,.012,64),q(o,.52,.14));n.position.y=-.006;try{let[{makeDistrict:e},t,n]=await Promise.all([se(()=>import(`./london-district-1VrC33mN.js`),__vite__mapDeps([0,1,2,3,4,5,6,7]),import.meta.url),fetch(`./geo/london-osm.json`).then(e=>e.json()),fetch(`./terrestrial/streets.json`).then(e=>e.json()).catch(()=>({roads:[]}))]);if(w)return;v=e(c,h,t,n.roads,_,innerWidth<750,{night:1,levels:[1,1,1,1,1,1],chart:1,activity:1}),s.invalidate()}catch{s.hint(`The city model could not load. The rest of the journey is available.`)}}function C(){let e=[],t=H(471),r=[];for(let n=0;n<65e3;n++){let i=t()*K,a=n<3e4?t()*K:Math.floor(t()*18)*K/18+.004*t()+i*1.8,o=n<3e4?.48+.08*t():.58;e.push(i,a,o),r.push(t(),t(),t())}let i=new n;i.setAttribute(`position`,new l(e,3)),i.setAttribute(`seed`,new l(r,3));let a={value:0},s={value:0},c=new M({transparent:!0,depthWrite:!1,blending:2,uniforms:{time:o,level:a,band:s},vertexShader:`attribute vec3 seed;uniform float time,level,band;varying vec3 hue;
       void main(){
       float a=position.x,b=position.y,r=position.z;
       float beat=level*.65+.12*band;
       float R=1.48+sin(4.*a+time*.6)*(.22+beat)+cos(3.*a-2.*b-time*.26)*.14;
       vec3 p=vec3(cos(a)*(R+r*cos(b)),r*sin(b)+(.7+beat)*cos(a*3.+time*.52),sin(a)*(R+r*cos(b)));
       p+=normalize(p)*sin(a*24.+b*8.+time)*band*.25;
       gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
       gl_PointSize=1.3+seed.y*1.65+2.8*beat;
       hue=.56+.43*cos(a+b*.22+vec3(.0,2.,4.)+time*.26);
       }`,fragmentShader:`varying vec3 hue;void main(){gl_FragColor=vec4(hue,.89*exp(-12.*pow(length(gl_PointCoord-.5),2.)));}`}),u=new k(i,c);return d.add(u),u.frustumCulled=!1,{points:u,level:a,band:s}}let w=!1,T;function E(){d.visible=!1,T?.hide(),g.visible=!1,p.visible=!1;let{earth:e,moon:n,sun:r}=t.nodes;for(let t of[e,n,r])t.root.scale.setScalar(t.b.r),t.restore&&(t.pos.copy(t.restore),delete t.restore);t.nodes.earth.bin?.umbra(null),t.group.visible=!0,t.galaxy.visible=!1,x&&(x.points.visible=!1),s.hint(``),s.shutter(0)}function D(e){for(let n of Object.values(t.nodes))n.root.visible=e.includes(n.b.id)}function O(e,n,r){let i=t.nodes[e];i.restore||=i.pos.clone(),i.pos.copy(n),i.root.scale.setScalar(r)}function ee(e,n,r,i,a,c,l){let u=t.nodes[i],f=u.b.r,m=u.pos,h=o.value,v=innerWidth<innerHeight,y=v?1.6:1;if(d.visible=!0,e===`aurora`)return D([`earth`]),T??=tt(d,o),u.bin?.update(h,c,W(-.43,-.98,.06).normalize(),1),T.draw(m,f,n);if(e===`rings`){let e=t.pass(n);if(e)return D([`saturn`,`titan`]),Q(e.position.clone().multiplyScalar(f).add(m),e.target.clone().multiplyScalar(f).add(m),58,e.up)}if(e===`sound`)return D([]),x??=C(),x.points.visible=!0,x.points.rotation.set(.54+l.y*.34,h*.17+l.x,.18),x.level.value=a.reduced?0:s.energy(),x.band.value=a.reduced?0:s.energy(!0),Q(W(0,0,6.2*y),W(0,0,0),48);if(e===`eclipse`||e===`shadow`){if(D([`earth`,`sun`,`moon`]),O(`sun`,W(0,0,-18),2.42),O(`moon`,W((n-.5)*4.78,.015,-3),.55),O(`earth`,W(0,0,1.9),.9),e===`shadow`){let e=t.nodes.earth.bin;e?.update(h,c,W(0,0,-1),1);let r=(n-.5)*2.86;return e?.umbra(W(Math.sin(r),.12,-Math.cos(r)).normalize()),Q(W(.36+.6*n,.59,-.94),W(0,.03,1.9),44)}return t.nodes.earth.root.visible=!1,t.nodes.moon.bin?.update(h,c,W(0,0,-1),1),Q(W(0,0,.98),W(0,0,-18),v?43:30)}if(e===`earthrise`){D([`earth`,`moon`]),O(`earth`,W(.31,1.67,-11),1.35),O(`moon`,W(0,-2.6,0),3.07),u.bin?.update(h,c,W(-.78,.21,.32).normalize(),1);let e=3.62+n*.59;return Q(W(-.72+n*1.15,-.45+2.13*Z(n),e),W(0,1.14,-5),v?50:33)}if(e===`scale`){if(S(),b?.pose(0,0,h),n<.45){D([]),g.visible=!0;let e=nt(n/.45),t=4.2*1040**Z(e),r=.074+1.1*e,i=2.15+1.94*Z(e*1.15);s.hint(e<.32?`01 / Human scale`:e<.65?`02 / The riverbank`:`03 / Central London · © OpenStreetMap contributors`),s.shutter(Z((n-.407)/.043));let a=_.clone().add(W(0,.89,0));return{...Q(a.clone().add(W(Math.sin(i)*t*Math.cos(r),Math.sin(r)*t,Math.cos(i)*t*Math.cos(r))),a,49),city:!0}}g.visible=!1,s.shutter(1-Z((n-.45)/.04));let e=1.78+Z((n-.45)/.365)**2*57,r=t.nodes.earth.bin;if(r&&n<.68){let e=Z((n-.515)/.165);r.group.rotation.set(rt(.898,.35,e),rt(-Math.PI/2,-1.3+h*.019,e),.12*e),r.illuminate(W(-.3,.66,.78).normalize())}let i=t.nodes.earth.pos.clone();if(n<.65&&D([`earth`,`moon`]),n>.77){let e=Z((n-.77)/.23);return t.galaxy.visible=!0,t.galaxy.children[0].material.opacity=.7*e,t.galaxy.children[1].material.opacity=e,t.group.scale.setScalar(1-e*.999),Q(W(0,28+e*117,50+e*95),W(0,0,0),52)}s.hint(n<.549?`04 / Across a continent`:n<.69?`05 / Earth and Moon`:`06 / Solar neighbourhood`);let a=i.multiplyScalar(1-Z((n-.56)/.225));return Q(a.clone().add(W(0,e*.48*Z((n-.51)/.15),e)),a,50)}if(V[e]&&u.bin?.pointAt){let r=V[e];t.mode(i,`site`);let a=u.bin.pointAt(r[1],r[2],1).normalize(),o=m.clone().addScaledVector(a,f*1.013),s=it.clone().addScaledVector(a,-a.y).normalize(),l=W().crossVectors(a,s),d=o.clone().addScaledVector(a,f*(.86-.65*Z(n))).addScaledVector(l,f*(1-Z(n))*.4).addScaledVector(s,-f*.09);return p.position.copy(o),p.visible=!0,p.quaternion.setFromUnitVectors(W(0,0,1),a),p.scale.setScalar(f*(.74+.1*Math.cos(2*h))),u.bin.update(h,c,a.clone().addScaledVector(s,.92).normalize(),1),Q(d,o,44,s)}if(e===`storm`&&u.bin?.pointAt){let e=u.bin.pointAt(...i===`jupiter`?[-21,-47]:[-19,14],1).normalize(),t=it.clone().addScaledVector(e,-e.y).normalize(),r=W().crossVectors(e,t),a=Z(n),o=Math.sin(a*Math.PI),s=m.clone().addScaledVector(e,f*(3.1-1.8*o)).addScaledVector(r,f*(.61-1.22*a));return u.bin.update(h,c,e.clone().addScaledVector(t,.5).normalize(),1),Q(s,m.clone().addScaledVector(e,f*.9),45,t)}if([`skim`,`flare`,`storm`,`surface`,`pole`].includes(e)){let t=Z(n),r=e===`skim`||e===`storm`,i=e===`pole`?t*2.18:Math.sin(t*Math.PI)*.17-.13,a=(e===`storm`?-.76:-.92)+t*(e===`pole`?.56:1.92),o=(3.66-(3.66-(e===`flare`?1.74:r?1.19:1.64))*Math.max(0,Math.sin(n*3.14159))**.76)*f,s=W(Math.sin(a)*Math.cos(i),Math.sin(i),Math.cos(a)*Math.cos(i)),c=W(-Math.sin(i)*Math.sin(a),Math.cos(i),-Math.sin(i)*Math.cos(a));return Q(m.clone().addScaledVector(s,o),m.clone().addScaledVector(c,f*(e===`storm`?-.24:.75)*Math.sin(n*3.14)),47,c)}return r}return{reset(){E(),t.group.scale.setScalar(1)},draw(e,n,...r){return e===`scale`&&(t.group.scale.setScalar(1),n>.77&&s.hint(`07 / A spiral galaxy · artistic view`)),ee(e,n,...r)},length:e=>f[e]||10,renderCity(e){v?v.draw(e,o.value,!0,performance.now()):c.render(h,e)},dispose(){w=!0,v?.dispose(),me(h),me(d)}}}var $=y.clamp,ot=e=>e<.5?4*e*e*e:1-(-2*e+2)**3/2,st=e=>{let t=$(e,0,1);return t*t*(3-2*t)},ct=Math.PI/180,lt=W(0,1,0);function ut(e,t,n){let r=document.createElement(`canvas`),i=r.getContext(`webgl2`,{alpha:!1,antialias:!0,powerPreference:`high-performance`});if(!i)throw Error(`Graphics acceleration unavailable`);let a=new oe({canvas:r,context:i,antialias:!0,alpha:!1});a.setClearColor(198153),e.prepend(r),r.tabIndex=0,r.setAttribute(`aria-label`,`3D environment. Drag to orbit, pinch or scroll to zoom. Use the arrow keys to turn.`);let o=new re,s=new D(46,1,.005,600),c=new AbortController,l=c.signal,d=U(0),f=ye(t),p=De(d,X,t),m=Me(d,innerWidth<740),h=Pe(a,t),g=new L,_=new u;_.add(p.root,m.particles),o.add(f.sky,_);let v=He(o,d,t),b=at(o,v,d,n,a),x=Xe(o,t),S=m.u,C=et(o,t),w,T,E=!0,O=!1,k=0,ne=0,A=0,j=``,M=``,N=``,P=null,F=0,I=!0,R=1,ie=0,ae=0,le=0,V=``,de=!1,he,H=!1,ge=0,_e=!1,G=!1,K=0,ve,q=0,be=0,xe=0,Se=0,Ce=0,we=0,Te=!1,Ee=0,Oe=0,ke=new Map(Object.entries(ue(`cameras`,{})||{})),Ae=new Map,je=new L,Ne=new te,Fe=W(0,0,0),J={yaw:0,pitch:.5,zoom:1},Y={...J},Ie={eye:W(0,0,5),center:W(0,0,0),up:lt.clone(),fov:46},Le=new Map,Re=new Map,ze=`http://www.w3.org/2000/svg`,Be=document.createElementNS(ze,`svg`);Be.setAttribute(`aria-hidden`,`true`),Be.setAttribute(`class`,`guides`),e.append(Be);for(let t of z){let n=document.createElement(`button`);n.className=`orbtag`,n.hidden=!0,n.dataset.go=`world/`+t.id,n.innerHTML=`<i></i><span>`+t.name+`</span>`,n.setAttribute(`aria-label`,`Visit `+t.name),n.onpointerenter=()=>{V=t.id,v.hover(V),X()},n.onpointerleave=()=>{V=``,v.hover(``),X()},e.append(n),Le.set(t.id,n);let r=document.createElementNS(ze,`line`);Be.append(r),Re.set(t.id,r)}function X(){E||document.hidden||O||k||(k=requestAnimationFrame(it))}function Ve(){w=e.clientWidth||innerWidth,T=e.clientHeight||innerHeight,s.aspect=w/T,s.updateProjectionMatrix();let[n,r,i]=pe[t.quality]||pe.auto,o=Math.min(Math.max(devicePixelRatio,1.12),n,Math.sqrt(r*135e4/(w*T)))*R;a.setPixelRatio(o),a.setSize(w,T,!1),S.pixels.value=Math.min(1.8,o*T/850+.24),m.setDensity(i*(t.fx===`low`?.66:1)),X()}function Ue(){if(!he){let e=Object.assign({"./bodies.js":()=>se(()=>import(`./bodies-CgISoPnV.js`),__vite__mapDeps([8,1]),import.meta.url)})[`./bodies.js`];e&&(he=e().then(e=>v.setup(e,()=>{X()})).then(()=>{de=!0,M&&N&&!P&&v.mode(M,N),X()}).catch(e=>n.error(e)))}}function We(){t.reduced&&(xe=0,Se=0,I=!1,le=0,Qe()),R=1,Ve()}function Ge(e,t,n,r={}){e.addEventListener(t,n,{...r,signal:l})}function Ke(){let e=W(0,0,0),n=W(0,1,0),r=B(M),i=s.aspect<.85,a=58.85*Math.max(1.045,(i?1.28:1.52)/s.aspect)*Math.max(1,ce/35.66)/Y.zoom,o=48;if(r){let t=v.nodes[r.id];e.copy(t.pos),a=([`saturn`,`uranus`].includes(r.id)?6.68:r.id===`sun`?4.22:3.96)*Math.max(1,(r.id===`saturn`?1.04:.94)/s.aspect)*r.r/Y.zoom,a=Math.max(r.r*(r.id===`saturn`?2.6:1.15),a),o=41}let c=W(Math.sin(Y.yaw)*Math.cos(Y.pitch),Math.sin(Y.pitch),Math.cos(Y.yaw)*Math.cos(Y.pitch)),l=e.clone().addScaledVector(c,a);if(!t.reduced&&j!==`artifact`){let e=le?0:r?.r*.042||.55;l.x+=e*(g.x+.48*Math.sin(A*.24)),l.y+=e*(g.y+.34*Math.sin(A*.36))}return r?i?e.y-=a*.092:e.addScaledVector(W().crossVectors(c,n).normalize(),a*.147):(e.y-=a*(i?.029:.028),n.applyAxisAngle(c,i?-.85:-.14)),{eye:l,center:e,up:n,fov:o}}function qe(){j&&j!==`artifact`&&!N&&(ke.set([j,M,N].join(`/`),{...J}),fe(`cameras`,Object.fromEntries(ke)))}function Ze(e,i=!0){H=!1,q=0,_e=G=!1,ge=0,n.eclipse(!1),i&&qe();let[a,o,c]=e.split(`/`),l=j,u=M,d=!!(N||c),f=d&&o===u&&[`rings`,`skim`,`surface`,`flare`,`storm`,`pole`,`jezero`,`olympus`].includes(c||N)&&(!N||!c);d&&!f&&l&&i&&!t.reduced&&!t.fast&&h.hold(),M&&v.mode(M,`normal`),j=a,M=a===`world`?o:``,N=c||``,r.style.cursor=j===`artifact`?`pointer`:`grab`,V=``,v.hover(``),b.reset(),xe=Se=0,Te=!1;for(let e of Le.values())e.hidden=!0;if(Be.style.display=`none`,j===`artifact`){P=null,F=0,Ee=A,be=0,je.set(0,0),le=0,we=A,n.progress(0,!1),X();return}Ue(),i||(ke.delete([j,M,N].join(`/`)),fe(`cameras`,Object.fromEntries(ke)));let p=M?{sun:-.35,mercury:.18,venus:.2,earth:-.22,moon:.11,mars:.32,saturn:-.15,jupiter:.16,uranus:-.42,neptune:.31,io:.28,europa:.32,titan:-.26}[M]??0:0,m=i&&ke.get([j,M,N].join(`/`))||{yaw:p,pitch:M?M===`saturn`?.26:.14:.415,zoom:1};Object.assign(J,m),Object.assign(Y,J),M&&N&&v.mode(M,N===`rings`?`normal`:N);let g=l===`artifact`&&a===`system`,_=l===`system`&&a===`system`||t.reduced||t.fast||!l||!i,y=A,x=!_&&!d&&l===`world`&&a===`world`&&t.fx!==`off`?Je(B(u),B(M),z.length):null,S=!_&&!d&&l===`system`&&a===`world`&&t.fx!==`off`,C=_?0:x?x.duration:S?2.24:g?5.2:f?1.57:d?M===u?1.16:1.95:M===u?.72:M?2.84:2.12;C>1.2&&!t.reduced&&t.fx!==`off`&&n.warp?.(C,l===`artifact`,x),P=C?{start:y,duration:C,fold:x,approach:S,intro:g,stageChange:d,continuity:f,from:s.position.clone(),look:Ie.center.clone(),up:s.up.clone(),fov:s.fov,fromBody:u}:null,we=A+C,F=0,I=!t.reduced,Oe=0,(!P||d)&&N&&v.mode(M,N),t.reduced&&N&&(F=N===`eclipse`||N===`shadow`?.5:N===`earthrise`?.87:N===`rings`?.47:.61),n.progress(0,!!P),X()}function Qe(){P&&(N&&v.mode(M,N),P=null,we=A),j===`artifact`&&(Ee=A-15),Object.assign(Y,J),Te=!0,n.progress(1,!1),n.endWarp?.(),X()}function $e(e){if(!P)return e;let t=$((A-P.start)/P.duration,0,1);if(t>=1)return P=null,n.progress(1,!1),n.arrive(),e;if(n.progress(t,!0),P.intro){let n=1-(1-$((t-.52)/.48,0,1))**3,r=e.eye.clone().multiplyScalar(1+1.5*(1-n));return r.applyAxisAngle(lt,(1-n)*-.88),{...e,eye:r,fov:e.fov+(1-n)*18}}if(P.fold)return Ye(P,e,t,s.aspect);if(P.stageChange)return e;let r=P.approach?1-(1-t*t)**4:ot(t),i=Math.sin(r*Math.PI),a=e.eye.distanceTo(P.from),o=P.from.clone().lerp(e.eye,r);o.y+=i*a*.23,o.x+=i*a*.095*Math.sin((B(M)?.index||3)*2.1);let c=P.look.clone().lerp(e.center,P.approach?st(t*1.74):st(t*1.15)),l=P.up.clone().lerp(e.up,r);return l.x+=(P.approach?.23:.088)*i,{eye:o,center:c,up:l.normalize(),fov:y.lerp(P.fov,e.fov,r)+i*Math.min(a*.56,14)}}function tt(e,t){let n=v.nodes[M].pos,r=st(t),i=P.from.clone().sub(n),a=e.eye.clone().sub(n),o=i.length(),s=a.length(),c=new ee().setFromUnitVectors(i.normalize(),a.normalize()),l=new ee().slerp(c,r),u=y.lerp(o,s,r)+Math.min(s,o)*.065*Math.sin(Math.PI*r);return{eye:i.applyQuaternion(l).multiplyScalar(u).add(n),center:P.look.clone().lerp(e.center,r),up:P.up.clone().lerp(e.up,r).normalize(),fov:y.lerp(P.fov,e.fov,r)}}function nt(e){s.far=e.city?22e3:600,s.position.copy(e.eye),s.up.copy(e.up),s.fov=e.fov,s.near=N===`rings`?.001:N===`scale`?$(e.eye.distanceTo(e.center)*.035,.003,1.3):.012,s.updateProjectionMatrix(),s.lookAt(e.center),s.updateMatrixWorld(),Ie.eye.copy(e.eye),Ie.center.copy(e.center),Ie.up.copy(e.up),Ie.fov=e.fov,f.sky.position.copy(e.eye)}function Z(e,r){let i=A-Ee,a=r?st(r/.58):0,o=t.reduced||Te||r?1:1-(1-$(i/4.35,0,1))**3.4,c=d.value,l=performance.now()-K;!r&&Ae.size===1&&!mt&&!_e&&l>320&&(_e=!0,n.eclipse(!0));let u=!r&&(_e||G)?1:0;ge=e?y.damp(ge,u,u?1.55:2.15,e):u;let h=st(ge);n.formed(t.reduced||Te||i>1.28);let v=s.aspect<.91,b=Math.max(1,.616/s.aspect);g.lerp(je,1-Math.exp(-e*3.5));let x=g.x,C=g.y,w=(7.32-5.1*(1-o)-2.73*h)*b*(1-a*.829),T=(1-o)*.51+.055*x+.027*Math.sin(c*.24)-.22*h;nt({eye:W(Math.sin(T)*w,.27+.14*C+(1-o)*.52,w*Math.cos(T)),center:W((v?0:-.35)*o-.06*x,-.19-(v?.37:0)-.32*(1-o),-.16-a*2),up:W(.047*(1-o),1,0),fov:43+a*28}),_.rotation.y=x*.069,p.update(c,a,be,x,C,o,n.energy(),h),S.umbra.value=h,p.root.visible=r<.55,p.root.rotation.z=.16*(1-o),S.fade.value=(.24+.76*o)*(1-st((r-.48)/.09)),S.pulse.value=n.energy(),S.open.value=a,S.aspect.value=s.aspect,S.slant.value=-.29+.085*x+a*.56+h*.59,S.bend.value=.22-.09*C+.064*Math.cos(.27*c)+a*.38+h*.35,S.swirl.value=be,m.step(e),f.intensity.value=.86+a*.12}function rt(e){if(Be.style.display=e?``:`none`,!e)return;let t=[],n=w<720,r=n?37:48,i=[],a=!!document.getElementById(`app`).dataset.task,o=!!document.querySelector(`.chrono`),c=T<510,l=c?65:n?a?Math.min(221,.33*T):o?211:185:o?158:88,u=c?78:n?a?158:116:98;for(let e of z){if(e.parent&&window.atlasPaths?.active!==e.id){Le.get(e.id).hidden||(Le.get(e.id).hidden=!0,Re.get(e.id).style.display=`none`);continue}let t=Le.get(e.id),n=Re.get(e.id),r=v.nodes[e.id],a=Fe.copy(r.pos).project(s),o=(.5+a.x*.5)*w,c=(.5-.5*a.y)*T,l=e.r*T*.5/Math.tan(s.fov*ct/2)/s.position.distanceTo(r.pos);a.z>1||o<0||o>w||c<-20||c>T+10?(t.hidden=!0,n.style.display=`none`):i.push({b:e,x:o,y:c,r:l,el:t,line:n})}let d={mercury:[-34,-83],venus:[20,-53],sun:[-25,15],earth:[-17,70],mars:[54,-44],jupiter:[-27,-28],saturn:[3,32],uranus:[8,28],neptune:[-4,-34]};for(let{b:e,x:s,y:f,r:p,el:m,line:h}of i){let[g,_]=T<510&&e.id===`saturn`?[73,-10]:n?d[e.id]||[0,12]:{mercury:[-37,-46],venus:[24,-31],saturn:[-62,-50],mars:[31,22],jupiter:[-27,24],earth:[-17,24],sun:[0,24]}[e.id]||[0,16],v=$(s+g,r,w-r),y=f+(_<0?-1:1)*p+_,b=v,x=y,S=Math.max(u+55,T-l),C=1/0,E=n?74:88;for(let e=0;e<79;e++){let s=e*2.399963,l=e===0?0:17+Math.floor((e-1)/9)*20,d=$(y+Math.cos(s)*l,u,S),f=$(v+Math.sin(s)*l*1.18,r,w-r),p=Math.abs(d-y)+Math.abs(f-v)*.8;if(t.some(([e,t])=>Math.abs(e-f)<E&&Math.abs(t-d)<(n?24:28))&&(p+=1300),!n&&f<w*(a?c?.47:.34:.275)&&d>T-(a?235:222)&&(p+=600),!o&&!a&&f>w-(n?70:114)&&Math.abs(d-T*.5)<107&&(p+=450),i.some(e=>Math.abs(e.x-f)<e.r*(e.b.id===`saturn`?1.72:1)+23&&Math.abs(e.y-d)<e.r+11)&&(p+=270),p<C&&(C=p,b=f,x=d),C<26||e>=26&&C<75)break}t.push([b,x]),m.hidden=!1,m.classList.toggle(`lit`,V===e.id),window.atlasPaths&&(m.classList.toggle(`is-target`,window.atlasPaths.active===e.id),m.classList.toggle(`is-kept`,window.atlasPaths.saved.includes(e.id))),m.style.transform=`translate3d(`+b.toFixed(1)+`px,`+x.toFixed(1)+`px,0) translate(-50%,-50%)`;let D=Math.hypot(b-s,x-f)||1;if(h.style.display=D>p+22?``:`none`,D>p+22){let e=(b-s)/D,t=(x-f)/D;h.setAttribute(`x1`,s+e*(p+2)),h.setAttribute(`y1`,f+t*(p+2)),h.setAttribute(`x2`,b-e*(11+Math.abs(e)*19)),h.setAttribute(`y2`,x-t*(11+Math.abs(e)*19))}}}function it(e){if(k=0,O||E||document.hidden)return;let i=Math.min(.14,Math.max(0,(e-ne)/1e3));ne=e,(!t.reduced||N&&I)&&(A+=i);let a=t.reduced?0:i;d.value=t.reduced?0:A;let c=a?1-Math.exp(-a*11):1;f.motion.value=d.value;let l=P?$((A-P.start)/P.duration,0,1):0,u=P?.intro?l:0,m=P?.fold?0:P?.approach?.26:P?.continuity?.015:P?.intro?1:P?.duration>2.6?.71:P?.stageChange?P.duration>1.8?.385:.115:P?.duration>1.8?.38:.03,y=M?(B(M)?.index||0)*.37%1:.33;x.reset();let S=null;C(l,A,s.aspect,P?.fold||P?.approach?0:P?m:0,y,g);let w=!1,T=j===`artifact`||P?.intro&&u<.52;if(f.chamber.value=T?1-st(u/.48):0,_.visible=!!T,v.group.visible=!T,v.galaxy.visible=!1,P?.intro&&t.fx===`off`?n.shutter(.5*Math.sin(Math.PI*st((u-.42)/.2))**2):n.shutter(0),T&&P?.intro&&n.progress(l,!0),!Ae.size&&!t.reduced&&(j===`artifact`?be+=xe*a*60:P||(J.yaw+=xe*a*60,J.pitch=$(J.pitch+Se*a*60,-1.4,1.4)),xe*=Math.exp(-6*a),Se*=Math.exp(-7*a)),T)Z(a,u),j===`artifact`&&A-Ee>1.3&&Ue();else{g.lerp(je,1-Math.exp(-3.8*a)),le&&!P&&j!==`system`&&(J.yaw+=a*le*.12);for(let e of[`yaw`,`pitch`,`zoom`])Y[e]+=(J[e]-Y[e])*c;let e=!!P,i=$e(Ke()),o=j===`system`,u=P?.fold;u&&(u.q=i.orientation,u.k=st(l/.47)*(1-st((l-.52)/.34)));let p=!!N&&(!P||P.stageChange);if(v.update(d.value,a,M,s,{overview:o,flight:e,peer:u?.a.id,transfer:u,context:p?N:``,showRing:t.fx!==`off`,spin:o?le:0,science:t.science}),p){let e=b.length(N);I&&(F=$((A-we)/e+Oe,0,1)),F>=1&&I&&(I=!1,n.playing(!1)),i=b.draw(N,F,i,M,t,a,je),n.track(F)}if(P?.continuity&&(i=tt(i,l)),q>0&&H)C(q,A,s.aspect,1,.72,g);else if(q>0&&M===`earth`){let e=v.nodes.earth.pos,t=i.eye.clone().sub(e).normalize();i.eye.lerp(e.clone().addScaledVector(t,1.5),q),i.center.lerp(e,q),i.fov+=q*12,C(q,A,s.aspect,.62,.2,g)}P?.stageChange&&!P.continuity&&(t.fx===`off`||t.quality===`performance`)&&n.shutter(.74*(1-l)**3),nt(i),w=i.city,P?.fold&&(S=x.compose(P,i,v.nodes,l,s.aspect,r.height)),rt(o&&!P),f.intensity.value=t.fx===`off`?.35:t.fx===`high`?1.48:o?1.18:.97}try{h.draw(o,s,d.value,T,P?Math.sin(l*Math.PI)*m:q>0?Math.sin(q*Math.PI)*.62:0,P?.stageChange&&!P.continuity?l:1,w?b.renderCity:null,T?p.optical:null,S)}finally{S&&x.restore()}if(n.frame(i,F,!!P,de),ve){let e=ve;ve=null,r.toBlob(e,`image/png`)}i>0&&t.quality===`auto`&&!P&&(ie+=i,ae++,ae>42&&(ie/ae>.036&&R>.69&&(R=Math.max(.65,R*.8),Ve()),ie=ae=0)),(!t.reduced||I&&N)&&X()}function Q(e){P&&Qe(),N&&N!==`sound`?(F=$(F+Math.log(e)*.19,0,1),I=!1,n.playing(!1),X()):j===`artifact`?e>1.06&&n.go(`system`):(J.zoom=$(J.zoom*e,.66,M?3.35:4.8),X())}function ut(e,r){if(N&&N!==`sound`){F=$(F+e/w,0,1),I=!1,n.playing(!1),X();return}let i=.0048;n.move($(e*.04,-1,1)),j===`artifact`?be+=e*i:(J.yaw-=e*i,J.pitch=$(J.pitch+r*i,-1.43,1.43)),xe=$(e*i*.52,-.068,.068)*(j===`artifact`?1:-1),Se=$(r*i*.45,-.037,.037),t.reduced&&(xe=Se=0),X()}function dt(e){let n=e.clientX/w*2-1,i=1-e.clientY/T*2;!t.reduced&&t.fx!==`off`&&(j===`artifact`&&h.touch(n,i,A),je.set(n,i),j===`artifact`&&m.wake(n,i,A)),j===`system`&&!P&&(Ne.setFromCamera({x:n,y:i},s),V=Ne.intersectObjects(v.objects,!1)[0]?.object.userData.id||``,v.hover(V),r.style.cursor=V?`pointer`:`grab`)}let ft=0,pt=0,mt=!1;Ge(r,`pointerleave`,()=>{Ae.size||(V=``,v.hover(``),je.set(0,0),X())}),Ge(r,`pointerdown`,e=>{if(e.button===0){if(!t.reduced&&t.fx!==`off`){let t=e.clientX/w*2-1,n=1-e.clientY/T*2;h.strike(t,n,A),j===`artifact`&&m.strike(t,n,A)}if(P&&Qe(),dt(e),r.setPointerCapture(e.pointerId),r.dataset.pointing=`true`,r.focus({preventScroll:!0}),ft=e.clientX,pt=e.clientY,Ae.set(e.pointerId,new L(e.clientX,e.clientY)),xe=Se=0,mt=Ae.size>1,K=performance.now(),Ae.size===2){let[e,t]=Ae.values();Ce=e.distanceTo(t)}}}),Ge(r,`pointermove`,e=>{dt(e);let t=Ae.get(e.pointerId);if(!t)return;let n=e.clientX-t.x,r=e.clientY-t.y;if(t.set(e.clientX,e.clientY),Ae.size===2){let[e,t]=Ae.values(),n=e.distanceTo(t);Q(n/Math.max(Ce,1)),Ce=n}else Math.abs(ft-e.clientX)+Math.abs(pt-e.clientY)>5&&(mt=!0),ut(n,r)}),Ge(r,`pointerup`,e=>{Ae.delete(e.pointerId),_e||j===`artifact`&&!mt&&performance.now()-K>320?(_e=!1,n.eclipse(G),X()):mt?j===`artifact`&&pt-e.clientY>67&&pt-e.clientY>Math.abs(e.clientX-ft)*1.2&&n.go(`system`):(dt(e),j===`artifact`?n.go(`system`):V&&j===`system`&&n.go(`world/`+V))}),Ge(r,`lostpointercapture`,e=>{Ae.delete(e.pointerId),_e&&(_e=!1,n.eclipse(G),X())}),Ge(r,`contextmenu`,e=>{j===`artifact`&&e.preventDefault()});function ht(){G=!G,n.eclipse(G),X()}Ge(r,`blur`,()=>{_e&&(_e=!1,n.eclipse(G),X())}),Ge(r,`wheel`,e=>{e.preventDefault(),j===`artifact`&&e.deltaY>10?n.go(`system`):P||Q(Math.exp(-$(e.deltaY,-150,150)*.00165))},{passive:!1}),Ge(r,`blur`,()=>delete r.dataset.pointing),Ge(r,`keydown`,e=>{delete r.dataset.pointing;let t=e.key;t.startsWith(`Arrow`)&&(e.preventDefault(),ut({ArrowLeft:-24,ArrowRight:24}[t]||0,{ArrowDown:-24,ArrowUp:24}[t]||0)),[`=`,`+`,`-`].includes(t)&&Q(t===`-`?.8:1.23),t===` `&&N&&N!==`sound`&&(e.preventDefault(),n.go(`playPass`)),t===` `&&j===`artifact`&&!e.repeat&&(e.preventDefault(),ht()),t===`Enter`&&j===`artifact`&&n.go(`system`)}),Ge(r,`webglcontextlost`,e=>{e.preventDefault(),O=!0,n.lost()}),Ge(document,`visibilitychange`,()=>{ne=performance.now(),X()});let gt=new ResizeObserver(Ve);return gt.observe(e),Ve(),{view:Ze,skip:Qe,apply:We,zoom:Q,bend:ht,time(e){v.setDay(e),X()},invalidate:X,capture(e){ve=e,X()},dock(e,t=!1){q=e,H=t,X()},play(e){I=e,Oe=F,we=A,F===1&&e&&(Oe=F=0),X()},scrub(e){F=e,I=!1,P&&Qe(),X()},camera:()=>({mode:j,target:M,special:N,track:F,ready:de,quality:a.getPixelRatio(),calls:a.info.render.calls,triangles:a.info.render.triangles}),spin(e){le=+!!e,X()},get playing(){return I},pause(e){e&&!E&&qe(),E=e,ne=performance.now(),e||X()},reaction(e){S.pulse.value=e,X()},dispose(){qe(),O=!0,cancelAnimationFrame(k),c.abort(),gt.disconnect(),b.dispose(),p.dispose(),h.dispose(),v.dispose(),f.dispose(),me(o),a.dispose(),r.remove(),Be.remove();for(let e of Le.values())e.remove()}}}export{ut as startDirector};