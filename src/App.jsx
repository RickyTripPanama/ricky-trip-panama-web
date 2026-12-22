import React, { useState } from 'react';
import { ArrowRight, Menu, X, MapPin, Clock3, ShieldCheck, MessageCircle, Instagram, Compass, Waves, Mountain, Camera } from 'lucide-react';

const PHONE = '50765629520'; // Actualiza este número en caso de que cambie.
const copy = {
  es: {
    nav: ['Inicio', 'Experiencias', 'Nosotros', 'Contacto'],
    eyebrow: 'DESCUBRE · CONECTA · DISFRUTA',
    headline: <>Panamá se vive.<br/><em>Nosotros te llevamos.</em></>,
    intro: 'Playas de aguas turquesa, rincones llenos de historia y naturaleza que sorprende. Diseñamos experiencias para que descubras Panamá a tu manera.',
    explore: 'Explorar experiencias', contact: 'Cotizar por WhatsApp',
    tag: 'Experiencias auténticas en Panamá',
    sectionKicker: 'TU PRÓXIMA HISTORIA COMIENZA AQUÍ',
    sectionTitle: 'Encuentra tu forma de descubrir Panamá',
    sectionText: 'Desde el Caribe hasta la ciudad, cada recorrido tiene algo especial. Cuéntanos qué te gustaría vivir y te ayudamos a organizarlo.',
    tours: [
      ['San Blas', 'Islas de arena blanca y mar turquesa en el Caribe panameño.', 'Caribe · Día completo', 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1000&q=85'],
      ['City Tour Panamá', 'Historia, arquitectura, cultura y las vistas de una ciudad única.', 'Ciudad · Medio día', 'https://images.unsplash.com/photo-1583531352515-8884af319dc1?auto=format&fit=crop&w=1000&q=85'],
      ['Monkey Island', 'Una aventura en el Lago Gatún, rodeada de naturaleza y vida silvestre.', 'Canal de Panamá · Naturaleza', 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1000&q=85'],
      ['Valle de Antón', 'Montañas, cascadas y paisajes para respirar aire puro.', 'Naturaleza · Excursión', 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1000&q=85']
    ],
    more: 'Conocer experiencia', whyKicker: 'VIAJA CON CONFIANZA', whyTitle: 'Tu viaje, bien acompañado.',
    reasons: [['Atención cercana', 'Te orientamos antes y durante tu experiencia.'], ['Planes a tu medida', 'Opciones para parejas, familias y grupos.'], ['Conocimiento local', 'Descubre lugares y detalles que hacen especial a Panamá.']],
    ctaTitle: '¿Listo para descubrir Panamá?', ctaText: 'Cuéntanos qué tienes en mente. Te ayudamos a encontrar la experiencia ideal.',
    ctaButton: 'Hablemos por WhatsApp', footer: 'Experiencias que se convierten en recuerdos.', rights: 'Todos los derechos reservados.',
    about: 'Somos un equipo local apasionado por compartir lo mejor de Panamá a través de experiencias cuidadas, cercanas y memorables.'
  },
  en: {
    nav: ['Home', 'Experiences', 'About', 'Contact'],
    eyebrow: 'DISCOVER · CONNECT · ENJOY',
    headline: <>Panama is meant to be lived.<br/><em>Let us take you there.</em></>,
    intro: 'Turquoise beaches, places full of history and remarkable nature. We create experiences to help you discover Panama your way.',
    explore: 'Explore experiences', contact: 'Get a WhatsApp quote',
    tag: 'Authentic experiences in Panama',
    sectionKicker: 'YOUR NEXT STORY STARTS HERE',
    sectionTitle: 'Find your way to discover Panama',
    sectionText: 'From the Caribbean to the city, every journey has something special. Tell us what you would love to experience and we will help plan it.',
    tours: [
      ['San Blas', 'White-sand islands and turquoise waters in the Panamanian Caribbean.', 'Caribbean · Full day', 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1000&q=85'],
      ['Panama City Tour', 'History, architecture, culture and unforgettable city views.', 'City · Half day', 'https://images.unsplash.com/photo-1583531352515-8884af319dc1?auto=format&fit=crop&w=1000&q=85'],
      ['Monkey Island', 'An adventure on Gatun Lake, surrounded by nature and wildlife.', 'Panama Canal · Nature', 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1000&q=85'],
      ['El Valle de Antón', 'Mountains, waterfalls and beautiful landscapes to enjoy.', 'Nature · Day trip', 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1000&q=85']
    ],
    more: 'Discover experience', whyKicker: 'TRAVEL WITH CONFIDENCE', whyTitle: 'Your journey, thoughtfully guided.',
    reasons: [['Personal attention', 'We guide you before and throughout your experience.'], ['Plans made for you', 'Options for couples, families and groups.'], ['Local knowledge', 'Discover the places and details that make Panama special.']],
    ctaTitle: 'Ready to discover Panama?', ctaText: 'Tell us what you have in mind. We will help you find the right experience.',
    ctaButton: 'Chat on WhatsApp', footer: 'Experiences that become memories.', rights: 'All rights reserved.',
    about: 'We are a local team passionate about sharing the best of Panama through thoughtful, welcoming and memorable experiences.'
  },
  pt: {
    nav: ['Início', 'Experiências', 'Sobre nós', 'Contato'],
    eyebrow: 'DESCUBRA · CONECTE-SE · APROVEITE',
    headline: <>O Panamá é para viver.<br/><em>Nós levamos você.</em></>,
    intro: 'Praias de águas turquesa, lugares cheios de história e natureza surpreendente. Criamos experiências para você descobrir o Panamá do seu jeito.',
    explore: 'Explorar experiências', contact: 'Pedir orçamento no WhatsApp',
    tag: 'Experiências autênticas no Panamá',
    sectionKicker: 'SUA PRÓXIMA HISTÓRIA COMEÇA AQUI',
    sectionTitle: 'Encontre sua maneira de descobrir o Panamá',
    sectionText: 'Do Caribe à cidade, cada passeio tem algo especial. Conte o que gostaria de viver e ajudaremos a organizar.',
    tours: [
      ['San Blas', 'Ilhas de areia branca e mar turquesa no Caribe panamenho.', 'Caribe · Dia inteiro', 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1000&q=85'],
      ['City Tour Panamá', 'História, arquitetura, cultura e vistas de uma cidade única.', 'Cidade · Meio dia', 'https://images.unsplash.com/photo-1583531352515-8884af319dc1?auto=format&fit=crop&w=1000&q=85'],
      ['Monkey Island', 'Uma aventura no Lago Gatún, cercada de natureza e vida selvagem.', 'Canal do Panamá · Natureza', 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1000&q=85'],
      ['Valle de Antón', 'Montanhas, cachoeiras e paisagens para respirar ar puro.', 'Natureza · Passeio', 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1000&q=85']
    ],
    more: 'Conhecer experiência', whyKicker: 'VIAJE COM CONFIANÇA', whyTitle: 'Sua viagem, bem acompanhada.',
    reasons: [['Atenção personalizada', 'Orientamos você antes e durante sua experiência.'], ['Planos sob medida', 'Opções para casais, famílias e grupos.'], ['Conhecimento local', 'Descubra lugares e detalhes que tornam o Panamá especial.']],
    ctaTitle: 'Pronto para descobrir o Panamá?', ctaText: 'Conte o que você tem em mente. Ajudaremos a encontrar a experiência ideal.',
    ctaButton: 'Fale pelo WhatsApp', footer: 'Experiências que se tornam lembranças.', rights: 'Todos os direitos reservados.',
    about: 'Somos uma equipe local apaixonada por compartilhar o melhor do Panamá por meio de experiências cuidadosas, acolhedoras e memoráveis.'
  }
};
const wa = (message) => `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;

export default function App() {
  const [lang, setLang] = useState('es');
  const [menuOpen, setMenuOpen] = useState(false);
  const t = copy[lang];
  const tourMessage = (name) => lang === 'en' ? `Hello Ricky Trip Panama! I would like information about ${name}. Please send me prices and availability.` : lang === 'pt' ? `Olá Ricky Trip Panamá! Gostaria de receber informações sobre ${name}, preços e disponibilidade.` : `¡Hola Ricky Trip Panamá! Me interesa ${name}. ¿Me pueden compartir precios y disponibilidad?`;
  return <div>
    <header className="header">
      <a className="brand" href="#inicio" aria-label="Ricky Trip Panamá inicio">
        <span className="brand-mark"><Waves size={23}/><Mountain size={21}/></span>
        <span>RICKY <b>TRIP</b><small>PANAMÁ</small></span>
      </a>
      <nav className={menuOpen ? 'nav open' : 'nav'}>
        {t.nav.map((n,i)=><a key={n} href={['#inicio','#experiencias','#nosotros','#contacto'][i]} onClick={()=>setMenuOpen(false)}>{n}</a>)}
      </nav>
      <div className="head-actions">
        <div className="langs">{['es','en','pt'].map(l=><button key={l} className={lang===l?'active':''} onClick={()=>setLang(l)}>{l.toUpperCase()}</button>)}</div>
        <a className="head-cta" href={wa(t.contact)} target="_blank" rel="noreferrer">{t.contact} <ArrowRight size={15}/></a>
        <button className="menu-btn" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen?<X/>:<Menu/>}</button>
      </div>
    </header>

    <main>
      <section className="hero" id="inicio">
        <div className="hero-copy">
          <div className="eyebrow"><span/> {t.eyebrow}</div>
          <h1>{t.headline}</h1>
          <p>{t.intro}</p>
          <div className="hero-buttons"><a className="btn gold" href="#experiencias">{t.explore} <ArrowRight size={17}/></a><a className="btn outline" href={wa(t.contact)} target="_blank" rel="noreferrer"><MessageCircle size={17}/>{t.contact}</a></div>
          <div className="hero-note"><span className="note-line"/> {t.tag}</div>
        </div>
        <div className="hero-collage">
          <div className="photo photo-sea"><img src="https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=90" alt="Mar tropical de aguas turquesa"/></div>
          <div className="photo photo-city"><img src="https://images.unsplash.com/photo-1583531352515-8884af319dc1?auto=format&fit=crop&w=900&q=85" alt="Ciudad de Panamá"/></div>
          <div className="photo photo-green"><img src="https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=900&q=85" alt="Bosque tropical"/></div>
          <div className="collage-stamp"><Compass size={22}/><span>RICKY TRIP<br/><small>PANAMÁ</small></span></div>
        </div>
        <div className="hero-bottom"><span>08°58' N · 79°31' W</span><span>EXPERIENCIAS CON IDENTIDAD LOCAL</span></div>
      </section>

      <section className="experiences section" id="experiencias">
        <div className="section-heading"><div><div className="eyebrow dark"><span/>{t.sectionKicker}</div><h2>{t.sectionTitle}</h2></div><p>{t.sectionText}</p></div>
        <div className="tour-grid">{t.tours.map((tour,i)=><article className="tour-card" key={tour[0]}><div className="tour-image"><img src={tour[3]} alt={tour[0]}/><span className="tour-number">0{i+1}</span></div><div className="tour-info"><div className="tour-meta"><MapPin size={13}/>{tour[2]}</div><h3>{tour[0]}</h3><p>{tour[1]}</p><a href={wa(tourMessage(tour[0]))} target="_blank" rel="noreferrer">{t.more} <ArrowRight size={15}/></a></div></article>)}</div>
      </section>

      <section className="about section" id="nosotros">
        <div className="about-image"><img src="https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1200&q=85" alt="Naturaleza tropical"/><div className="image-caption"><Camera size={17}/> PANAMÁ, PARA DESCUBRIR</div></div>
        <div className="about-copy"><div className="eyebrow"><span/>{t.whyKicker}</div><h2>{t.whyTitle}</h2><p className="about-intro">{t.about}</p><div className="reasons">{t.reasons.map((r,i)=><div className="reason" key={r[0]}><span className="reason-icon">{[<MessageCircle/>,<Compass/>,<ShieldCheck/>][i]}</span><div><h3>{r[0]}</h3><p>{r[1]}</p></div></div>)}</div></div>
      </section>

      <section className="contact-band" id="contacto"><div className="contact-text"><div className="eyebrow"><span/> RICKY TRIP PANAMÁ</div><h2>{t.ctaTitle}</h2><p>{t.ctaText}</p></div><a className="btn dark-btn" href={wa(t.ctaButton)} target="_blank" rel="noreferrer"><MessageCircle size={18}/>{t.ctaButton}<ArrowRight size={17}/></a></section>
    </main>

    <footer className="footer"><div className="footer-brand"><div className="brand-mark"><Waves size={22}/><Mountain size={20}/></div><div><strong>RICKY TRIP PANAMÁ</strong><p>{t.footer}</p></div></div><div className="footer-links"><a href="#experiencias">{t.nav[1]}</a><a href="#nosotros">{t.nav[2]}</a><a href="https://www.instagram.com/rickytrip507/" target="_blank" rel="noreferrer"><Instagram size={16}/> Instagram</a><a href={wa(t.contact)} target="_blank" rel="noreferrer"><MessageCircle size={16}/> WhatsApp</a></div><div className="copyright">© {new Date().getFullYear()} Ricky Trip Panamá. {t.rights}</div></footer>
    <a className="whatsapp-float" href={wa(t.contact)} target="_blank" rel="noreferrer" aria-label="WhatsApp"><MessageCircle size={25}/></a>
  </div>;
}