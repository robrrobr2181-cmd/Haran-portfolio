import {lazy,Suspense,useEffect,useRef,useState} from 'react';
import {motion,useScroll} from 'framer-motion';
import gsap from 'gsap';import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {skills,projects,sections,profile,contact} from './data';
gsap.registerPlugin(ScrollTrigger);
import Photo from './Photo';
const Scene=lazy(()=>import('./Scene'));
const photos={pet:{file:'Agar plate with colonies.jpg',alt:'Microbial culture plate'},biochar:{file:'Biochar pile.jpg',alt:'Biochar'},mushroom:{file:'Gewone oesterzwam (Pleurotus ostreatus) 31-12-2020 (d.j.b.) 03.jpg',alt:'Oyster mushroom (Pleurotus ostreatus)'}};
const nav=['home','about','research','experience','projects','achievements','contact'];
const webgl=(()=>{try{return !!document.createElement('canvas').getContext('webgl2')}catch{return false}})();
const Resume=()=><a className="btn" href="/Haran_Williams_D_Resume.pdf" download>Download resume</a>;
const H=({children})=><motion.h2 initial={{clipPath:'inset(0 100% 0 0)'}} whileInView={{clipPath:'inset(0 0% 0 0)'}} viewport={{once:true}} transition={{duration:.8}}>{children}</motion.h2>;
const Icon=()=><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#2E8B57" strokeWidth="1.5" aria-hidden="true"><path d="M7 2c0 7 10 13 10 20M17 2c0 7-10 13-10 20M8 5h8M9 9h6M9 15h6M8 19h8"/></svg>;
function Case({x}){return <><h3>{x.title}</h3><p style={{color:'#2E8B57'}}>{x.status}</p><p>{x.objective}</p></>}
function Near({kind,still}){const r=useRef(),[on,set]=useState(false);
 useEffect(()=>{const o=new IntersectionObserver(([e])=>set(e.isIntersecting),{rootMargin:'200px'});o.observe(r.current);return()=>o.disconnect()},[]);
 return <div ref={r} className="proj">{on&&webgl&&<Suspense fallback={null}><Scene kind={kind} still={still}/></Suspense>}</div>}
export default function App(){
 const progress=useRef(0);
 const [active,setActive]=useState('home'),[skill,setSkill]=useState('PCR and RT-PCR');
 const [still]=useState(()=>matchMedia('(prefers-reduced-motion: reduce)').matches);
 const {scrollYProgress}=useScroll();
 useEffect(()=>{
  const update=()=>{const e=[...document.querySelectorAll('[data-stage]')],c=e.map(x=>x.offsetTop+x.offsetHeight/2),n=e.map(x=>+x.dataset.stage),m=scrollY+innerHeight/2;
   let i=0;while(i<c.length-2&&m>c[i+1])i++;return n[i]+(n[i+1]-n[i])*Math.min(1,Math.max(0,(m-c[i])/(c[i+1]-c[i])))};
  const st=ScrollTrigger.create({start:0,end:'max',onUpdate:()=>gsap.to(progress,{current:update(),duration:.6,overwrite:true})});
  const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&setActive(e.target.dataset.nav)),{rootMargin:'-45% 0px -54% 0px'});
  document.querySelectorAll('[data-nav]').forEach(e=>io.observe(e));
  return()=>{st.kill();io.disconnect();}},[still]);
 return <>
  <motion.div className="fixed top-0 left-0 h-[3px] w-full origin-left z-50 bg-[#2E8B57]" style={{scaleX:scrollYProgress}}/>
  <nav className="fixed top-0 inset-x-0 z-40 flex gap-5 overflow-x-auto px-6 py-4 text-sm bg-white/90 md:w-[54%]">
   {nav.map(n=><a key={n} href={'#'+n} className="relative capitalize pb-1">{n}{active===n&&<motion.span layoutId="nav" className="absolute left-0 right-0 bottom-0 h-0.5 bg-[#2E8B57]"/>}</a>)}</nav>
  <div className="pane">{webgl&&<Suspense fallback={null}><Scene progress={progress} still={still}/></Suspense>}</div>
  <main className="relative">
   <section id="home" data-nav="home" data-stage="0" className="scene"><h1>Haran Williams D</h1><p className="text-xl mt-4">Biotechnology student, exploring life through science</p>
    <p className="muted">The story of biotechnology starts with DNA. Drag the model to turn it, then scroll.</p><div><a className="btn" href="#cell">Explore my world</a><Resume/></div><div className="facts"><div><b>8.07</b>CGPA out of 10</div><div><b>2</b>internships</div><div><b>2028</b>expected graduation</div></div></section>
   <section id="cell" data-nav="home" data-stage="1" className="scene"><H>Inside the cell</H><p>DNA works inside cells. These are the laboratory methods I use to study it and what it makes.</p><div>{Object.keys(skills).map(s=><button key={s} className="chip" aria-pressed={s===skill} onClick={()=>setSkill(s)}>{s}</button>)}</div><p className="mt-4">{skills[skill]}</p><Photo file="Pipette gallery.jpg" alt="Laboratory pipettes"/></section>
   <section id="research" data-nav="research" data-stage="2" className="scene"><H>Microbes at work</H><p>Microbes and their enzymes can make useful products and break down materials.</p><p>{profile[1][1]}</p><Photo file="Agar plate with colonies.jpg" alt="Microbial colonies on an agar plate"/></section>
   <section id="growth" data-nav="research" data-stage="3" className="scene"><H>From lab to soil</H><p>Biotechnology also reaches plants and soil, where waste can become a resource.</p></section>
   <section id="about" data-nav="about" data-stage="3" className="panel"><div className="grid xl:grid-cols-[14rem_1fr] gap-8">
     <img src="/haran.png" alt="Haran Williams D" className="w-full max-w-xs border-b-4 border-[#2E8B57]"/>
     <div><H>About me</H><p className="text-xl">I am a B.Tech Biotechnology student with interests in molecular biology, microbiology, protein analysis and sustainable biotechnology.</p>
     <p className="muted">Internships in molecular biology and clinical laboratories have given me practical exposure, and my projects connect that learning to waste and soil problems. I am keen to keep learning through research.</p></div></div>
     <div className="mt-12">{profile.map(([t,d])=><div key={t} className="row"><h3><Icon/>{t}</h3><p>{d}</p></div>)}</div></section>
   {Object.entries(sections).map(([id,s],k)=><div key={id}>
     {k===1&&<section id="projects" data-nav="projects" data-stage="3.5" className="panel"><H>Project case studies</H>
       <p className="muted">Photographs are reference images of each subject, not from my own work.</p>
       {projects.map(x=><article key={x.id} className="case"><Case x={x}/>
        <div className="duo"><Photo {...photos[x.id]}/><Near kind={x.id} still={still}/></div>
        <p><b>Scientific background.</b> {x.background}</p><p><b>{x.id==='biochar'?'Work performed':'Current and planned work'}</b></p><ul className="list-disc pl-5">{x.work.map(w=><li key={w}>{w}</li>)}</ul></article>)}</section>}
     <section id={id} data-nav={id} data-stage={k?4:3} className="panel"><H>{s.title}</H>{id==='experience'&&<><Photo file="Lab bench.jpg" alt="A biochemistry laboratory bench"/><div className="h-8"/></>}{s.items.map(([t,m,d])=><div key={t} className="row"><div><h3>{t}</h3><p className="muted">{m}</p></div><p>{d}</p></div>)}</section></div>)}
   <section id="contact" data-nav="contact" data-stage="4" className="panel">
    <H>Let's Explore the Future of Biotechnology Together.</H>
    <p>Haran Williams D<br/>{contact.location}<br/><a href={'mailto:'+contact.email}>{contact.email}</a><br/><a href="tel:+917550180959">{contact.phone}</a></p>
    <a className="btn" href={'mailto:'+contact.email}>Email me</a><a className="btn" href={contact.linkedin} target="_blank" rel="noreferrer">Connect on LinkedIn</a><Resume/>
    <footer className="muted mt-20">Exploring Life. Understanding Science. Building a Sustainable Future.</footer></section>
  </main></>;
}
