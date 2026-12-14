import React, { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import './Experience.css'

const experiences = [
  { id:'limbani', no:'01', company:'Limbani Software', role:'Frontend Developer Intern', dates:['Sep 2025','to Present'], tech:['React.js','HTML','CSS','JavaScript'], summary:'Building responsive, user-friendly web interfaces and turning UI/UX designs into working frontend components.', bullets:['Developing responsive interfaces with React.js, HTML, CSS and JavaScript','Converting UI/UX designs into reusable, maintainable components','Integrating the frontend with backend APIs for dynamic data','Improving performance, fixing UI bugs and ensuring cross-browser compatibility','Collaborating with backend developers and designers to deliver complete features'] },
  { id:'rishabh', no:'02', company:'Rishabh Software', role:'Full Stack Developer Intern', dates:['Jan 2025','to Present'], tech:['React.js','ASP.NET Core','Entity Framework','MS SQL'], summary:'Learned software engineering fundamentals and built a complete role-based Guest House Booking System.', bullets:['Learned database, programming, software engineering and cloud fundamentals','Built a role-based Guest House Booking System with React.js, ASP.NET Core Web API and Entity Framework','Implemented booking approval logic, email notifications and audit logging','Added secure login with password reset and role-based access control'] },
]

type Experience = typeof experiences[number]

function Ticket({ experience, selected, torn, reducedMotion, onTear }: { experience: Experience; selected: boolean; torn: boolean; reducedMotion: boolean; onTear: () => void }) {
  const [hover, setHover] = useState(false)
  const initialTilt = experience.no === '01' ? -1.2 : 0.8
  return <motion.article className={`ticket${selected ? ' is-selected' : ''}${torn ? ' is-torn' : ''}`} initial={false} animate={{ rotate: reducedMotion ? 0 : hover && !torn ? 0 : initialTilt, y: hover && !torn ? -2 : 0 }} transition={{ type:'spring', stiffness:280, damping:22 }} onHoverStart={()=>setHover(true)} onHoverEnd={()=>setHover(false)}>
    <div className="ticket-paper"><button className="ticket-copy" type="button" aria-label={`Select ${experience.role} at ${experience.company}`} aria-pressed={selected} onClick={onTear}><span className="ticket-role">{experience.role}</span><strong className="ticket-company">{experience.company}</strong><span className="ticket-tech">{experience.tech.join(', ')}</span></button>
      <div className="ticket-perforation" aria-hidden="true" />
      <AnimatePresence initial={false}>
        {!torn && <motion.button key="stub" className="ticket-stub" type="button" aria-label={`Read details for ${experience.company}`} aria-pressed={selected} drag={!reducedMotion} dragConstraints={{ left:-85,right:85,top:-85,bottom:85 }} dragSnapToOrigin dragElastic={0.16} onDragStart={()=>setHover(true)} onDragEnd={(_,info)=>{if(Math.hypot(info.offset.x,info.offset.y)>60||Math.hypot(info.velocity.x,info.velocity.y)>500)onTear()}} onClick={onTear} initial={selected&&!reducedMotion?{opacity:0,scale:.9,rotate:-8}:false} animate={{opacity:1,scale:1,rotate:0,x:0,y:0}} exit={reducedMotion?{opacity:0,transition:{duration:.15}}:{opacity:0,scale:.94,rotate:24,x:58,y:132,transition:{type:'spring',stiffness:72,damping:15,mass:.85}}} transition={{type:'spring',stiffness:300,damping:24}} whileTap={reducedMotion?undefined:{scale:.98}}>
          <span>Ticket</span><span className="stub-date">{experience.dates[0]}<br/>{experience.dates[1]}</span><b>No. {experience.no}</b>
        </motion.button>}
      </AnimatePresence>
    </div>
  </motion.article>
}

const Experience: React.FC = () => {
  const [tornId,setTornId]=useState<string|null>(null)
  const [started,setStarted]=useState(false)
  const interactedRef=useRef(false)
  const columnRef=useRef<HTMLDivElement>(null)
  const reducedMotion=useReducedMotion()??false
  const selected=experiences.find(item=>item.id===tornId)??experiences[0]
  useEffect(()=>{const node=columnRef.current;if(!node)return;const observer=new IntersectionObserver(([entry])=>{if(entry.isIntersecting){setStarted(true);observer.disconnect()}},{threshold:.2});observer.observe(node);return()=>observer.disconnect()},[])
  useEffect(()=>{if(!started||reducedMotion)return;const timer=window.setTimeout(()=>{if(!interactedRef.current)setTornId(current=>current??experiences[0].id)},600);return()=>window.clearTimeout(timer)},[started,reducedMotion])
  const tear=(id:string)=>{interactedRef.current=true;setTornId(id)}
  return <section id="experience" className="experience-section" aria-labelledby="experience-heading">
    <div className="experience-layout">
      <div className="experience-left"><header className="experience-header"><p className="experience-eyebrow">My Journey</p><h2 id="experience-heading" className="experience-heading">Work <em>Experience</em></h2><p className="experience-subtitle">Tear off a stub, or just tap it, to read what I did there.</p></header>
        <div className="experience-detail-slot"><AnimatePresence initial={false}><motion.article key={selected.id} className="experience-detail" aria-live="polite" initial={{opacity:0,y:reducedMotion?0:12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:reducedMotion?0:-12}} transition={{duration:reducedMotion?.15:.3}}><p className="detail-caption">{selected.company} · {selected.dates.join(' ')}</p><p className="detail-summary">{selected.summary}</p><ul className="detail-bullets">{selected.bullets.map((bullet,index)=><motion.li key={bullet} initial={{opacity:0,y:reducedMotion?0:8}} animate={{opacity:1,y:0}} transition={{duration:reducedMotion?.15:.25,delay:reducedMotion?0:index*.06}}>{bullet}</motion.li>)}</ul><ul className="experience-tags" aria-label="Technologies">{selected.tech.map(tech=><li key={tech}>{tech}</li>)}</ul></motion.article></AnimatePresence></div>
      </div>
      <div className="experience-right" ref={columnRef}><ol className="experience-tickets" aria-label="Work experience tickets">{experiences.map(experience=><li key={experience.id}><Ticket experience={experience} selected={experience.id===selected.id} torn={experience.id===tornId} reducedMotion={reducedMotion} onTear={()=>tear(experience.id)}/></li>)}</ol></div>
    </div>
  </section>
}

export default Experience
