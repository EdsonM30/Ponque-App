/*
  ============================================
  CONTENIDO DEL CALENDARIO  ✏️  (edita aquí)
  ============================================
  Cada casilla tiene:
    fecha:   el día en que se desbloquea (AAAA-MM-DD). No la cambies.
    titulo:  un título corto que se ve al abrir la casilla.
    mensaje: el texto. Puedes usar \n para un salto de línea.
    emoji:   (opcional) un emoji grande que aparece arriba.
    imagen:  (opcional) ruta a una foto dentro de la carpeta "fotos",
             por ejemplo "img/dia1.jpg". Déjalo en "" si no hay foto.

  Ojo: cada texto va entre comillas "..." y cada casilla termina con una coma.
  Si dentro del texto necesitas comillas, usa comillas simples ' '.
*/

const TITULO_APP = "Calendario de Adviento (de Ponqué a Ponqué)";
const SUBTITULO_APP = "Para Val 🌀: \nHola, chiquilla; esto te lo hice con mucho cariño, llevo trabajando un ratillo en esto ya.\nTe prometí que te haría alguna app y mira lo que cociné 🚬. Espero que genuinamente te guste, me divertí durante el proceso y fue aumentando mi emoción por verte (loool, ya casi).\nTe quiero, mi amor."

const CONTENIDO = [
  { fecha: "2026-12-07", emoji: "🤏", titulo: "Día 1",  mensaje: "Este es un calendario de adviento chiquitito (como tú), diario podrás desbloquear una casilla nueva con algo significativo/relacionado con nosotros. Btw, a partir de que leas esto, faltan 30 días para vernos. Espero que te guste, muak :)", imagen: "img/dia1.jpg" },
  { fecha: "2026-12-08", emoji: "🥡", titulo: "Día 2",  mensaje: "Recuerdas qué estábamos haciendo hace 1 año? Pues cada quién estaba en su casa xd, porque volamos el 4, pero yo sé que te estaba extrañando un chingo mientras ayudaba a mi ma con Ian lol", imagen: "img/dia2.jpg" },
  { fecha: "2026-12-09", emoji: "🎴", titulo: "Día 3",  mensaje: "Nuestra primer foto, así intentaba tener mi primer approach contigo (un completo fail, tú ni bola me dabas), pero escogí el putísimo peor filtro", imagen: "img/dia3.jpg" },
  { fecha: "2026-12-10", emoji: "🪆", titulo: "Día 4",  mensaje: "Hace 1 año te estaba armando tu lego, el cual próximamente tendrás la dicha de conocer en persona por fin. Ella ya conoció L.A., Chicago, Oaxaca, Monterrey y el gran Toluca", imagen: "img/dia4.jpg" },
  { fecha: "2026-12-11", emoji: "🚬", titulo: "Día 5",  mensaje: "La primera vez que dormimos juntos, en el bendito Sta. Verónica (cumple de Terry, btw), absolut cinema 🚬", imagen: "img/dia5.jpg" },
  { fecha: "2026-12-12", emoji: "🪩", titulo: "Día 6",  mensaje: "El desprecio que tu cara expresa es para llorar 💀, pero, a pesar de eso, aquí andamos. No consigo que no me hagas caras (me gusta que me hagas), pero ya es diferente, manyas?", imagen: "img/dia6.jpg" },
  { fecha: "2026-12-13", emoji: "🧋", titulo: "Día 7",  mensaje: "Ellos eran matcha-latte? 💜 ", imagen: "img/dia7.jpg" },
  { fecha: "2026-12-14", emoji: "🎬", titulo: "Día 8",  mensaje: "Cenar juntos viendo GG neta era todo lo que estaba bien al terminar el día, cuando te llevaba pancito para cenar porque me tocaba clase en la sede cerca a la panadería", imagen: "img/dia8.jpg" },
  { fecha: "2026-12-15", emoji: "🍥", titulo: "Día 9",  mensaje: "Guatapé, lugar donde previo a esa foto tuvimos una de las pláticas que más nos hicieron crecer como vínculo y al menos a mí, como persona. Ah, y donde nació un pasito de baile con la de 'Bicicleta - Shakira', a ver si recurdas cuál (pista: en el verso de mi 'mi corazón latiendo por ti')", imagen: "img/dia9.jpg" },
  { fecha: "2026-12-16", emoji: "🫐", titulo: "Día 10", mensaje: "No sé si para este punto ya fuiste lo suficientemente observadora como para percatarte de que la mayoría de casillas tiene emojis relacionados a ti o que los vi mientras hacia esto y me recordaron a ti. Tomé los nuestros (2 xd), los de tu perfil de ig y los demás pues los que me dieran vibe de ti 🧘. La foto es de todos los que escogí xd", imagen: "img/dia10.jpg" },
  { fecha: "2026-12-17", emoji: "🧎‍♂️", titulo: "Día 11", mensaje: "Esta foto me hace sentir como el emoji de la casilla de hoy, neta me encanta, me siento como niño chiquito al ver como me platas un besote", imagen: "img/dia11.jpg" },
  { fecha: "2026-12-18", emoji: "🫖", titulo: "Día 12", mensaje: "Coco loco contigo y playita al fallo (2 veces repetimos exactamente el mismo plan, de ambas tengo foto)", imagen: "img/dia12.jpg" },
  { fecha: "2026-12-19", emoji: "🫂", titulo: "Día 13", mensaje: "Desvelados, estabas encima de mí a escondidas lol, y salió una fotaza, me encanta", imagen: "img/dia14.jpg" },
  { fecha: "2026-12-20", emoji: "🍫", titulo: "Día 14", mensaje: "Crudeando pero en medallo, me acuerdo que fue día de hacernos weyes al 100 en el hotel (andabas de quejumbrosita por la cruda)", imagen: "img/dia13.jpg" },
  { fecha: "2026-12-21", emoji: "🪬", titulo: "Día 15", mensaje: "Jaksksja el día que te cambiaste la toalla en la camioneta de Sta. Martha loool. Aparte de eso, veníamos bien a gusto viendo GG", imagen: "img/dia15.jpg" },
  { fecha: "2026-12-22", emoji: "😚", titulo: "Día 16", mensaje: "Cuando parecía bebito aventándome de la cascada y tú grabándome como mamá xd", imagen: "img/dia16.jpg" },
  { fecha: "2026-12-23", emoji: "🪮", titulo: "Día 17", mensaje: "En esta foto me siento como papá joven recién casado 🫃 (cualquier cosa decía)", imagen: "img/dia17.jpg" },
  { fecha: "2026-12-24", emoji: "🦈", titulo: "Nochebuena", mensaje: "Celebras nochebuena? No estoy seguro, nosotros como tal no, nada más es arreglarse para la cena en la nochecita. Anyways, por si sí o por si no, feliz nochebuena mi amor? No estoy seguro de qué se dice equisde", imagen: "" },
  { fecha: "2026-12-25", emoji: "🍸", titulo: "¡Feliz Navidad!", mensaje: "Feliz Navidad, mami. Espero que la estés pasando increíble con tu fam. Te mando un besote y un abracito.", imagen: "img/dia19.jpg" },
  { fecha: "2026-12-26", emoji: "🥐", titulo: "Día 20", mensaje: "El tt que nunca terminaste de hacer y los videos se perdieron en tu cel, solo me quedé con uno yo 😪. Tenía bastante potencial, habrá que hacerlo en lima", imagen: "img/dia20.jpg" },
  { fecha: "2026-12-27", emoji: "🧘", titulo: "Día 21", mensaje: "El lienzo que tampoco terminamos, pero que a gusto la pasamos ese día chingao. Vimos la de past lives, tremendo mid de película, decepcionó", imagen: "img/dia21.jpg" },
  { fecha: "2026-12-28", emoji: "⛰️", titulo: "Día 22", mensaje: "Lo más cercano que hemos tenido a un hike, ya ansío tener uno de verdad en Cusco", imagen: "img/dia22.jpg" },
  { fecha: "2026-12-29", emoji: "👹", titulo: "Día 23", mensaje: "Tu primera banqueteada jaksja, sigo sin creerme que te puse a banquetear no una, si no, 2 veces. El que es verga es verga, mami", imagen: "img/dia23.jpg" },
  { fecha: "2026-12-30", emoji: "🐿️", titulo: "Día 24", mensaje: "El día que solo fuimos a existir al parque a escuchar música acostados en el pasto, comiendo coco y ese mango que no me gustaba con el agua de sandía riquísima", imagen: "img/dia24.jpg" },
  { fecha: "2026-12-31", emoji: "🪭", titulo: "Fin de año", mensaje: "Ya estamos en vísperas de año nuevo, seguro tardarás las horas arreglándote. No te he visto y estoy seguro que te ves bien bonita. Pásala bien mi amor", imagen: "" },
  { fecha: "2027-01-01", emoji: "🍷", titulo: "¡Feliz Año Nuevo!", mensaje: "Seguro te la estás pasando de huevos con tus amigos y te pondrás (o pusiste) pedita, pórtate bien, cabroncita. Espero que la hayas pasado increíble 😚", imagen: "img/dia26.jpg" },
  { fecha: "2027-01-02", emoji: "⛺", titulo: "Día 27", mensaje: "Fue el mismo día que pintamos los lienzos, no tengo mucho que decir, solo meow 🐈‍⬛", imagen: "img/dia27.jpg" },
  { fecha: "2027-01-03", emoji: "🍣", titulo: "Día 28", mensaje: "Mi primera vez en una cineteca fue esa, no recuerdo si vimos primero la de Requiem (o algo así) o la de Mátate, amor; pero sí recuerdo que definitivamente me gustó más la de mátate", imagen: "img/dia28.jpg" },
  { fecha: "2027-01-04", emoji: "🍞", titulo: "Día 29", mensaje: "No sé si esa sonrisita tuya te la sacó la cerveza de chocolate o te la saqué yo (todavía no le dabas ni el primer trago, así que saca tus conclusiones 😘)", imagen: "img/dia29.jpg" },
  { fecha: "2027-01-05", emoji: "🥑", titulo: "Día 30", mensaje: "No cap, la portada de nuestra playlist, la cual tienes abandonada, btw. Comimos crumbl cookies ese día tmb jakjaja", imagen: "img/dia30.jpg" },
  { fecha: "2027-01-06", emoji: "🏝️", titulo: "Reyes", mensaje: "Hoy es día de Reyes acá, se parte rosca y llegan los regalos de los reyes magos a los niños. Ya te contaré si me trajeron algo (spoiler: me van a decir que mi regalo va a ser el viaje con la peruana)", imagen: "" },
  { fecha: "2027-01-07",hora: "23:30", emoji: "🛬", titulo: "Último día", mensaje: "Mi amor, para cuando leas esto, primero dios yo ya estaré volando a Lima, no sabes cuánto he esperado este día, en verdad. Me muero por verte y con el favor de dios ya estamos a unas 6 horas aprox. Te quiero, mi amor. Nos vemos en un ratito.", imagen: "" },
];
