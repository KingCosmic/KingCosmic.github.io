import { useEffect, useState } from "preact/hooks";
import { creator, videos } from "./content";

type Status = "connecting" | "ready" | "online" | "offline" | "unavailable";
type Player = {
  addEventListener: (event: string, cb: () => void) => void;
  removeEventListener: (event: string, cb: () => void) => void;
};
type TwitchSDK = { Player: {
  new(id: string, options: {channel: string; width: string; height: string; parent: string[]; autoplay: boolean; muted: boolean}): Player;
  READY: string; ONLINE: string; OFFLINE: string;
}};
declare global { interface Window { Twitch?: TwitchSDK } }

let sdkPromise: Promise<TwitchSDK> | undefined;
function getSDK(): Promise<TwitchSDK> {
  if(window.Twitch?.Player) return Promise.resolve(window.Twitch);
  if(!sdkPromise) {
    sdkPromise = new Promise<TwitchSDK>((resolve,reject)=>{
      const script=document.createElement("script");
      script.src="https://player.twitch.tv/js/embed/v1.js";
      script.async=true;
      script.onload=()=>window.Twitch?.Player?resolve(window.Twitch):reject(new Error("Twitch player unavailable"));
      script.onerror=()=>{script.remove();reject(new Error("Twitch SDK failed to load"));};
      document.head.appendChild(script);
    }).catch(error=>{sdkPromise=undefined;throw error;});
  }
  return sdkPromise;
}

const twitch = "https://www.twitch.tv/"+creator.twitch;
const parent = encodeURIComponent(window.location.hostname);
const embedWidth = "(min-width: 436px)";
const statusText: Record<Status,string> = {
  connecting:"Connecting to Twitch", ready:"Twitch channel", online:"Live now",
  offline:"Currently offline", unavailable:"Watch on Twitch"
};

export function StreamHero() {
  const [wide,setWide]=useState(()=>window.matchMedia(embedWidth).matches);
  const [status,setStatus]=useState<Status>("connecting");
  const [chat,setChat]=useState(false);
  const [featured,setFeatured]=useState(false);
  const [attempt,setAttempt]=useState(0);
  const highlight=videos[0];
  useEffect(()=>{
    const mq=window.matchMedia(embedWidth);
    const change=()=>setWide(mq.matches);
    mq.addEventListener("change",change);
    return ()=>mq.removeEventListener("change",change);
  },[]);
  useEffect(()=>{
    if(!wide) return;
    let active=true;
    let player: Player | undefined;
    let callbacks: [string,()=>void][]=[];
    const host=document.getElementById("twitch-player");
    if(!host) return;
    setStatus("connecting");
    const timeout=window.setTimeout(()=>{
      if(active) setStatus(s=>s==="connecting"?"unavailable":s);
    },12000);
    getSDK().then(sdk=>{
      if(!active) return;
      player=new sdk.Player("twitch-player",{channel:creator.twitch,width:"100%",height:"100%",parent:[window.location.hostname],autoplay:true,muted:true});
      callbacks=[
        [sdk.Player.READY,()=>{window.clearTimeout(timeout);if(active)setStatus(s=>s==="online"||s==="offline"?s:"ready");}],
        [sdk.Player.ONLINE,()=>{window.clearTimeout(timeout);if(active){setStatus("online");setFeatured(false);}}],
        [sdk.Player.OFFLINE,()=>{window.clearTimeout(timeout);if(active){setStatus("offline");setFeatured(true);}}]
      ];
      callbacks.forEach(([event,cb])=>player?.addEventListener(event,cb));
    }).catch(()=>{if(active)setStatus("unavailable");});
    return ()=>{
      active=false;
      window.clearTimeout(timeout);
      callbacks.forEach(([event,cb])=>player?.removeEventListener(event,cb));
      host.replaceChildren();
    };
  },[wide,attempt]);

  return <section id="stream" class="stream-hero">
    <div class="stars" aria-hidden="true"/>
    <div class="shell stream-shell">
      <div class="stream-heading">
        <div><div class="eyebrow"><span class="spark"/> THE KINGCOSMIC CHANNEL</div><h1>THE COSMIC <span>SIGNAL.</span></h1></div>
        <div class={"stream-status "+(wide?status:"ready")} role="status"><i/>{wide?statusText[status]:"Watch on Twitch"}</div>
      </div>
      <div class={"broadcast-layout"+(chat&&wide?" with-chat":"")}>
        <div class="broadcast-main">
          {wide ? <div class="broadcast-player"><div id="twitch-player" class="twitch-player"/></div> :
            <div class="small-player"><span class="small-play" aria-hidden="true">▶</span><h2>Watch KingCosmic</h2><p>Open the stream in Twitch for the best experience on your phone.</p><a class="button twitch-button" href={twitch} target="_blank" rel="noopener noreferrer">Watch on Twitch ↗</a></div>}
          {wide&&status==="unavailable"&&<div class="player-message">Having trouble loading the player? <button class="inline-button" onClick={()=>setAttempt(n=>n+1)}>Retry</button> or <a href={twitch} target="_blank" rel="noopener noreferrer">open Twitch ↗</a>.</div>}
          {wide&&status==="offline"&&<div class="player-message"><strong>Missed the stream?</strong> <a href={twitch+"/videos"} target="_blank" rel="noopener noreferrer">Catch up on past broadcasts ↗</a>{highlight&&<button class="inline-button" onClick={()=>setFeatured(x=>!x)}>{featured?"Hide featured video":"Watch featured video"}</button>}</div>}
        </div>
        {chat&&wide&&<aside class="broadcast-chat"><iframe title="KingCosmic Twitch chat" src={twitch.replace("www.twitch.tv/","www.twitch.tv/embed/")+"/chat?parent="+parent+"&darkpopout"} loading="lazy"/></aside>}
      </div>
      <div class="channel-bar">
        <div class="channel-identity"><span class="channel-emblem"><img src="/crown.svg" alt=""/></span><div><h2>KingCosmic</h2><p>@{creator.twitch} <span>·</span> Gaming &amp; live entertainment</p></div></div>
        <div class="channel-actions">
          <a class="button twitch-button" href={twitch} target="_blank" rel="noopener noreferrer">Follow on Twitch ↗</a>
          <a class="button secondary" href={"https://www.twitch.tv/subs/"+creator.twitch} target="_blank" rel="noopener noreferrer">Subscribe ↗</a>
          {wide&&<button class="button secondary" aria-pressed={chat} onClick={()=>setChat(x=>!x)}>{chat?"Hide chat":"Show chat"}</button>}
        </div>
      </div>
      <div class="broadcast-footer"><span>{wide?"Autoplay starts muted where supported. Use the player controls to turn on sound.":"Mobile playback opens directly in Twitch."}</span><a href={twitch+"/videos"} target="_blank" rel="noopener noreferrer">Past broadcasts ↗</a></div>
      {status==="offline"&&featured&&highlight&&<div class="featured-offline"><h2>{highlight.title}</h2><iframe title={highlight.title} src={"https://www.youtube-nocookie.com/embed/"+highlight.id+"?autoplay=1&mute=1"} allow="autoplay; encrypted-media; fullscreen" allowFullScreen/></div>}
    </div>
  </section>;
}
