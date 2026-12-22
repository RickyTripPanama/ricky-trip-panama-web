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
  [
    "San Blas – Guna Yala",
    "Descubre las paradisíacas islas de San Blas, sus playas de arena blanca y aguas cristalinas. Incluye transporte 4x4, lancha, 2 islas, piscina natural y almuerzo caribeño.",
    "$150 por persona | Oferta $135 al combinar con City Tour",
    "https://commons.wikimedia.org/wiki/Special:FilePath/Isla_en_Guna_Yala.jpg"
  ],
  [
    "Isla Mamey y Portobelo",
    "Disfruta de Isla Mamey, Portobelo, Túnel del Amor y piscinas naturales. Incluye transporte, lancha, almuerzo caribeño, entradas y actividades acuáticas.",
    "$120 por persona | 8:00 a.m. – 4:00 p.m.",
    "https://commons.wikimedia.org/wiki/Special:FilePath/Isla_Mamey%2C_Col%C3%B3n.jpg"
  ],
  [
    "Costa Arriba y Venas Azules",
    "Visita Portobelo, Playa Huertas, Venas Azules y Playa Blanca. Incluye transporte desde Ciudad de Panamá, lancha, entradas y almuerzo caribeño.",
    "$110 por persona",
    "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86"
  ],
  [
    "City Tour Panamá",
    "Conoce la Ciudad Moderna, Casco Antiguo, Calzada de Amador, Mi Pueblito, Centro de Artesanías, Albrook Mall y el Canal de Panamá.",
    "$45 por persona | 5 a 6 horas. Entrada al Centro de Visitantes del Canal no incluida.",
    "https://commons.wikimedia.org/wiki/Special:FilePath/Casco_Viejo%2C_Panama_City%2C_Panama.jpg"
  ],
  [
    "Monkey Island – Isla de los Monos",
    "Navega por el Lago Gatún y visita la Isla de los Monos para observarlos en su hábitat natural, en la cuenca del Canal de Panamá.",
    "$50 por persona",
    "https://commons.wikimedia.org/wiki/Special:FilePath/Geoffroy%27s_tamarin_%28Saguinus_geoffroyi%29_2.jpg"
  ],
  [
    "Valle de Antón",
    "Explora montañas, cascadas, atractivos naturales y sitios turísticos del Valle de Antón.",
    "Transporte: $160 por vehículo hasta 4 pasajeros. Guía: $40. Entradas y actividades adicionales aparte.",
    "https://commons.wikimedia.org/wiki/Special:FilePath/Valle_de_Anton%2C_Panama.jpg"
  ],
  [
    "Skyline Boat – Catamarán",
    "Vive una experiencia nocturna en la Bahía de Panamá con música, Open Bar y vistas espectaculares del skyline.",
    "$58 por persona + impuestos. Traslado opcional: $20 por vehículo hasta 4 pasajeros.",
    "https://commons.wikimedia.org/wiki/Special:FilePath/Panama_Skyline.jpg"
  ],
  [
    "Traslados al Aeropuerto",
    "Transporte entre el Aeropuerto Internacional de Tocumen y tu hotel, con comodidad y puntualidad.",
    "1 pasajero: $35 | 2 a 4 pasajeros: $50 en total | Cada pasajero adicional después de 4: $10.",
    "https://commons.wikimedia.org/wiki/Special:FilePath/Tocumen_Airport.jpg"
  ],
  [
    "Zona Libre de Colón",
    "Te buscamos en tu hotel, te llevamos a la Zona Libre de Colón para realizar tus compras y luego regresamos contigo.",
    "1 persona: $60 | 2 personas: $120 | 3 personas: $140 | 4 personas: $160. Horario: 8:00 a.m. – 4:00 p.m.",
    "https://commons.wikimedia.org/wiki/Special:FilePath/Aerial_view_Col%C3%B3n_Free_Trade_Zone.jpg"
  ]
],
    more: 'Conocer experiencia', whyKicker: 'VIAJA CON CONFIANZA', whyTitle: 'Tu viaje, bien acompañado.',
    reasons: [['Atención cercana', 'Te orientamos antes y durante tu experiencia.'], ['Planes a tu medida', 'Opciones para parejas, familias y grupos.'], ['Conocimiento local', 'Descubre lugares y detalles que hacen especial a Panamá.']],
    ctaTitle: '¿Listo para descubrir Panamá?', ctaText: 'Cuéntanos qué tienes en mente. Te ayudamos a encontrar la experiencia ideal.',
    ctaButton: 'Hablemos por WhatsApp', footer: 'Experiencias que se convierten en recuerdos.', rights: 'Todos los derechos reservados.',
    about: 'Somos un equipo local apasionado por compartir lo mejor de Panamá a través de experiencias cuidadas, cercanas y memorables.',
secretTitle: 'Tenemos una sorpresa para ti… ¿Te atreves a descubrirla?',
secretText: 'Si permaneces más de un día en Panamá y reservas nuestro City Tour u otra experiencia adicional, podrás recibir una cortesía exclusiva: te llevaremos a conocer un lugar especial que no forma parte de tu itinerario. El destino será una sorpresa. Nosotros ponemos el traslado; tus consumos, entradas y gastos personales corren por tu cuenta.',
secretButton: 'Pregunta por tu cortesía secreta'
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
  [
    "San Blas – Guna Yala",
    "Discover the paradise islands of San Blas, with white sandy beaches and crystal-clear waters. Includes 4x4 transportation, boat ride, two islands, natural pool and Caribbean lunch.",
    "$150 per person | Special $135 when combined with City Tour",
    "https://commons.wikimedia.org/wiki/Special:FilePath/Isla_en_Guna_Yala.jpg"
  ],
  [
    "Isla Mamey and Portobelo",
    "Enjoy Isla Mamey, Portobelo, the Tunnel of Love and natural pools. Includes transportation, boat ride, Caribbean lunch, entrance fees and water activities.",
    "$120 per person | 8:00 AM – 4:00 PM",
    "https://commons.wikimedia.org/wiki/Special:FilePath/Isla_Mamey%2C_Col%C3%B3n.jpg"
  ],
  [
    "Costa Arriba and Blue Veins",
    "Visit Portobelo, Playa Huertas, Blue Veins and Playa Blanca. Includes transportation from Panama City, boat ride, entrance fees and Caribbean lunch.",
    "$110 per person",
    "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86"
  ],
  [
    "Panama City Tour",
    "Explore Modern Panama City, Casco Antiguo, Amador Causeway, Mi Pueblito, the Handicrafts Center, Albrook Mall and the Panama Canal.",
    "$45 per person | 5–6 hours. Panama Canal Visitor Center admission not included.",
    "https://commons.wikimedia.org/wiki/Special:FilePath/Casco_Viejo%2C_Panama_City%2C_Panama.jpg"
  ],
  [
    "Monkey Island",
    "Cruise across Gatun Lake and visit Monkey Island to observe monkeys in their natural habitat within the Panama Canal watershed.",
    "$50 per person",
    "https://commons.wikimedia.org/wiki/Special:FilePath/Geoffroy%27s_tamarin_%28Saguinus_geoffroyi%29_2.jpg"
  ],
  [
    "Anton Valley",
    "Explore mountains, waterfalls, natural attractions and beautiful places in Anton Valley.",
    "Transportation: $160 per vehicle, up to 4 passengers. Guide: $40. Entrance fees and extra activities not included.",
    "https://commons.wikimedia.org/wiki/Special:FilePath/Valle_de_Anton%2C_Panama.jpg"
  ],
  [
    "Skyline Boat – Catamaran",
    "Enjoy a nighttime experience in Panama Bay with music, Open Bar and spectacular views of the city skyline.",
    "$58 per person + taxes. Optional transfer: $20 per vehicle, up to 4 passengers.",
    "https://commons.wikimedia.org/wiki/Special:FilePath/Tocumen_Airport.jpg"
  ],
  [
    "Airport Transfers",
    "Comfortable and reliable transportation between Tocumen International Airport and your hotel.",
    "1 passenger: $35 | 2–4 passengers: $50 total | Each additional passenger after 4: $10.",
    "https://commons.wikimedia.org/wiki/Special:FilePath/Tocumen_Airport.jpg"
  ],
  [
    "Colon Free Zone",
    "Hotel pickup, transportation to Colon Free Zone for shopping, and return to your hotel.",
    "1 person: $60 | 2 people: $120 | 3 people: $140 | 4 people: $160. Schedule: 8:00 AM – 4:00 PM.",
    "https://commons.wikimedia.org/wiki/Special:FilePath/Aerial_view_Col%C3%B3n_Free_Trade_Zone.jpg"
  ]
],
    more: 'Discover experience', whyKicker: 'TRAVEL WITH CONFIDENCE', whyTitle: 'Your journey, thoughtfully guided.',
    reasons: [['Personal attention', 'We guide you before and throughout your experience.'], ['Plans made for you', 'Options for couples, families and groups.'], ['Local knowledge', 'Discover the places and details that make Panama special.']],
    ctaTitle: 'Ready to discover Panama?', ctaText: 'Tell us what you have in mind. We will help you find the right experience.',
    ctaButton: 'Chat on WhatsApp', footer: 'Experiences that become memories.', rights: 'All rights reserved.',
    about: 'We are a local team passionate about sharing the best of Panama through thoughtful, welcoming and memorable experiences.',
secretTitle: 'We have a surprise for you… Are you ready to discover it?',
secretText: 'If you stay in Panama for more than one day and book our City Tour or another additional experience, you may receive an exclusive courtesy: we will take you to discover a special place that is not part of your itinerary. The destination will remain a surprise. We provide the transportation; your purchases, admission fees, meals and personal expenses are at your own cost.',
secretButton: 'Ask about your secret surprise'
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
  [
    "San Blas – Guna Yala",
    "Descubra as paradisíacas ilhas de San Blas, com praias de areia branca e águas cristalinas. Inclui transporte 4x4, passeio de barco, duas ilhas, piscina natural e almoço caribenho.",
    "$150 por pessoa | Oferta de $135 junto com City Tour",
    "https://commons.wikimedia.org/wiki/Special:FilePath/Isla_en_Guna_Yala.jpg"
  ],
  [
    "Ilha Mamey e Portobelo",
    "Conheça a Ilha Mamey, Portobelo, o Túnel do Amor e piscinas naturais. Inclui transporte, passeio de barco, almoço caribenho, entradas e atividades aquáticas.",
    "$120 por pessoa | 8h às 16h",
    "https://commons.wikimedia.org/wiki/Special:FilePath/Isla_Mamey%2C_Col%C3%B3n.jpg"
  ],
  [
    "Costa Arriba e Venas Azules",
    "Visite Portobelo, Playa Huertas, Venas Azules e Playa Blanca. Inclui transporte, passeio de barco, entradas e almoço caribenho.",
    "$110 por pessoa",
    "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86"
  ],
  [
    "City Tour Panamá",
    "Conheça a Cidade Moderna, Casco Antiguo, Calçada de Amador, Mi Pueblito, Centro de Artesanato, Albrook Mall e o Canal do Panamá.",
    "$45 por pessoa | 5 a 6 horas. Entrada ao Centro de Visitantes do Canal não incluída.",
    "https://commons.wikimedia.org/wiki/Special:FilePath/Casco_Viejo%2C_Panama_City%2C_Panama.jpg"
  ],
  [
    "Monkey Island – Ilha dos Macacos",
    "Navegue pelo Lago Gatún e visite a Ilha dos Macacos para observá-los em seu habitat natural, na bacia do Canal do Panamá.",
    "$50 por pessoa",
    "https://commons.wikimedia.org/wiki/Special:FilePath/Geoffroy%27s_tamarin_%28Saguinus_geoffroyi%29_2.jpg"
  ],
  [
    "Vale de Antón",
    "Explore montanhas, cachoeiras e atrações naturais do Vale de Antón.",
    "Transporte: $160 por veículo, até 4 passageiros. Guia: $40. Entradas e atividades extras não incluídas.",
    "https://commons.wikimedia.org/wiki/Special:FilePath/Valle_de_Anton%2C_Panama.jpg"
  ],
  [
    "Skyline Boat – Catamarã",
    "Viva uma experiência noturna na Baía do Panamá com música, Open Bar e vistas incríveis do horizonte da cidade.",
    "$58 por pessoa + impostos. Transporte opcional: $20 por veículo, até 4 passageiros.",
    "https://commons.wikimedia.org/wiki/Special:FilePath/Tocumen_Airport.jpg"
  ],
  [
    "Traslados para o Aeroporto",
    "Transporte confortável entre o Aeroporto Internacional de Tocumen e seu hotel.",
    "1 passageiro: $35 | 2 a 4 passageiros: $50 no total | Cada passageiro adicional após 4: $10.",
    "https://commons.wikimedia.org/wiki/Special:FilePath/Tocumen_Airport.jpg"
  ],
  [
    "Zona Livre de Colón",
    "Buscamos você no hotel, levamos até a Zona Livre de Colón para suas compras e depois retornamos ao hotel.",
    "1 pessoa: $60 | 2 pessoas: $120 | 3 pessoas: $140 | 4 pessoas: $160. Horário: 8h às 16h.",
    "https://commons.wikimedia.org/wiki/Special:FilePath/Aerial_view_Col%C3%B3n_Free_Trade_Zone.jpg"
  ]
],
    more: 'Conhecer experiência', whyKicker: 'VIAJE COM CONFIANÇA', whyTitle: 'Sua viagem, bem acompanhada.',
    reasons: [['Atenção personalizada', 'Orientamos você antes e durante sua experiência.'], ['Planos sob medida', 'Opções para casais, famílias e grupos.'], ['Conhecimento local', 'Descubra lugares e detalhes que tornam o Panamá especial.']],
    ctaTitle: 'Pronto para descobrir o Panamá?', ctaText: 'Conte o que você tem em mente. Ajudaremos a encontrar a experiência ideal.',
    ctaButton: 'Fale pelo WhatsApp', footer: 'Experiências que se tornam lembranças.', rights: 'Todos os direitos reservados.',
    about: 'Somos uma equipe local apaixonada por compartilhar o melhor do Panamá por meio de experiências cuidadosas, acolhedoras e memoráveis.',
secretTitle: 'Temos uma surpresa para você… Está pronto para descobrir?',
secretText: 'Se você permanecer mais de um dia no Panamá e reservar nosso City Tour ou outra experiência adicional, poderá receber uma cortesia exclusiva: levaremos você para conhecer um lugar especial que não faz parte do seu roteiro. O destino continuará sendo uma surpresa. Nós oferecemos o transporte; suas compras, entradas, refeições e despesas pessoais ficam por sua conta.',
secretButton: 'Pergunte sobre sua surpresa secreta'
  },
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
  <img
    src="/images/logo-ricky-trip.png"
    alt="Ricky Trip Panamá"
    className="brand-logo"
  />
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

            <section className="reviews-section" id="opiniones">
        <div className="reviews-heading">
          <div className="eyebrow dark"><span/> OPINIONES REALES</div>
          <h2>Lo que dicen nuestros viajeros</h2>
          <p>Experiencias compartidas por quienes descubrieron Panamá con Ricky Trip.</p>
          <div className="reviews-summary">
            <strong>4.9/5</strong>
            <span>★★★★★</span>
            <small>Reseñas de nuestros viajeros</small>
          </div>
        </div>

        <div className="reviews-marquee">
          <div className="reviews-track">
            {[
              {name:'Melany Michelle',stars:5,date:'Hace 2 semanas',text:'Ricky Trip lo mejor para tus trips con tu familia o amistades 100% recomendados 💯. Súper chévere el tour por la bahía de Panamá. El joven es muy atento, pendiente de que todo esté bien. Nos dio recomendaciones para comer luego que salimos. A mis amigas y a mí nos encantó todo. ¡Ya queremos volver! 😂'},
              {name:'Junio Velasquez',stars:5,date:'Hace 1 semana',text:'Valoración de 5 estrellas. Destacó la duración del City Tour y la facilidad del proceso de reserva y comunicación.'},
              {name:'Alexa Acevedo Zambrana',stars:5,date:'Hace 2 semanas',text:'Valoración de 5 estrellas. Destacó un recorrido de 4 horas o más y un proceso de reserva fácil.'},
              {name:'Clear Choice Contracting LLC',stars:5,date:'Hace 1 semana',text:'Ricky fue un guía excelente; lo tenía todo planeado con antelación y fue muy puntual. Sus recomendaciones fueron magníficas y se adaptó a los cambios sin problema. Sin duda lo recomendaré.'},
              {name:'Karem Ramírez Pinto',stars:5,date:'Hace 1 semana',text:'Pasamos un lindo día gracias a Ricky. Su servicio fue impecable y se preocupó minuto a minuto en que nuestra experiencia fuera la mejor. ¡Gracias por todo!'},
              {name:'David Zeledon',stars:5,date:'Hace 3 semanas',text:'Esta es la mejor tour operadora que pueden escoger. Estuvimos 7 días en Panamá y nos consiguió absolutamente todo: viajes a la playa, tour en la ciudad y todo lo que te imagines. Lo mejor son los precios. Un sólido 10 de 10 👑.'},
              {name:'Diego Jose Rodríguez',stars:5,date:'Hace 1 mes',text:'Buena experiencia.'},
              {name:'Nelly Rodríguez López',stars:4,date:'Hace 1 mes',text:'Bonita experiencia.'},
              {name:'Tatik VZR',stars:5,date:'Hace 1 mes',text:'Una experiencia maravillosa e inolvidable con Ricky Trips. Su amabilidad, puntualidad, disposición y calidez humana hicieron que nuestro recorrido fuera mucho más que un simple tour. Nos llevamos fotografías hermosas y recuerdos maravillosos. ¡Los recomendamos con los ojos cerrados! Gabo y Maga, Bucaramanga, Colombia.'},
              {name:'José Bonilla',stars:5,date:'Hace 1 mes',text:'Muy bonita la experiencia en los tours. Sobrepasó las expectativas. Muy profesionales.'}
            ].flatMap(review => [review, review]).map((review,i)=>(
              <article className="review-card" key={`${review.name}-${i}`}>
                <div className="review-stars">{'★'.repeat(review.stars)}</div>
                <h3>{review.name}</h3>
                <small>{review.date} · Google</small>
                <p>{review.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section><section className="about section" id="nosotros">
        <div className="about-image"><img src="https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1200&q=85" alt="Naturaleza tropical"/><div className="image-caption"><Camera size={17}/> PANAMÁ, PARA DESCUBRIR</div></div>
        <div className="about-copy"><div className="eyebrow"><span/>{t.whyKicker}</div><h2>{t.whyTitle}</h2><p className="about-intro">{t.about}</p><div className="reasons">{t.reasons.map((r,i)=><div className="reason" key={r[0]}><span className="reason-icon">{[<MessageCircle/>,<Compass/>,<ShieldCheck/>][i]}</span><div><h3>{r[0]}</h3><p>{r[1]}</p></div></div>)}</div></div>
      </section>
      <section className="secret-section">
  <div className="secret-content">
    <div className="eyebrow dark">
      <span/> RICKY TRIP EXCLUSIVE
    </div>
    <div className="secret-icon">✦</div>
    <h2>{t.secretTitle}</h2>
    <p>{t.secretText}</p>
    <a
      className="btn gold"
      href={wa(t.secretButton)}
      target="_blank"
      rel="noreferrer"
    >
      <MessageCircle size={17}/>
      {t.secretButton}
      <ArrowRight size={17}/>
    </a>
  </div>
</section>

      <section className="contact-band" id="contacto"><div className="contact-text"><div className="eyebrow"><span/> RICKY TRIP PANAMÁ</div><h2>{t.ctaTitle}</h2><p>{t.ctaText}</p></div><a className="btn dark-btn" href={wa(t.ctaButton)} target="_blank" rel="noreferrer"><MessageCircle size={18}/>{t.ctaButton}<ArrowRight size={17}/></a></section>
    </main>
<footer className="footer">
  <div className="footer-brand">
    <img
      src="/images/logo-ricky-trip.png"
      alt="Ricky Trip Panamá"
      className="footer-logo"
    />
    <div>
      <p>{t.footer}</p>
    </div>
  </div>

  <div className="footer-links">
    <a href="#experiencias">{t.nav[1]}</a>
    <a href="#nosotros">{t.nav[2]}</a>

    <a href="https://www.instagram.com/rickytrippanama/" target="_blank" rel="noreferrer">
      <Instagram size={16}/> Instagram
    </a>

    <a href="https://www.tiktok.com/@rickytrip507" target="_blank" rel="noreferrer">
      TikTok
    </a>

    <a href={wa(t.contact)} target="_blank" rel="noreferrer">
      <MessageCircle size={16}/> WhatsApp
    </a>
  </div>

  <div className="copyright">
    © {new Date().getFullYear()} Ricky Trip Panamá. {t.rights}
  </div>
</footer>
  <a
  className="whatsapp-float"
  href={wa(t.contact)}
  target="_blank"
  rel="noreferrer"
  aria-label="WhatsApp"
>
  <MessageCircle size={25}/>
</a>
</div>;
}
