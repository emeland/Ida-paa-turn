import {T,renderer,canvas,env,VW,fit,camera,goldMat,star3,ball,box,M,mat,bake} from '../src/core.js';
import {WHO,POSE} from '../src/person.js';
window.__art=(kind,w,h,o={})=>{const s=new T.Scene();s.environment=env;s.environmentIntensity=1;s.add(new T.HemisphereLight(0xf1ecff,0xe0a8e8,1.25));const d=new T.DirectionalLight(0xfff0d6,2.7);d.position.set(-2.5,5,6);d.castShadow=true;d.shadow.mapSize.set(2048,2048);const c=d.shadow.camera;c.left=c.bottom=-3;c.right=c.top=3;d.shadow.normalBias=.02;d.shadow.radius=4;s.add(d);const r=new T.DirectionalLight(0xff9ae0,1.6);r.position.set(4,2,-3);s.add(r);
 const p=WHO.idaGym();p.face(o.eyes||'open',o.mouth||'open');p.set({...POSE[o.pose||'star'],...(o.p||{})},1);p.root.rotation.set(0,o.ry||0,o.rz||0);s.add(p.root);
 if(o.star){const t=star3(o.star,s);t.position.set(o.sx||0,o.sy||0,o.sz??-.9);t.rotation.z=o.sr||0;t.castShadow=false}
 VW.w=w;VW.h=h;renderer.setPixelRatio(1);renderer.setSize(w,h,false);renderer.setClearColor(0,0);const cam=camera(o.fov||26,o.fov||26);cam.position.set(o.x||0,(o.y||.9)+(o.up||0),o.d||5);cam.lookAt(o.x||0,o.y||.9,0);renderer.shadowMap.needsUpdate=true;renderer.render(s,cam);return canvas.toDataURL('image/png')};
