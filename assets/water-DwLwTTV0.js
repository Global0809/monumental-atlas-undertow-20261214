import{t as e}from"./rolldown-runtime-DK3Fl9T5.js";import{l as t}from"./index-DmhtpOXj.js";import{BufferAttribute as n,BufferGeometry as r,Camera as i,CanvasTexture as a,DataTexture as o,DynamicDrawUsage as s,Float32BufferAttribute as c,LinearFilter as l,MathUtils as u,Mesh as d,MeshBasicMaterial as f,Points as p,RGBAFormat as m,RepeatWrapping as h,ShaderMaterial as g,Sprite as _,SpriteMaterial as v,TorusGeometry as y,UnsignedByteType as b,Vector2 as x,Vector3 as S,Vector4 as C,WebGLRenderer as w}from"./three.module-CeVBJVoU.js";var T=(e,t,n)=>Math.max(t,Math.min(n,e));function E(e,t,n,r,i){let a=e[t]+r*(e[t+1]-e[t]);return t+=n,a+i*(e[t]+r*(e[t+1]-e[t])-a)}function D(e,t){let n=e,r=t,i=n*r,a=()=>new Float32Array(i),o=a(),s=a(),c=a(),l=a(),u=a(),d=a(),f=a(),p=a(),m=a(),h=a(),g=new Float32Array(i*4),_=new Uint8Array(i*4),v=0;function y(){for(let e of[o,s,c,f,p])e.fill(0);_.fill(0);for(let e=0;e<i;e++)_[4*e]=_[4*e+1]=_[4*e+3]=128;v=0}y();function b(e,t,i,a,l=1,u=!1){if(!Number.isFinite(e+t+i+a+l))return;e*=n,t*=r,i*=n,a*=r;let d=i-e,f=a-t,p=Math.hypot(d,f);if(!u&&p<.001)return;let m=Math.max(2.3,Math.min(n,r)*(u?.071:.064)),h=Math.max(1,Math.floor(Math.min(e,i)-m*2.35)),g=Math.min(n-2,Math.ceil(Math.max(e,i)+m*2.35)),_=Math.max(1,Math.floor(Math.min(t,a)-m*2.35)),y=Math.min(r-2,Math.ceil(Math.max(t,a)+m*2.35)),b=Math.min(1.22,l*(u?1:p/(.055*Math.min(n,r)))),x=Math.min(n,r)*b*.69,S=d/(p+.001),C=f/(p+.001);for(let r=_;r<=y;r++)for(let i=h;i<=g;i++){let a=T(((i-e)*d+(r-t)*f)/(p*p+1e-5),0,1),l=(i-e-a*d)/m,h=(r-t-a*f)/m,g=Math.exp(-1.12*(l*l+h*h)),_=i+r*n,v=u?.65:.36*(l*C-h*S);o[_]+=x*g*((u?l*2.2:S)-v*h),s[_]+=x*g*((u?h*2.2:C)+v*l),c[_]=Math.min(1,c[_]+b*g*.78)}v=2.55}function x(e,t=6){if(!v||e<=0)return!1;if(e=Math.min(e,.043),v-=e,v<=0)return y(),!0;let i=Math.exp(-e*2.68),a=Math.exp(-e*2.24);for(let t=1;t<r-1;t++)for(let f=1,p=t*n+1;f<n-1;f++,p++){let m=T(f-e*o[p],.5,n-1.501),h=T(t-e*s[p],.5,r-1.501),g=m|0,_=h|0,v=g+_*n,y=m-g,b=h-_;l[p]=E(o,v,n,y,b)*i,u[p]=E(s,v,n,y,b)*i,d[p]=E(c,v,n,y,b)*a}let b=o;o=l,l=b,b=s,s=u,u=b,b=c,c=d,d=b;for(let e=1;e<r-1;e++)for(let t=1,r=e*n+1;t<n-1;t++,r++)h[r]=(s[r+1]-s[r-1]-o[r+n]+o[r-n])*.5;for(let t=1;t<r-1;t++)for(let r=1,i=t*n+1;r<n-1;r++,i++){let t=Math.abs(h[i+1])-Math.abs(h[i-1]),r=Math.abs(h[i+n])-Math.abs(h[i-n]),a=e*5*h[i]/(1e-4+Math.sqrt(t*t+r*r));o[i]+=r*a,s[i]-=t*a}for(let e=1;e<r-1;e++)for(let t=1,r=e*n+1;t<n-1;t++,r++)m[r]=.5*(o[r+1]-o[r-1]+s[r+n]-s[r-n]),f[r]*=.64;for(let e=0;e<t;e++){for(let e=1;e<r-1;e++)for(let t=1,r=e*n+1;t<n-1;t++,r++)p[r]=.25*(f[r-1]+f[r+1]+f[r-n]+f[r+n]-m[r]);b=f,f=p,p=b}let x=Math.min(n,r)*.87,S=127/x;for(let e=1;e<r-1;e++)for(let t=1,r=e*n+1;t<n-1;t++,r++)o[r]=T(o[r]-.5*(f[r+1]-f[r-1]),-x,x),s[r]=T(s[r]-.5*(f[r+n]-f[r-n]),-x,x),_[r*4]=128+Math.round(o[r]*S),_[r*4+1]=128+Math.round(s[r]*S),_[r*4+2]=Math.round(c[r]*255),_[r*4+3]=128+Math.round(T(h[r]*S*2,-127,127));for(let e=0;e<r;e++)for(let t=4*(e*n+2);t<4*(e*n+n-2);t++)g[t]=(6*_[t]+4*(_[t-4]+_[t+4])+_[t-8]+_[t+8])/16;let C=n*4;for(let e=2;e<r-2;e++)for(let t=4*(e*n+2);t<4*(e*n+n-2);t++)_[t]=Math.round((6*g[t]+4*(g[t-C]+g[t+C])+g[t-2*C]+g[t+2*C])/16);return!0}return{data:_,width:n,height:r,push:b,advance:x,clear:y,get active(){return!!v}}}function O(e){let t=new r,n=[];for(let e of[-1,1])for(let t of[-1,1])for(let[r,i]of[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]])n.push(e*(1-r*.67),t*(1-i*.62),0);t.setAttribute(`position`,new c(n,3));let i=new g({uniforms:e,depthTest:!1,depthWrite:!1,transparent:!0,side:2,blending:5,blendSrc:201,blendDst:201,vertexShader:`
     varying vec2 uv0;
     void main(){gl_Position=vec4(position,1.);uv0=position.xy;}
   `,fragmentShader:`
     uniform sampler2D normals,currentMap;
     uniform vec3 accent;
     uniform float t,energy,power,arrival,gain;
     varying vec2 uv0;
     void main(){
       vec2 uv=uv0;
       vec2 a=abs(uv);
       float corner=smoothstep(.355,.913,a.x)*smoothstep(.397,.96,a.y);
       float drive=clamp(.65*energy+.53*arrival,0.,1.);
       vec4 v=texture2D(currentMap,.5+.5*uv);
       float local=min(v.b+length(v.xy-.502)*1.5,1.);
       vec2 q=uv*vec2(.37,.28);
       vec2 wind=vec2(.016,-.017)*t;
       vec2 h=texture2D(normals,q+wind*.76).xy*2.-1.;
       vec2 l=texture2D(normals,q*1.63-wind*.61+.064*h+.19*(v.xy-.502)).ba*2.-1.;
       float edge=dot(a,a)*.5+.061*h.y+.027*l.x;
       float phase=edge-.973+.067*drive+.059*local;
       float windowLight=smoothstep(-.45,.75,h.x-l.y)*(.36+.64*smoothstep(-.12,.27,l.x));
       vec3 delta=phase+vec3(-.012,.0,.014)*(.77+drive+.55*local);
       vec3 sheen=exp(-delta*delta*830.)*.42+exp(-delta*delta*72.)*.14;
       sheen+=.048*exp(-67.*(edge-.765)*(edge-.765))*(.8+.55*h.x);
       vec3 fog=mix(vec3(.73,.89,.96),accent,.55);
       vec3 light=(sheen*(.042+.107*drive+.18*local)*windowLight+(.009+.024*drive+.032*local)*(.84+.43*l.y+.27*h.x))*fog;
       gl_FragColor=vec4(light,0.)*corner*gain;
     }
   `});i.forceSinglePass=!0;let a=new d(t,i);return a.frustumCulled=!1,{object:a,dispose(){t.dispose(),i.dispose()}}}function k(e=2004){return()=>(e=Math.imul(1664525,e)+1013904223>>>0)/4294967296}var A=Math.PI*2,j=(e,t,n)=>new S(e,t,n);function M(e){let t=new Set,n=new Set;e.traverse(e=>{if(e.geometry&&t.add(e.geometry),e.material)for(let t of[e.material].flat())n.add(t)});for(let e of t)e.dispose();for(let e of n)e.map?.dispose(),e.dispose();e.removeFromParent()}var N=(e=0)=>({value:e}),P=(e,t=1)=>new f({color:e,transparent:t<1,opacity:t,depthWrite:t===1}),F=(e,t,n)=>{let r=new d(t,n);return e.add(r),r};function I(e=`#aeeeff`,t=1,n=t,r=1){let i=document.createElement(`canvas`);i.width=i.height=128;let o=i.getContext(`2d`),s=o.createRadialGradient(64,64,0,64,64,64);for(let[e,t]of[[0,1],[.04,.74],[.16,.27],[.37,.09],[.68,.024],[1,0]])s.addColorStop(e,`rgba(255,255,255,`+t+`)`);o.fillStyle=s,o.fillRect(0,0,128,128);let c=new _(new v({map:new a(i),color:e,transparent:!0,depthWrite:!1,blending:2,opacity:r}));return c.scale.set(t,n,1),c}var L=`
 varying vec3 vN;varying vec3 vP;varying vec2 st;
 void main(){vec4 p=modelViewMatrix*vec4(position,1.);vN=normalMatrix*normal;vP=p.xyz;st=uv;gl_Position=projectionMatrix*p;}`,R=`
 varying vec3 vN,vP;varying vec2 st;uniform float time,strength,glass;
 vec3 film(float q){return .5+.5*cos(6.28318*(q+vec3(.08,.39,.67)));}
 float band(float x,float w){return 1.-smoothstep(w*.28,w,abs(x));}
 vec3 env(vec3 d){
   float k=d.y+.24*d.x-.17*d.z;
   float f=d.x-.44*d.y+.13*d.z;
   vec3 cool=vec3(.8,.9,1.);
   vec3 light=vec3(.027,.038,.06)+cool*.12*(.52+.4*d.y);
   light+=band(k-.5,.42)*vec3(.34,.52,.58)+band(k-.44,.115)*vec3(1.2,1.25,1.35);
   light+=band(k-.64,.026)*cool*.8+band(k+.53,.11)*vec3(.55,.39,.44);
   light+=band(f+.53,.24)*vec3(.23,.31,.64)+band(f-.88,.21)*vec3(.57,.67,.6);
   light+=band(d.x+.62*d.z+.32,.055)*vec3(.91,1.,.89)+band(k+.83,.045)*vec3(.6,.75,.85);
   return light;
 }
 void main(){
   vec3 N=normalize(vN),I=normalize(vP);
   if(dot(N,I)>0.)N=-N;
   float bias=dot(-I,N);
   float edge=pow(1.-bias,2.);
   vec3 R=reflect(I,N),T=refract(I,N,.726);
   float grain=fract(137.01*fract(dot(gl_FragCoord.xy,vec2(.0671,.00583))));
   vec3 pr=film(.11*R.x+.39*R.y+1.1*bias+.16*sin(vP.x*1.8+vP.y*2.+time*.31)+time*.036);
   vec3 rgb=mix(env(R),env(T+N*.13),glass*(.64-edge*.47));
   rgb*=vec3(.64)+.61*pr;
   rgb+=edge*vec3(.38,.47,.59)+.16*pr*pr;
   rgb+=band(bias-.28,.028)*pr*.32;
   rgb+=pow(abs(sin(3.14159*st.y)),46.)*pr*.071;
   gl_FragColor=vec4(pow(rgb*strength/(.67+rgb*.52),vec3(1.38))+(grain-.5)*.05,1.);
 }`;function z(e,t=1,n=0){return new g({uniforms:{time:e,strength:N(t),glass:N(n)},vertexShader:L,fragmentShader:R,side:2})}function B(e,t,n,r,i=0,a=0,o=0){let s=F(e,new y(t,n,12,192),r);return s.rotation.set(i,a,o,`ZXY`),s}function V(e,t,n,i=.1,a=0,o=168,s=16){let l=[],u=[],d=[],f=t.computeFrenetFrames(o,!1);for(let e=0;e<=o;e++){let n=e/o,r=t.getPointAt(n),c=f.normals[e],p=f.binormals[e],m=typeof i==`function`?i(n):i,h=typeof a==`function`?a(n):a;for(let t=0;t<=s;t++){let i=t/s*A,a=m*Math.cos(i),f=m*.26*Math.sin(i),g=r.clone().addScaledVector(c,a*Math.cos(h)-f*Math.sin(h)).addScaledVector(p,a*Math.sin(h)+f*Math.cos(h));l.push(...g.toArray()),u.push(n,t/s);let _=e*(s+1)+t;e<o&&t<s&&d.push(_,_+1,_+s+1,_+1,_+s+2,_+s+1)}}let p=new r;return p.setAttribute(`position`,new c(l,3)),p.setAttribute(`uv`,new c(u,2)),p.setIndex(d),p.computeVertexNormals(),F(e,p,n)}function H(e,t){let i=5400,a=new Float32Array(i*3),o=new Float32Array(i*4),c=k(198312),l=new r,u=new n(a,3).setUsage(s),d=new n(o,4).setUsage(s);l.setAttribute(`position`,u),l.setAttribute(`drift`,d);let f=new g({uniforms:t,depthWrite:!1,depthTest:!1,transparent:!0,blending:5,blendSrc:201,blendDst:201,vertexShader:`
     attribute vec4 drift;
     uniform float t,gain,power,detail;
     uniform vec3 accent;
     varying vec2 axis;
     varying vec3 hue;
     varying vec2 extent;
     void main(){
       float v=length(drift.xy);
       float k=drift.z;
       float age=max(0.,t-position.z);
       float life=age/(.55+.86*k);
       float energy=sin(min(1.,life)*3.14159);
       float alpha=smoothstep(.0,.15,life)*(1.-smoothstep(.12,.99,life));
       float lengthening=1.+min(8.,v*8.)*(.68+.5*k);
       float diameter=(1.66+1.67*drift.w)*detail;
       float light=drift.w*(.42+.54*energy)/sqrt(lengthening);
       hue=mix(vec3(.92,.93,.89),accent,.15+.61*k)*light*gain*alpha;
       vec2 vel=drift.xy+vec2(.0001,.0001);
       axis=vel/max(.000001,length(vel));
       extent=vec2(lengthening,.14+.48*power*min(v,1.));
       gl_Position=vec4(position.xy*2.-1.,0.,1.);
       gl_PointSize=diameter*lengthening;
       if(life>=1.||position.z<0.)gl_Position.x=3.;
     }
   `,fragmentShader:`
     varying vec2 axis;
     varying vec3 hue;
     varying vec2 extent;
     void main(){
       vec2 p=(gl_PointCoord-.5)*vec2(2.,-2.);
       float a=dot(p,axis),b=dot(p,vec2(-axis.y,axis.x))*extent.x;
       vec3 line=b+vec3(-extent.y,0.,extent.y);
       vec3 c=hue*exp(-3.5*(a*a+line*line));
       gl_FragColor=vec4(c,.43*max(max(c.r,c.g),c.b));
     }
   `}),m=new p(l,f);m.frustumCulled=!1,m.visible=!1;let h=0,_=0,v=0;function y(){h=_=v=0,m.visible=!1}function b(t,n,r,s,l=!1){let u=Math.min(e.width,e.height),d=(r-t)*e.width/u,f=(s-n)*e.height/u,p=Math.hypot(d,f),m=e.soft*Math.min(1,u/710);if(p<.001&&!l)return;let g=Math.ceil((l?185:Math.min(570,p*1310))*m),y=d/(p+1e-4),b=f/(p+1e-4);for(let d=0;d<g;d++){let f=h;h=(h+1)%i,_=Math.max(_,f+1);let p=(d+c())/g,m=l?c()*6.283:0,v=l?Math.cos(m):y,x=l?Math.sin(m):b,S=c(),C=c()<.5?-1:1,w=C*(.009+.085*S*S+.016*c()),T=l?.016+c()*.023:.029*(c()-.5),E=l?.005*C:w,D=3*f,O=4*f;a[D]=t+(r-t)*p+(T*v-E*x)*u/e.width,a[D+1]=n+(s-n)*p+(T*x+E*v)*u/e.height,a[D+2]=e.time-c()*.022;let k=l?.39+.24*c():.04+.16*c();o[O]=v*k-x*E*1.58,o[O+1]=x*k+v*E*1.58,o[O+2]=S,o[O+3]=.134+.73*c()**3}v=e.time+1.45}function x(t){if(e.time>=v){_&&y();return}let{data:n,width:r,height:i}=e.texture.image,s=Math.min(e.width,e.height),c=t*s/e.width,f=t*s/e.height,p=1-Math.exp(-t*12.3);for(let t=0;t<_;t++){let s=3*t,l=4*t;if(e.time-a[s+2]>1.42)continue;let u=a[s]*r-.5,d=a[s+1]*i-.5;if(u<0||d<0||u>=r-1||d>=i-1){a[s+2]=-1;continue}let m=u|0,h=d|0,g=u-m,_=d-h,v=4*(m+h*r),y=v+4*r,b=(1-g)*(1-_),x=g*(1-_),S=_*(1-g),C=g*_,w=(n[v]*b+n[v+4]*x+n[y]*S+n[y+4]*C-128)/127,T=(n[v+1]*b+n[v+5]*x+n[y+1]*S+n[y+5]*C-128)/127,E=.61+.6*o[l+2],D=(o[l+2]-.5)*.57;o[l]+=(w*E-T*D-o[l])*p,o[l+1]+=(T*E+w*D+.012-o[l+1])*p,a[s]+=o[l]*c,a[s+1]+=o[l+1]*f}u.needsUpdate=d.needsUpdate=!0,l.setDrawRange(0,_),m.visible=!0}return{object:m,update:x,emit:b,reset:y,dispose(){l.dispose(),f.dispose()}}}var U=`
 attribute vec4 seed;
 uniform sampler2D currentMap;
 uniform vec2 screenScale;
 uniform vec3 accent;
 uniform float t,detail,gain,arrival,power,exposure,home;
 varying vec3 shade;
 varying vec4 optical;
 varying vec2 axis;
 mat2 turn(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
 void main(){
   float depth=seed.x;
   float z=depth*depth;
   float rare=seed.z*seed.z*seed.z;
   float speed=.055+.063*depth;
   float h=t*speed+6.283*seed.y;
   float k=position.z;
   vec2 p=position.xy;
   float cover=1.;
   float vein=step(.38,k);
   if(k>.38){
     // A pair of continuous folded tidal surfaces. Small dispersions in
     // depth soften the outside of each crest without drawing ribbons.
     float side=k<.69?1.:-1.;
     float u=p.x+.11*sin(t*.11+seed.x);
     float winding=3.5*u+t*.131+side*.84;
     float ca=sin(winding+.57*sin(5.3*u-.19*t));
     float line=.60+.245*ca+.14*cos(8.3*u+t*.15);
     float fold=cos((u+line)*4.31+.26*t+seed.w*1.85);
     p.y=side*(line+.11*fold+.32*p.y*(.085+.61*abs(fold))+.017*sin(h)*z);
     p.x=u+.084*fold+.023*ca*seed.w;
     cover=.24+.76*pow(.5+.5*cos(winding*1.61+1.17*t*.19+fold*1.68),3.);
   }
   p+=vec2(.048*sin(h+p.y*3.8),.032*cos(h*.83+p.x*4.7))*(.4+.6*z);
   vec2 q=p*screenScale;
   q+=vec2(.017*sin(q.y*6.1+t*.23),.014*sin(q.x*5.2-t*.33))*(.66+.6*depth);
   vec2 uv=.5+q/screenScale*.5;
   vec4 state=texture2D(currentMap,uv);
   vec2 wind=(state.rg*255.-128.)/127.;
   float spin=(state.a*255.-128.)/127.;
   float charge=min(1.,state.b*.77+1.6*length(wind)+.47*abs(spin));
   // A second sample downstream captures shear and recirculation instead
   // of pushing every particle radially away from the pointer.
   vec4 mid=texture2D(currentMap,uv+wind*(.042+.063*z)/screenScale);
   vec2 flow=mix(wind,(mid.rg*255.-128.)/127.,.63);
   vec2 radial=q/(length(q)+.001);
   float radius=length(q);
   float edge=smoothstep(.49,1.23,length(p));

   q+=turn(spin*.44)*flow*(.16+.29*z)*power;
   q+=vec2(-flow.y,flow.x)*state.b*.056*power;
   q+=radial*(.043*edge*sin(.86*h+q.y*3.3)+.48*arrival*(.3+z)*radius);
   q=turn(arrival*(.045+.073*z))*q;
   vec2 direction=flow+radial*(.012+arrival)+vec2(.015*sin(h),.019*cos(h));
   axis=direction/(length(direction)+.0001);
   float spark=.47+.27*sin(h*2.18+p.x*22.)+.25*sin(h*1.46+p.y*43.);
   float energy=.60*edge+.31*(1.-vein)+.24*home+.22*vein;
   energy*=mix(.41,1.,smoothstep(.32,.84,length(p)));
   float dim=1.-.88*smoothstep(.94,1.23,max(abs(p.x),abs(p.y)));
   float dotSize=(1.04+1.02*rare+1.12*z)*detail;
   float blurred=smoothstep(.973,1.,depth)*step(.88,seed.z);
   float glint=(.095+.33*rare+.26*spark*rare)*(.55+.78*spark);
   float intensity=glint*dim*(cover*(energy+.57*arrival)+charge*2.85);
   intensity*=1.+vein*.82*cover;
   float lineLength=min(12.,1.+(7.+6.*seed.y)*length(flow)+arrival*(.42+1.2*z)*radius*4.+edge*.93);
   float f=1.+blurred*(3.6+4.*seed.w);
   float width=max(1.33,dotSize*f);
   float stretch=max(1.,lineLength/f);
   float size=min(44.,width*stretch);
   gl_PointSize=size;
   gl_Position=vec4(q/screenScale,0.,1.);
   float thermal=.28*seed.z+.19*arrival+.47*charge;
   shade=mix(mix(vec3(.73,.85,.97),vec3(1.,.95,.81),seed.w),accent,thermal);
   float light=intensity*gain*exposure*mix(1.,.14,blurred)/sqrt(stretch);
   optical=vec4(size/width,light,blurred,(.09+.48*charge+.36*edge)*power);
   if(light<.006)gl_Position.x=3.;
 }
`,W=`
 varying vec3 shade;
 varying vec4 optical;
 varying vec2 axis;
 void main(){
   vec2 p=gl_PointCoord*2.-1.;
   p.y=-p.y;
   vec2 uv=vec2(dot(p,axis),dot(p,vec2(-axis.y,axis.x))*optical.x);
   float falloff=1.-smoothstep(.73,1.,abs(uv.x));
   vec3 band=uv.y+vec3(-1.,0.,1.)*optical.w;
   vec3 shape=exp(-3.8*(band*band+uv.x*uv.x*.66))*falloff;
   shape+=vec3(.32*optical.z*exp(-25.*(length(uv)-.60)*(length(uv)-.60)));
   vec3 light=shade*optical.y*shape;
   gl_FragColor=vec4(light,max(max(light.r,light.b),light.g)*.48);
 }
`;function G(e){let t=document.createElement(`div`),a=document.createElement(`canvas`);t.setAttribute(`aria-hidden`,`true`),t.className=`tide-suspension`,t.style.cssText=`position:fixed;left:0;top:0;width:100vw;height:100dvh;pointer-events:none;user-select:none;contain:strict;z-index:89;overflow:hidden`,t.attachShadow({mode:`open`}).append(a),a.style.cssText=`display:block;width:100%;height:100%;pointer-events:none`;let o=a.getContext(`webgl2`,{alpha:!0,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!0});if(!o)return{emit(){},pause(){},move(){},resize(){},draw(){},dispose(){}};let s=new w({canvas:a,context:o,alpha:!0,antialias:!1});s.setClearColor(0,0);let c=48e3,l=new r,u=k(810934),d=new Float32Array(c*4),f=new Float32Array(c*3);for(let e=0;e<c;e++){let t=u(),n=2.48*u()-1.24,r=t<.38?2.47*u()-1.235:u()+u()+u()-1.5;f.set([n,r,t],3*e),d.set([u(),u(),u(),u()],4*e)}l.setAttribute(`position`,new n(f,3)),l.setAttribute(`seed`,new n(d,4));let m=e=>({value:e}),h={normals:m(e.normal),energy:m(0),currentMap:m(e.texture),screenScale:m(new x),accent:m(e.tint),t:m(0),detail:m(1),gain:m(1),arrival:m(0),power:m(1),exposure:m(1),home:m(1)},_=new g({uniforms:h,depthTest:!1,depthWrite:!1,transparent:!0,blending:5,blendSrc:201,blendDst:201,vertexShader:U,fragmentShader:W}),v=new p(l,_),y=new i;v.frustumCulled=!1;let b=H(e,h),S=O(h);v.add(b.object,S.object);let C=``,T=!1,E=0,D=e=>{e.preventDefault(),T=!0},A=()=>{T=!1};return a.addEventListener(`webglcontextlost`,D),a.addEventListener(`webglcontextrestored`,A),{move(e){t.parentElement!==e&&e.append(t)},emit:b.emit,pause(){t.hidden=!0,b.reset()},resize(e,t,n,r){let i=e*t,a=n.fx===`low`||n.quality===`balanced`,o=n.quality===`cinematic`,u=Math.min(1,i/138e4+.16)*(a?.58:1)*r,d=Math.round((o?c:38400)*u),f=Math.min(o?2:1.4,Math.max(1,devicePixelRatio),Math.sqrt((o?3.35:a?1.1:2.28)*1e6/i))*Math.sqrt(r),p=[e,t,f,d].join(`.`);C!==p&&(C=p,s.setSize(Math.floor(e*f),Math.floor(t*f),!1),l.setDrawRange(0,d),h.exposure.value=Math.min(1.52,Math.sqrt(37500/d))*(e<650?.84:1),h.detail.value=Math.max(.82,f*Math.min(1.25,Math.max(.9,Math.sqrt(i/128e4)))),h.screenScale.value.set(e/Math.min(e,t),t/Math.min(e,t)))},draw(n,r,i,a){T||(E+=n,!a&&!e.surge&&!t.hidden&&E<(r<.4?.039:.015)||(E=0,t.hidden=!1,h.t.value=e.time,h.energy.value=e.energy,h.currentMap.value=e.texture,h.arrival.value=e.surge,h.power.value=e.power,h.gain.value=r*Math.min(e.power,1.24),h.home.value=+!!i,b.update(n),s.render(v,y)))},dispose(){a.removeEventListener(`webglcontextlost`,D),a.removeEventListener(`webglcontextrestored`,A),t.remove(),b.dispose(),S.dispose(),l.dispose(),_.dispose(),s.dispose(),s.forceContextLoss()}}}var K=(e,t,n)=>Math.max(t,Math.min(n,e)),q=`.index-plate>strong,.composer-body>h3,.pick-name,#panel-title,#pop-title`,J=0;function Y(){let e=document.createElement(`canvas`);e.width=e.height=112;let t=e.getContext(`2d`);if(!t)return null;let n=t.createImageData(112,112),r=n.data;for(let e=0;e<112;e++)for(let t=0;t<112;t++){let n=(t+.5)*2/112-1,i=(e+.5)*2/112-1,a=n*n+i*i,o=4*(t+e*112),s=Math.max(0,1-a)**3,c=.24*Math.sin(i*6+n*3.2);r[o]=128+340*s*(n+.37*i+c*.37),r[o+1]=128+306*s*(i-.35*n-c*.54),r[o+3]=255}t.putImageData(n,0,0);let i=`atlas-type-tide-`+ ++J,a=document.createElementNS(`http://www.w3.org/2000/svg`,`svg`);a.setAttribute(`aria-hidden`,`true`),a.style.cssText=`position:fixed;left:0;top:0;width:0;height:0;overflow:hidden;pointer-events:none`,a.innerHTML=`<defs><filter id="${i}" x="-13%" y="-52%" width="126%" height="204%" color-interpolation-filters="sRGB">
  <feFlood flood-color="#808000" result="flat"/>
  <feImage href="${e.toDataURL()}" x="0" y="0" width="200" height="200" preserveAspectRatio="none" result="lens"/>
  <feComposite in="lens" in2="flat" operator="over" result="map"/>
  <feDisplacementMap in="SourceGraphic" in2="map" xChannelSelector="R" yChannelSelector="G" scale="0" result="far"/>
  <feColorMatrix in="far" values=".43 0 0 0 0  0 .94 0 0 0  0 0 1 0 0  0 0 0 .74 0" result="blue"/>
  <feDisplacementMap in="SourceGraphic" in2="map" xChannelSelector="R" yChannelSelector="G" scale="0" result="near"/>
  <feColorMatrix in="near" values="1 0 0 0 0  0 .77 0 0 0  0 0 .34 0 0  0 0 0 .68 0" result="gold"/>
  <feDisplacementMap in="SourceGraphic" in2="map" xChannelSelector="R" yChannelSelector="G" scale="0" result="body"/>
  <feMerge><feMergeNode in="gold"/><feMergeNode in="blue"/><feMergeNode in="body"/></feMerge>
  <feGaussianBlur stdDeviation="${(.56/Math.max(1,devicePixelRatio)).toFixed(2)}"/>
 </filter></defs>`,document.body.append(a);let o=a.querySelector(`feImage`),[s,c,l]=a.querySelectorAll(`feDisplacementMap`),u=0;return{url:`url(#`+i+`)`,move(e,t,n,r){n!==u&&(u=n,o.setAttribute(`width`,n),o.setAttribute(`height`,n)),o.setAttribute(`x`,(e-.5*n).toFixed(2)),o.setAttribute(`y`,(t-.5*n).toFixed(2)),s.setAttribute(`scale`,(r*1.195).toFixed(2)),c.setAttribute(`scale`,(r*.805).toFixed(2)),l.setAttribute(`scale`,r.toFixed(2))},dispose(){a.remove()}}}function ee(){let e,t=[],n=null,r=``,i,a=0,o=0,s=0,c=!0,l=()=>{c=!0};window.addEventListener(`resize`,l),window.addEventListener(`hashchange`,l),document.addEventListener(`scroll`,l,!0);function u(){n&&(n.style.filter=r),n=null,s=0,c=!0,t.length=0,e=null}function d(n){let r=n?[...n.querySelectorAll(q)]:[document.getElementById(`stage-title`),document.querySelector(`#preview h2`),document.querySelector(`.ld-title h2`)];t=[];for(let e of r){if(!e)continue;let n=e.getBoundingClientRect();if(n.height<23||n.width<55||n.top>innerHeight||n.bottom<0)continue;let r=Math.min(n.height,parseFloat(getComputedStyle(e).fontSize));r>=23&&t.push({el:e,r:n,size:r})}c=!1,e=n}function f({now:l,dt:f,x:p,y:m,vx:h,vy:g,strength:_,surge:v,dialog:y,sample:b}){if(!_){n&&u();return}let x=Math.hypot(h,g);(e!==y||t.some(e=>!e.el.isConnected)||c)&&d(y);let S=null,C=1/0;for(let e of t){let{r:t}=e,n=Math.hypot(p-K(p,t.left,t.right),m-K(m,t.top,t.bottom));n<C&&(C=n,S=e)}if(!S){n&&u();return}let{r:w,el:T,size:E}=S,D=K(E*2,66,161),O=Math.max(0,1-C/D);if(!n&&!O&&v<.06)return;let k=b?.(K(p,w.left,w.right)/innerWidth,K(m,w.top,w.bottom)/innerHeight),A=Math.min(1,.79*x+.64*(k?.dye||0)),j=O*A+.42*v,M=Math.min(1.25,j*_);if(n!==T){if(n&&u(),M<.023||(i===void 0&&(i=Y()),!i))return;n=T,r=T.style.filter,T.style.filter=i.url,a=O?p:w.left+.5*w.width,o=O?m:w.top+.5*w.height}if(s+=(M-s)*(1-Math.exp(-f*(M>s?18:5))),s<.012&&M<.012)return u();if(M>.02&&(O&&A>.02||v>.05)){let e=1-Math.exp(-f*19),t=O?p:w.left+w.width*(.55+.36*Math.sin(l*.003)),n=O?m:w.top+w.height*.51;a+=(t-a)*e,o+=(n-o)*e}a+=(k?.x||0)*D*f*1.3,o+=(k?.y||0)*D*f*1.3,i.move(a-w.left,o-w.top,Math.round(D*2),s*Math.min(48,E*.82))}function p(){u(),i?.dispose(),window.removeEventListener(`resize`,l),window.removeEventListener(`hashchange`,l),document.removeEventListener(`scroll`,l,!0)}return{draw:f,dispose:p,reset:u}}var te=e({startWater:()=>se}),X,Z=u.clamp,Q=e=>({value:e}),ne=()=>[Math.max(1,innerWidth),Math.max(1,innerHeight)],re=`
 uniform sampler2D tideVelocity, tideNormals;
 uniform vec4 tidePort;
 uniform vec2 tidePixels;
 uniform float tidePower, tideClock, tideSurge, tideFocus, tideEnergy;
 void waterBend(in vec2 uv,inout vec2 offset,inout vec2 split){
   if(tidePower<.0001)return;
   vec2 screen=uv*tidePort.zw+tidePort.xy;
   vec2 xy=screen-.5;
   vec2 lens=uv-.5;
   vec2 meter=tidePixels/min(tidePixels.x,tidePixels.y);
   vec2 units=1./(meter*max(tidePort.zw,vec2(.12)));
   vec4 wake=texture2D(tideVelocity,screen);
   vec2 flow=(wake.rg*255.-128.)/127.;
   float spin=(wake.a*255.-128.)/127.;
   float ink=wake.b;
   // Water has two travelling slopes. Drift is quiet at the optical axis.
   vec2 q=xy*meter;
   vec2 t=vec2(.014,-.011)*tideClock;
   vec2 a=texture2D(tideNormals,q*.54+t).rg*2.-1.;
   vec2 b=texture2D(tideNormals,q*vec2(.96,1.36)-t*.81+a*.064).ba*2.-1.;
   vec2 normal=.79*a+.41*b;
   float edge=smoothstep(.082,.434,dot(xy,xy));
   float flank=smoothstep(.27,.51,max(abs(xy.x),abs(xy.y)));
   edge=.84*edge+.16*flank;
   float bend=dot(xy,xy);
   float heat=clamp(ink*.52+length(flow)*1.4,0.,1.);
   float rise=tideSurge;
   // Let the camera breathe into the meniscus instead of stretching the
   // outermost row of texels, even on wide-aspect or cropped canvases.
   vec2 grace=smoothstep(vec2(.0),vec2(.083),min(uv,1.-uv));
   vec2 slip=(-flow*(.075+.029*ink)+vec2(-flow.y,flow.x)*spin*.036)/(1.+1.22*dot(flow,flow));
   vec2 pressure=normal*(.00145+.021*edge*(1.+.75*tideEnergy)+.0085*heat+.020*rise);
   float force=tidePower*tideFocus;
   vec2 drag=(slip+pressure)*units;
   drag+=(-.076*edge-.044*rise)*lens*bend;
   offset+=clamp(drag*force,vec2(-.083),vec2(.083))*grace;
   // Wavelength separation follows curvature and shear, never a fixed RGB
   // border. Only bright material in the source can produce a spectrum.
   vec2 prism=(xy*(.011+.009*tideEnergy+.006*rise)+normal*.0043)*edge;
   prism+=.143*slip+normal*.0029*heat+.005*q*rise;
   split+=clamp(prism*force*units,vec2(-.014),vec2(.014))*grace;
 }
`;function $(e,t,n,r=!1){let i=new o(e,t,n,m,b);return i.minFilter=i.magFilter=l,r&&(i.wrapS=i.wrapT=h),i.needsUpdate=!0,i}function ie(){let e=new Uint8Array(65536),t=2*Math.PI/128;for(let n=0;n<128;n++)for(let r=0;r<128;r++){let i=r*t,a=n*t,o=4*(r+n*128),s=2*i-a+.58*Math.sin(a*3+i),c=i+3*a+.69*Math.cos(2*i-a),l=3*i+2*a+.75*Math.sin(a*4-i),u=4*a-2*i+.92*Math.sin(5*i+a);e[o]=128+68*Math.sin(s)+32*Math.cos(c)+18*Math.sin(4*i+2*a),e[o+1]=128-31*Math.sin(s)+65*Math.cos(c)+20*Math.cos(3*a-3*i),e[o+2]=128+56*Math.sin(l)-44*Math.cos(u)+20*Math.sin(7*i-5*a),e[o+3]=128+42*Math.sin(l)+62*Math.cos(u)+16*Math.sin(8*a+i)}return $(e,128,128,!0)}function ae(e){let t={tideEnergy:Q(0),tideVelocity:Q(null),tideNormals:Q(null),tidePort:Q(new C(0,0,1,1)),tidePixels:Q(new x(1,1)),tidePower:Q(0),tideClock:Q(0),tideSurge:Q(0),tideFocus:Q(1)},n=t.tidePort.value,r=-1,i=e.matches(`#space,#space canvas`)?.38:e.closest(`.nav-orbit,.pick-dial`)?.79:1;function a(a){let o=X;if(!o?.power||document.hidden)return t.tidePower.value=0,!1;if(a!==void 0&&(o.travel=Z(a,0,1)),r!==o.layout){let i=e.getBoundingClientRect();if(!i.width||!i.height)return t.tidePower.value=0,!1;n.set(i.left/o.width,1-i.bottom/o.height,i.width/o.width,i.height/o.height),r=o.layout}return t.tidePixels.value.set(o.width,o.height),t.tidePower.value=o.power,t.tideEnergy.value=o.energy,t.tideFocus.value=i,t.tideVelocity.value=o.texture,t.tideNormals.value=o.normal,t.tideClock.value=o.time,t.tideSurge.value=o.surge,!0}return{uniforms:t,update:a,dispose(){t.tideVelocity.value=t.tideNormals.value=null}}}var oe=`input,textarea,select,video,audio,[contenteditable="true"]`;function se(e,n){let r=new AbortController,i=(e,t,n)=>e.addEventListener(t,n,{passive:!0,capture:!0,signal:r.signal}),a=X={energy:0,width:0,height:0,layout:0,time:0,surge:0,travel:0,power:0,normal:null,texture:null,tint:new S(.68,.87,1),soft:1},o=ee(),s=0,c=0,l=0,u=0,d,f,p=!1,m,h=!1,g=0,_=0,v=0,y=-2e3,b=-2e3,x=y,C=b,w=y,T=b,E=0,O=0,k=!1,A=!1,j=null,M=0,N=new S,P=document.getElementById(`cosmos`),F=new MutationObserver(R),I=()=>{for(let e of document.querySelectorAll(`dialog`))F.observe(e,{attributes:!0,attributeFilter:[`open`,`class`],childList:!0})},L=()=>{let e=(m?.querySelector(`.pick-world.chosen,.index-plate .nav-enter`)?.dataset.go||location.hash).split(/[\/#]/).reverse().map(t).find(Boolean)?.tint||(/forest|practice/.test(location.hash)?`#8adec6`:/#why/.test(location.hash)?`#ffdea0`:`#9cd5f2`),n=parseInt(e.slice(1),16);N.set((n>>16)/255,(n>>8&255)/255,(n&255)/255)};function R(){let e=[...document.querySelectorAll(`dialog[open]`)];m=e.find(e=>e.id===`pop`)||e.at(-1)||null,h=!!m&&!m.matches(`.instrument,.pick-panel,.world-picker,.pick-voyage,.inForest,.helixPanel`),f&&f.move(m||document.body),v=performance.now(),a.layout++,L(),U()}function z(){let[t,n]=ne();a.width=t,a.height=n,a.layout++;let r=(t<680||e.fx===`low`||e.quality===`balanced`?80:e.quality===`cinematic`?164:126)/Math.max(t,n),i=Math.max(30,Math.round(t*r)),o=Math.max(30,Math.round(n*r));(d?.width!==i||d?.height!==o)&&(d=D(i,o),a.texture?.dispose(),a.texture=$(d.data,i,o)),a.normal??=ie(),f?.resize(t,n,e,a.soft),l=0,v=performance.now()}let B=()=>e.clean&&!n.classList.contains(`cosmic`)&&!m;function V(){return p||document.hidden||e.fx===`off`||e.liquid===`off`||e.quality===`performance`||e.reduced||e.quiet||B()?0:(e.fx===`low`?.63:e.fx===`high`?1.15:1)*(e.liquid===`soft`?.55:e.liquid===`deep`?1.36:1)}function H(){y=x=b=C=w=T=-2e3,l=0,j=null,E=O=0,A=!1,a.energy=a.surge=a.travel=0,d?.clear(),a.texture&&(a.texture.needsUpdate=!0),o.reset(),f?.pause()}function U(){a.power=V(),a.power?(d&&a.width===innerWidth&&a.height===innerHeight||z(),f||(f=G(a),f.move(m||document.body)),f.resize(a.width,a.height,e,a.soft),s||=requestAnimationFrame(q)):(s&&cancelAnimationFrame(s),s=c=0,H())}function W(e,t=!1){if(!a.power||e.isPrimary===!1)return;if(e.target?.closest?.(oe)){l=0;return}let n=performance.now();k=e.pointerType!==`mouse`,(t||!l||n-l>355||k&&!A)&&(x=w=e.clientX,C=T=e.clientY),y=e.clientX,b=e.clientY,l=n,t&&(A=!0,j=[y/a.width,1-b/a.height,k?.77:.6])}function K(e,t){let n=Z(Math.floor(e*d.width),0,d.width-1),r=4*(Z(Math.floor((1-t)*d.height),0,d.height-1)*d.width+n);return{x:(d.data[r]-128)/127,y:(128-d.data[r+1])/127,dye:d.data[r+2]/255}}function q(t){if(s=0,!a.power||!V()){U();return}let r=c?(t-c)*.001:1/60,i=Z(r,.001,.046);c=t,a.time+=i,r>.36&&(E=O=0,x=y,C=b),t-v<800&&a.layout++;let l=d.active||!!j||x!==y||C!==b;t>M&&(m&&L(),M=t+135),a.tint.lerp(N,1-Math.exp(-i*3.9));let p=Math.min(a.width,a.height),S=1-Math.exp(-i*23);E+=((y-w)/(i*p)-E)*S,O+=((b-T)/(i*p)-O)*S,w=y,T=b;let D=Math.min(1,Math.hypot(E,O)*.65+(j?.55:0));a.energy+=(D-a.energy)*(1-Math.exp(-i*(D>a.energy?16:2.9))),u+=i,u>=1/98&&(j&&=(d.push(j[0],j[1],j[0],j[1],j[2],!0),f.emit(j[0],j[1],j[0],j[1],!0),null),(x!==y||C!==b)&&(d.push(x/a.width,1-C/a.height,y/a.width,1-b/a.height,(A?.74:1)*Z(Math.hypot(E,O)*.55+.53,.55,1.08)),f.emit(x/a.width,1-C/a.height,y/a.width,1-b/a.height),x=y,C=b),d.advance(u,e.fx===`low`||a.soft<1?4:7)&&(a.texture.needsUpdate=!0),u=0);let k=m?0:a.travel;a.surge+=(k-a.surge)*(1-Math.exp(-i*(k>a.surge?8.4:4.1))),a.surge<.001&&(a.surge=0);let F=location.hash,I=!m&&n.classList.contains(`cosmic`),R=I&&P.dataset.screen===`artifact`,z=m?h?.29:.58:I?R?1:.74:/forest|london-3d/.test(F)?.35:.47;f.draw(i,z,R,l),l||a.surge||Math.abs(E)+Math.abs(O)>.008?o.draw({now:t,dt:i,x:y,y:b,vx:E,vy:O,strength:a.power,surge:a.surge,dialog:m,sample:K}):o.reset(),e.quality===`auto`&&a.soft===1&&r<.14&&t-v>1100&&!a.surge&&(_+=r,++g>=76&&(_/g>.032&&(a.soft=.62,f.resize(a.width,a.height,e,a.soft)),g=_=0)),s=requestAnimationFrame(q)}i(window,`resize`,()=>{a.power&&z()}),i(window,`scroll`,()=>{a.layout++}),i(window,`pointermove`,e=>W(e)),i(window,`pointerdown`,e=>{e.button===0&&W(e,!0)});for(let e of[`pointercancel`,`pointerup`,`blur`])i(window,e,e=>{e.isPrimary!==!1&&(A=!1)});i(document,`visibilitychange`,U),i(window,`hashchange`,()=>{v=performance.now(),a.travel=0,R()}),I();let J=new MutationObserver(e=>{e.some(e=>[...e.addedNodes,...e.removedNodes].some(e=>e.tagName===`DIALOG`))&&R()});return J.observe(document.getElementById(`orbit-ui`),{childList:!0}),R(),a.tint.copy(N),{current:()=>a.power&&d?.active?a:null,apply(){v=performance.now(),a.power&&z(),U()},dispose(){p=!0,U(),J.disconnect(),F.disconnect(),r.abort(),f?.dispose(),o.dispose(),a.texture?.dispose(),a.normal?.dispose(),a===X&&(X=null)}}}export{M as a,F as c,k as d,V as f,P as i,N as l,j as m,re as n,I as o,A as p,te as r,B as s,ae as t,z as u};