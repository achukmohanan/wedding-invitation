import {useId, useLayoutEffect, useRef} from 'react'
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import {findMedia} from './wedding'

gsap.registerPlugin(ScrollTrigger)

export function Car() {
  const clipId = useId()
  const passengers = findMedia('photo-04')
  const reference = findMedia('car')
  if (reference) return <img src={reference} alt="" />
  return <svg viewBox="0 0 204 93" aria-hidden="true">
    <ellipse cx="112" cy="79" rx="80" ry="8" fill="#17261f" opacity=".18"/>
    <path d="M32 54h148l14 8-6 12H21l-4-9z" fill="#a68452"/>
    <path d="M18 65c0-14 11-20 37-21l15-8h42l15 8h37c17 0 31 10 31 21v4H18z" fill="#e8dcc5" stroke="#8b724e" strokeWidth="2"/>
    <path d="M59 41l-3-9q0-3 4-3h9l5 12zm39 0-3-9q0-3 4-3h8l5 12z" fill="#354641"/>
    {passengers && <>
      <defs>
        <clipPath id={clipId + '-anakha'}>
          <path d="M65 226C65 210 61 205 64 182L66 157C69 132 84 112 103 111C131 106 151 116 160 138C170 154 170 169 166 185L163 203C159 215 164 224 168 235L146 242L137 233L119 242L91 239L76 242Z"/>
        </clipPath>
        <clipPath id={clipId + '-akshay'}>
          <path d="M221 101C218 91 215 78 221 67C231 54 246 49 260 49C281 48 301 55 307 70C313 82 311 97 310 108C320 111 314 127 306 136C300 142 301 153 299 158L294 170L269 178L251 175C238 170 229 163 225 151C220 137 218 119 221 101Z"/>
        </clipPath>
      </defs>
      <image href={passengers} width="376" height="375" transform="translate(47 -14) scale(.235)" clipPath={'url(#' + clipId + '-anakha)'}/>
      <image href={passengers} width="376" height="375" transform="translate(37 -2) scale(.25)" clipPath={'url(#' + clipId + '-akshay)'}/>
    </>}
    <path d="M56 43q8-3 15-3h43l13 5H57z" fill="#354641"/>
    <path d="m116 41 11-22h6l-9 23" fill="none" stroke="#a68452" strokeWidth="3"/>
    <path d="M26 60h160M81 51h14" stroke="#a68452" strokeWidth="2" strokeLinecap="round"/>
    <path d="M22 48c5-14 17-19 33-12l9 9-20 8z" fill="#75866d"/>
    <g fill="#faf2dc"><circle cx="28" cy="42" r="5"/><circle cx="38" cy="37" r="6"/><circle cx="50" cy="42" r="7"/><circle cx="53" cy="34" r="4"/></g>
    {[53,161].map(x => <g key={x}><circle cx={x} cy="72" r="12" fill="#26302c"/><g className="wheel"><circle cx={x} cy="72" r="7" fill="#ad9168"/><path d={`M${x-5} 72h10m-5-5v10`} stroke="#f6e8cb" strokeWidth="1.5"/></g></g>)}
    <ellipse cx="186" cy="56" rx="6" ry="4" fill="#f9edc7"/>
  </svg>
}

export default function Journey() {
  const vehicle = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const motion = gsap.matchMedia()
    motion.add('(prefers-reduced-motion: no-preference)', () => {
      const car = vehicle.current
      if (!car) return
      const route = gsap.timeline({scrollTrigger:{
        trigger: '#announcement', start:'top bottom-=90', endTrigger:'#destination',
        end:'top 85%', scrub:true, invalidateOnRefresh:true,
      }})
      route.fromTo(car, {xPercent:115, autoAlpha:0}, {xPercent:0, autoAlpha:1, duration:.12})
        .to(car, {y:()=>-Math.min(115, innerHeight*.14), x:()=>-Math.min(30,innerWidth*.035), duration:.72, ease:'none'})
        .to(car, {xPercent:150, autoAlpha:0, duration:.16})
      route.to(car.querySelectorAll('.wheel'), {rotation:1260, transformOrigin:'center', ease:'none', duration:1}, 0)
      gsap.fromTo('.arrival', {opacity:0, y:18}, {opacity:1,y:0,scrollTrigger:{trigger:'#destination',start:'top 85%',toggleActions:'play none none reverse'}})
      gsap.utils.toArray<HTMLElement>('.reveal').forEach((element) => {
        gsap.fromTo(element,{y:24, opacity:.2}, {y:0, opacity:1,duration:.8,ease:'power2.out',scrollTrigger:{trigger:element,start:'top 90%',once:true}})
      })
      gsap.to('.hero-media',{yPercent:12,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}})
    })
    return () => motion.revert()
  }, [])
  return <div className="journey" ref={vehicle} aria-hidden="true"><i>♥</i><i>♥</i><i>♥</i><Car /></div>
}
