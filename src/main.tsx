import { render, type ComponentChildren } from "preact";
import { useState } from "preact/hooks";
import { creator, videos, interests } from "./content";
import "./style.css";

const twitch = "https://www.twitch.tv/" + creator.twitch;
function Crown({className = ""}: {className?: string}) {
  return <svg class={className} viewBox="0 0 64 64" fill="none" aria-hidden="true"><path d="M8 21 23 32 32 10 41 32 56 21 49 47H15Z" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/><path d="M18 53H46M32 1v4M3 10l5 5M61 10l-5 5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>;
}
function Icon({name}: {name: string}) {
  return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    {name==="twitch" ? <><path d="M4 3h17v12l-5 5h-4l-3 3v-3H4z"/><path d="M11 7v6m5-6v6"/></> : name==="youtube" ? <><rect x="2" y="5" width="20" height="14" rx="4"/><path d="m10 9 5 3-5 3z" fill="currentColor"/></> : name==="compass" ? <><circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/></> : name==="dice" ? <><path d="m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10"/><path d="m8 5 4 2"/></> : name==="users" ? <><circle cx="9" cy="8" r="3"/><path d="M2 20v-3a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v3M17 5a3 3 0 0 1 0 6m1 2a5 5 0 0 1 4 5v2"/></> : <path d="M5 12h14m-6-6 6 6-6 6"/>}
  </svg>;
}
function LinkButton({href,children,kind="secondary"}:{href:string;children:ComponentChildren;kind?:string}) {
  return <a class={"button "+kind} href={href} target="_blank" rel="noopener noreferrer">{children}<Icon name="arrow"/></a>;
}
function App() {
  const [player,setPlayer]=useState(false);
  const [menu,setMenu]=useState(false);
  const [video,setVideo]=useState<string|null>(null);
  const parent=encodeURIComponent(window.location.hostname);
  return <>
    <a class="skip" href="#main">Skip to content</a>
    <header class="header"><div class="shell nav">
      <a href="#" class="brand" aria-label="KingCosmic home"><Crown/><span>KING<span class="gold">COSMIC</span><small>THE CREATOR HUB</small></span></a>
      <button class="menu-toggle" aria-expanded={menu} aria-controls="navigation" onClick={()=>setMenu(!menu)}>{menu?"Close":"Menu"}</button>
      <nav id="navigation" class={menu?"open":""} aria-label="Main navigation">{[["#stream","Streams"],["#videos","Videos"],["#games","Games"],["#about","About"]].map(([url,label])=><a key={url} href={url} onClick={()=>setMenu(false)}>{label}</a>)}</nav>
      <a class="nav-watch" href={twitch} target="_blank" rel="noopener noreferrer"><Icon name="twitch"/> Follow on Twitch</a>
    </div></header>
    <main id="main">
      <section class="hero"><div class="stars" aria-hidden="true"/><div class="shell hero-layout">
        <div class="hero-copy"><div class="eyebrow"><span class="spark"/> GAMING • STREAMS • ADVENTURES</div>
          <h1>BEYOND THE<br/><span>ORDINARY.</span></h1>
          <p class="hero-intro">I'm KingCosmic. Welcome to my corner of the universe — a home for gaming, live streams, and whatever chaos comes next.</p>
          <div class="actions"><LinkButton href={twitch} kind="primary"><Icon name="twitch"/> Watch on Twitch</LinkButton><a class="button secondary" href="#videos"><Icon name="youtube"/> Explore videos <Icon name="arrow"/></a></div>
          <div class="hero-foot"><span class="line"/> <span>THE NEXT ADVENTURE AWAITS</span></div>
        </div>
        <div class="hero-art" aria-hidden="true"><div class="orbit o1"/><div class="orbit o2"/><div class="orbit o3"/><div class="eclipse"><div class="planet"/><div class="sigil"><Crown/></div></div><span class="coordinate top">KC / 001</span><span class="coordinate bottom">THE COSMIC SIGNAL</span><span class="cross c1">+</span><span class="cross c2">+</span><span class="cross c3">+</span></div>
      </div></section>
      <div class="signal-bar"><div class="shell signal-inner"><span><i/> TRANSMISSION OPEN</span><span>THE KINGCOSMIC EXPERIENCE</span><span>INTO THE UNKNOWN <span class="gold">↗</span></span></div></div>
      <section id="stream" class="section shell"><div class="section-head"><div><div class="eyebrow"><span>01 /</span> LIVE CHANNEL</div><h2>Catch the action.</h2></div><a class="text-link" href={twitch} target="_blank" rel="noopener noreferrer">Visit Twitch <Icon name="arrow"/></a></div>
        <div class="stream-grid"><div class="player">
          {player?<><iframe title="KingCosmic Twitch player" src={"https://player.twitch.tv/?channel="+creator.twitch+"&parent="+parent+"&autoplay=false"} allowFullScreen allow="autoplay; fullscreen" referrerPolicy="strict-origin-when-cross-origin"/><a class="player-fallback" href={twitch} target="_blank" rel="noopener noreferrer">Player not loading? Open Twitch</a></>:<div class="player-cover"><div class="player-mark"><Crown/></div><div class="player-label">KINGCOSMIC<span>TWITCH CHANNEL</span></div><button class="play" onClick={()=>setPlayer(true)} aria-label="Load Twitch player">▶</button><span class="player-note">Load the Twitch player</span></div>}
          </div><aside class="stream-info"><div class="eyebrow purple"><Icon name="twitch"/> TWITCH</div><h3>Join the stream.</h3><p>Hang out, discover new games, and be part of the adventure. Follow the channel to catch the next broadcast.</p><div class="channel"><span class="avatar"><Crown/></span><div><strong>KingCosmic</strong><small>@{creator.twitch}</small></div></div><LinkButton href={twitch} kind="primary">Follow the channel</LinkButton><a class="text-link" href={twitch+"/videos"} target="_blank" rel="noopener noreferrer">Past broadcasts <Icon name="arrow"/></a></aside></div>
      </section>
      <section id="videos" class="section shell"><div class="section-head"><div><div class="eyebrow"><span>02 /</span> ON DEMAND</div><h2>Beyond the stream.</h2><p>Highlights, playthroughs, and moments worth revisiting.</p></div>{creator.youtube&&<a class="text-link" href={creator.youtube} target="_blank" rel="noopener noreferrer">YouTube channel <Icon name="arrow"/></a>}</div>
      {videos.length ? <div class="video-grid">{videos.map(v=><article class="video-card" key={v.id}>{video===v.id?<iframe title={v.title} src={"https://www.youtube-nocookie.com/embed/"+v.id+"?autoplay=1"} allow="autoplay; encrypted-media; fullscreen" allowFullScreen/>:<button class="thumbnail" onClick={()=>setVideo(v.id)} aria-label={"Play "+v.title}><img src={"https://i.ytimg.com/vi/"+v.id+"/hqdefault.jpg"} alt="" loading="lazy"/><span>▶</span></button>}<h3>{v.title}</h3><p>{v.description}</p></article>)}</div>:<div class="video-empty"><div class="video-symbol"><Icon name="youtube"/></div><div><div class="eyebrow">THE VIDEO ARCHIVE</div><h3>More adventures await.</h3><p>{creator.youtube?"Explore the channel for videos and highlights.":"YouTube channel details are coming soon. In the meantime, explore past Twitch broadcasts."}</p></div><LinkButton href={creator.youtube||twitch+"/videos"}>{creator.youtube?"Open YouTube":"Browse broadcasts"}</LinkButton></div>}
      </section>
      <section id="games" class="section shell"><div class="section-head"><div><div class="eyebrow"><span>03 /</span> GAME WORLDS</div><h2>What I play.</h2></div></div><div class="interest-grid">{interests.map(i=><article key={i.index} class="interest"><div class="interest-top"><Icon name={i.icon}/><span>{i.index}</span></div><div class="interest-art" aria-hidden="true"><span/><span/><span/></div><div class="eyebrow">{i.label}</div><h3>{i.title}</h3><p>{i.text}</p></article>)}</div></section>
      <section id="about" class="section shell"><div class="about"><div class="about-mark"><Crown/></div><div><div class="eyebrow"><span>04 /</span> THE PERSON BEHIND THE NAME</div><h2>Hey, I'm KingCosmic.</h2><p>Gaming is where I unwind, explore new worlds, and share the experience with others. This is my place for all of that — away from the day-to-day business and development work.</p><p>Come hang out, enjoy the content, and see where the next adventure takes us.</p><a class="text-link" href={creator.portfolio} target="_blank" rel="noopener noreferrer">Looking for my professional work? <Icon name="arrow"/></a></div></div></section>
    </main><footer><div class="shell footer"><a class="brand" href="#"><Crown/><span>KING<span class="gold">COSMIC</span><small>BEYOND THE ORDINARY</small></span></a><span>© {new Date().getFullYear()} KingCosmic</span><div class="footer-links"><a href={twitch} target="_blank" rel="noopener noreferrer" aria-label="Twitch"><Icon name="twitch"/></a>{creator.youtube&&<a href={creator.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube"><Icon name="youtube"/></a>}<a href="#main">Back to top ↑</a></div></div></footer>
  </>;
}
render(<App/>,document.getElementById("app")!);