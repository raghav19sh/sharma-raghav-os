"use client";

import { useEffect, useRef } from "react";

export default function HeroVisual() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let frame = 0;
    let width = 0;
    let height = 0;
    let raf = 0;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.6);
      width = rect.width; height = rect.height;
      canvas.width = Math.round(width*dpr); canvas.height = Math.round(height*dpr);
      ctx.setTransform(dpr,0,0,dpr,0,0);
    };
    const draw = () => {
      frame += reduced ? 0 : 0.006;
      ctx.clearRect(0,0,width,height);
      const cx=width*.51, cy=height*.49;
      const scale=Math.min(width,height)*.36;
      for(let layer=0;layer<9;layer++){
        ctx.beginPath();
        const phase=layer*Math.PI/4.5;
        for(let i=0;i<=240;i++){
          const t=i/240*Math.PI*2;
          const wobble=1+Math.sin(t*3+frame*1.8+phase)*.075+Math.cos(t*5-frame+phase)*.035;
          const r=scale*(.48+layer*.055)*wobble;
          const x=cx+Math.cos(t+frame*.12+phase*.025)*r*1.05;
          const y=cy+Math.sin(t*1.04+phase*.11+frame*.18)*r*.78;
          if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);
        }
        ctx.closePath();
        ctx.strokeStyle=layer%3===0?"rgba(120,6,6,.72)":"rgba(120,6,6,"+(.12+layer*.025)+")";
        ctx.lineWidth=layer%3===0?1.35:.8;
        ctx.stroke();
      }
      for(let i=0;i<36;i++){
        const a=i/36*Math.PI*2+frame*.16;
        const r=scale*(.78+.12*Math.sin(frame*2+i));
        ctx.fillStyle="rgba(120,6,6,.72)";
        ctx.beginPath();ctx.arc(cx+Math.cos(a)*r,cy+Math.sin(a)*r*.76,1.3,0,Math.PI*2);ctx.fill();
      }
      if(!reduced) raf=requestAnimationFrame(draw);
    };
    resize();draw();
    const observer=new ResizeObserver(resize);observer.observe(canvas);
    return()=>{cancelAnimationFrame(raf);observer.disconnect();};
  },[]);
  return <div className="et-hero-visual"><div className="et-visual-caption"><span>FIG. 01</span><span>SECURITY IS A CONTINUOUS PROCESS</span></div><canvas ref={canvasRef} aria-label="Abstract animated red security waveform"/><div className="et-visual-coordinates">37° 33' N<br/>126° 58' E</div></div>;
}
