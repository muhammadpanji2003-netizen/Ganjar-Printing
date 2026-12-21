'use client';

import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, MapPin, MessageCircle } from 'lucide-react';
import { whatsappUrl } from '@/lib/contact';
import { getHeroSlides } from '@/lib/store';
import type { HeroSlide } from '@/lib/types';

const fallbackSlides: HeroSlide[] = [
  {
    id:'fallback-1', title:'Youprint - Percetakan Rawamangun', description:'',
    image:'/categories/business-card.webp', active:true, sortOrder:1
  },
  {
    id:'fallback-2', title:'Youprint - Percetakan Rawamangun', description:'',
    image:'/categories/banner.webp', active:true, sortOrder:2
  },
  {
    id:'fallback-3', title:'Youprint - Percetakan Rawamangun', description:'',
    image:'/categories/brochure.webp', active:true, sortOrder:3
  }
];

export default function HomeHero(){
  const [index,setIndex]=useState(0);
  const [remoteSlides,setRemoteSlides]=useState<HeroSlide[]>([]);
  const slides=useMemo(()=>{
    const active=remoteSlides.filter(s=>s.active!==false).sort((a,b)=>(a.sortOrder??0)-(b.sortOrder??0));
    return active.length ? active : fallbackSlides;
  },[remoteSlides]);

  useEffect(()=>{ getHeroSlides().then(setRemoteSlides).catch(()=>{}); },[]);
  useEffect(()=>{ setIndex(0); },[slides.length]);
  useEffect(()=>{
    if(slides.length<=1) return;
    const t=setInterval(()=>setIndex(i=>(i+1)%slides.length),6500);
    return ()=>clearInterval(t);
  },[slides.length]);

  const go=(n:number)=>setIndex((n+slides.length)%slides.length);
  const s=slides[index] || fallbackSlides[0];

  return <section className="v19HeroWrap v10HeroWrap v103HeroWrap v1033FullHeroWrap">
    <style>{`
      .ypHeroActions {
        position: absolute;
        left: 20px;
        bottom: 20px;
        z-index: 15;
        display: flex;
        flex-wrap: wrap;
        gap: 10px;
        align-items: center;
      }
      .ypHeroWaBtn {
        position: static !important;
        margin: 0 !important;
      }
      .ypHeroMapsBtn {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        background-color: #ffffff;
        color: #0f172a;
        padding: 10px 18px;
        border-radius: 9999px;
        font-weight: 600;
        font-size: 14px;
        line-height: 1.2;
        text-decoration: none;
        box-shadow: 0 6px 18px rgba(15, 23, 42, 0.16);
        border: 1px solid #e2e8f0;
        white-space: nowrap;
      }
      .ypHeroMapsBtn svg {
        width: 18px;
        height: 18px;
        flex-shrink: 0;
      }
      @media (max-width: 640px) {
        .ypHeroActions {
          left: 10px;
          bottom: 10px;
          gap: 6px;
        }
        .ypHeroWaBtn {
          padding: 5px 10px !important;
          font-size: 10px !important;
          gap: 4px !important;
          min-height: unset !important;
        }
        .ypHeroWaBtn svg {
          width: 12px !important;
          height: 12px !important;
        }
        .ypHeroMapsBtn {
          padding: 5px 10px;
          font-size: 10px;
          gap: 4px;
        }
        .ypHeroMapsBtn svg {
          width: 12px;
          height: 12px;
        }
      }
    `}</style>

    <div className="v10HeroShell v1033FullHeroShell">
      <div className="v19HeroCard v10HeroCard v103HeroCard v1033FullHeroCard">
        <img
          key={`${s.id}-${index}`}
          className="v1033FullHeroImage"
          src={s.image}
          alt={s.title || 'Slide Youprint Percetakan Rawamangun'}
        />

        <div className="ypHeroActions">
          <a
            className="v1033HeroWhatsApp ypHeroWaBtn"
            href={whatsappUrl('Halo Youprint, saya ingin bertanya dan konsultasi kebutuhan cetak.')}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle/>
            <span>Tanya via WhatsApp</span>
          </a>

          <a
            className="ypHeroMapsBtn"
            href="https://share.google"
            target="_blank"
            rel="noreferrer"
          >
            <MapPin color="#ea4335" />
            <span>Lokasi Google Maps</span>
          </a>
        </div>

        {slides.length>1&&<button className="v19Arrow left v1033FullArrow" onClick={()=>go(index-1)} aria-label="Slide sebelumnya"><ChevronLeft/></button>}
        {slides.length>1&&<button className="v19Arrow right v1033FullArrow" onClick={()=>go(index+1)} aria-label="Slide berikutnya"><ChevronRight/></button>}
        {slides.length>1&&<div className="v19Dots v1033FullDots">{slides.map((slide,i)=><button key={slide.id} className={i===index?'active':''} onClick={()=>setIndex(i)} aria-label={`Buka slide ${i+1}`}></button>)}</div>}
      </div>
    </div>
  </section>
}
