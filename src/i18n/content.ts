// Traducción del CONTENIDO editorial (títulos, CTAs, intros, tarjetas, slides,
// metadatos…). Complementa a ui.ts (que traduce el chrome: header/footer/burger).
//
// Funcionamiento: diccionario keyed por la cadena original en inglés. Lo que no
// esté en el diccionario cae a inglés automáticamente (por diseño): nombres
// propios (Ibiza, Bam-Bu-Ku, KISSTORY, nombres de DJ/eventos) y los cuerpos
// legales largos (Términos, Privacidad) permanecen en inglés.
//
// Para añadir traducciones: añade la cadena inglesa EXACTA (con sus etiquetas
// HTML si las tuviera) como clave en cada idioma, conservando el mismo marcado.

import { defaultLocale, type Locale } from './ui';

type Dict = Record<string, string>;

const es: Dict = {
  // --- CTAs / navegación / UI ---
  'VIEW': 'VER',
  'Explore': 'Explora',
  'Book Now': 'Reserva ya',
  'View All': 'Ver todo',
  'Book Your Bed': 'Reserva tu cama',
  'View Calendar': 'Ver calendario',
  'Be Social': 'Síguenos',
  'Recent posts': 'Entradas recientes',
  'Our Packages': 'Nuestros paquetes',
  'Restaurant Menu': 'Carta del restaurante',
  'Current Job Positions ': 'Ofertas de empleo actuales ',
  'Read More': 'Leer más',
  'Be Social': 'Síguenos',
  'Follow us': 'Síguenos',
  'Limited beds and tickets available BOOK TODAY': 'Plazas y entradas limitadas RESERVA HOY',
  // --- Tarjetas "Explore" (texto plano y envuelto en <p>) ---
  'Day Club': 'Day Club',
  'Bed Menus': 'Menús de camas',
  '<p>Day Club</p>': '<p>Day Club</p>',
  '<p>Restaurant</p>': '<p>Restaurante</p>',
  '<p>Recruitment</p>': '<p>Empleo</p>',
  '<p>The Boutique</p>': '<p>La Boutique</p>',
  '<p>Events Calendar</p>': '<p>Calendario de eventos</p>',
  '<p>Celebration Packages</p>': '<p>Paquetes de celebración</p>',
  '<p>Drinks Packages</p>': '<p>Paquetes de bebidas</p>',
  '<p>Vip</p>': '<p>Vip</p>',
  '<p>Garden</p>': '<p>Garden</p>',
  '<p>Sunset</p>': '<p>Sunset</p>',
  '<p>O Lounge</p>': '<p>O Lounge</p>',
  'The Boutique': 'La Boutique',
  'Recruitment': 'Empleo',
  // --- Títulos de hero / sección ---
  'The Ultimate Day Club Experience': 'La experiencia day club definitiva',
  'POOL PARTIES PERFECTED': 'POOL PARTIES PERFECCIONADAS',
  'Book a Bed for<br>\n2026 Now': 'Reserva tu cama para<br>\n2026 ya',
  'Ibiza Party Calendar': 'Calendario de fiestas de Ibiza',
  'Celebration Packages': 'Paquetes de celebración',
  'Drinks Packages': 'Paquetes de bebidas',
  'Drink Packages': 'Paquetes de bebidas',
  'The Restaurant': 'El restaurante',
  'Restaurant': 'Restaurante',
  'Contact Us': 'Contacto',
  'Work With Us': 'Trabaja con nosotros',
  'Events Calendar': 'Calendario de eventos',
  'Open Positions': 'Ofertas de empleo',
  'Partners': 'Socios',
  'Press': 'Prensa',
  // --- Restaurante ---
  'Open Daily': 'Abierto cada día',
  'Taste the Mediterranean fusion cuisine': 'Prueba la cocina de fusión mediterránea',
  // --- Marquee ---
  '<p>Limited beds and tickets available — <strong>BOOKING SOON!</strong></p>':
    '<p>Plazas y entradas limitadas — <strong>¡RESERVA PRONTO!</strong></p>',
  '<p>Life should be <strong>celebrated</strong></p>':
    '<p>La vida hay que <strong>celebrarla</strong></p>',
  // --- FooterSlider ---
  'Incredible Events': 'Eventos increíbles',
  'What our staff say about us': 'Lo que dice nuestro equipo de nosotros',
  'Never the same': 'Nunca igual',
  'There’s a reason why Ibiza is the party capital of the world':
    'Hay una razón por la que Ibiza es la capital mundial de la fiesta',
  'Taste the Mediterranean fusion cuisine ': 'Prueba la cocina de fusión mediterránea ',
  'Our restaurant brings tantalising flavours to your plate':
    'Nuestro restaurante lleva sabores irresistibles a tu plato',
  'Experience Bonito and our other stunning hotel options!':
    '¡Descubre Bonito y nuestras otras espectaculares opciones de hotel!',
  'Stay with us and Party with us': 'Alójate con nosotros y disfruta de la fiesta',
  // --- Intro home (TextAndLink) ---
  '<h2>For over 10 years, O Beach Ibiza has been synonymous with the ultimate day club experience. Soak up the Balearic sunshine and Ibiza spirit with daily parties for every music taste and mood.<p></p>\n</h2>':
    '<h2>Desde hace más de 10 años, O Beach Ibiza es sinónimo de la experiencia day club definitiva. Disfruta del sol balear y el espíritu de Ibiza con fiestas diarias para todos los gustos musicales y estados de ánimo.<p></p>\n</h2>',
  // --- Intro calendario de eventos ---
  'There’s a reason why Ibiza is the party capital of the world—let us show you any day of the week this summer with our Ibiza party calendar.':
    'Hay una razón por la que Ibiza es la capital mundial de la fiesta: déjanos mostrártelo cualquier día de la semana este verano con nuestro calendario de fiestas de Ibiza.',
  // --- ComingSoon (avisos de reserva por área) ---
  'To book the Garden, please select an event from our calendar':
    'Para reservar el Garden, selecciona un evento en nuestro calendario',
  'In order to book the VIP area, please select an event from our calendar':
    'Para reservar la zona VIP, selecciona un evento en nuestro calendario',
  'To book a spot in the O Beach Lounge, please select an event from our calendar':
    'Para reservar un sitio en el O Beach Lounge, selecciona un evento en nuestro calendario',
  'To book a spot in the Sunset Roof Garden, please select an event from our calendar':
    'Para reservar un sitio en el Sunset Roof Garden, selecciona un evento en nuestro calendario',
  // --- Áreas (day club) ---
  'VIP Garden Lounge': 'VIP Garden Lounge',
  'Sunset Roof Garden': 'Sunset Roof Garden',
  '<p>Indulge in a premium selection of beds and tables in an exclusive area with prime viewing of the day club and your own personal waiter who will ensure all you have to worry about is enjoying every moment of the day.</p>':
    '<p>Disfruta de una selección premium de camas y mesas en una zona exclusiva con vistas privilegiadas al day club y tu propio camarero personal, que se encargará de que lo único que tengas que hacer sea disfrutar de cada momento del día.</p>',
  '<p>If you like being in the centre of the action, then this is the area for you. Either plot up poolside, close to the DJ booth or grab a cocktail and jump in your own jacuzzi while having your own dedicated waiter service all day long.</p>':
    '<p>Si te gusta estar en el centro de la acción, esta es tu zona. Colócate junto a la piscina, cerca de la cabina del DJ, o tómate un cóctel y métete en tu propio jacuzzi mientras disfrutas de servicio de camarero dedicado todo el día.</p>',
  '<p>Overlooking the iconic sunset and Mediterranean sea, the roof garden also sits above the day club giving you perfect aerial views of all of the action below and when you want to take a dip or go to the dancefloor, your beds will be ready and waiting for whenever you want to return.</p>':
    '<p>Con vistas a la icónica puesta de sol y al mar Mediterráneo, el roof garden se sitúa sobre el day club ofreciéndote vistas aéreas perfectas de toda la acción, y cuando quieras darte un baño o ir a la pista de baile, tus camas estarán listas y esperándote para cuando quieras volver.</p>',
  '<p>Our secret VIP garden, perfect for groups that want a little bit of seclusion from the main action but still have full access to the VIP and club.</p>':
    '<p>Nuestro jardín VIP secreto, perfecto para grupos que buscan algo de intimidad frente a la acción principal pero manteniendo acceso completo a la zona VIP y al club.</p>',
  // --- Partners ---
  'O Beach Ibiza offers a unique, lavish and fun lifestyle experience within a poolside environment enabling our customers to luxuriate in high-end service and incredible beautiful surroundings with a credible soundtrack and world class entertainment.':
    'O Beach Ibiza ofrece una experiencia de estilo de vida única, lujosa y divertida en un entorno junto a la piscina, donde nuestros clientes se deleitan con un servicio de alta gama, un entorno increíblemente bello, una banda sonora con criterio y entretenimiento de talla mundial.',
};

const it: Dict = {
  'VIEW': 'VEDI',
  'Explore': 'Esplora',
  'Book Now': 'Prenota ora',
  'View All': 'Vedi tutto',
  'Book Your Bed': 'Prenota il tuo lettino',
  'View Calendar': 'Vedi calendario',
  'Be Social': 'Seguici',
  'Recent posts': 'Articoli recenti',
  'Our Packages': 'I nostri pacchetti',
  'Restaurant Menu': 'Menù del ristorante',
  'Current Job Positions ': 'Posizioni aperte attuali ',
  'Read More': 'Leggi di più',
  'Be Social': 'Seguici',
  'Follow us': 'Seguici',
  'Limited beds and tickets available BOOK TODAY': 'Lettini e biglietti limitati PRENOTA OGGI',
  'Day Club': 'Day Club',
  'Bed Menus': 'Menù lettini',
  '<p>Day Club</p>': '<p>Day Club</p>',
  '<p>Restaurant</p>': '<p>Ristorante</p>',
  '<p>Recruitment</p>': '<p>Lavora con noi</p>',
  '<p>The Boutique</p>': '<p>La Boutique</p>',
  '<p>Events Calendar</p>': '<p>Calendario eventi</p>',
  '<p>Celebration Packages</p>': '<p>Pacchetti festa</p>',
  '<p>Drinks Packages</p>': '<p>Pacchetti drink</p>',
  '<p>Vip</p>': '<p>Vip</p>',
  '<p>Garden</p>': '<p>Garden</p>',
  '<p>Sunset</p>': '<p>Sunset</p>',
  '<p>O Lounge</p>': '<p>O Lounge</p>',
  'The Boutique': 'La Boutique',
  'Recruitment': 'Lavora con noi',
  'The Ultimate Day Club Experience': 'L’esperienza day club definitiva',
  'POOL PARTIES PERFECTED': 'POOL PARTY PERFEZIONATE',
  'Book a Bed for<br>\n2026 Now': 'Prenota un lettino per il<br>\n2026 ora',
  'Ibiza Party Calendar': 'Calendario delle feste di Ibiza',
  'Celebration Packages': 'Pacchetti festa',
  'Drinks Packages': 'Pacchetti drink',
  'Drink Packages': 'Pacchetti drink',
  'The Restaurant': 'Il ristorante',
  'Restaurant': 'Ristorante',
  'Contact Us': 'Contatti',
  'Work With Us': 'Lavora con noi',
  'Events Calendar': 'Calendario eventi',
  'Open Positions': 'Posizioni aperte',
  'Partners': 'Partner',
  'Press': 'Stampa',
  'Open Daily': 'Aperto ogni giorno',
  'Taste the Mediterranean fusion cuisine': 'Assapora la cucina fusion mediterranea',
  '<p>Limited beds and tickets available — <strong>BOOKING SOON!</strong></p>':
    '<p>Lettini e biglietti limitati — <strong>PRENOTA PRESTO!</strong></p>',
  '<p>Life should be <strong>celebrated</strong></p>':
    '<p>La vita va <strong>celebrata</strong></p>',
  'Incredible Events': 'Eventi incredibili',
  'What our staff say about us': 'Cosa dice di noi il nostro staff',
  'Never the same': 'Mai uguale',
  'There’s a reason why Ibiza is the party capital of the world':
    'C’è un motivo per cui Ibiza è la capitale mondiale della festa',
  'Our restaurant brings tantalising flavours to your plate':
    'Il nostro ristorante porta sapori irresistibili nel tuo piatto',
  'Experience Bonito and our other stunning hotel options!':
    'Scopri Bonito e le nostre altre splendide opzioni di hotel!',
  'Stay with us and Party with us': 'Soggiorna con noi e festeggia con noi',
  '<h2>For over 10 years, O Beach Ibiza has been synonymous with the ultimate day club experience. Soak up the Balearic sunshine and Ibiza spirit with daily parties for every music taste and mood.<p></p>\n</h2>':
    '<h2>Da oltre 10 anni O Beach Ibiza è sinonimo dell’esperienza day club definitiva. Goditi il sole delle Baleari e lo spirito di Ibiza con feste quotidiane per ogni gusto musicale e stato d’animo.<p></p>\n</h2>',
  'There’s a reason why Ibiza is the party capital of the world—let us show you any day of the week this summer with our Ibiza party calendar.':
    'C’è un motivo per cui Ibiza è la capitale mondiale della festa: lascia che te lo mostriamo ogni giorno della settimana quest’estate con il nostro calendario delle feste di Ibiza.',
  'To book the Garden, please select an event from our calendar':
    'Per prenotare il Garden, seleziona un evento dal nostro calendario',
  'In order to book the VIP area, please select an event from our calendar':
    'Per prenotare l’area VIP, seleziona un evento dal nostro calendario',
  'To book a spot in the O Beach Lounge, please select an event from our calendar':
    'Per prenotare un posto nella O Beach Lounge, seleziona un evento dal nostro calendario',
  'To book a spot in the Sunset Roof Garden, please select an event from our calendar':
    'Per prenotare un posto nel Sunset Roof Garden, seleziona un evento dal nostro calendario',
  'VIP Garden Lounge': 'VIP Garden Lounge',
  'Sunset Roof Garden': 'Sunset Roof Garden',
  '<p>Indulge in a premium selection of beds and tables in an exclusive area with prime viewing of the day club and your own personal waiter who will ensure all you have to worry about is enjoying every moment of the day.</p>':
    '<p>Concediti una selezione premium di lettini e tavoli in un’area esclusiva con vista privilegiata sul day club e un cameriere personale che farà in modo che l’unico tuo pensiero sia goderti ogni momento della giornata.</p>',
  '<p>If you like being in the centre of the action, then this is the area for you. Either plot up poolside, close to the DJ booth or grab a cocktail and jump in your own jacuzzi while having your own dedicated waiter service all day long.</p>':
    '<p>Se ti piace stare al centro dell’azione, questa è l’area che fa per te. Sistemati a bordo piscina, vicino alla consolle del DJ, oppure prendi un cocktail e tuffati nella tua jacuzzi privata con servizio di cameriere dedicato per tutto il giorno.</p>',
  '<p>Overlooking the iconic sunset and Mediterranean sea, the roof garden also sits above the day club giving you perfect aerial views of all of the action below and when you want to take a dip or go to the dancefloor, your beds will be ready and waiting for whenever you want to return.</p>':
    '<p>Affacciato sull’iconico tramonto e sul mar Mediterraneo, il roof garden si trova sopra il day club offrendoti viste aeree perfette su tutta l’azione sottostante; e quando vorrai fare un tuffo o andare in pista, i tuoi lettini saranno pronti ad attenderti per quando vorrai tornare.</p>',
  '<p>Our secret VIP garden, perfect for groups that want a little bit of seclusion from the main action but still have full access to the VIP and club.</p>':
    '<p>Il nostro giardino VIP segreto, perfetto per i gruppi che desiderano un po’ di riservatezza rispetto all’azione principale pur mantenendo pieno accesso all’area VIP e al club.</p>',
  'O Beach Ibiza offers a unique, lavish and fun lifestyle experience within a poolside environment enabling our customers to luxuriate in high-end service and incredible beautiful surroundings with a credible soundtrack and world class entertainment.':
    'O Beach Ibiza offre un’esperienza di lifestyle unica, sfarzosa e divertente in un ambiente a bordo piscina, permettendo ai nostri clienti di concedersi un servizio di alto livello, un contesto di straordinaria bellezza, una colonna sonora di qualità e intrattenimento di livello mondiale.',
};

const fr: Dict = {
  'VIEW': 'VOIR',
  'Explore': 'Explorer',
  'Book Now': 'Réservez',
  'View All': 'Tout voir',
  'Book Your Bed': 'Réservez votre lit',
  'View Calendar': 'Voir le calendrier',
  'Be Social': 'Suivez-nous',
  'Recent posts': 'Articles récents',
  'Our Packages': 'Nos formules',
  'Restaurant Menu': 'Carte du restaurant',
  'Current Job Positions ': 'Postes à pourvoir ',
  'Read More': 'Lire la suite',
  'Be Social': 'Suivez-nous',
  'Follow us': 'Suivez-nous',
  'Limited beds and tickets available BOOK TODAY': 'Lits et billets en nombre limité RÉSERVEZ AUJOURD’HUI',
  'Day Club': 'Day Club',
  'Bed Menus': 'Menus des lits',
  '<p>Day Club</p>': '<p>Day Club</p>',
  '<p>Restaurant</p>': '<p>Restaurant</p>',
  '<p>Recruitment</p>': '<p>Recrutement</p>',
  '<p>The Boutique</p>': '<p>La Boutique</p>',
  '<p>Events Calendar</p>': '<p>Calendrier des événements</p>',
  '<p>Celebration Packages</p>': '<p>Formules célébration</p>',
  '<p>Drinks Packages</p>': '<p>Formules boissons</p>',
  '<p>Vip</p>': '<p>Vip</p>',
  '<p>Garden</p>': '<p>Garden</p>',
  '<p>Sunset</p>': '<p>Sunset</p>',
  '<p>O Lounge</p>': '<p>O Lounge</p>',
  'The Boutique': 'La Boutique',
  'Recruitment': 'Recrutement',
  'The Ultimate Day Club Experience': 'L’expérience day club ultime',
  'POOL PARTIES PERFECTED': 'POOL PARTIES PERFECTIONNÉES',
  'Book a Bed for<br>\n2026 Now': 'Réservez un lit pour<br>\n2026 maintenant',
  'Ibiza Party Calendar': 'Calendrier des fêtes d’Ibiza',
  'Celebration Packages': 'Formules célébration',
  'Drinks Packages': 'Formules boissons',
  'Drink Packages': 'Formules boissons',
  'The Restaurant': 'Le restaurant',
  'Restaurant': 'Restaurant',
  'Contact Us': 'Contact',
  'Work With Us': 'Travaillez avec nous',
  'Events Calendar': 'Calendrier des événements',
  'Open Positions': 'Postes à pourvoir',
  'Partners': 'Partenaires',
  'Press': 'Presse',
  'Open Daily': 'Ouvert tous les jours',
  'Taste the Mediterranean fusion cuisine': 'Goûtez la cuisine fusion méditerranéenne',
  '<p>Limited beds and tickets available — <strong>BOOKING SOON!</strong></p>':
    '<p>Lits et billets en nombre limité — <strong>RÉSERVEZ VITE !</strong></p>',
  '<p>Life should be <strong>celebrated</strong></p>':
    '<p>La vie mérite d’être <strong>célébrée</strong></p>',
  'Incredible Events': 'Des événements incroyables',
  'What our staff say about us': 'Ce que notre équipe dit de nous',
  'Never the same': 'Jamais pareil',
  'There’s a reason why Ibiza is the party capital of the world':
    'Il y a une raison pour laquelle Ibiza est la capitale mondiale de la fête',
  'Our restaurant brings tantalising flavours to your plate':
    'Notre restaurant apporte des saveurs irrésistibles dans votre assiette',
  'Experience Bonito and our other stunning hotel options!':
    'Découvrez Bonito et nos autres superbes options d’hôtel !',
  'Stay with us and Party with us': 'Séjournez avec nous et faites la fête avec nous',
  '<h2>For over 10 years, O Beach Ibiza has been synonymous with the ultimate day club experience. Soak up the Balearic sunshine and Ibiza spirit with daily parties for every music taste and mood.<p></p>\n</h2>':
    '<h2>Depuis plus de 10 ans, O Beach Ibiza est synonyme de l’expérience day club ultime. Profitez du soleil des Baléares et de l’esprit d’Ibiza avec des fêtes quotidiennes pour tous les goûts musicaux et toutes les humeurs.<p></p>\n</h2>',
  'There’s a reason why Ibiza is the party capital of the world—let us show you any day of the week this summer with our Ibiza party calendar.':
    'Il y a une raison pour laquelle Ibiza est la capitale mondiale de la fête : laissez-nous vous le montrer n’importe quel jour de la semaine cet été avec notre calendrier des fêtes d’Ibiza.',
  'To book the Garden, please select an event from our calendar':
    'Pour réserver le Garden, sélectionnez un événement dans notre calendrier',
  'In order to book the VIP area, please select an event from our calendar':
    'Pour réserver l’espace VIP, sélectionnez un événement dans notre calendrier',
  'To book a spot in the O Beach Lounge, please select an event from our calendar':
    'Pour réserver une place au O Beach Lounge, sélectionnez un événement dans notre calendrier',
  'To book a spot in the Sunset Roof Garden, please select an event from our calendar':
    'Pour réserver une place au Sunset Roof Garden, sélectionnez un événement dans notre calendrier',
  'VIP Garden Lounge': 'VIP Garden Lounge',
  'Sunset Roof Garden': 'Sunset Roof Garden',
  '<p>Indulge in a premium selection of beds and tables in an exclusive area with prime viewing of the day club and your own personal waiter who will ensure all you have to worry about is enjoying every moment of the day.</p>':
    '<p>Offrez-vous une sélection premium de lits et de tables dans un espace exclusif avec vue imprenable sur le day club et votre propre serveur personnel, qui veillera à ce que votre seule préoccupation soit de profiter de chaque instant de la journée.</p>',
  '<p>If you like being in the centre of the action, then this is the area for you. Either plot up poolside, close to the DJ booth or grab a cocktail and jump in your own jacuzzi while having your own dedicated waiter service all day long.</p>':
    '<p>Si vous aimez être au cœur de l’action, c’est l’espace qu’il vous faut. Installez-vous au bord de la piscine, près de la cabine du DJ, ou prenez un cocktail et plongez dans votre propre jacuzzi avec un service de serveur dédié toute la journée.</p>',
  '<p>Overlooking the iconic sunset and Mediterranean sea, the roof garden also sits above the day club giving you perfect aerial views of all of the action below and when you want to take a dip or go to the dancefloor, your beds will be ready and waiting for whenever you want to return.</p>':
    '<p>Surplombant le coucher de soleil emblématique et la mer Méditerranée, le roof garden domine le day club et vous offre des vues aériennes parfaites sur toute l’action en contrebas ; et quand vous voudrez vous baigner ou rejoindre la piste, vos lits seront prêts et vous attendront pour votre retour.</p>',
  '<p>Our secret VIP garden, perfect for groups that want a little bit of seclusion from the main action but still have full access to the VIP and club.</p>':
    '<p>Notre jardin VIP secret, parfait pour les groupes qui souhaitent un peu d’intimité à l’écart de l’action principale tout en gardant un accès complet à l’espace VIP et au club.</p>',
  'O Beach Ibiza offers a unique, lavish and fun lifestyle experience within a poolside environment enabling our customers to luxuriate in high-end service and incredible beautiful surroundings with a credible soundtrack and world class entertainment.':
    'O Beach Ibiza offre une expérience lifestyle unique, somptueuse et festive dans un cadre au bord de la piscine, permettant à nos clients de profiter d’un service haut de gamme, d’un environnement d’une beauté incroyable, d’une bande-son de qualité et de spectacles de classe mondiale.',
};

const de: Dict = {
  'VIEW': 'ANSEHEN',
  'Explore': 'Entdecken',
  'Book Now': 'Jetzt buchen',
  'View All': 'Alle ansehen',
  'Book Your Bed': 'Bett buchen',
  'View Calendar': 'Kalender ansehen',
  'Be Social': 'Folge uns',
  'Recent posts': 'Neueste Beiträge',
  'Our Packages': 'Unsere Pakete',
  'Restaurant Menu': 'Restaurantkarte',
  'Current Job Positions ': 'Aktuelle Stellenangebote ',
  'Read More': 'Mehr lesen',
  'Be Social': 'Folge uns',
  'Follow us': 'Folge uns',
  'Limited beds and tickets available BOOK TODAY': 'Begrenzte Betten und Tickets HEUTE BUCHEN',
  'Day Club': 'Day Club',
  'Bed Menus': 'Bett-Menüs',
  '<p>Day Club</p>': '<p>Day Club</p>',
  '<p>Restaurant</p>': '<p>Restaurant</p>',
  '<p>Recruitment</p>': '<p>Karriere</p>',
  '<p>The Boutique</p>': '<p>Die Boutique</p>',
  '<p>Events Calendar</p>': '<p>Veranstaltungskalender</p>',
  '<p>Celebration Packages</p>': '<p>Feier-Pakete</p>',
  '<p>Drinks Packages</p>': '<p>Getränke-Pakete</p>',
  '<p>Vip</p>': '<p>Vip</p>',
  '<p>Garden</p>': '<p>Garden</p>',
  '<p>Sunset</p>': '<p>Sunset</p>',
  '<p>O Lounge</p>': '<p>O Lounge</p>',
  'The Boutique': 'Die Boutique',
  'Recruitment': 'Karriere',
  'The Ultimate Day Club Experience': 'Das ultimative Day-Club-Erlebnis',
  'POOL PARTIES PERFECTED': 'POOLPARTYS PERFEKTIONIERT',
  'Book a Bed for<br>\n2026 Now': 'Sichere dir jetzt ein Bett für<br>\n2026',
  'Ibiza Party Calendar': 'Ibiza-Party-Kalender',
  'Celebration Packages': 'Feier-Pakete',
  'Drinks Packages': 'Getränke-Pakete',
  'Drink Packages': 'Getränke-Pakete',
  'The Restaurant': 'Das Restaurant',
  'Restaurant': 'Restaurant',
  'Contact Us': 'Kontakt',
  'Work With Us': 'Arbeite mit uns',
  'Events Calendar': 'Veranstaltungskalender',
  'Open Positions': 'Offene Stellen',
  'Partners': 'Partner',
  'Press': 'Presse',
  'Open Daily': 'Täglich geöffnet',
  'Taste the Mediterranean fusion cuisine': 'Probiere die mediterrane Fusionsküche',
  '<p>Limited beds and tickets available — <strong>BOOKING SOON!</strong></p>':
    '<p>Begrenzte Betten und Tickets — <strong>BALD BUCHBAR!</strong></p>',
  '<p>Life should be <strong>celebrated</strong></p>':
    '<p>Das Leben sollte man <strong>feiern</strong></p>',
  'Incredible Events': 'Unglaubliche Events',
  'What our staff say about us': 'Was unser Team über uns sagt',
  'Never the same': 'Nie dasselbe',
  'There’s a reason why Ibiza is the party capital of the world':
    'Es gibt einen Grund, warum Ibiza die Partyhauptstadt der Welt ist',
  'Our restaurant brings tantalising flavours to your plate':
    'Unser Restaurant bringt verführerische Aromen auf deinen Teller',
  'Experience Bonito and our other stunning hotel options!':
    'Erlebe Bonito und unsere weiteren atemberaubenden Hoteloptionen!',
  'Stay with us and Party with us': 'Übernachte bei uns und feiere mit uns',
  '<h2>For over 10 years, O Beach Ibiza has been synonymous with the ultimate day club experience. Soak up the Balearic sunshine and Ibiza spirit with daily parties for every music taste and mood.<p></p>\n</h2>':
    '<h2>Seit über 10 Jahren steht O Beach Ibiza für das ultimative Day-Club-Erlebnis. Genieße die balearische Sonne und den Ibiza-Spirit mit täglichen Partys für jeden Musikgeschmack und jede Stimmung.<p></p>\n</h2>',
  'There’s a reason why Ibiza is the party capital of the world—let us show you any day of the week this summer with our Ibiza party calendar.':
    'Es gibt einen Grund, warum Ibiza die Partyhauptstadt der Welt ist – lass es dich diesen Sommer an jedem Wochentag mit unserem Ibiza-Party-Kalender erleben.',
  'To book the Garden, please select an event from our calendar':
    'Um den Garden zu buchen, wähle bitte eine Veranstaltung in unserem Kalender',
  'In order to book the VIP area, please select an event from our calendar':
    'Um den VIP-Bereich zu buchen, wähle bitte eine Veranstaltung in unserem Kalender',
  'To book a spot in the O Beach Lounge, please select an event from our calendar':
    'Um einen Platz in der O Beach Lounge zu buchen, wähle bitte eine Veranstaltung in unserem Kalender',
  'To book a spot in the Sunset Roof Garden, please select an event from our calendar':
    'Um einen Platz im Sunset Roof Garden zu buchen, wähle bitte eine Veranstaltung in unserem Kalender',
  'VIP Garden Lounge': 'VIP Garden Lounge',
  'Sunset Roof Garden': 'Sunset Roof Garden',
  '<p>Indulge in a premium selection of beds and tables in an exclusive area with prime viewing of the day club and your own personal waiter who will ensure all you have to worry about is enjoying every moment of the day.</p>':
    '<p>Genieße eine Premium-Auswahl an Betten und Tischen in einem exklusiven Bereich mit bestem Blick auf den Day Club und deinem persönlichen Kellner, der dafür sorgt, dass du dich um nichts kümmern musst, außer jeden Moment des Tages zu genießen.</p>',
  '<p>If you like being in the centre of the action, then this is the area for you. Either plot up poolside, close to the DJ booth or grab a cocktail and jump in your own jacuzzi while having your own dedicated waiter service all day long.</p>':
    '<p>Wenn du gern mitten im Geschehen bist, ist dies dein Bereich. Mach es dir am Pool nahe der DJ-Booth bequem oder schnapp dir einen Cocktail und spring in deinen eigenen Whirlpool – mit eigenem Kellnerservice den ganzen Tag.</p>',
  '<p>Overlooking the iconic sunset and Mediterranean sea, the roof garden also sits above the day club giving you perfect aerial views of all of the action below and when you want to take a dip or go to the dancefloor, your beds will be ready and waiting for whenever you want to return.</p>':
    '<p>Mit Blick auf den ikonischen Sonnenuntergang und das Mittelmeer liegt der Roof Garden über dem Day Club und bietet dir perfekte Ausblicke von oben auf das gesamte Geschehen; und wenn du ins Wasser springen oder auf die Tanzfläche willst, stehen deine Betten bereit und warten auf deine Rückkehr.</p>',
  '<p>Our secret VIP garden, perfect for groups that want a little bit of seclusion from the main action but still have full access to the VIP and club.</p>':
    '<p>Unser geheimer VIP-Garten, perfekt für Gruppen, die etwas Abgeschiedenheit vom Hauptgeschehen möchten und trotzdem vollen Zugang zum VIP-Bereich und Club haben.</p>',
  'O Beach Ibiza offers a unique, lavish and fun lifestyle experience within a poolside environment enabling our customers to luxuriate in high-end service and incredible beautiful surroundings with a credible soundtrack and world class entertainment.':
    'O Beach Ibiza bietet ein einzigartiges, luxuriöses und unterhaltsames Lifestyle-Erlebnis in einer Umgebung direkt am Pool, in der unsere Gäste erstklassigen Service, eine unglaublich schöne Umgebung, einen anspruchsvollen Soundtrack und Weltklasse-Entertainment genießen.',
};

const dict: Record<Locale, Dict> = { en: {}, es, it, fr, de };

/** Devuelve un traductor de contenido para el locale dado (cae a inglés). */
export function useContent(locale: string | undefined) {
  const l = (locale && locale in dict ? locale : defaultLocale) as Locale;
  const table = dict[l];
  return (s: string | undefined | null): string => {
    if (s == null) return s as any;
    return table[s] ?? table[s.trim()] ?? s;
  };
}
