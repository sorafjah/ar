// ぱんだ・ひつじ・コーギー。モデルは sorafjah/threejs のモデル置き場のもの
import * as T from './lib/three.js';import {GLTFLoader} from './lib/GLTFLoader.js';import {clone} from './lib/SkeletonUtils.js';
const FILES={panda:['panda'],sheep:['sheep-moko','sheep-wataame','sheep-pyon','sheep-pokan','sheep-taisho'],corgi:['corgi']};
const HEAD=['head','ear0','ear1','knot','bead0','bead1','nose','mouth','cheek0','cheek1','arc0','arc1','openM','derp0','derp1','ribbon'];
const lib={},wait={},L=new GLTFLoader();
const file=n=>wait[n]??=L.loadAsync(new URL(`./glb/${n}.glb`,import.meta.url).href).then(f=>{lib[n]=f},e=>{delete wait[n];throw e});
export const load=kind=>Promise.all((FILES[kind]||[]).map(file));
export const ready=kind=>kind==='chick'||FILES[kind].every(n=>lib[n]);
// ひつじの頭まわりの部品を1つの軸にまとめる。子ひつじは首をみじかくする
function sheepHead(s,lamb){const get=n=>s.getObjectByName(n),head=get('head'),neck=get('neck');if(!head||!neck)return null;
 const p=neck.position.clone(),h=head.position.clone(),d=h.clone().sub(p),cut=lamb?new T.Vector3(0,-d.y*.55,-d.z*.72):new T.Vector3();
 const parent=head.parent,pivot=new T.Group(),off=new T.Group();pivot.position.copy(p);off.position.copy(p).negate().add(cut);pivot.add(off);parent.add(pivot);
 for(const n of HEAD){const o=get(n);if(o)off.add(o)}
 if(lamb){const w=new T.Group(),v=new T.Group();w.position.copy(p).addScaledVector(cut,.5);v.position.copy(p).negate();w.scale.set(1,.8,.6);w.add(v);parent.add(w);v.add(neck)}
 return pivot}
export function make(type,i,mom){const n=type==='sheep'?(mom?'sheep-taisho':FILES.sheep[i%4]):type,f=lib[n],s=clone(f.scene),g=new T.Group(),inner=new T.Group();
 s.traverse(x=>{if(x.isMesh){x.frustumCulled=false;x.castShadow=true}});
 const mixer=new T.AnimationMixer(s),acts={};f.animations.forEach(c=>acts[c.name]=mixer.clipAction(c));
 const head=type==='sheep'?sheepHead(s,!mom):s.getObjectByName(type==='panda'?'head':'Head');
 const first=type==='panda'?'Sit':'Stand';acts[first]?.play();mixer.update(0);s.updateMatrixWorld(true);
 const b=new T.Box3().setFromObject(s,true),h=(mom?1.25:.66)*(type==='corgi'?.88:1)*(mom?1:.92+((i*37)%10)/60);
 inner.add(s);inner.scale.setScalar(h/(b.max.y-b.min.y));g.add(inner);
 let cur=acts[first];const base=head?.quaternion.clone(),q=new T.Quaternion(),X=new T.Vector3(1,0,0);let up=0;
 return {g,type,hh:h/2,anim:{mixer,
  play(...names){const a=names.map(k=>acts[k]).find(Boolean);if(!a||a===cur)return;a.reset().play();if(cur)a.crossFadeFrom(cur,.25,false);cur=a},
  // 動きを進めてから、頭を上に向ける分を足す
  step(dt,look){if(head)head.quaternion.copy(base);mixer.update(dt);if(!head)return;base.copy(head.quaternion);up+=(look-up)*Math.min(1,dt*6);head.quaternion.premultiply(q.setFromAxisAngle(X,-up))}}}}
