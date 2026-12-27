import{$ as e,F as t,I as n,L as l,P as i,d,dt as o,g,h,r,rt as u,ut as a,y}from"./graphics-B3EUnc3O.js";var p=`x y z nx ny nz f_dc_0 f_dc_1 f_dc_2 opacity scale_0 scale_1 scale_2 rot_0 rot_1 rot_2 rot_3`.split(` `),m=13,c=new Map;function s(s,_){let v=c.get(s);v||(v={data:function(l){let d=new TextDecoder().decode(l.slice(0,4096)).split(`end_header
`)[0],g=Number(d.match(/element vertex (\d+)\n/)?.[1]),h=d.length+11;if(!d.startsWith(`ply
format binary_little_endian 1.0
`)||!d.includes(p.map(e=>`property float `+e+`
`).join(``))||!g||g>5e5||l.byteLength!==h+68*g)throw Error(`Expected binary Gaussian PLY with 17 float fields`);let u=new DataView(l),a=new Float32Array(g*m),y=new r,c=new o,s=new e,_=new o,v=new n,f=new t,b=new t;for(let e=0;e<g;e++){let t=p.map((t,n)=>u.getFloat32(h+e*68+n*4,!0));if(!t.every(Number.isFinite))throw Error(`Nonfinite Gaussian `+e);if(y.expandByPoint(c.fromArray(t)),s.set(t[14],t[15],t[16],t[13]),Math.abs(s.length()-1)>.01||t.slice(10,13).some(e=>Math.abs(e)>24))throw Error(`Check Gaussian rotation and scale`);_.set(Math.exp(t[10]),Math.exp(t[11]),Math.exp(t[12])),f.setFromMatrix4(v.makeRotationFromQuaternion(s.normalize()).scale(_)),f.multiply(b.copy(f).transpose());let[n,l,d,,o,g,,,r]=f.elements,x=t.slice(6,9).map(e=>i.clamp(.5+.2820947918*e,0,1));a.set([t[0],t[1],t[2],n,l,d,o,g,r,...x,1/(1+Math.exp(-t[9]))],e*m)}return{count:g,out:a,box:y}}(_),refs:0},c.set(s,v)),v.refs++;let{out:f,count:b,box:x}=v.data,S=new g(new Float32Array(f.length),m),C=new h;C.instanceCount=b,C.setAttribute(`position`,new d([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),C.setIndex([0,1,2,0,2,3]);for(let[e,t,n]of[[`center3`,3,0],[`covA`,3,3],[`covB`,3,6],[`rgba`,4,9]])C.setAttribute(e,new y(S,t,n));let w=new u({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{resolution:{value:new a}},vertexShader:`
 attribute vec3 center3,covA,covB;
 attribute vec4 rgba;
 uniform vec2 resolution;
 varying vec2 uvSigma;
 varying vec4 tint;
 void main(){
 vec4 p=modelViewMatrix*vec4(center3,1.);
 if(p.z>=-0.05){gl_Position=vec4(2.,2.,2.,1.);return;}
 mat3 C=mat3(covA,vec3(covA.y,covB.xy),vec3(covA.z,covB.yz));
 // Project covariance with the local perspective Jacobian.
 mat3 R=transpose(mat3(modelViewMatrix));
 float focal=projectionMatrix[1][1]*resolution.y*.5;
 vec3 x=R*vec3(1.,0.,-p.x/p.z)*(-focal/p.z);
 vec3 y=R*vec3(0.,1.,-p.y/p.z)*(-focal/p.z);
 float a=dot(x,C*x)+.22,b=dot(x,C*y),d=dot(y,C*y)+.22;
 // Cholesky factor maps a unit Gaussian to the screen ellipse.
 float u=sqrt(a),v=b/u;
 uvSigma=position.xy*3.;
 vec2 delta=mat2(u,v,0.,sqrt(max(.01,d-v*v)))*uvSigma;
 gl_Position=projectionMatrix*p;
 gl_Position.xy+=delta*2./resolution*gl_Position.w;
 tint=rgba;
 }`,fragmentShader:`
 varying vec2 uvSigma;
 varying vec4 tint;
 void main(){
 float r=dot(uvSigma,uvSigma);
 if(r>9.)discard;
 gl_FragColor=vec4(tint.rgb,tint.a*exp(-.5*r));
 }`}),T=new l(C,w);T.frustumCulled=!1;let E=new Uint32Array(32768),D=new Uint16Array(b),O=new n,k=``;return{mesh:T,sort:function(e,t,n){e.getDrawingBufferSize(w.uniforms.resolution.value);let l=O.multiplyMatrices(n.matrixWorldInverse,T.matrixWorld).elements,d=[l[2],l[6],l[10]].join(`/`);if(k===d)return;k=d,E.fill(0);for(let e=0;e<b;e++){let t=e*m,n=i.clamp(Math.floor(16384+1024*(l[2]*f[t]+l[6]*f[t+1]+l[10]*f[t+2])),0,32767);D[e]=n,E[n]++}let o=0;for(let e=0;e<E.length;e++){let t=E[e];E[e]=o,o+=t}for(let e=0;e<b;e++){let t=E[D[e]]++*m;for(let n=0;n<m;n++)S.array[t+n]=f[e*m+n]}S.needsUpdate=!0},count:b,box:x,release(){--v.refs||c.delete(s)}}}export{s as acquire};