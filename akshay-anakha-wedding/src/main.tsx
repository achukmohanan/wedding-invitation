import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowDown, CalendarDays, ChevronDown, MapPin, Menu, Music2, Pause, Share2, X } from 'lucide-react'
import { calendar, events, findMedia, maps, media, weddingStart } from './wedding'
import Journey, { Car } from './Journey'
import './style.css'

const garden = '/media/garden.webp'
const photos = media.filter(path => /\/photo-[\w-]+\.(avif|webp|jpe?g|png)$/i.test(path))
const galleryPhotos = photos.slice(1)
const films = media.filter(path => /\/film-[\w-]+\.(mp4|webm)$/i.test(path))
const hero = findMedia('hero') || photos[0] || garden
const closingPhoto = findMedia('photo-02') || photos.at(-1) || garden
const galleryDescriptions: Record<string, string> = {
  'photo-01': 'Akshay and Anakha holding hands in their wedding outfits',
  'photo-02': 'Anakha looking up at Akshay in a close-up portrait',
  'photo-03': 'Akshay and Anakha smiling in a black-and-white portrait',
  'photo-04': 'Akshay and Anakha together in burgundy outfits',
  'photo-05': 'Akshay and Anakha’s rings',
}
const card = findMedia('invitation')
const music = findMedia('music')

function Ornament() {
  return <div className="ornament" aria-hidden="true"><span/><svg viewBox="0 0 60 25" fill="none"><path d="M2 17c12 0 21-6 28-11 8 7 16 11 28 11M9 16c-4-2-3-7-3-7 7 0 9 3 9 6m6-3c-6-3-4-8-4-8 6 0 9 3 10 4m24 8c4-2 3-7 3-7-7 0-9 3-9 6m-6-3c6-3 4-8 4-8-6 0-9 3-10 4M23 17l7 6 7-6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/></svg><span/></div>
}

function Countdown() {
  const [now, setNow] = useState(Date.now)
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(timer)
  }, [])
  const seconds = Math.max(0, Math.floor((weddingStart - now) / 1000))
  const values = [Math.floor(seconds / 86400), Math.floor(seconds / 3600) % 24, Math.floor(seconds / 60) % 60, seconds % 60]
  return <section className="countdown" aria-labelledby="countdown-title">
    <Ornament/><p className="eyebrow">Save the date</p>
    <h2 id="countdown-title">Counting down to <em>forever</em></h2>
    {seconds > 0 ? <div className="clock" role="timer" aria-label="Time until the ceremony">{values.map((value, index) => <div key={index}><strong>{String(value).padStart(2, '0')}</strong><span>{['Days', 'Hours', 'Minutes', 'Seconds'][index]}</span></div>)}</div> : <p>With love, Akshay &amp; Anakha</p>}
    {/* <button className="button outline" onClick={calendar}><CalendarDays size={17}/> Add to calendar</button> */}
  </section>
}

function App() {
  const [menu, setMenu] = useState(false)
  const [status, setStatus] = useState('')
  const [playing, setPlaying] = useState(false)
  const [active, setActive] = useState<{src:string;alt:string} | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const audio = useRef<HTMLAudioElement>(null)
  useEffect(() => { if(active && !dialog.current?.open) dialog.current?.showModal() }, [active])
  async function share() {
    const url = new URL(location.pathname, location.origin).href
    try {
      if (navigator.share) {
        await navigator.share({title:'Akshay & Anakha’s wedding', text:'Join us on 6 December 2026!', url})
        return
      }
    } catch (error) {
      if (error instanceof Error && error.name === 'AbortError') return
    }
    try {
      await navigator.clipboard.writeText(url)
      setStatus('Invitation link copied')
    } catch {
      setStatus('Copy this invitation link')
      window.prompt('Copy this invitation link', url)
    }
  }
  async function toggleMusic() {
    if (!audio.current) return
    if (audio.current.paused) {
      try { await audio.current.play() } catch { setStatus('Music could not be played') }
    } else audio.current.pause()
  }
  function photo(src:string, alt:string, className='') {
    return <button key={src} className={'photo '+className} onClick={()=>setActive({src,alt})} aria-label={'Enlarge ' + alt}><img src={src} alt={alt} loading="lazy" decoding="async"/></button>
  }
  return <>
    <a className="skip" href="#announcement">Skip to the invitation</a>
    <header className={hero === garden ? "hero" : "hero portrait-hero"} id="top">
      <img className="hero-media" src={hero} alt="" fetchPriority="high"/>
      <div className="petals" aria-hidden="true"><i/><i/><i/></div>
      <div className="hero-shade"/>
      <nav className="nav" aria-label="Main navigation">
        <a className="monogram" href="#top" aria-label="Akshay and Anakha, home">A <i>&amp;</i> A</a>
        <button className="nav-toggle" aria-expanded={menu} aria-controls="nav-links" aria-label={menu?'Close menu':'Open menu'} onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button>
        <div className={'nav-links '+(menu?'open':'')} id="nav-links">
          <a href="#announcement" onClick={()=>setMenu(false)}>The Couple</a>
          <a href="#gallery" onClick={()=>setMenu(false)}>{galleryPhotos.length || films.length ? 'Gallery' : 'Moments'}</a>
          <a href="#invitation" onClick={()=>setMenu(false)}>The Invitation</a>
          <button onClick={share} className="nav-share"><Share2 size={15}/> Share Invite</button>
        </div>
      </nav>
      <div className="hero-content">
        <p className="eyebrow"><span/> The wedding of</p>
        <h1>Akshay <em>&amp;</em><br/>Anakha</h1>
        <div className="hero-date"><span/> 06 December 2026 <span/></div>
        <p className="hero-note">Together with our families, we invite you<br className="desktop-break"/> to celebrate our wedding.</p>
        <a className="button gold" href="#invitation">View invitation <ChevronDown size={16}/></a>
      </div>
      <a href="#announcement" className="scroll-cue"><span>Scroll to explore</span><ArrowDown size={16}/></a>
    </header>
    <main>
      <section id="announcement" className="announcement paper">
        <div className="announcement-copy reveal">
          <Ornament/><p className="eyebrow">Together with our families</p>
          <h2>Two hearts,<br/><em>one beginning.</em></h2>
          <p>We, Sri. Lovejoy P.R. and Smt. Ganga Lovejoy, cordially invite you and your family to grace the wedding ceremony of our beloved son, Akshay, with Anakha, daughter of Sri. C. P. Suresh and Smt. Sudha Suresh.</p>
        </div>
        <div className="announcement-art reveal">{photos[0] ? photo(photos[0], 'Akshay and Anakha together') : <div className="seal"><Ornament/><span>A <em>&amp;</em> A</span><small>6 December 2026</small><Ornament/></div>}</div>
      </section>
      <Countdown/>
      <section id="gallery" className="gallery paper">
        <div className="section-title reveal"><Ornament/><p className="eyebrow">{galleryPhotos.length || films.length ? 'The gallery' : 'The wedding day'}</p><h2>{galleryPhotos.length || films.length ? <>Moments to <em>keep</em></> : <>The road to <em>forever</em></>}</h2></div>
        <div className="gallery-grid">{galleryPhotos.map((src, index) => {
          const name = src.split('/').pop()?.split('.')[0] ?? ''
          const wide = name === 'photo-02' || name === 'photo-05'
          return photo(src, galleryDescriptions[name] ?? 'Wedding portrait ' + (index + 1), wide ? 'reveal wide-photo' : 'reveal')
        })}
          {films.map((src,i)=><video className="reveal" key={src} src={src} controls playsInline muted preload="none" poster={photos[i] || hero} aria-label={'Wedding film '+(i+1)}/>)}
        </div>
        {!galleryPhotos.length && !films.length && <figure className="garden-frame reveal"><img src={garden} alt="An ivory convertible with wedding flowers in a tropical garden" loading="lazy"/><figcaption>Varanad · 6 December 2026</figcaption></figure>}
      </section>
      <section id="invitation" className="invitation">
        <div className="section-title reveal"><Ornament/><p className="eyebrow">You’re invited</p><h2>The <em>celebration</em></h2><p>Join us for the ceremony and reception.</p></div>
        <div className="event-grid">
          {events.map((event,index)=><Event key={event.title} icon={index===0?<CalendarDays/>:<MapPin/>} event={event}/>)}
        </div>
        {card && <div className="original reveal"><h3>Original invitation</h3>{photo(card,'Original wedding invitation card')}</div>}
        <p className="travel-note">The groom’s party leaves at 9:30 AM.</p>
      </section>
      <section id="destination" className="closing">
        <img src={closingPhoto} alt="" loading="lazy"/>
        <div className="closing-shade"/>
        <div className="closing-copy arrival"><div className="arrived-car" aria-hidden="true"><Car/></div><Ornament/><h2>And so, <em>forever begins.</em></h2><p>Thank you for being part of our wedding. We can’t wait to celebrate with you.</p><span className="closing-signature">With love, Akshay &amp; Anakha</span><button className="button gold" onClick={share}><Share2 size={17}/> Share invitation</button></div>
      </section>
    </main>
    <footer><a href="#top" className="monogram">A <i>&amp;</i> A</a><span>6 December 2026</span><a href="#top">Back to top</a></footer>
    {music && <><audio ref={audio} src={music} preload="none" loop onPlay={()=>setPlaying(true)} onPause={()=>setPlaying(false)}/><button className="music" onClick={toggleMusic} aria-label={playing?'Pause music':'Play music'} aria-pressed={playing}>{playing?<Pause size={20}/>:<Music2 size={20}/>}</button></>}
    <p className={status?'toast':'sr-only'} role="status" onClick={()=>setStatus('')}>{status}{status && <button aria-label="Dismiss message"><X size={15}/></button>}</p>
    <dialog ref={dialog} onClose={()=>setActive(null)} onClick={(e)=>{if(e.target===e.currentTarget) dialog.current?.close()}} aria-label={active?.alt}><button className="close-dialog" aria-label="Close image" onClick={()=>dialog.current?.close()}><X/></button>{active && <img src={active.src} alt={active.alt}/>}</dialog>
    <Journey/>
  </>
}

function Event({icon,event}:{icon:ReactNode;event:typeof events[number]}) {
  return <article className="event reveal">
    <span className="event-icon" aria-hidden="true">{icon}</span>
    <h3>{event.title}</h3><p className="event-date">{event.date}</p><p>{event.time}</p>
    <hr/><p className="venue-name">{event.venue}</p><p>{event.area}</p>
    {event.note && <p className="event-note">{event.note}</p>}
    <a className="button outline" href={maps(event)} target="_blank" rel="noopener noreferrer"><MapPin size={16}/> Get directions</a>
  </article>
}
createRoot(document.getElementById('root')!).render(<App/>)
