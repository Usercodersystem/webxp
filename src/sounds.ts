// Original synthesized UI cues. No proprietary Windows audio recordings are bundled.
let ctx:AudioContext|undefined;
export function sound(kind:'startup'|'click'|'open'|'close'|'error'|'notify',enabled=true){
 if(!enabled)return;
 try{ctx??=new AudioContext();if(ctx.state==='suspended')void ctx.resume();const now=ctx.currentTime;
 const patterns:Record<string,number[]>={startup:[523.25,659.25,783.99],click:[740],open:[523,659],close:[659,523],error:[220,196],notify:[587,784]};
 (patterns[kind]||[600]).forEach((f,i)=>{const o=ctx!.createOscillator(),g=ctx!.createGain();o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(0.0001,now+i*.11);g.gain.exponentialRampToValueAtTime(.055,now+i*.11+.018);g.gain.exponentialRampToValueAtTime(.0001,now+i*.11+.18);o.connect(g);g.connect(ctx!.destination);o.start(now+i*.11);o.stop(now+i*.11+.2);});}catch{}
}
