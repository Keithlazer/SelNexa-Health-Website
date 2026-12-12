/* SelNexa home hero contours. Engine: ReactDrops Topographic Flow, ReactDrops Component License 1.0 (tools/topographic-hero/vendor/LICENSE). */
(()=>{var Et=`#version 300 es
precision highp float;
uniform float uSeed, uPixelRatio;
out vec4 color;
vec4 randomMote(vec2 p) {
  vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)+uSeed*.013);
  q+=dot(q,q.yzx+33.33);
  return fract(vec4((q.x+q.y)*q.z,(q.x+q.z)*q.y,(q.y+q.z)*q.x,q.x*q.y*q.z)*vec4(1.,1.13,1.37,1.71));
}
void main() {
  const float spacing=1.15;
  vec2 pixels=gl_FragCoord.xy/uPixelRatio, home=floor(pixels/spacing);
  float exposure=0.;
  for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++) {
    vec2 cell=home+vec2(x,y);
    vec4 r=randomMote(cell);
    vec2 offset=pixels-(cell+r.xy)*spacing;
    float angle=r.w*6.2831853;
    vec2 local=mat2(cos(angle),-sin(angle),sin(angle),cos(angle))*offset;
    vec2 radius=mix(vec2(.22,.27),vec2(.31,.40),r.zw);
    // Integrate approximately over a device pixel rather than enlarging noise
    // texels. Conserved energy gives soft footprints at both DPR 1 and 2.
    vec2 filtered=sqrt(radius*radius+vec2(1./(12.*uPixelRatio*uPixelRatio)));
    float energy=(radius.x*radius.y)/(filtered.x*filtered.y);
    vec2 distance=local/filtered;
    float peak=.3+.65*r.z;
    exposure+=exp(-.5*dot(distance,distance))*peak*energy;
  }
  float grain=1.-exp(-2.2*exposure);
  color=vec4(grain,0.,0.,1.);
}`;function dt(e,a,w){let L=e.createProgram(),S=e.createTexture(),b=e.createFramebuffer(),t=[],o,m,i,f,h=()=>{for(let d of t)e.deleteShader(d);e.deleteProgram(L),e.deleteTexture(S),e.deleteFramebuffer(b)};try{if(!L||!S||!b)throw new Error("Grain cache unavailable");for(let[n,l]of[[e.VERTEX_SHADER,a],[e.FRAGMENT_SHADER,Et]]){let p=e.createShader(n);if(!p)throw new Error("Grain shader unavailable");if(t.push(p),e.shaderSource(p,l),e.compileShader(p),!e.getShaderParameter(p,e.COMPILE_STATUS))throw new Error(e.getShaderInfoLog(p)??"Grain compilation failed");e.attachShader(L,p)}if(e.linkProgram(L),!e.getProgramParameter(L,e.LINK_STATUS))throw new Error(e.getProgramInfoLog(L)??"Grain linking failed");let d=e.getUniformLocation(L,"uSeed"),s=e.getUniformLocation(L,"uPixelRatio");return e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,S),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,e.R8,1,1,0,e.RED,e.UNSIGNED_BYTE,null),{prepare(n,l,p,y,c){if(!(!c||o===n&&m===l&&Object.is(i,p)&&Object.is(f,y))){if(e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,S),e.texImage2D(e.TEXTURE_2D,0,e.R8,n,l,0,e.RED,e.UNSIGNED_BYTE,null),e.bindFramebuffer(e.FRAMEBUFFER,b),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,S,0),e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw e.bindFramebuffer(e.FRAMEBUFFER,null),new Error("Grain framebuffer unavailable");e.useProgram(L),e.bindBuffer(e.ARRAY_BUFFER,w),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.viewport(0,0,n,l),e.uniform1f(d,y),e.uniform1f(s,p),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),o=n,m=l,i=p,f=y}},destroy:h}}catch(d){throw h(),d}}function ft(e,a,w,L){let S=document.createElement("canvas");S.width=Math.max(1,Math.round(e*w)),S.height=Math.max(1,Math.round(a*w));let b=S.getContext("2d");if(!b)return S;let t=b.createImageData(S.width,S.height),o=new Float32Array(S.width*S.height),m=(Math.round(L)^2654435769)>>>0,i=()=>(m^=m<<13,m^=m>>>17,m^=m<<5,(m>>>0)/4294967296),f=new Float32Array(16);for(let h=0;h<a;h+=1.15)for(let d=0;d<e;d+=1.15){let s=(d+i()*1.15)*w,n=(h+i()*1.15)*w,l=(.22+.09*i())*w,p=(.27+.13*i())*w,y=Math.sqrt(l*l+1/12),c=Math.sqrt(p*p+1/12),u=(.3+.65*i())*l*p/(y*c),C=Math.max(0,Math.floor(s-3*y)),T=Math.min(S.width-1,Math.ceil(s+3*y)),r=Math.max(0,Math.floor(n-3*c)),v=Math.min(S.height-1,Math.ceil(n+3*c));for(let x=C;x<=T;x++){let M=(x+.5-s)/y;f[x-C]=Math.exp(-.5*M*M)}for(let x=r;x<=v;x++){let M=(x+.5-n)/c,A=u*Math.exp(-.5*M*M);for(let D=C;D<=T;D++)o[x*S.width+D]+=A*f[D-C]}}for(let h=0;h<o.length;h++)t.data[h*4]=t.data[h*4+1]=t.data[h*4+2]=255,t.data[h*4+3]=Math.round(255*(1-Math.exp(-2.2*o[h])));return b.putImageData(t,0,0),S}function je(e,a){let w=o=>e[a?(o+e.length)%e.length:Math.max(0,Math.min(e.length-1,o))],L=(o,m,i)=>({x:(o.x+4*m.x+i.x)/6,y:(o.y+4*m.y+i.y)/6}),S=a?0:-1,b=L(w(S-1),w(S),w(S+1)),t=[];for(let o=S;o<e.length;o++){let m=w(o),i=w(o+1),f=w(o+2);t.push({control1:{x:(2*m.x+i.x)/3,y:(2*m.y+i.y)/3},control2:{x:(m.x+2*i.x)/3,y:(m.y+2*i.y)/3},end:L(m,i,f)})}return{start:b,segments:t}}function ht(e,a,w,L,S=Ie(L)){let b=(Math.round(L)*.61803398875%1+1)%1*Math.PI*2,t=f=>e.points[e.closed?(f+e.points.length)%e.points.length:Math.max(0,Math.min(e.points.length-1,f))],o=e.points.map((f,h)=>{let d=t(h-1),s=t(h+1),n=Math.hypot(s.x-d.x,s.y-d.y);return{x:n>1e-8?-(s.y-d.y)/n:0,y:n>1e-8?(s.x-d.x)/n:0}}),m=e.points.map((f,h)=>{let d=t(h-1),s=t(h+1),n=s.x-d.x,l=s.y-d.y,p=Math.hypot(n,l);if(p<1e-8)return{cosine:{x:0,y:0},sine:{x:0,y:0}};let y=-l/p,c=n/p,u=f.x-d.x,C=f.y-d.y,T=s.x-f.x,r=s.y-f.y,v=Math.abs(u*r-C*T),x=v<1e-8?1/0:Math.hypot(u,C)*Math.hypot(T,r)*p/(2*v),M=f.x/a,A=f.y/a,D=2/a,E=(S(M+y*D,A+c*D,0,w)-S(M-y*D,A-c*D,0,w))/(2*D),k=-a*E/(E*E+.25),O=(.11+.02*w)*(.7+.3*Math.cos(.6*M-.4*A+b)),N=.035*Math.sin(.3*M+.55*A+b+.7),V=Math.abs(k)*(Math.abs(O)+2*Math.abs(N)),se=Math.min(a*.14,x*.22);for(let P=0;P<e.points.length;P++){let ne=Math.abs(h-P);if(e.closed&&(ne=Math.min(ne,e.points.length-ne)),ne<5||y*o[P].x+c*o[P].y>-.7)continue;let ce=e.points[P];se=Math.min(se,.18*Math.hypot(f.x-ce.x,f.y-ce.y))}let le=V>0?Math.min(1,se/V):0,fe=k*O*le,xe=k*N*le;return{cosine:{x:y*xe,y:c*xe},sine:{x:y*fe,y:c*fe}}}),i=Math.max(4,Math.min(18,Math.round(2*(a*.035/8)**2)));for(let f=0;f<i;f++)m=m.map((h,d)=>{if(!e.closed&&(d===0||d===m.length-1))return h;let s=m[(d+m.length-1)%m.length],n=m[(d+1)%m.length];return{cosine:{x:(s.cosine.x+2*h.cosine.x+n.cosine.x)/4,y:(s.cosine.y+2*h.cosine.y+n.cosine.y)/4},sine:{x:(s.sine.x+2*h.sine.x+n.sine.x)/4,y:(s.sine.y+2*h.sine.y+n.sine.y)/4}}});return{rest:je(e.points,e.closed),cosine:je(m.map(f=>f.cosine),e.closed),sine:je(m.map(f=>f.sine),e.closed)}}function Ve(e,a,w=0){let L=[],S=0,b=!1,t=(a??0)+w,o=(i,f,h)=>[i.x,i.y,f.x,f.y,h.x,h.y],m=(i,f)=>{let h=(c,u)=>c.map((C,T)=>C+(u[T]-C)*f),d=h(i[0],i[1]),s=h(i[1],i[2]),n=h(i[2],i[3]),l=h(d,s),p=h(s,n),y=h(l,p);return[[i[0],d,l,y],[y,p,n,i[3]]]};for(let i=0;i<e.rest.segments.length;i++){let f=[o(i?e.rest.segments[i-1].end:e.rest.start,i?e.cosine.segments[i-1].end:e.cosine.start,i?e.sine.segments[i-1].end:e.sine.start),...["control1","control2","end"].map(y=>o(e.rest.segments[i][y],e.cosine.segments[i][y],e.sine.segments[i][y]))];if(a===void 0){L.push(...f.flat(),i===0?1:0);continue}let h=[0],d=f[0];for(let y=1;y<=16;y++){let c=y/16,u=1-c,C=[0,1].map(T=>u**3*f[0][T]+3*u*u*c*f[1][T]+3*u*c*c*f[2][T]+c**3*f[3][T]);h.push(h.at(-1)+Math.hypot(C[0]-d[0],C[1]-d[1])),d=C}let s=h.at(-1),n=y=>{if(y>=s)return 1;let c=1;for(;h[c]<y;)c++;return(c-1+(y-h[c-1])/Math.max(1e-12,h[c]-h[c-1]))/16},l=0,p=0;for(;l<s-1e-9;){let y=(S+l+1e-9)%t,c=y<a,u=(c?a:t)-y,C=Math.min(s,l+u),T=n(C);if(c){let r=T===1?f:m(f,T)[0],v=p===0?r:m(r,p/T)[1];L.push(...v.flat(),b?0:1)}b=c,l=C,p=T}S+=s}return new Float64Array(L)}function pt(e,a,w,L=w){let S=[0],b=e.length+(a?1:0);for(let d=1;d<b;d++){let s=e[d-1],n=e[d%e.length];S.push(S[d-1]+Math.hypot(n.x-s.x,n.y-s.y))}let t=S.at(-1);if(t<.01)return e;let o=Math.max(a?8:2,Math.ceil(t/w)),m=[],i=1;for(let d=0;d<o+(a?0:1);d++){let s=d/o*t;for(;i<S.length-1&&S[i]<s;)i++;let n=e[i-1],l=e[i%e.length],p=(s-S[i-1])/Math.max(1e-10,S[i]-S[i-1]);m.push({x:n.x+(l.x-n.x)*p,y:n.y+(l.y-n.y)*p})}let f=m,h=Math.max(2,Math.min(128,Math.round(2*(L/w)**2)));for(let d=0;d<h;d++)f=f.map((s,n,l)=>{if(!a&&(n===0||n===l.length-1))return s;let p=l[(n+l.length-1)%l.length],y=l[(n+1)%l.length];return{x:(p.x+2*s.x+y.x)/4,y:(p.y+2*s.y+y.y)/4}});return f}var Ke=e=>e*e*e*(e*(e*6-15)+10),He=(e,a,w)=>e+(a-e)*w;function Ie(e){let a=new Uint8Array(512),w=Array.from({length:256},(r,v)=>v),L=(Math.round(e)^2654435769)>>>0,S=()=>{L+=1831565813;let r=Math.imul(L^L>>>15,L|1);return r^=r+Math.imul(r^r>>>7,r|61),((r^r>>>14)>>>0)/4294967296};for(let r=255;r>0;r--){let v=Math.floor(S()*(r+1));[w[r],w[v]]=[w[v],w[r]]}for(let r=0;r<512;r++)a[r]=w[r&255];let b=new Float64Array(256),t=new Float64Array(256);for(let r=0;r<256;r++){let v=S()*Math.PI*2;b[r]=Math.cos(v),t[r]=Math.sin(v)}let o=(r,v,x,M,A)=>{let D=b[r],E=t[r];return(D*M-E*A)*v+(D*A+E*M)*x},m=(r,v,x,M)=>{let A=Math.floor(r),D=Math.floor(v),E=r-A,k=v-D,O=a[A&255]+(D&255),N=a[A+1&255]+(D&255);return He(He(o(a[O],E,k,x,M),o(a[N],E-1,k,x,M),Ke(E)),He(o(a[O+1],E,k-1,x,M),o(a[N+1],E-1,k-1,x,M),Ke(E)),Ke(k))},i=r=>{let v=.3*Math.sin(r),x=.3*Math.cos(r);return[Math.cos(v),Math.sin(v),Math.cos(x),Math.sin(x)]},f=NaN,h=0,d=i(0),s=i(.7),n=i(-1.3),l=0,p=0,y=0,c=0,u=0,C=0,T=(r,v,x)=>.96*m(r,v,x[0],x[1])+.12*m(.8*r-.6*v+29,.6*r+.8*v-17,x[2],x[3]);return(r,v,x,M)=>{x!==f&&(f=x,h=(x+18)*.02%(Math.PI*2),d=i(h),s=i(h+.7),n=i(h-1.3),l=Math.cos(h),p=Math.sin(h),y=Math.cos(2*h),c=Math.sin(2*h),u=.32*(y-1),C=.32*c);let A=1.25,D=.23*M,E=0,k=0;for(let O=0;O<2;O++){let N=r*A+E+17*O,V=v*A+k-9*O,se=O?y:l,le=O?c:p;E=D*T(N+.55*se,V+.55*le,O?s:d),k=D*T(.6*N-.8*V-13-.42*se,.8*N+.6*V+8-.42*le,n)}return 1.6*T(r*A+E+u,v*A+k+C,d)}}function Be(e,a,w,L,S,b){let t=[],o=L/(a-1),m=S/(w-1),i=(a-1)*w,f=1/b,h=new Float32Array((a-1)*(w-1)*2);for(let d=0;d<w-1;d++)for(let s=0;s<a-1;s++){let n=d*a+s,l=e[n],p=e[n+1],y=e[n+a+1],c=e[n+a],u=(d*(a-1)+s)*2;h[u]=Math.min(l,p,y,c),h[u+1]=Math.max(l,p,y,c)}for(let d=-Math.ceil(b);d<=Math.ceil(b);d++){let s=d*f+.037,n=new Map,l=(c,u)=>{n.get(c).neighbors.push(u),n.get(u).neighbors.push(c)};for(let c=0;c<w-1;c++)for(let u=0;u<a-1;u++){let C=(c*(a-1)+u)*2;if(s<=h[C]||s>h[C+1])continue;let T=c*a+u,r=[e[T],e[T+1],e[T+a+1],e[T+a]],v=[c*(a-1)+u,i+c*a+u+1,(c+1)*(a-1)+u,i+c*a+u],x=[[u,c],[u+1,c],[u+1,c+1],[u,c+1]],M=[];for(let A=0;A<4;A++){let D=(A+1)%4;if(r[A]>=s==r[D]>=s)continue;let E=v[A];if(M.push(E),!n.has(E)){let k=(s-r[A])/(r[D]-r[A]);n.set(E,{point:{x:He(x[A][0],x[D][0],k)*o,y:He(x[A][1],x[D][1],k)*m},neighbors:[]})}}M.length===2?l(M[0],M[1]):M.length===4&&((r[0]-s)*(r[2]-s)-(r[1]-s)*(r[3]-s)>=0?(l(M[0],M[1]),l(M[2],M[3])):(l(M[0],M[3]),l(M[1],M[2])))}let p=new Set,y=c=>{let u=[],C=c,T=!1;for(;C!==void 0&&!p.has(C);){p.add(C);let r=n.get(C);if(u.push(r.point),u.length>2&&r.neighbors.includes(c)){T=!0;break}C=r.neighbors.find(v=>!p.has(v))}if(u.length>2){if(T){let r=0;for(let v=0;v<u.length;v++){let x=u[v],M=u[(v+1)%u.length];r+=x.x*M.y-M.x*x.y}r<0&&u.reverse()}t.push({points:u,closed:T,level:d})}};for(let[c,u]of n)u.neighbors.length===1&&!p.has(c)&&y(c);for(let c of n.keys())p.has(c)||y(c)}return t}var mt=`#version 300 es
layout(location=0) in vec2 aPosition;
void main() { gl_Position = vec4(aPosition, 0., 1.); }`,Tt=`#version 300 es
precision highp float;
precision highp sampler2D;
precision highp sampler2DArray;
uniform sampler2D uHeight, uGrain;
uniform sampler2DArray uCuts;
uniform vec2 uGrid, uExtent, uCanvasSize;
uniform float uGrainAmount;
uniform float uGradientDiffusion;
uniform float uMargin, uRatio, uCosine, uSine, uDensity, uWidth, uOpacity;
uniform float uDashLength, uDashGap;
uniform vec4 uStamps[1];
uniform highp int uStampCount;
uniform float uPointerRadius, uPointerLift, uHoverTime;
uniform highp int uHoverEffect;
uniform vec2 uPointerDrag;
uniform int uStyle, uLevelOffset, uLayers[41], uGradientEnabled, uGradientStops;
uniform vec3 uLineColor, uAccentColor, uGradientColors[8];
out vec4 color;
vec4 weights(float t) {
  float t2=t*t, t3=t2*t;
  return vec4(1.-3.*t+3.*t2-t3, 4.-6.*t2+3.*t3, 1.+3.*t+3.*t2-3.*t3, t3)/6.;
}
// Four hardware bilinear taps evaluate a tensor cubic B-spline exactly.
// The height and its first two spatial derivatives stay continuous at cells.
vec3 surface(vec2 uv) {
  vec2 p=uv*(uGrid-1.), cell=floor(p), f=fract(p);
  vec4 x=weights(f.x), y=weights(f.y);
  vec2 gx=vec2(x.x+x.y,x.z+x.w), gy=vec2(y.x+y.y,y.z+y.w);
  vec2 px=cell.x+vec2(-1.+x.y/gx.x,1.+x.w/gx.y);
  vec2 py=cell.y+vec2(-1.+y.y/gy.x,1.+y.w/gy.y);
  vec3 a=texture(uHeight,(vec2(px.x,py.x)+.5)/uGrid).rgb;
  vec3 b=texture(uHeight,(vec2(px.y,py.x)+.5)/uGrid).rgb;
  vec3 c=texture(uHeight,(vec2(px.x,py.y)+.5)/uGrid).rgb;
  vec3 d=texture(uHeight,(vec2(px.y,py.y)+.5)/uGrid).rgb;
  return mix(mix(a,b,gx.y),mix(c,d,gx.y),gy.y);
}
// Reconstruct the material phase smoothly too; bilinear derivatives would
// make cut strength flicker at atlas texel boundaries during deformation.
vec2 cutPhase(vec2 uv, float layer) {
  vec2 grid=vec2(textureSize(uCuts,0).xy), p=uv*grid-.5;
  vec2 cell=floor(p), f=fract(p);
  vec4 x=weights(f.x), y=weights(f.y);
  vec2 gx=vec2(x.x+x.y,x.z+x.w), gy=vec2(y.x+y.y,y.z+y.w);
  vec2 px=cell.x+vec2(-1.+x.y/gx.x,1.+x.w/gx.y);
  vec2 py=cell.y+vec2(-1.+y.y/gy.x,1.+y.w/gy.y);
  vec2 a=texture(uCuts,vec3((vec2(px.x,py.x)+.5)/grid,layer)).rg;
  vec2 b=texture(uCuts,vec3((vec2(px.y,py.x)+.5)/grid,layer)).rg;
  vec2 c=texture(uCuts,vec3((vec2(px.x,py.y)+.5)/grid,layer)).rg;
  vec2 d=texture(uCuts,vec3((vec2(px.y,py.y)+.5)/grid,layer)).rg;
  return mix(mix(a,b,gx.y),mix(c,d,gx.y),gy.y)*2.-1.;
}
vec3 elevationColor(float height) {
  float intervals=float(uGradientStops-1);
  if (uGradientDiffusion<=0.) {
    float position=height*intervals;
    int segment=min(int(floor(position)),uGradientStops-2);
    return mix(uGradientColors[segment],uGradientColors[segment+1],
      smoothstep(0.,1.,position-float(segment)));
  }
  // Widen transitions in elevation space. Their overlapping weights blend
  // neighboring colors while retaining the exact terrain and contour height.
  float halfWidth=(1.+3.*uGradientDiffusion)/intervals*.5;
  vec3 terrain=uGradientColors[0];
  for (int i=0; i<7; i++) {
    if (i>=uGradientStops-1) break;
    float center=(float(i)+.5)/intervals;
    terrain+=(uGradientColors[i+1]-uGradientColors[i])
      *smoothstep(center-halfWidth,center+halfWidth,height);
  }
  return terrain;
}
void main() {
  // Canvas coordinates are top-down; the cached terrain covers overscan too.
  vec2 pixels=vec2(gl_FragCoord.x/uRatio, (uExtent.y-2.*uMargin)-gl_FragCoord.y/uRatio);
  // The pointer reshapes the contours; heights and colors follow. Every
  // effect fades with distance and none can fold the terrain over itself.
  float raise=0.;
  if(uStampCount>0) {
    vec2 toPointer=pixels-uStamps[0].xy;
    float spread=uPointerRadius*uPointerRadius, distance2=dot(toPointer,toPointer);
    if(distance2<9.*spread) {
      float weight=uStamps[0].z*exp(-distance2/spread);
      if(uHoverEffect==1) {
        // Swirl: rotate about the pointer. Distances are kept, so no folds.
        float angle=uPointerLift*2.*weight, c=cos(angle), s=sin(angle);
        pixels=uStamps[0].xy+mat2(c,s,-s,c)*toPointer;
      } else if(uHoverEffect==2) {
        // Ripple: waves travel outward; small amplitude per wavelength.
        float distance=sqrt(distance2);
        float wave=sin(6.2831853*distance/(uPointerRadius*.6)-uHoverTime*4.);
        pixels-=uPointerLift*.09*uPointerRadius*wave*weight*toPointer/max(distance,.001);
      } else if(uHoverEffect==3) {
        // Rings: a hill under the pointer adds concentric contours.
        raise=uPointerLift*weight;
      } else if(uHoverEffect==4) {
        // Drag: contours follow the pointer's motion, then settle back.
        pixels-=weight*uPointerDrag;
      } else {
        // Spread: contours move away from the pointer.
        pixels-=uPointerLift*weight*toPointer;
      }
    }
  }
  vec2 uv=(pixels+uMargin)/uExtent;
  vec3 h=surface(uv);
  float altitude=h.x+h.y*uCosine+h.z*uSine+raise;
  float elevation=(altitude-.037)*uDensity;
  float level=floor(elevation+.5);
  vec2 slope=vec2(dFdx(elevation),dFdy(elevation));
  float gradient=max(length(slope),.00001);
  float distance=abs(elevation-level)/gradient;
  bool major=mod(abs(level),4.)<.5;
  float width=uWidth*uRatio;
  float ink=1.-smoothstep(max(0.,width*.5-.6),width*.5+.6,distance);
  bool broken=uStyle==2 || (uStyle==1 && major);
  if (broken) {
    int index=clamp(int(level)+uLevelOffset,0,40);
    int layer=uLayers[index];
    float period=uDashLength+uDashGap;
    float arc;
    vec2 arcGradient;
    float phaseQuality=1.;
    if (layer>=0) {
      vec2 phase=cutPhase(uv,float(layer));
      arc=atan(phase.y,phase.x)*period/6.28318530718;
      // Differentiate the complex phase, avoiding atan's wrap discontinuity.
      vec2 dx=dFdx(phase), dy=dFdy(phase);
      arcGradient=vec2(phase.x*dx.y-phase.y*dx.x,phase.x*dy.y-phase.y*dy.x)
        *period/(6.28318530718*max(dot(phase,phase),.001));
      phaseQuality=smoothstep(.15,.5,length(phase));
    } else {
      // New summit levels inherit a fixed material cut pattern as they emerge.
      arc=pixels.x*.70710678+pixels.y*.70710678;
      arcGradient=vec2(.70710678,-.70710678)/uRatio;
    }
    vec2 tangent=vec2(-slope.y,slope.x)/gradient;
    float materialSpeed=abs(dot(arcGradient,tangent))*uRatio;
    // A collapsed rest-coordinate projection must never stretch a small gap
    // into an empty summit arc. Fade unreliable cuts into a continuous stroke.
    // Both gates are spatial and continuous: no clock or moving dash offset.
    float cutStrength=phaseQuality*smoothstep(.45,.75,materialSpeed)
      *(1.-smoothstep(1.6,2.4,materialSpeed));
    float dashDistance=abs(mod(arc+period*.5,period)-period*.5);
    float aa=.55*max(materialSpeed,.7)/uRatio;
    float dash=1.-smoothstep(uDashLength*.5-aa,uDashLength*.5+aa,dashDistance);
    ink*=mix(1.,dash,cutStrength);
  }
  float alpha=ink*uOpacity;
  vec3 pigment=major?uAccentColor:uLineColor;
  float fleck=uGrainAmount>0.?texture(uGrain,gl_FragCoord.xy/uCanvasSize).r:0.;
  float grain=uGrainAmount*fleck;
  float white=uGrainAmount*.7*fleck*fleck*(1.-alpha);
  // The same stationary mote exposure textures the color and the contour ink.
  // Coverage still comes from the smooth elevation field, without a CSS mask.
  if (uGradientEnabled==1) {
    // The same altitude creates the color and the contour. Fixed elevation
    // bounds preserve the palette when density changes, without auto exposure.
    float height=clamp((altitude+.65)/1.3,0.,1.);
    vec3 terrain=elevationColor(height);
    terrain=mix(terrain,vec3(1.),uGrainAmount*.7*fleck*fleck);
    color=vec4(mix(terrain,pigment*(1.-grain*.4),alpha),1.);
  } else {
    color=vec4(pigment*(1.-grain*.4)*alpha+vec3(white),alpha+white);
  }
}`,Z=(e,a,w,L)=>Math.min(w,Math.max(a,Number.isFinite(e)?e:L));function Mt(e,a,w,L,S){let b=Math.max(32,Math.min(384,Math.ceil(a/3))),t=Math.max(32,Math.min(384,Math.ceil(w/3))),o=new Map;if(S!=="solid")for(let d of e){if(S==="mixed"&&d.level%4!==0)continue;let s=o.get(d.level)??[];s.push(d),o.set(d.level,s)}let m=[...o.keys()],i=Math.max(1,m.length),f=b*t,h=new Uint8Array(f*i*2);for(let d=0;d<m.length;d++){let s=new Int32Array(f).fill(-1),n=[];for(let l of o.get(m[d])){let p=0,y=l.points.length-(l.closed?0:1);for(let c=0;c<y;c++){let u=l.points[c],C=l.points[(c+1)%l.points.length],T=Math.hypot(C.x-u.x,C.y-u.y),r=Math.max(1,Math.ceil(T/2));for(let v=0;v<r;v++){let x=v/r,M=(u.x+(C.x-u.x)*x)/a*(b-1),A=(u.y+(C.y-u.y)*x)/w*(t-1),D=(p+T*x)/L*Math.PI*2,E=n.length;n.push({x:M,y:A,cosine:Math.cos(D),sine:Math.sin(D)});let k=Math.max(0,Math.min(b-1,Math.round(M))),O=Math.max(0,Math.min(t-1,Math.round(A))),N=O*b+k,V=s[N];(V<0||(n[V].x-k)**2+(n[V].y-O)**2>(M-k)**2+(A-O)**2)&&(s[N]=E)}p+=T}}for(let l=0;l<2;l++)for(let p of[!0,!1])for(let y=0;y<f;y++){let c=p?y:f-1-y,u=c%b,C=Math.floor(c/b),T=s[c],r=T<0?1/0:(n[T].x-u)**2+(n[T].y-C)**2,v=p?-1:1;for(let x=0;x<4;x++){let M=x===1?0:x===3?-v:v,A=x===0?0:v,D=u+M,E=C+A;if(D<0||D>=b||E<0||E>=t)continue;let k=s[E*b+D];if(k<0)continue;let O=n[k],N=(O.x-u)**2+(O.y-C)**2;N<r&&(T=k,r=N)}s[c]=T}for(let l=0;l<f;l++){let p=n[s[l]];h[(d*f+l)*2]=p?Math.round((p.cosine*.5+.5)*255):255,h[(d*f+l)*2+1]=p?Math.round((p.sine*.5+.5)*255):128}}return{columns:b,rows:t,layers:i,layerLevels:m,data:h}}function gt(e,a,w,L,S){let b=!!L,t=e.getContext("webgl2",{alpha:!0,antialias:!1,premultipliedAlpha:!0,preserveDrawingBuffer:!b,depth:!1,stencil:!1});if(!t)return null;let o=w,m=0,i=0,f=1,h=0,d=0,s=0,n=0,l=!0,p=!1,y=!1,c=[],u=1,C=1,T=0,r=null,v=null,x=null,M=null,A=null,D=null,E=null,k=1,O=1,N=0,V=null,se=0,le=0,fe=(g,F)=>{if(!V||k<2||O<2)return 0;let G=Math.min(k-1,Math.max(0,(g+m/2+T)/u*(k-1))),_=Math.min(O-1,Math.max(0,(i/2-F+T)/C*(O-1))),H=Math.min(k-2,Math.floor(G)),X=Math.min(O-2,Math.floor(_)),oe=G-H,ae=_-X,he=(Ne,$e)=>{let pe=($e*k+Ne)*4;return V[pe]+V[pe+1]*se+V[pe+2]*le},Fe=he(H,X)+(he(H+1,X)-he(H,X))*oe,ze=he(H,X+1)+(he(H+1,X+1)-he(H,X+1))*oe;return Fe+(ze-Fe)*ae},xe=[],P={},ne=matchMedia("(prefers-reduced-motion: reduce)"),ce=0,be=0,Re=0,Ae=0,ee=0,ve=0,re=0,me=0,Ce=!1,Ee=0,Ue=0,R=new Float32Array(4),B=()=>Z(o.hoverFade??.8,.05,5,.8),I=()=>j()===0||ee<=.003?0:(R[0]=ce,R[1]=be,R[2]=ee,R[3]=0,1),j=()=>Z(o.hover??0,-1.5,.9,0),$=()=>Z(o.hoverRadius??200,20,1200,200),U=["spread","swirl","ripple","rings","drag"],Q=()=>U.includes(o.hoverEffect)?o.hoverEffect:"rings",K=()=>j()!==0&&!p&&!y&&l&&!document.hidden&&m>0&&i>0&&!ne.matches&&(Math.abs(ee-(Ce?1:0))+Math.abs(me)>.002||Math.abs(Re-ce)+Math.abs(Ae-be)>.2||Math.abs(ve)+Math.abs(re)>2||!b&&Q()==="ripple"&&ee>.003),te=(g,F,G,_,H)=>{let X=2/_,oe=g-G,ae=Math.exp(-X*H),he=(F+X*oe)*H;return[G+(oe+he)*ae,(F-X*he)*ae]},z=g=>{let F=Ee?Math.min(.1,Math.max(0,(g-Ee)/1e3)):0;if(Ee=g,!F)return;Ue+=F;let G=Z(o.hoverFollow??.16,.01,2,.16),_=B()/2.5;[ce,ve]=te(ce,ve,Re,G,F),[be,re]=te(be,re,Ae,G,F),[ee,me]=te(ee,me,Ce?1:0,Ce?G:_,F),ee=Math.min(1,Math.max(0,ee))},W=g=>typeof g=="string"&&/^#(?:[\da-f]{3}|[\da-f]{4}|[\da-f]{6}|[\da-f]{8})$/i.test(g),Y=g=>[g.lineColor,g.accentColor,g.surfaceColor??"#f4f3f0",g.backgroundColor,g.shadowColor??"#000000"].concat(g.gradientColors??[]).every(W),q=(g,F)=>{let G=document.createElement("span");G.style.color=g,G.hidden=!0,a.append(G);let _=G.style.color?getComputedStyle(G).color:F;G.remove();let H=document.createElement("canvas");H.width=H.height=1;let X=H.getContext("2d");return X?(X.fillStyle=_,X.fillRect(0,0,1,1),Array.from(X.getImageData(0,0,1,1).data.slice(0,3),oe=>oe/255)):[0,0,0]},J=q(o.lineColor,"#000000"),ge=q(o.accentColor,"#000000"),ye=o.shadowColor===void 0?null:q(o.shadowColor,"#000000"),Te=q(o.surfaceColor??"#f4f3f0","#f4f3f0"),Me=q(o.backgroundColor??getComputedStyle(a).backgroundColor,"#ffffff"),ue=()=>{let g=o.gradientColors?.slice(0,8)??[],F=new Float32Array(24);return g.forEach((G,_)=>F.set(q(G,"#000000"),_*3)),{count:g.length>=2?g.length:0,data:F}},we=ue(),Le=(g,F)=>{let G=g.gradientColors??[],_=F.gradientColors??[],H=Math.min(8,G.length);if(H!==Math.min(8,_.length))return!1;for(let X=0;X<H;X++)if(!W(G[X])||G[X]!==_[X])return!1;return!0},Je=()=>{D?.destroy(),D=null,A?.destroy(),A=null;for(let g of xe)t.deleteShader(g);xe=[],t.deleteProgram(r),t.deleteBuffer(v),t.deleteTexture(x),t.deleteTexture(M)},Qe=()=>{if(v=t.createBuffer(),x=t.createTexture(),!v||!x)throw new Error("Topographic surface resources unavailable");if(t.bindBuffer(t.ARRAY_BUFFER,v),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW),!b){if(r=t.createProgram(),M=t.createTexture(),!r||!M)throw new Error("Topographic surface resources unavailable");for(let[F,G]of[[t.VERTEX_SHADER,mt],[t.FRAGMENT_SHADER,Tt]]){let _=t.createShader(F);if(!_)throw new Error("Topographic shader unavailable");if(xe.push(_),t.shaderSource(_,G),t.compileShader(_),!t.getShaderParameter(_,t.COMPILE_STATUS))throw new Error(t.getShaderInfoLog(_)??"Topographic shader compilation failed");t.attachShader(r,_)}if(t.linkProgram(r),!t.getProgramParameter(r,t.LINK_STATUS))throw new Error(t.getProgramInfoLog(r)??"Topographic program linking failed");t.useProgram(r);let g=t.getAttribLocation(r,"aPosition");t.enableVertexAttribArray(g),t.vertexAttribPointer(g,2,t.FLOAT,!1,0,0),P={};for(let F of["uHeight","uGrain","uCanvasSize","uGrainAmount","uCuts","uGrid","uExtent","uMargin","uRatio","uCosine","uSine","uDensity","uWidth","uOpacity","uDashLength","uDashGap","uStyle","uLevelOffset","uLayers[0]","uLineColor","uAccentColor","uGradientEnabled","uGradientStops","uGradientDiffusion","uGradientColors[0]","uStamps[0]","uStampCount","uPointerRadius","uPointerLift","uHoverTime","uHoverEffect","uPointerDrag"])P[F]=t.getUniformLocation(r,F);t.uniform1i(P.uHeight,0),t.uniform1i(P.uGrain,2),t.uniform1i(P.uCuts,1)}t.pixelStorei(t.UNPACK_ALIGNMENT,1),A=dt(t,mt,v)},Ze=()=>{if(b)return;let g=Mt(c,u,C,Z(o.dashLength,1,50,7)+Z(o.dashGap,1,50,8),o.lineStyle);t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D_ARRAY,M),t.texParameteri(t.TEXTURE_2D_ARRAY,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D_ARRAY,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D_ARRAY,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D_ARRAY,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texImage3D(t.TEXTURE_2D_ARRAY,0,t.RG8,g.columns,g.rows,g.layers,0,t.RG,t.UNSIGNED_BYTE,g.data);let F=new Int32Array(41).fill(-1),G=Math.ceil(Z(o.density,2,20,5));g.layerLevels.forEach((_,H)=>{F[_+G]=H}),t.uniform1iv(P["uLayers[0]"],F),t.uniform1i(P.uLevelOffset,G)},Ye=()=>{b||t.useProgram(r);let g=Z(o.scale,80,1200,480),F=Z(o.density,2,20,5),G=Z(o.distortion,0,3,2.4);if(b){let pe=Math.hypot(m,i),Se=pe*4+960,Ge=.5,De=Math.sqrt(3)/2,ke=m/(2*.6),_e=i/(2*.6),ct=480,ut=Ge*Se-_e*De,bt=(_e*Se+ct*(De*Se+_e*Ge))/ut,vt=ke*(Ge*Se+ct)/ut,Ct=Math.hypot(vt,bt)-Math.min(m,i)*.5+32;T=Math.max(g*.45,pe*2.5,Ct)}else T=g*.45;u=m+2*T,C=i+2*T;let _=Math.max(4,Math.sqrt(u*C/(b?1e5:6e4)),Math.max(u,C)/510),H=Math.ceil(u/_)+3,X=Math.ceil(C/_)+3;k=H,O=X,E&&(E.grid=[H,X],E.extent=[u,C],E.margin=T);let oe=b?null:new Float32Array(H*X),ae=new Float32Array(H*X*4),he=Ie(o.seed),Fe=(Math.round(o.seed)*.61803398875%1+1)%1*Math.PI*2,ze=.13+.02*G;for(let pe=0;pe<X;pe++)for(let Se=0;Se<H;Se++){let Ge=(Se/(H-1)*u-T)/g,De=(pe/(X-1)*C-T)/g,ke=pe*H+Se,_e=he(Ge,De,0,G);oe&&(oe[ke]=_e),ae[ke*4]=_e,ae[ke*4+1]=ze*.8*Math.sin(.85*Ge-.4*De+Fe)*Math.cos(.7*De+Fe*.6),ae[ke*4+2]=ze*1.15*Math.cos(.65*Ge+.8*De+Fe*.8)*Math.sin(.9*De-.35*Ge+Fe+1.1),ae[ke*4+3]=1}c=oe?Be(oe,H,X,u,C,F):[],t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,x);let Ne=b?t.NEAREST:t.LINEAR;t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,Ne),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,Ne),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE);let $e=b||t.getExtension("OES_texture_float_linear")?t.RGBA32F:t.RGBA16F;t.texImage2D(t.TEXTURE_2D,0,$e,H,X,0,t.RGBA,t.FLOAT,ae),V=b?ae:null,N++,b||(t.uniform2f(P.uGrid,H,X),t.uniform2f(P.uExtent,u,C),t.uniform1f(P.uMargin,T),Ze())},et=!1,tt=()=>{et||(et=!0,S?.())},Pe=()=>{if(!m||!i||p||y)return;let g=Z(o.grain??0,0,1,0);A?.prepare(b?Math.max(1,Math.round(m*f)):e.width,b?Math.max(1,Math.round(i*f)):e.height,f,o.seed,g>0);let F=(.18+.27*Math.log2(1+Math.max(m,i)/320))/.63,G=h*F*.1;if(L){D??(D=L(t)),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,x),E??(E={width:m,height:i,ratio:f,cosine:0,sine:0,elapsedSeconds:0,heightTexture:x,heightRevision:N,grid:[k,O],extent:[u,C],margin:T,config:o,line:J,accent:ge,surface:Te,shadow:ye,background:Me,gradient:we,pointerLift:0,pointerStamps:R,pointerStampCount:0,pointerRadius:200,altitudeAt:fe}),E.width=m,E.height=i,E.ratio=f,E.cosine=se=Math.cos(G)-1,E.sine=le=Math.sin(G),E.elapsedSeconds=d,E.heightTexture=x,E.heightRevision=N,E.config=o,E.line=J,E.accent=ge,E.surface=Te,E.shadow=ye,E.background=Me,E.gradient=we,E.pointerLift=j(),E.pointerStampCount=I(),E.pointerRadius=$(),D.draw(E),tt();return}t.useProgram(r),t.uniform2f(P.uCanvasSize,e.width,e.height),t.uniform1f(P.uGrainAmount,g),t.viewport(0,0,e.width,e.height),t.uniform1f(P.uCosine,Math.cos(G)-1),t.uniform1f(P.uSine,Math.sin(G)),t.uniform1f(P.uRatio,f),t.uniform1f(P.uDensity,Z(o.density,2,20,5)),t.uniform1f(P.uWidth,Z(o.lineWidth,.25,5,1)),t.uniform1f(P.uOpacity,Z(o.opacity,0,1,1)),t.uniform1f(P.uDashLength,Z(o.dashLength,1,50,7)),t.uniform1f(P.uDashGap,Z(o.dashGap,1,50,8));let _=I();if(t.uniform1i(P.uStampCount,_),_){t.uniform4fv(P["uStamps[0]"],R,0,_*4),t.uniform1f(P.uPointerRadius,$()),t.uniform1f(P.uPointerLift,j()),t.uniform1i(P.uHoverEffect,U.indexOf(Q())),t.uniform1f(P.uHoverTime,Ue);let H=$(),X=ve*j()*.12,oe=re*j()*.12,ae=Math.min(1,H*.8/Math.max(1e-6,Math.hypot(X,oe)));t.uniform2f(P.uPointerDrag,X*ae,oe*ae)}t.uniform1i(P.uStyle,o.lineStyle==="dashed"?2:o.lineStyle==="mixed"?1:0),t.uniform3fv(P.uLineColor,J),t.uniform3fv(P.uAccentColor,ge),t.uniform1i(P.uGradientEnabled,we.count>=2?1:0),t.uniform1i(P.uGradientStops,we.count),t.uniform1f(P.uGradientDiffusion,Z(o.gradientDiffusion??0,0,1,0)),we.count>=2&&t.uniform3fv(P["uGradientColors[0]"],we.data),t.drawArrays(t.TRIANGLES,0,3),tt()},ot=()=>!p&&!y&&l&&!document.hidden&&!ne.matches&&!o.paused&&o.speed>0&&m>0&&i>0,nt=g=>{n=0;let F=ot(),G=K();if(!F&&!G){s=0,Ee=0;return}if(F){if(s){let _=Math.min(.05,Math.max(0,(g-s)/1e3));h+=_*Z(o.speed,0,4,1.5),d+=_}s=g}else s=0;G?z(g):Ee=0,Pe(),n=requestAnimationFrame(nt)},ie=()=>{ot()||K()?n||(s=0,n=requestAnimationFrame(nt)):(cancelAnimationFrame(n),n=0,s=0,Ee=0)},Oe=g=>{let F=a.getBoundingClientRect();Re=g.clientX-F.left,Ae=g.clientY-F.top,!Ce&&ee<.05&&(ce=Re,be=Ae,ve=re=0),Ce=!0,ne.matches&&(ce=Re,be=Ae,ve=re=0,ee=1,me=0,y||Pe()),ie()},qe=()=>{Ce=!1,ne.matches&&(ee=0,me=0,y||Pe()),ie()},We=()=>{let g=m!==a.clientWidth||i!==a.clientHeight,F=f;m=a.clientWidth,i=a.clientHeight,f=Math.min(devicePixelRatio||1,2);let G=Math.max(1,Math.round(m*f)),_=Math.max(1,Math.round(i*f));if(L&&m&&i){if(y){ie();return}D??(D=L(t));let H=D.presentationSize?.(m,i,f);H&&([G,_]=H)}if(b&&!g&&f===F&&e.width===G&&e.height===_&&k>1){ie();return}(!b||e.width!==G)&&(e.width=G),(!b||e.height!==_)&&(e.height=_),m&&i&&!y&&((g||k<=1)&&Ye(),Pe()),ie()},rt=()=>{Pe(),ie()},at=g=>{g.preventDefault(),y=!0,D?.destroy(),D=null,ie()},it=()=>{y=!1,Qe(),b?(k=1,We()):(Ye(),Pe(),ie())};try{Qe()}catch(g){throw Je(),g}let st=new ResizeObserver(We);st.observe(a);let lt=typeof IntersectionObserver>"u"?null:new IntersectionObserver(([g])=>{l=g.isIntersecting,ie()});return lt?.observe(a),ne.addEventListener("change",rt),document.addEventListener("visibilitychange",ie),window.addEventListener("resize",We),e.addEventListener("webglcontextlost",at),e.addEventListener("webglcontextrestored",it),a.addEventListener("pointermove",Oe),a.addEventListener("pointerdown",Oe),a.addEventListener("pointerleave",qe),a.addEventListener("pointercancel",qe),We(),{update(g){if(b&&g===o&&Y(g))return;let F=o,G=g.seed!==o.seed||g.scale!==o.scale||g.density!==o.density&&!L||g.distortion!==o.distortion,_=g.lineStyle!==o.lineStyle||g.dashLength!==o.dashLength||g.dashGap!==o.dashGap;o=g,(!b||o.lineColor!==F.lineColor||!W(o.lineColor))&&(J=q(o.lineColor,"#000000")),(!b||o.accentColor!==F.accentColor||!W(o.accentColor))&&(ge=q(o.accentColor,"#000000")),(!b||o.surfaceColor!==F.surfaceColor||!W(o.surfaceColor??"#f4f3f0"))&&(Te=q(o.surfaceColor??"#f4f3f0","#f4f3f0")),(o.shadowColor!==F.shadowColor||o.shadowColor!==void 0&&!W(o.shadowColor))&&(ye=o.shadowColor===void 0?null:q(o.shadowColor,"#000000")),(!b||o.backgroundColor!==F.backgroundColor||!W(o.backgroundColor))&&(Me=q(o.backgroundColor??getComputedStyle(a).backgroundColor,"#ffffff")),(!b||!Le(o,F))&&(we=ue()),y||(b||t.useProgram(r),G?Ye():_&&Ze(),Pe()),ie()},reset(){h=0,d=0,s=0,Pe(),ie()},destroy(){p=!0,cancelAnimationFrame(n),st.disconnect(),lt?.disconnect(),ne.removeEventListener("change",rt),document.removeEventListener("visibilitychange",ie),window.removeEventListener("resize",We),e.removeEventListener("webglcontextlost",at),e.removeEventListener("webglcontextrestored",it),a.removeEventListener("pointermove",Oe),a.removeEventListener("pointerdown",Oe),a.removeEventListener("pointerleave",qe),a.removeEventListener("pointercancel",qe),Je(),c=[],e.width=e.height=1}}}var de=(e,a,w,L)=>Math.min(w,Math.max(a,Number.isFinite(e)?e:L)),Xe=4096;function yt(e,a,w,L,S){let b=gt(e,a,w,L,S);if(b)return b;let t=e.getContext("2d");if(!t)return{update:R=>{},reset:()=>{},destroy:()=>{}};let o=w,m=Ie(o.seed),i=(R,B)=>{let I=document.createElement("span");I.style.color=R,I.style.display="none",a.append(I);let j=I.style.color?getComputedStyle(I).color:B;return I.remove(),j},f=i(o.lineColor,"#000000"),h=i(o.accentColor,"#000000"),d=R=>{if(!R||R.length<2)return null;let B=document.createElement("canvas");B.width=B.height=1;let I=B.getContext("2d");return I?(I.globalCompositeOperation="copy",R.slice(0,8).map(j=>(I.fillStyle=i(j,"#000000"),I.fillRect(0,0,1,1),Array.from(I.getImageData(0,0,1,1).data.slice(0,3))))):null},s=d(o.gradientColors),n=0,l=0,p=1,y=0,c=0,u=0,C=null,T="",r=null,v=null,x=null,M=null,A=null,D="",E=new Float32Array(0),k=new Float32Array(0),O=new Float32Array(0),N=null,V="",se=!0,le=!1,fe=[],xe=()=>{let R=de(o.dashLength,1,50,7),B=de(o.dashGap,1,50,8);for(let I of fe)I.broken=null;if(o.lineStyle!=="solid")for(let I of fe)(o.lineStyle==="dashed"||I.level%4===0)&&(I.broken=Ve(I.basis,R,B))},P=window.matchMedia("(prefers-reduced-motion: reduce)"),ne=()=>!le&&se&&!document.hidden&&!P.matches&&!o.paused&&o.speed>0&&n>0&&l>0,ce=()=>{let R=de(o.gradientDiffusion??0,0,1,0);if(!s||R===0){N=null,V="";return}let B=`${R}:${s.map($=>$.join(",")).join(";")}`;if(B===V)return;let I=s.length-1,j=(1+3*R)/I;N=new Float32Array((Xe+1)*3);for(let $=0;$<=Xe;$++){let U=$/Xe,Q=$*3;for(let K=0;K<3;K++)N[Q+K]=s[0][K];for(let K=0;K<I;K++){let te=(K+.5)/I,z=Math.min(1,Math.max(0,(U-te+j*.5)/j)),W=z*z*(3-2*z);for(let Y=0;Y<3;Y++)N[Q+Y]+=(s[K+1][Y]-s[K][Y])*W}}V=B};ce();let be=()=>{if(!s||!n||!l)return;let R=de(o.scale,80,1200,300),B=de(o.distortion,0,3,2.4),I=`${n}:${l}:${R}:${B}:${o.seed}`;if(D===I)return;let j=Math.max(3,Math.sqrt(n*l/45e3)),$=Math.max(2,Math.ceil(n/j)),U=Math.max(2,Math.ceil(l/j)),Q=$*U,K=(Math.round(o.seed)*.61803398875%1+1)%1*Math.PI*2;if(x=document.createElement("canvas"),x.width=$,x.height=U,M=x.getContext("2d"),!!M){A=M.createImageData($,U),E=new Float32Array(Q),k=new Float32Array(Q),O=new Float32Array(Q);for(let te=0;te<U;te++)for(let z=0;z<$;z++){let W=(z+.5)/$*n/R,Y=(te+.5)/U*l/R,q=te*$+z;E[q]=m(W,Y,0,B),k[q]=.035*Math.sin(.3*W+.55*Y+K+.7),O[q]=(.11+.02*B)*(.7+.3*Math.cos(.6*W-.4*Y+K)),A.data[q*4+3]=255}D=I}},Re=()=>{if(!n||!l)return;let R=de(o.scale,80,1200,300),B=R*.45,I=n+B*2,j=l+B*2,$=Math.max(3,Math.sqrt(I*j/6e4)),U=Math.max(2,Math.ceil(I/$)+1),Q=Math.max(2,Math.ceil(j/$)+1),K=new Float32Array(U*Q),te=de(o.distortion,0,3,2.4);for(let z=0;z<Q;z++)for(let W=0;W<U;W++)K[z*U+W]=m((W*I/(U-1)-B)/R,(z*j/(Q-1)-B)/R,0,te);fe=Be(K,U,Q,I,j,de(o.density,2,20,9)).map(z=>{let W={...z,points:pt(z.points.map(q=>({x:q.x-B,y:q.y-B})),z.closed,8,Math.min(16,Math.max(8,R*.035)))},Y=ht(W,R,te,o.seed,m);return{basis:Y,solid:Ve(Y),broken:null,closed:z.closed,level:z.level}}),xe(),be()},Ae=!1,ee=()=>{if(!n||!l||le)return;t.setTransform(p,0,0,p,0,0),t.clearRect(0,0,n,l);let R=(.18+.27*Math.log2(1+Math.max(n,l)/320))/.63,B=y*R*.12,I=Math.cos(B)-1,j=Math.sin(B),$=de(o.grain??0,0,1,0);if($>0){let W=`${n}:${l}:${p}:${o.seed}`;W!==T&&(C=ft(n,l,p,o.seed),T=W)}if(s&&A&&M&&x){let W=A.data;for(let Y=0;Y<E.length;Y++){let q=E[Y]+k[Y]*I+O[Y]*j,J=Math.min(1,Math.max(0,(q+.65)/1.3));if(N){let ge=J*Xe,ye=Math.min(Xe-1,Math.floor(ge)),Te=ge-ye,Me=ye*3;for(let ue=0;ue<3;ue++)W[Y*4+ue]=Math.round(N[Me+ue]+(N[Me+3+ue]-N[Me+ue])*Te)}else{let ge=J*(s.length-1),ye=Math.min(s.length-2,Math.floor(ge)),Te=ge-ye,Me=Te*Te*(3-2*Te),ue=s[ye],we=s[ye+1];for(let Le=0;Le<3;Le++)W[Y*4+Le]=Math.round(ue[Le]+(we[Le]-ue[Le])*Me)}}M.putImageData(A,0,0),t.imageSmoothingEnabled=!0,t.drawImage(x,0,0,n,l)}let U=t;s&&C&&$>0&&(r||(r=document.createElement("canvas"),v=r.getContext("2d")),v&&((r.width!==e.width||r.height!==e.height)&&(r.width=e.width,r.height=e.height),t.globalAlpha=$*.36,t.drawImage(C,0,0,n,l),t.globalAlpha=1,v.setTransform(p,0,0,p,0,0),v.clearRect(0,0,n,l),U=v)),U.lineCap="round",U.lineJoin="round",U.setLineDash([]);let Q=!!L,K=de(o.lineWidth,.25,5,1),te=Math.max(Q?.35:0,de(o.opacity,0,1,1)),z=(W,Y)=>W[Y]+W[Y+2]*I+W[Y+4]*j;for(let W of fe){let Y=W.level%4===0;U.strokeStyle=Y?h:f,U.lineWidth=K,U.globalAlpha=te;let q=Q?W.solid:W.broken??W.solid;U.beginPath();for(let J=0;J<q.length;J+=25)q[J+24]&&U.moveTo(z(q,J),z(q,J+1)),U.bezierCurveTo(z(q,J+6),z(q,J+7),z(q,J+12),z(q,J+13),z(q,J+18),z(q,J+19));W.closed&&(Q||!W.broken)&&U.closePath(),U.stroke()}U.globalAlpha=1,C&&$>0&&((!s||U!==t)&&(U.globalCompositeOperation="destination-out",U.globalAlpha=$*.4,U.drawImage(C,0,0,n,l),U.globalCompositeOperation="source-over",U.globalAlpha=1),U!==t&&r?t.drawImage(r,0,0,n,l):(t.globalAlpha=$*.36,t.drawImage(C,0,0,n,l),t.globalAlpha=1)),Ae||(Ae=!0,S?.())},ve=R=>{if(u=0,!ne()){c=0;return}c&&(y+=Math.min(.05,Math.max((R-c)/1e3,0))*de(o.speed,0,4,1.5)),c=R,ee(),u=requestAnimationFrame(ve)},re=()=>{ne()?u||(c=0,u=requestAnimationFrame(ve)):(cancelAnimationFrame(u),u=0,c=0)},me=()=>{let R=n!==a.clientWidth||l!==a.clientHeight;n=a.clientWidth,l=a.clientHeight,p=Math.min(window.devicePixelRatio||1,2),e.width=Math.max(1,Math.round(n*p)),e.height=Math.max(1,Math.round(l*p)),(R||!fe.length)&&Re(),ee(),re()},Ce=new ResizeObserver(me);Ce.observe(a);let Ee=typeof IntersectionObserver>"u"?null:new IntersectionObserver(([R])=>{se=R.isIntersecting,re()});Ee?.observe(a);let Ue=()=>{ee(),re()};return P.addEventListener("change",Ue),document.addEventListener("visibilitychange",re),window.addEventListener("resize",me),me(),{update(R){let B=R.seed!==o.seed||R.scale!==o.scale||R.density!==o.density||R.distortion!==o.distortion;R.seed!==o.seed&&(m=Ie(R.seed));let I=R.lineStyle!==o.lineStyle||R.dashLength!==o.dashLength||R.dashGap!==o.dashGap;o=R,f=i(o.lineColor,"#000000"),h=i(o.accentColor,"#000000"),s=d(o.gradientColors),ce(),B?Re():I&&xe(),be(),ee(),re()},reset(){y=0,c=0,ee(),re()},destroy(){le=!0,cancelAnimationFrame(u),Ce.disconnect(),Ee?.disconnect(),P.removeEventListener("change",Ue),document.removeEventListener("visibilitychange",re),window.removeEventListener("resize",me),fe=[],C=null,r=null,v=null,x=null,M=null,A=null,N=null,E=k=O=new Float32Array(0),e.width=e.height=1}}}var xt={animateEntrance:!0,scale:480,density:5,speed:1.5,distortion:2.4,lineWidth:1,opacity:1,dashLength:7,dashGap:8,seed:42,gradientDiffusion:0,paused:!1,hover:.6,hoverRadius:200,hoverFollow:.16,hoverFade:.8,hoverEffect:"rings"};(()=>{let e=document.querySelector(".hero--home .hero-background");if(!e||e.querySelector("canvas[data-topo]"))return;let a=document.createElement("canvas");a.dataset.topo="",a.setAttribute("aria-hidden","true"),Object.assign(a.style,{position:"absolute",inset:"0",width:"100%",height:"100%",pointerEvents:"none",mixBlendMode:"screen",opacity:"0",transition:"opacity 1.6s ease"}),e.append(a),yt(a,e,{...xt,scale:340,density:5,speed:.6,lineWidth:1,opacity:.5,paused:!1,lineColor:"rgb(255 255 255 / 0.65)",accentColor:"rgb(0 180 216)",lineStyle:"solid",hover:.5,hoverEffect:"rings",grain:0,gradientColors:[],gradientDiffusion:0,backgroundColor:"rgb(0 0 0)"},void 0,()=>{a.style.opacity="0.6"})})();})();
/*!
ReactDrops Component License 1.0

Copyright (c) 2026 ReactDrops

1. Scope and definitions

This license applies to ReactDrops software and associated documentation that
expressly carry this license or are distributed under a LICENSE file containing
it (the "Software"). "Licensor" means the copyright holder granting rights in
the Software, and only to the extent that holder has authority to grant them.
"You" means the individual or entity exercising these rights.

An "End Product" is a website, application, service, or other finished project
whose primary purpose is something other than providing reusable components,
source code, templates, or development assets to others.

2. Permitted uses

Subject to this license, Licensor grants You a worldwide, non-exclusive,
royalty-free license to use, copy, modify, and incorporate the Software into
unlimited personal, internal, and commercial End Products. You may charge for
End Products, subscriptions, development services, and work for clients.

You may distribute the Software as an integrated part of an End Product,
including in browser-delivered JavaScript. You may provide End Product source
code to a client, and share the Software with employees and contractors who
need it to develop or maintain End Products. Those recipients may use the
Software for those purposes subject to this license. This permission does not
authorize them to redistribute the Software as a reusable development asset.

3. Restricted redistribution

Unless You obtain separate written permission from Licensor, You may not sell,
sublicense, publish, share, or otherwise redistribute the Software, or a
substantial portion of it, whether unchanged or modified:

(a) as a standalone component, component library, UI kit, source-code bundle,
    registry, or other collection of reusable development assets;
(b) as part of a theme, template, starter project, or similar product offered
    to multiple recipients for reuse in their own projects; or
(c) through a builder or generation service that offers the Software as
    reusable blocks or source-code exports for others' projects.

These restrictions apply to paid and free redistribution. Renaming, restyling,
repackaging, translating, or modifying the Software does not remove them.
Building separate finished websites or applications for multiple clients is
permitted; offering a reusable template or kit containing the Software is not.

Public source-code hosting by Licensor is not permission to republish the
Software under another license. This license does not override any separate
rights granted directly by Licensor or applicable code-hosting terms.

4. Notices and ownership

Retain this license and applicable copyright and third-party notices in source
copies of the Software and permitted source distributions. No visible credit
or ReactDrops logo is required in an End Product's user interface.

Licensor retains ownership of its Software. You retain rights in Your own
contributions, subject to the license for any incorporated Software. No rights
to trademarks, trade names, or logos are granted by this license.

5. Third-party materials and separate grants

Dependencies, fonts, images, videos, and other third-party materials remain
subject to their respective licenses. Separately identified third-party code
is licensed under its stated terms, and these restrictions do not limit rights
granted by its copyright holders. Retain all required third-party notices.
Demo media are not licensed by this document; obtain Your own permission or
replace them with media You are entitled to use.

This license does not revoke rights granted under other valid licenses. It does
not assert ownership of third-party work or grant rights Licensor lacks.

6. Termination

The permissions granted here continue unless terminated for a material breach.
If You fail to cure a material breach within 30 days after receiving written
notice from Licensor, Your permissions terminate. On termination, cease uses
and distributions requiring this license. Rights under independently granted
licenses and rights that applicable law does not allow to be restricted remain
unaffected. Sections 3 through 7 survive termination.

7. Disclaimer

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO WARRANTIES OF MERCHANTABILITY, FITNESS
FOR A PARTICULAR PURPOSE, TITLE, AND NON-INFRINGEMENT. TO THE MAXIMUM EXTENT
PERMITTED BY APPLICABLE LAW, LICENSOR AND CONTRIBUTORS SHALL NOT BE LIABLE FOR
ANY CLAIM, DAMAGES, OR OTHER LIABILITY, WHETHER IN CONTRACT, TORT, OR OTHERWISE,
ARISING FROM, OUT OF, OR IN CONNECTION WITH THE SOFTWARE OR ITS USE.

This license does not limit rights or exceptions that applicable law makes
non-waivable. No other permissions are granted by implication.
*/
