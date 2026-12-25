import {Canvas,useFrame} from '@react-three/fiber';
import {useMemo,useRef} from 'react';
import * as THREE from 'three';
const G='#2E8B57',D='#123D2A',L='#7FBF96',W='#FFFFFF';
const rnd=i=>{const x=Math.sin(i*127.1+11.7)*43758.5453;return x-Math.floor(x)};
const cl=THREE.MathUtils.clamp,V=(x,y,z)=>new THREE.Vector3(x,y,z);
const M=({c=G,...p})=><meshPhysicalMaterial color={c} roughness={.45} clearcoat={.5} {...p}/>;
const Ball=({r=.1,c,p,s,o})=><mesh position={p} scale={s}><sphereGeometry args={[r,32,24]}/><M c={c} {...(o?{transparent:true,opacity:o,depthWrite:false}:{})}/></mesh>;
const Tube=({pts,r=.05,c})=>{const k=useMemo(()=>new THREE.CatmullRomCurve3(pts.map(a=>V(...a))),[]);return <mesh><tubeGeometry args={[k,80,r,12]}/><M c={c}/></mesh>};
const DNA=()=><>{[0,Math.PI].map(o=><Tube key={o} c={o?D:G} r={.11} pts={Array.from({length:50},(_,i)=>{const t=i*.26+o;return[Math.cos(t),i*.11-2.7,Math.sin(t)]})}/>)}
 {Array.from({length:24},(_,i)=>{const t=i*.52,y=i*.22-2.55;return <Tube key={i} c={L} r={.045} pts={[[Math.cos(t),y,Math.sin(t)],[-Math.cos(t),y,-Math.sin(t)]]}/>})}</>;
const Cell=()=><><Ball r={2.3} c={L} o={.22}/><Ball r={.8} c={D} p={[-.3,.2,0]}/>
 {Array.from({length:7},(_,i)=><mesh key={i} position={[Math.cos(i*.9)*1.5,Math.sin(i*2.1)*1.2,Math.sin(i*.9)*1.3]} rotation={[i,i*2,i]}><capsuleGeometry args={[.17,.4,8,16]}/><M/></mesh>)}
 {Array.from({length:50},(_,i)=><Ball key={'r'+i} r={.05} c={D} p={[(rnd(i)-.5)*2.8,(rnd(i+9)-.5)*2.8,(rnd(i+5)-.5)*2.2]}/>)}</>;
const Microbes=()=><>{Array.from({length:8},(_,i)=><group key={i} position={[Math.cos(i*2.4)*(.6+i*.22),(rnd(i+3)-.5)*3.6,Math.sin(i*2.4)*1.4]} rotation={[rnd(i)*3,0,rnd(i+2)*3]}>
 <mesh><capsuleGeometry args={[.3,.8,12,24]}/><M c={[G,D,L][i%3]} roughness={.7}/></mesh>
 <Tube r={.025} c={D} pts={[0,1,2,3,4,5].map(j=>[Math.sin(j*1.6)*.18,-.65-j*.2,0])}/></group>)}</>;
// leaf: a curved, pointed shape
function Leaf({p,r,s=1,c=G}){const geo=useMemo(()=>{const h=new THREE.Shape();h.moveTo(0,0);h.quadraticCurveTo(.55,.35,0,1.3);h.quadraticCurveTo(-.55,.35,0,0);
 const g=new THREE.ShapeGeometry(h,24),a=g.attributes.position;for(let i=0;i<a.count;i++)a.setZ(i,a.getY(i)**2*.18-Math.abs(a.getX(i))*.3);g.computeVertexNormals();return g},[]);
 return <group position={p} rotation={r} scale={s}><mesh geometry={geo}><M c={c} side={THREE.DoubleSide}/></mesh><Tube r={.012} c={D} pts={[[0,0,0],[0,.6,.07],[0,1.2,.25]]}/></group>}
const Soil=({y=-2})=><><mesh position={[0,y,0]}><cylinderGeometry args={[1.8,1.4,.7,48]}/><M c={D} roughness={1}/></mesh>
 {Array.from({length:60},(_,i)=>{const a=i*2.4,r=1.7*Math.sqrt(i/60);return <Ball key={i} r={.07+rnd(i)*.08} c={i%3?D:G} p={[Math.cos(a)*r,y+.35,Math.sin(a)*r]}/>})}</>;
const Plant=()=><><Soil/><Tube r={.09} pts={[[0,-1.8,0],[.15,-.6,0],[-.1,.6,0],[.05,1.7,0]]}/>
 {Array.from({length:8},(_,i)=><Leaf key={i} p={[0,-1.2+i*.38,0]} r={[.9,i*2.4,0]} s={1.3-i*.08} c={i%2?L:G}/>)}
 {[0,1,2,3,4,5].map(i=><Tube key={i} r={.025} c={L} pts={[[0,-1.8,0],[Math.cos(i)*.8,-2.4,Math.sin(i)*.8],[Math.cos(i)*1.2,-3,Math.sin(i)*1.2]]}/>)}</>;
const Tree=()=><><Soil/><Tube r={.22} c={D} pts={[[0,-1.8,0],[.1,-.8,0],[0,.4,0]]}/>
 {Array.from({length:6},(_,i)=><Tube key={i} r={.07} c={D} pts={[[0,-.7+i*.15,0],[Math.cos(i*2.4)*.7,.3+i*.2,Math.sin(i*2.4)*.7],[Math.cos(i*2.4)*1.2,.9+i*.2,Math.sin(i*2.4)*1.2]]}/>)}
 {Array.from({length:150},(_,i)=>{const a=i*2.4,y=1-2*(i+.5)/150,q=Math.sqrt(1-y*y);return <Leaf key={i} p={[Math.cos(a)*q*1.7,1.3+y*1.1,Math.sin(a)*q*1.7]} r={[rnd(i)*2,a,rnd(i+1)*2]} s={.38} c={[G,L,D][i%3]}/>})}</>;
const Pet=()=><><mesh><latheGeometry args={[[[0,-2],[.8,-1.9],[.8,-.9],[.72,-.7],[.8,-.5],[.8,.7],[.3,1.3],[.3,1.8]].map(a=>new THREE.Vector2(...a)),48]}/><M c={L} transparent opacity={.4} side={THREE.DoubleSide}/></mesh>
 <mesh position={[0,1.9,0]}><cylinderGeometry args={[.34,.34,.25,32]}/><M c={D}/></mesh>
 {Array.from({length:9},(_,i)=><mesh key={i} position={[Math.cos(i*2.4)*1.3,i*.4-1.7,Math.sin(i*2.4)*1.3]} rotation={[i,i,0]}><torusKnotGeometry args={[.17,.07,64,12]}/><M/></mesh>)}</>;
const Biochar=()=><><Soil y={-1.4}/>{Array.from({length:22},(_,i)=><mesh key={i} position={[(rnd(i)-.5)*2.4,-.8+rnd(i+4)*.4,(rnd(i+8)-.5)*2]} rotation={[rnd(i)*3,rnd(i+1)*3,1.5]}><cylinderGeometry args={[.14,.14,.55,16]}/><M c="#080B09" roughness={.9}/></mesh>)}
 <Tube r={.05} pts={[[0,-1,0],[.1,.2,0],[0,1.2,0]]}/>{[0,1,2,3].map(i=><Leaf key={i} p={[0,.3+i*.3,0]} r={[1,i*2,0]} s={.9}/>)}</>;
const Mushrooms=()=><><Soil y={-1.9}/>{[[0,.6,0,1.3],[-1,-.2,.5,.9],[1.1,0,-.3,1],[.5,-.7,.9,.65]].map(([x,y,z,s],i)=><group key={i}>
 <Tube r={.17*s} c={L} pts={[[0,-1.6,0],[x*.5,y-.7,z*.5],[x,y,z]]}/>
 <group position={[x,y,z]} rotation={[.25,i,-x*.3]} scale={s}><mesh scale={[1.1,.5,1]}><sphereGeometry args={[1,48,24,0,6.283,0,1.6]}/><M c={G} side={THREE.DoubleSide}/></mesh>
  {Array.from({length:26},(_,j)=>{const a=j*.2417;return <Tube key={j} r={.012} c={L} pts={[[0,-.15,0],[Math.cos(a)*1.05,0,Math.sin(a)*.95]]}/>})}</group></group>)}</>;
const story=[DNA,Cell,Microbes,Plant,Tree],solo={pet:Pet,biochar:Biochar,mushroom:Mushrooms};
function Model({kind,progress,drag,still}){
 const root=useRef(),parts=useRef([]);
 useFrame(({clock},dt)=>{const t=still?0:clock.elapsedTime,d=drag.current,v=progress?.current??0;
  if(!d.on){d.y+=d.vy;d.vy*=.93;if(!still)d.y+=dt*.15} // idle turn when resting
  root.current.rotation.set(d.x+Math.sin(t*.6)*.05,d.y+v*2.2,Math.sin(t*.4)*.04);
  root.current.position.y=Math.sin(t*1.2)*.12;root.current.scale.setScalar(1+Math.sin(t*1.7)*.015);
  parts.current.forEach((g,i)=>{if(!g)return;const w=cl((1-Math.abs(v-i))*1.6,0,1);g.visible=w>0;g.scale.setScalar(w)})});
 const S=solo[kind];
 return <group ref={root}>{S?<S/>:story.map((C,i)=><group key={i} ref={e=>parts.current[i]=e}><C/></group>)}</group>;
}
export default function Viewer({kind='story',progress,still}){
 const drag=useRef({x:.1,y:0,vy:0,on:false,px:0,py:0});
 const down=e=>{const d=drag.current;d.on=true;d.px=e.clientX;d.py=e.clientY;d.vy=0;e.currentTarget.setPointerCapture(e.pointerId)};
 const move=e=>{const d=drag.current;if(!d.on)return;d.vy=(e.clientX-d.px)*.008;d.y+=d.vy;d.x=cl(d.x+(e.clientY-d.py)*.006,-1.2,1.2);d.px=e.clientX;d.py=e.clientY};
 const up=()=>{drag.current.on=false};
 return <div className={'model '+kind} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} role="img" aria-label={kind+' 3D model, drag to rotate'}>
  <Canvas dpr={[1,1.5]} camera={{position:[0,0,9],fov:45}} resize={{scroll:false}}>
   <hemisphereLight args={[W,D,1.6]}/><directionalLight position={[4,6,5]} intensity={2}/>
   <Model kind={kind} progress={progress} drag={drag} still={still}/></Canvas></div>;
}
