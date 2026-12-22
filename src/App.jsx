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
    "https://github.com/RickyTripPanama/ricky-trip-panama-web/blob/main/public/images/20261119_100508.jpg"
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
secretButton: 'Pregunta por tu cortesía secreta',

storyKicker: 'NUESTRAS RAÍCES',
storyTitle: 'La historia de Ricky Trip',
storySubtitle: 'Una historia de esfuerzo, fe y resiliencia.',
storyParagraphs: [
  'Ricky Trip Panamá no nació en el momento más fácil de mi vida. Nació precisamente cuando muchas puertas parecían cerrarse, cuando las dificultades económicas y personales me hicieron detenerme y buscar una nueva oportunidad.',
  'En medio de aquella situación, decidí tomar lo poco que tenía: mi experiencia, mis conocimientos, mi capacidad de tratar a las personas y, sobre todo, las ganas de salir adelante.',
  'Siempre he creído que, sin importar las circunstancias que estemos atravesando, nunca debemos perder la capacidad de tratar bien a los demás. La amabilidad, el respeto y la atención humana no dependen de cuánto tengamos, sino de quiénes somos.',
  'Así comenzó Ricky Trip Panamá: con resiliencia, fe en Dios y la determinación de aprovechar los dones que Él me había dado para construir algo propio.',
  'Lo que inicialmente fue una oportunidad para volver a levantarme terminó convirtiéndose en mucho más que un emprendimiento. Se convirtió en mi propósito, en una razón para seguir adelante y en un proyecto que transformó mi vida.',
  'Hoy, cada viajero que confía en nosotros, cada sonrisa, cada experiencia y cada recomendación representan mucho más que una reserva. Son parte de una historia que continúa escribiéndose.',
  'No somos solamente una empresa que muestra Panamá. Somos un sueño que nació de la resiliencia y que hoy quiere compartir lo mejor de nuestra tierra con el mundo.',
  'Gracias por formar parte de esta historia.'
],
storyFounder: 'Fundador y CEO de Ricky Trip Panamá',
storyQuote: 'Dios puede convertir los momentos más difíciles en el comienzo de algo extraordinario.',
missionTitle: 'Nuestra misión',
missionText: 'Ofrecer experiencias turísticas auténticas, seguras y bien organizadas, compartiendo la riqueza natural, cultural e histórica de Panamá. Nos comprometemos a brindar atención cercana, respeto, confianza y calidad en cada recorrido.',
visionTitle: 'Nuestra visión',
visionText: 'Convertirnos en una empresa turística panameña reconocida a nivel nacional e internacional, creando alianzas con agencias y operadores de diferentes países, ampliando nuestras experiencias y siendo una referencia para descubrir Panamá de una manera diferente.',
faqTitle: 'Preguntas frecuentes',
faqSubtitle: 'Queremos que disfrutes Panamá desde el primer momento. Aquí respondemos algunas de las dudas más comunes.',
faqs: [
  ['¿Qué puedo hacer si tengo una escala en Panamá?', 'Depende del tiempo disponible entre vuelos. Podemos orientarte sobre alternativas para aprovechar tu escala, considerando migración, tráfico y el tiempo necesario para regresar al aeropuerto.'],
  ['¿Tengo una escala de 5 horas, puedo salir del aeropuerto?', 'Cinco horas suelen ser insuficientes para realizar un recorrido turístico con tranquilidad. La posibilidad de salir depende también de los requisitos migratorios y de tu conexión.'],
  ['¿Y si mi escala es de 8, 10 o 12 horas?', 'Podemos evaluar un recorrido personalizado por algunos lugares de la ciudad, según el tiempo disponible y las condiciones del tráfico.'],
  ['¿Ofrecen transporte desde el aeropuerto de Tocumen?', 'Sí. Coordinamos recogidas y traslados desde el Aeropuerto Internacional de Tocumen hacia hoteles, alojamientos y otros destinos.'],
  ['¿Pueden recogerme de madrugada o durante la noche?', 'Sí. Podemos coordinar traslados nocturnos y de madrugada con reserva previa y confirmación de disponibilidad.'],
  ['¿Qué sucede si mi vuelo se retrasa?', 'Mantente en comunicación con nosotros. Revisaremos la nueva hora de llegada y coordinaremos el servicio según la disponibilidad.'],
  ['¿El City Tour incluye la entrada al Canal de Panamá?', 'La entrada al Centro de Visitantes del Canal no está incluida, salvo que tu cotización indique expresamente lo contrario.'],
  ['¿Qué es Monkey Island?', 'Es una experiencia en lancha por el Lago Gatún, donde podrás conocer el entorno natural y observar monos en su hábitat. Los avistamientos no están garantizados.'],
  ['¿Cuál es la diferencia entre San Blas y Venas Azules?', 'San Blas ofrece islas caribeñas, playas de arena blanca y cultura Guna. Venas Azules es un recorrido en lancha por canales naturales de aguas turquesas rodeados de manglares en Portobelo.'],
  ['¿Isla Mamey y Venas Azules son lo mismo?', 'No. Isla Mamey es una experiencia de playa e isla caribeña; Venas Azules es un recorrido por canales naturales en lancha. Son experiencias diferentes y pueden combinarse según la logística y las condiciones del día.'],
  ['¿Puedo visitar la Zona Libre de Colón o el Duty Free?', 'Podemos coordinar el transporte y orientarte sobre la visita. El acceso y los requisitos dependen del establecimiento y de las condiciones vigentes.'],
  ['¿Los tours son privados o compartidos?', 'Las modalidades varían según el destino, la fecha y la disponibilidad. Escríbenos para confirmar qué podemos ofrecerte.'],
  ['¿Puedo personalizar mi recorrido?', '¡Claro! Podemos ayudarte a organizar una experiencia según tus intereses, horarios y lugares que deseas conocer.'],
  ['¿Qué incluye el precio de cada tour?', 'Las inclusiones varían según la experiencia. Antes de reservar te compartiremos qué contempla el servicio y qué gastos se pagan por separado.'],
  ['¿Cómo puedo reservar?', 'Escríbenos por WhatsApp con la fecha, cantidad de personas y experiencia que te interesa. Te confirmaremos disponibilidad y detalles.'],
  ['¿Qué métodos de pago aceptan?', 'Las opciones de pago se confirman al cotizar, según el servicio y la modalidad de reserva.'],
  ['¿Con cuánta anticipación debo reservar?', 'Recomendamos reservar con anticipación, especialmente para grupos, fines de semana y destinos con logística especial.'],
  ['¿Puedo viajar con niños o adultos mayores?', 'Sí. Cuéntanos las edades y necesidades de los viajeros para orientarte sobre la experiencia y sus condiciones.'],
  ['¿Qué pasa si no encuentro mi pregunta aquí?', 'Escríbenos con toda confianza. Nuestro equipo está listo para orientarte y ayudarte a planificar tu visita a Panamá.']
],
faqContact: '¿Tienes otra pregunta? Escríbenos'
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


secretButton: 'Ask about your secret surprise',

storyKicker: 'OUR ROOTS',
storyTitle: 'The Story of Ricky Trip',
storySubtitle: 'A story of hard work, faith and resilience.',
storyParagraphs: [
  'Ricky Trip Panama was not born during the easiest moment of my life. It began precisely when many doors seemed to be closing, when financial and personal challenges made me stop and look for a new opportunity.',
  'In the middle of that situation, I decided to use what little I had: my experience, my knowledge, my ability to connect with people and, above all, my determination to move forward.',
  'I have always believed that, regardless of the circumstances we face, we should never lose the ability to treat others well. Kindness, respect and genuine care do not depend on how much we have, but on who we are.',
  'That is how Ricky Trip Panama began: with resilience, faith in God and the determination to use the gifts He had given me to build something of my own.',
  'What initially was an opportunity to get back on my feet became much more than a business. It became my purpose, a reason to keep moving forward and a project that transformed my life.',
  'Today, every traveler who trusts us, every smile, every experience and every recommendation represents much more than a booking. They are part of a story that continues to unfold.',
  'We are not simply a company that shows people Panama. We are a dream born from resilience, and today we want to share the best of our homeland with the world.',
  'Thank you for being part of this story.'
],
storyFounder: 'Founder and CEO of Ricky Trip Panama',
storyQuote: 'God can turn the most difficult moments into the beginning of something extraordinary.',
missionTitle: 'Our Mission',
missionText: 'To offer authentic, safe and well-organized tourism experiences, sharing the natural, cultural and historical richness of Panama. We are committed to providing personal attention, respect, trust and quality on every tour.',
visionTitle: 'Our Vision',
visionText: 'To become a nationally and internationally recognized Panamanian tourism company, building partnerships with travel agencies and operators from different countries, expanding our experiences and becoming a reference for discovering Panama in a different way.',

faqTitle: 'Frequently Asked Questions',
faqSubtitle: 'We want you to enjoy Panama from the very beginning. Here are answers to some of our most common questions.',
faqs: [
  ['What can I do during a layover in Panama?', 'It depends on the time between your flights. We can suggest ways to enjoy your layover while considering immigration, traffic and the time needed to return to the airport.'],
  ['I have a 5-hour layover. Can I leave the airport?', 'Five hours is usually not enough time for a relaxed sightseeing tour. Leaving the airport also depends on immigration requirements and your connecting flight.'],
  ['What if my layover is 8, 10 or 12 hours?', 'We can evaluate a personalized short tour of selected places in the city, depending on your available time and traffic conditions.'],
  ['Do you offer transportation from Tocumen Airport?', 'Yes. We coordinate airport pickups and transfers to hotels, accommodations and other destinations.'],
  ['Can you pick me up late at night or early in the morning?', 'Yes. Nighttime and early-morning transfers can be arranged with advance booking and availability confirmation.'],
  ['What happens if my flight is delayed?', 'Please stay in touch with us. We will review your updated arrival time and coordinate the service according to availability.'],
  ['Is the Panama Canal entrance ticket included in the City Tour?', 'Admission to the Canal Visitor Center is not included unless your quote specifically states otherwise.'],
  ['What is Monkey Island?', 'It is a boat experience on Gatun Lake where you can explore the natural surroundings and observe monkeys in their habitat. Wildlife sightings are not guaranteed.'],
  ['What is the difference between San Blas and Venas Azules?', 'San Blas offers Caribbean islands, white-sand beaches and Guna culture. Venas Azules is a boat trip through natural turquoise channels surrounded by mangroves in Portobelo.'],
  ['Are Isla Mamey and Venas Azules the same?', 'No. Isla Mamey is a Caribbean island and beach experience, while Venas Azules is a boat trip through natural channels. They are different experiences and may be combined depending on logistics and daily conditions.'],
  ['Can I visit the Colon Free Zone or Duty Free?', 'We can coordinate transportation and provide guidance. Access and requirements depend on the establishment and current conditions.'],
  ['Are the tours private or shared?', 'Tour options vary depending on the destination, date and availability. Contact us to confirm the available options.'],
  ['Can I customize my tour?', 'Of course! We can help organize an experience based on your interests, schedule and preferred destinations.'],
  ['What is included in each tour price?', 'Inclusions vary by experience. Before booking, we will explain what is included and which expenses must be paid separately.'],
  ['How can I book?', 'Contact us on WhatsApp with your date, group size and preferred experience. We will confirm availability and details.'],
  ['What payment methods do you accept?', 'Payment options are confirmed when requesting a quote, depending on the service and booking arrangements.'],
  ['How far in advance should I book?', 'We recommend booking in advance, especially for groups, weekends and destinations requiring special arrangements.'],
  ['Can children and older adults join the tours?', 'Yes. Tell us their ages and any specific needs so we can advise you about the experience and its conditions.'],
  ['What if I cannot find my question here?', 'Feel free to contact us. Our team is ready to guide you and help plan your visit to Panama.']
],
faqContact: 'Have another question? Contact us'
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


secretButton: 'Pergunte sobre sua surpresa secreta',

storyKicker: 'NOSSAS RAÍZES',
storyTitle: 'A história da Ricky Trip',
storySubtitle: 'Uma história de esforço, fé e resiliência.',
storyParagraphs: [
  'A Ricky Trip Panamá não nasceu no momento mais fácil da minha vida. Ela começou justamente quando muitas portas pareciam se fechar, quando as dificuldades financeiras e pessoais me fizeram parar e buscar uma nova oportunidade.',
  'Em meio àquela situação, decidi aproveitar o pouco que tinha: minha experiência, meus conhecimentos, minha capacidade de lidar com as pessoas e, acima de tudo, a vontade de seguir em frente.',
  'Sempre acreditei que, independentemente das circunstâncias que enfrentamos, nunca devemos perder a capacidade de tratar bem os outros. A gentileza, o respeito e a atenção humana não dependem do quanto temos, mas de quem somos.',
  'Assim começou a Ricky Trip Panamá: com resiliência, fé em Deus e a determinação de aproveitar os dons que Ele me deu para construir algo próprio.',
  'O que inicialmente foi uma oportunidade para me reerguer acabou se tornando muito mais do que um empreendimento. Tornou-se meu propósito, uma razão para continuar e um projeto que transformou minha vida.',
  'Hoje, cada viajante que confia em nós, cada sorriso, cada experiência e cada recomendação representam muito mais do que uma reserva. São parte de uma história que continua sendo escrita.',
  'Não somos apenas uma empresa que mostra o Panamá. Somos um sonho que nasceu da resiliência e que hoje deseja compartilhar o melhor da nossa terra com o mundo.',
  'Obrigado por fazer parte desta história.'
],
storyFounder: 'Fundador e CEO da Ricky Trip Panamá',
storyQuote: 'Deus pode transformar os momentos mais difíceis no começo de algo extraordinário.',
missionTitle: 'Nossa missão',
missionText: 'Oferecer experiências turísticas autênticas, seguras e bem organizadas, compartilhando a riqueza natural, cultural e histórica do Panamá. Nosso compromisso é proporcionar atendimento próximo, respeito, confiança e qualidade em cada passeio.',
visionTitle: 'Nossa visão',
visionText: 'Tornar-nos uma empresa turística panamenha reconhecida nacional e internacionalmente, criando parcerias com agências e operadores de diferentes países, ampliando nossas experiências e sendo uma referência para descobrir o Panamá de uma maneira diferente.',
faqTitle: 'Perguntas frequentes',
faqSubtitle: 'Queremos que você aproveite o Panamá desde o primeiro momento. Aqui respondemos algumas das dúvidas mais comuns.',
faqs: [
  ['O que posso fazer durante uma conexão no Panamá?', 'Depende do tempo disponível entre os voos. Podemos orientar você sobre alternativas para aproveitar sua conexão, considerando imigração, trânsito e o tempo necessário para retornar ao aeroporto.'],
  ['Tenho uma conexão de 5 horas. Posso sair do aeroporto?', 'Cinco horas geralmente não são suficientes para fazer um passeio turístico com tranquilidade. A possibilidade de sair também depende dos requisitos migratórios e do seu próximo voo.'],
  ['E se minha conexão for de 8, 10 ou 12 horas?', 'Podemos avaliar um passeio personalizado por alguns lugares da cidade, de acordo com o tempo disponível e as condições do trânsito.'],
  ['Vocês oferecem transporte do Aeroporto de Tocumen?', 'Sim. Coordenamos recepções e traslados do Aeroporto Internacional de Tocumen para hotéis, hospedagens e outros destinos.'],
  ['Vocês podem me buscar durante a madrugada ou à noite?', 'Sim. Podemos organizar traslados noturnos e de madrugada mediante reserva antecipada e confirmação de disponibilidade.'],
  ['O que acontece se meu voo atrasar?', 'Mantenha contato conosco. Vamos verificar o novo horário de chegada e coordenar o serviço conforme a disponibilidade.'],
  ['A entrada do Canal do Panamá está incluída no City Tour?', 'A entrada no Centro de Visitantes do Canal não está incluída, salvo indicação expressa na sua cotação.'],
  ['O que é Monkey Island?', 'É uma experiência de barco pelo Lago Gatún, onde você poderá conhecer o ambiente natural e observar macacos em seu habitat. Os avistamentos não são garantidos.'],
  ['Qual é a diferença entre San Blas e Venas Azules?', 'San Blas oferece ilhas caribenhas, praias de areia branca e cultura Guna. Venas Azules é um passeio de barco por canais naturais de águas azul-turquesa cercados por manguezais em Portobelo.'],
  ['Isla Mamey e Venas Azules são a mesma coisa?', 'Não. Isla Mamey é uma experiência de praia e ilha caribenha, enquanto Venas Azules é um passeio de barco por canais naturais. São experiências diferentes e podem ser combinadas dependendo da logística e das condições do dia.'],
  ['Posso visitar a Zona Livre de Colón ou o Duty Free?', 'Podemos coordenar o transporte e orientar você sobre a visita. O acesso e os requisitos dependem do estabelecimento e das condições vigentes.'],
  ['Os passeios são privados ou compartilhados?', 'As modalidades variam de acordo com o destino, a data e a disponibilidade. Entre em contato para confirmar as opções disponíveis.'],
  ['Posso personalizar meu passeio?', 'Claro! Podemos ajudar a organizar uma experiência de acordo com seus interesses, horários e lugares que deseja conhecer.'],
  ['O que está incluído no preço de cada passeio?', 'As inclusões variam de acordo com a experiência. Antes da reserva, explicaremos o que está incluído e quais despesas são pagas separadamente.'],
  ['Como posso fazer uma reserva?', 'Entre em contato pelo WhatsApp informando a data, a quantidade de pessoas e a experiência desejada. Confirmaremos a disponibilidade e os detalhes.'],
  ['Quais formas de pagamento vocês aceitam?', 'As opções de pagamento são confirmadas no momento da cotação, de acordo com o serviço e a modalidade da reserva.'],
  ['Com quanta antecedência devo reservar?', 'Recomendamos reservar com antecedência, especialmente para grupos, fins de semana e destinos que exigem logística especial.'],
  ['Crianças e pessoas idosas podem participar dos passeios?', 'Sim. Informe as idades e necessidades específicas dos viajantes para que possamos orientar sobre a experiência e suas condições.'],
  ['E se eu não encontrar minha pergunta aqui?', 'Entre em contato conosco à vontade. Nossa equipe está pronta para orientar você e ajudar a planejar sua visita ao Panamá.']
],
faqContact: 'Tem outra pergunta? Fale conosco'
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
        <div className="photo photo-sea">
  <img
    src="https://commons.wikimedia.org/wiki/Special:FilePath/Cinta_Costera_de_Panam%C3%A1.jpg"
    alt="Cinta Costera de Panamá"
  />
</div>

<div className="photo photo-city">
  <img
    src="https://commons.wikimedia.org/wiki/Special:FilePath/Causeway_de_Amador.jpg"
    alt="Causeway de Amador, Panamá"
  />
</div>

<div className="photo photo-green">
  <img
    src="https://commons.wikimedia.org/wiki/Special:FilePath/Casco_Viejo,_Panama_City,_Panama.jpg"
    alt="Casco Antiguo de Panamá"
  />
</div>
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

      
            <section className="story-section" id="historia">
        <div className="story-image">
          <img
            src="https://images.unsplash.com/photo-1534430480872-3498386e7856?auto=format&fit=crop&w=1400&q=85"
            alt={t.storyTitle}
          />
        </div>
        <div className="story-content">
          <div className="eyebrow">
            <span/> {t.storyKicker}
          </div>
          <h2>{t.storyTitle}</h2>
          <h3>{t.storySubtitle}</h3>
          {t.storyParagraphs.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
          <div className="story-signature">
            <strong>Ricardo Santamaría</strong>
            <span>{t.storyFounder}</span>
          </div>
          <p className="story-quote">{t.storyQuote}</p>
        </div>
            </section>

      <section className="mission-vision-section" id="mision">
        <div className="mission-vision-header">
          <div className="eyebrow">
            <span/> RICKY TRIP PANAMÁ
          </div>
          <h2>{t.missionTitle} & {t.visionTitle}</h2>
        </div>

        <div className="mission-vision-grid">
          <div className="mission-card">
            <div className="mission-icon">✦</div>
            <h3>{t.missionTitle}</h3>
            <p>{t.missionText}</p>
          </div>

          <div className="vision-card">
            <div className="mission-icon">✧</div>
            <h3>{t.visionTitle}</h3>
            <p>{t.visionText}</p>
          </div>
        </div>
      </section>

      <section className="faq-section" id="preguntas">

        <div className="faq-inner">
          <div className="eyebrow">
            <span/> FAQ
          </div>
          <h2>{t.faqTitle}</h2>
          <p className="faq-subtitle">{t.faqSubtitle}</p>

          <div className="faq-list">
            {t.faqs.map((faq, i) => (
              <details className="faq-item" key={i}>
                <summary>
                  {faq[0]}
                  <span className="faq-plus">+</span>
                </summary>
                <p>{faq[1]}</p>
              </details>
            ))}
          </div>

          <a
            className="btn gold"
            href={wa(t.faqContact)}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={17}/>
            {t.faqContact}
            <ArrowRight size={17}/>
          </a>
        </div>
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
