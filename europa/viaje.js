/* EL VIAJE: ciudades, días y guías de museos.
   Para cambiar un horario o una nota, editá este archivo y guardá.

   Cada parada de un día:
   { h: horario, l: clave del lugar (ver lugares.js), t: título (si no usa el del lugar),
     n: nota de tu plan, op: 1 si es opcional, a: "aviso",
     ir: cómo se llega desde la parada anterior con ubicación
         ["pie"]                      -> caminando (minutos y metros salen de rutas.js)
         ["tte", minutos, "detalle", 1] -> transporte; el 1 final = dato de tu itinerario,
                                          sin el 1 = estimación }                       */
const CIUDADES = {
 bcn:{n:"Barcelona",p:"España",c:"#D3222A",t:"#fff",f:"24 al 28 de enero",noches:4,h:"bcnhostel",mapa:"barcelona",
  tips:["Transporte: T-Casual, 10 viajes por unos 13 €. Es personal: cada uno necesita la suya. No sirve para la estación de metro del aeropuerto.","Atardece cerca de las 18:00.","Cuidado con los carteristas en La Rambla, el metro y la playa.","Emergencias: 112."]},
 par:{n:"París",p:"Francia",c:"#0B6E4F",t:"#fff",f:"28 de enero al 1 de febrero",noches:4,h:"parhostel",mapa:"paris",
  tips:["Metro y RER: 2,55 € por viaje según tu plan. Se carga en la tarjeta Navigo Easy o en el celular. El Navigo semanal va de lunes a domingo: llegando un jueves, no suele convenir.","En enero hace entre 2 y 8 °C.","Al entrar a un negocio se saluda: «Bonjour».","Emergencias: 112."]},
 ams:{n:"Ámsterdam",p:"Países Bajos",c:"#E2570B",t:"#fff",f:"1 al 4 de febrero",noches:3,h:"amshostel",mapa:"amsterdam",
  tips:["En metro, tranvía y bus se paga apoyando la tarjeta al subir y al bajar.","No camines por las bicisendas: son las franjas rojizas.","Un «coffeeshop» vende cannabis; para tomar café, buscá un «café» o «koffiehuis».","Entre 2 y 8 °C, con lluvia posible. Emergencias: 112."]},
 lon:{n:"Londres",p:"Reino Unido",c:"#1B3F9C",t:"#fff",f:"4 al 10 de febrero",noches:6,h:"lonhostel",mapa:"londres",
  tips:["Transporte: apoyá siempre la misma tarjeta o celular. Hay tope de gasto diario.","Se paga en libras y casi todo es con tarjeta.","Enchufe distinto, tipo G: hace falta otro adaptador.","Una hora menos que en el resto de Europa.","Para cruzar, los autos vienen por la derecha. Emergencias: 999 o 112."]},
 ber:{n:"Berlín",p:"Alemania",c:"#F2C500",t:"#17171b",f:"10 al 15 de febrero",noches:5,h:"berhostel",mapa:"berlin",
  tips:["Boleto AB para la ciudad; ABC para el aeropuerto y Sachsenhausen. Los de papel se validan antes de subir.","Llevá efectivo: varios bares chicos no toman tarjeta.","Los domingos cierran casi todos los negocios.","Los envases tienen depósito (Pfand): se devuelven en el súper. Emergencias: 112."]},
 prg:{n:"Praga",p:"Chequia",c:"#8C1D40",t:"#fff",f:"15 al 19 de febrero",noches:4,h:"prghostel",mapa:"praga",
  tips:["Se paga en coronas checas. Evitá las casas de cambio de la calle y los cajeros Euronet: sacá de un cajero de banco y rechazá la conversión.","Boletos de 30 o 90 minutos: se compran con tarjeta en tranvías y estaciones.","El empedrado resbala con lluvia o nieve.","Emergencias: 112."]},
 bc2:{n:"Barcelona",p:"España",c:"#D3222A",t:"#fff",f:"19 al 21 de febrero",noches:2,h:"generator",mapa:"barcelona",vuelta:1,
  tips:["Este hostel no es el mismo de la primera vez: es el Generator, en Carrer de Còrsega 373.","Emergencias: 112."]}
};

const DIAS = [
{f:"2027-01-23",c:"bcn",t:"Vuelo a Barcelona",p:[
 {h:"17:00",t:"Sale el vuelo desde Ezeiza",n:"Buenos Aires (EZE) a Barcelona (BCN). Llega el domingo 24 a las 14:20.",ic:"v"}],
 a:["Llevá a mano: pasaporte, pasajes, reservas de los hostels y seguro de viaje.","El Reino Unido pide una autorización electrónica (ETA) a los argentinos. Cuesta £20 y se tramita solo en gov.uk/eta o en la app UK ETA, al menos 3 días hábiles antes."]},

{f:"2027-01-24",c:"bcn",t:"Llegada y costa",p:[
 {h:"14:20",l:"bcnair",n:"Llegada del vuelo.",ic:"v"},
 {h:"15:20–16:00",l:"bcnhostel",n:"Traslado y llegada. Es una estimación: puede demorarse.",ir:["tte",30,"Aerobús hasta Plaça de Catalunya, o tren R2 Nord. Tu plan calcula 5,90 €",1]},
 {h:"16:30–17:30",l:"arctriomf",t:"Arco del Triunfo",ir:["pie"]},
 {h:"16:30–17:30",l:"ciutadella",ir:["pie"]},
 {h:"17:30–19:00",l:"barceloneta",n:"Barrio, playa y vista al Hotel W.",ir:["pie"]},
 {h:"19:00–20:30",l:"maremagnum",ir:["pie"]},
 {h:"20:30–22:00",t:"Cena de tapas",n:"Por la zona o en el hostel."},
 {h:"Después",l:"bcnhostel",t:"Vuelta al hostel",n:"Subiendo por La Rambla.",ir:["pie"]}],
 a:["Día flexible por el vuelo. Si llegan cansados, recorten el paseo por Barceloneta."]},

{f:"2027-01-25",c:"bcn",t:"Barcelona histórica",p:[
 {h:"08:00–09:00",t:"Desayuno en una xurreria",n:"Churros con chocolate. En Carrer de Petritxol, cerca de la catedral, están las granjas más clásicas."},
 {h:"09:00–09:30",l:"palaumusica",n:"Exterior o visita guiada.",ir:["pie"],de:"bcnhostel"},
 {h:"09:30–11:30",l:"born",ir:["pie"]},
 {h:"09:30–11:30",l:"bornccm",ir:["pie"],a:"Los lunes cierra. Podés pasar otro día."},
 {h:"11:30–12:30",l:"placareial",ir:["pie"]},
 {h:"12:30–13:30",l:"boqueria",n:"Mercado y almuerzo.",ir:["pie"]},
 {h:"14:00–17:00",l:"gotico",n:"Catedral, Pont del Bisbe, Plaça del Rei, muralla romana y Sant Felip Neri.",ir:["pie"]},
 {h:"17:00–20:00",l:"catalunya",n:"Paseo y compras.",ir:["pie"]},
 {h:"20:00–22:00",l:"bcnhostel",t:"Cena tranquila en el hostel",ir:["pie"]}],
 a:["Prioridad: disfrutar el Born y el Gótico caminando, sin apurarse.","El Centre de Cultura del Born cierra los lunes, y este día es lunes. La basílica de Santa Maria del Mar y el barrio se recorren igual."]},

{f:"2027-01-26",c:"bcn",t:"Montjuïc y paseo nocturno",p:[
 {h:"08:00–09:00",t:"Desayuno en el hostel"},
 {h:"10:00–13:30",l:"teleferic",ir:["tte",30,"Metro L3 de Catalunya a Paral·lel y funicular de Montjuïc"],de:"bcnhostel",a:"Suele cerrar por revisión anual entre fines de enero y febrero."},
 {h:"10:00–13:30",l:"castell",n:"Castillo y miradores.",ir:["tte",10,"Teleférico. Si está cerrado, bus 150"]},
 {h:"13:30–14:00",t:"Almuerzo tipo picnic",n:"Sándwiches o algo para llevar."},
 {h:"14:00–18:00",l:"pobleespanyol",op:1,n:"A elección según tiempo y ganas.",ir:["tte",20,"Bus 150, que baja hacia Plaça d'Espanya"]},
 {h:"14:00–18:00",l:"caixaforum",op:1,ir:["pie"]},
 {h:"14:00–18:00",l:"arenas",op:1,ir:["pie"]},
 {h:"18:00–19:00",l:"fontmagica",op:1,n:"Solamente si hay espectáculo programado.",ir:["pie"],a:"En invierno el horario publicado es jueves, viernes y sábado a las 20. Este día es martes: lo más probable es que no funcione."},
 {h:"20:30",l:"bcnhostel",t:"Regreso al hostel",ir:["tte",20,"Metro L3 de Espanya a Catalunya"]},
 {h:"21:00",l:"elnacional",op:1,t:"Cena en El Nacional",n:"Y paseo por Passeig de Gràcia, o cena tranquila en el hostel.",ir:["pie"]}],
 a:["Teleférico y funicular de Montjuïc: todos los años cierran unas semanas entre fines de enero y principios de marzo. Todavía no encontré las fechas de 2027. El plan B es el bus 150, que va de Plaça d'Espanya al castillo.","Fuente Mágica: en invierno el horario publicado es de jueves a sábado a las 20. El martes no estaría funcionando. Pueden verla el sábado 20 de febrero, a la vuelta."]},

{f:"2027-01-27",c:"bcn",t:"Gaudí y panorámicas",p:[
 {h:"08:00–09:00",t:"Desayuno en el hostel",n:"Salgan 08:30 para llegar al turno de las 09:00."},
 {h:"09:00–11:00",l:"sagrada",n:"Con entrada anticipada.",ir:["tte",25,"Caminar a Passeig de Gràcia y metro L2 hasta Sagrada Família"],de:"bcnhostel"},
 {h:"11:30–13:30",l:"parkguell",n:"Con entrada anticipada.",ir:["tte",30,"Bus o taxi. Mirá la ruta en vivo"]},
 {h:"13:30–14:00",t:"Almuerzo tipo picnic"},
 {h:"Desde 14:00",l:"bunkers",n:"Horario flexible, según cansancio y traslados.",ir:["pie"],a:"En invierno cierra a las 17:30."},
 {h:"17:30 aprox.",l:"gracia",n:"Paseo por el barrio.",ir:["tte",25,"Bus cuesta abajo. Mirá la ruta en vivo"]},
 {h:"Noche",t:"Cena y bares por Gràcia",n:"O regreso al hostel."},
 {h:"Después",l:"bcnhostel",t:"Vuelta al hostel",ir:["tte",15,"Metro L3 de Fontana a Catalunya"]}],
 a:["Los Búnkers cierran a las 17:30 en invierno, así que el atardecer (cerca de las 18) no se llega a ver desde adentro. Vayan apenas terminen de almorzar.","El tramo entre la Sagrada Familia y el Park Güell es justo: tienen 30 minutos y la entrada es con horario."]},

{f:"2027-01-28",c:"par",t:"Tren a París y Torre Eiffel",p:[
 {h:"07:00–08:00",l:"bcnhostel",t:"Levantarse, desayunar y armar equipaje"},
 {h:"08:30",l:"sants",n:"Buscar andén y embarcar. Salir del hostel a las 08:00.",ir:["tte",20,"Metro L3 de Catalunya a Sants Estació, directo"]},
 {h:"09:20",t:"Sale el tren a París",n:"Barcelona Sants a Gare de Lyon. Llega 16:19.",ic:"t"},
 {h:"16:20",l:"garelyon",t:"Llegada a París, Gare de Lyon",n:"Dejar margen para salir de la estación.",ic:"t"},
 {h:"17:00",l:"parhostel",t:"Llegada al hostel",ir:["tte",20,"RER D de Gare de Lyon a Gare du Nord, 2,55 €"]},
 {h:"18:30–19:15",l:"trocadero",n:"Visita y fotos.",ir:["tte",30,"Metro M4 y M9",1]},
 {h:"19:15–20:30",l:"eiffel",n:"Por fuera: primer encuentro con la torre iluminada.",ir:["pie"]},
 {h:"20:30–22:00",t:"Cena por la zona",n:"Lugar a definir. También puede ser el bar del hostel."},
 {h:"Después",l:"parhostel",t:"Vuelta al hostel",ir:["tte",40,"Metro. Mirá la ruta en vivo"]}],
 a:["El mejor momento en Trocadero es la hora en punto: a las 19:00 la torre destella cinco minutos."],m:"paris"},

{f:"2027-01-29",c:"par",t:"Centro histórico y Louvre",p:[
 {h:"07:30–08:30",t:"Desayuno en el hostel"},
 {h:"08:45–09:30",l:"pantheon",n:"Entrada estimada: 16 €.",ir:["tte",25,"RER B de Gare du Nord a Luxembourg"],de:"parhostel",a:"Abre a las 10:00. A las 8:45 está cerrado."},
 {h:"09:30–10:30",l:"luxemburgo",ir:["pie"]},
 {h:"10:30–11:00",l:"latino",ir:["pie"]},
 {h:"11:00–13:00",l:"notredame",n:"Entrada gratuita. Reservar turno 1 o 2 días antes, o el mismo día.",ir:["pie"]},
 {h:"13:00–13:30",l:"saintechapelle",n:"22 €, si deciden entrar.",ir:["pie"]},
 {h:"14:00–14:30",t:"Almuerzo",n:"Sándwiches o algo para llevar."},
 {h:"14:30–15:30",l:"tuileries",ir:["pie"]},
 {h:"15:30–16:00",l:"concorde",ir:["pie"]},
 {h:"16:00–17:00",l:"champselysees",ir:["pie"]},
 {h:"18:00–21:00",l:"louvre",n:"32 €. Llegar 17:40. Tu guía termina 20:30.",ir:["tte",20,"Metro M1 hasta Palais Royal – Musée du Louvre"]},
 {h:"Después",l:"parhostel",t:"Vuelta al hostel",ir:["tte",25,"Metro M1 a Châtelet y M4 a Gare du Nord"]}],
 a:["El Panteón abre a las 10:00, no a las 8:45. Una forma de acomodarlo: empezar por el Jardín de Luxemburgo a las 9:00, entrar al Panteón a las 10:00 y pasar por el Barrio Latino camino a Notre-Dame.","El Louvre cierra a las 21:00 los viernes, pero empiezan a desalojar las salas a las 20:30."]},

{f:"2027-01-30",c:"par",t:"Palacio de Versalles",m:"versalles",p:[
 {h:"07:40",l:"parhostel",t:"Salida hacia Versalles"},
 {h:"09:00",l:"versalles",t:"Llegada a Versalles",n:"Llegada estimada.",ir:["tte",80,"RER A y Transilien L",1]},
 {h:"09:30–12:30",l:"versalles",n:"27 €, incluye los Trianones.",x:1},
 {h:"12:30–13:00",t:"Almuerzo",n:"Sándwiches o algo para llevar."},
 {h:"13:00–17:00",l:"trianon",n:"El dominio es enorme: prioricen lo que más les interese.",ir:["pie"]},
 {h:"18:40",l:"parhostel",t:"Regreso al hostel",ir:["tte",90,"Tu plan anota «6201 + N13»: confirmalo con la ruta en vivo"]},
 {h:"Desde 18:00",l:"sacrecoeur",op:1,n:"Solo si queda tiempo y energía.",ir:["pie"]},
 {h:"21:00",t:"Cena",n:"Bar o restaurante. Si no salen a Montmartre, cena tranquila."}],
 a:["El Trianon abre recién a las 12:00: el orden de tu plan está bien.","En enero los jardines son gratis y cierran a las 18:00.","Hay dos caminos: el Transilien L deja en Versailles Rive Droite; el RER C, en Versailles Château Rive Gauche, a unos 10 minutos del palacio."]},

{f:"2027-01-31",c:"par",t:"Torre Eiffel, Inválidos y Catacumbas",p:[
 {h:"08:00",t:"Desayuno en el hostel"},
 {h:"08:30–09:00",l:"arctriomphe",n:"Por fuera.",ir:["tte",30,"Metro M2 hasta Charles de Gaulle – Étoile",1],de:"parhostel"},
 {h:"09:30–10:00",l:"trocadero",ir:["pie"]},
 {h:"10:00–12:00",l:"eiffel",n:"Elegir: 14,80 € por escaleras al 2.º piso, o 28 € escaleras y ascensor a la cima.",ir:["pie"],a:"La cima suele cerrar por mantenimiento en enero. Hay tarifas nuevas desde el 11 de enero de 2027."},
 {h:"12:00–13:00",l:"champmars",n:"Paseo y almuerzo.",ir:["pie"]},
 {h:"13:00–17:00",l:"invalides",n:"17 €. Tu guía de bolsillo va de 14:00 a 16:30.",ir:["pie"]},
 {h:"17:40–19:00",l:"catacumbas",n:"31 €, con horario reservado.",ir:["tte",25,"Bus 92, o 40 minutos a pie",1]},
 {h:"20:00–21:00",l:"parhostel",t:"Cena y descanso",ir:["tte",25,"RER B de Denfert-Rochereau a Gare du Nord, directo"]}],
 a:["La cima de la Torre Eiffel cierra todos los años por mantenimiento: en 2026 fue del 5 de enero al 6 de febrero. Es probable que el 31 de enero de 2027 también esté cerrada; no pagues la opción a la cima sin confirmarlo en toureiffel.paris.","Catacumbas: las entradas salen a la venta 7 días antes. Para este domingo, comprá el 24 de enero.","Mañana el tren sale 06:22: dejen todo preparado."]},

{f:"2027-02-01",c:"ams",t:"Llegada y centro histórico",p:[
 {h:"05:00",l:"parhostel",t:"Levantarse y salir"},
 {h:"06:22",l:"garenord",t:"Sale el tren desde Gare du Nord",n:"Llega a Ámsterdam 09:50.",ir:["pie"],ic:"t"},
 {h:"09:50",l:"amscentraal",t:"Llegada a Amsterdam Centraal",ic:"t"},
 {h:"10:00",l:"amshostel",t:"Llegada al hostel y check-in",ir:["pie"]},
 {h:"10:30–19:00",l:"sannicolas",n:"Empieza el recorrido a pie por el centro (5 a 6 horas).",ir:["pie"]},
 {h:"",l:"dancing",n:"Las fachadas del Damrak quedan camino a la plaza Dam.",ir:["pie"]},
 {h:"",l:"dam",n:"Monumento Nacional, Palacio Real y Nieuwe Kerk.",ir:["pie"]},
 {h:"",l:"begijnhof",n:"Por la calle Singel. Abre hasta las 18:00.",ir:["pie"]},
 {h:"",l:"bloemenmarkt",ir:["pie"]},
 {h:"Al atardecer",l:"derosse",n:"Al final de la tarde.",ir:["pie"]},
 {h:"19:00",l:"amshostel",t:"Descanso y ducha",ir:["pie"]},
 {h:"20:30–22:00",t:"Cena por la zona",n:"Dam, Nieuwmarkt o Warmoesstraat. Otras ideas de tu guía: Foodhallen, Café de Jaren, The Pantry."}],
 a:["Tu guía pone las Dancing Houses después del Mercado de Flores. Las puse antes porque están en el Damrak, camino a la plaza Dam."],m:"amsterdam"},

{f:"2027-02-02",c:"ams",t:"Ana Frank, Jordaan y museos",p:[
 {h:"08:00",t:"Desayuno en el hostel"},
 {h:"09:00–10:00",l:"anafrank",n:"16,50 €. Solo online y con horario.",ir:["pie"],de:"amshostel"},
 {h:"10:00–10:30",l:"westerkerk",ir:["pie"]},
 {h:"10:30–12:30",l:"jordaan",n:"Paseo y almuerzo.",ir:["pie"]},
 {h:"13:00–14:30",l:"museumplein",n:"Paseo y almuerzo.",ir:["tte",20,"Tranvía hasta Museumplein, o 30 minutos a pie"]},
 {h:"15:00–16:30",l:"rijks",n:"26,50 €. Cierra a las 17:00.",ir:["pie"]},
 {h:"17:00–19:00",l:"heineken",n:"25 €.",ir:["pie"]},
 {h:"19:30–20:30",l:"amshostel",t:"Descanso y ducha",ir:["tte",20,"Tranvía 24 o metro 52 hacia Centraal"]},
 {h:"20:30",l:"derosse",t:"Bares por el Barrio Rojo",ir:["pie"]}],
 a:["Casa de Ana Frank: las entradas para este día salieron a la venta el martes 22 de diciembre. Si todavía no las compraron, háganlo cuanto antes en annefrank.org, el único sitio oficial."]},

{f:"2027-02-03",c:"ams",t:"Día de bicicleta",p:[
 {h:"10:00",l:"amshostel",t:"Desayuno",n:"O cuando se levanten."},
 {h:"A elección",l:"vondel",ir:["tte",15,"En bici"]},
 {h:"A elección",l:"albertcuyp",n:"De 9:30 a 17:00.",ir:["tte",10,"En bici"]},
 {h:"A elección",l:"ndsm",n:"Ferry gratuito desde atrás de Amsterdam Centraal.",ir:["tte",40,"En bici hasta Centraal y ferry a NDSM (unos 15 minutos de cruce)"]},
 {h:"Noche",l:"amshostel",t:"Vuelta al hostel",n:"Dejen todo listo: mañana salen 04:55.",ir:["tte",25,"Ferry a Centraal"]}],
 a:["Es un recorrido libre: el orden es una sugerencia.","Con la bici: se circula por la derecha, luces obligatorias de noche, y las ruedas se traban en los rieles del tranvía. Crucenlos en ángulo."]},

{f:"2027-02-04",c:"lon",t:"Llegada y Westminster",p:[
 {h:"04:55",l:"amshostel",t:"Levantarse y salir a la estación"},
 {h:"05:10",l:"amscentraal",t:"Controles del Eurostar",n:"El acceso cierra 30 minutos antes de la salida.",ir:["pie"]},
 {h:"06:40",t:"Sale el Eurostar a Londres",n:"Amsterdam Centraal a St Pancras. Llega 09:57, hora de Londres.",ic:"t"},
 {h:"09:57",l:"stpancras",t:"Llegada a St Pancras",ic:"t"},
 {h:"10:30",l:"lonhostel",t:"Dejar el equipaje en el hostel",n:"Es una hora objetivo: contemplen margen.",ir:["tte",30,"Bus 63 o metro. Tu plan anota «N63», que es el servicio nocturno",1]},
 {h:"11:00–13:00",l:"westbridge",n:"Palacio de Westminster por fuera y Downing Street.",ir:["pie"]},
 {h:"13:00–14:30",l:"abbey",n:"£32. Comparte la franja con el almuerzo, por Whitehall o Victoria Embankment.",ir:["pie"],a:"Última entrada 15:30."},
 {h:"15:00–18:00",l:"buckingham",n:"Por fuera.",ir:["pie"]},
 {h:"15:00–18:00",l:"stjames",ir:["pie"]},
 {h:"18:00–19:00",l:"trafalgar",ir:["pie"]},
 {h:"19:00–22:00",l:"piccadilly",n:"Paseo y cena por la zona.",ir:["pie"]},
 {h:"Después",l:"lonhostel",t:"Vuelta al hostel",ir:["tte",20,"Metro Bakerloo de Piccadilly Circus a Lambeth North, directo"]}],
 a:["Para subir al Eurostar piden pasaporte y ETA del Reino Unido aprobada.","En Londres es una hora menos: atrasen el reloj.","La visita a la abadía lleva entre hora y media y dos horas. Entren primero y almuercen después."],m:"londres"},

{f:"2027-02-05",c:"lon",t:"Torre de Londres, la City y National Gallery",p:[
 {h:"07:30–08:00",t:"Desayuno",n:"Bus Cafe o hostel."},
 {h:"08:30–12:00",l:"torre",n:"£38. Prioridad del día.",ir:["tte",28,"Metro Jubilee, £3,10",1],de:"lonhostel"},
 {h:"08:30–12:00",l:"towerbridge",n:"Paseo por el puente.",ir:["pie"]},
 {h:"12:00–15:00",l:"leadenhall",n:"Paseo y almuerzo.",ir:["pie"]},
 {h:"15:00–19:00",l:"millennium",ir:["pie"]},
 {h:"15:00–19:00",l:"covent",n:"Covent Garden y los teatros.",ir:["pie"]},
 {h:"19:00–21:00",l:"natgallery",n:"Gratis. Los viernes abre hasta las 21.",ir:["pie"]},
 {h:"21:00–22:00",t:"Cena o pub",n:"Lugar a definir."},
 {h:"Después",l:"lonhostel",t:"Vuelta al hostel",ir:["tte",20,"Metro Bakerloo de Charing Cross a Lambeth North"]}],
 a:["National Gallery: tu itinerario la pone hoy a las 19, pero tu guía de bolsillo dice lunes 8 de 10 a 12, cuando el plan está en Notting Hill. Dejé la visita acá. Decidan cuál vale y reserven el turno gratuito para ese día."]},

{f:"2027-02-06",c:"lon",t:"Excursión a Oxford",m:"oxford",p:[
 {h:"07:00",l:"lonhostel",t:"Levantarse y prepararse"},
 {h:"08:20",l:"paddington",t:"Sale el tren a Oxford",ir:["tte",25,"Metro Bakerloo desde Lambeth North, directo",1],ic:"t"},
 {h:"09:16",l:"oxstation",t:"Llegada a Oxford",ic:"t"},
 {h:"09:30–10:00",l:"oxcentro",n:"Primer paseo a pie.",ir:["pie"]},
 {h:"10:00–11:00",l:"ashmolean",n:"Gratis.",ir:["pie"]},
 {h:"11:00–12:00",l:"colleges",n:"Paseo por la zona universitaria.",ir:["pie"]},
 {h:"12:00–14:00",l:"coveredmarket",n:"Paseo y almuerzo.",ir:["pie"]},
 {h:"14:30–16:00",l:"bodleian",n:"£30 previstos, con reserva.",ir:["pie"]},
 {h:"16:00–18:00",l:"oxcentro",t:"Paseo final por el centro",ir:["pie"]},
 {h:"18:32",l:"oxstation",t:"Sale el tren a Londres",ir:["pie"],ic:"t"},
 {h:"19:25",l:"paddington",t:"Llegada a Paddington",ic:"t"},
 {h:"20:00–22:00",l:"lonhostel",t:"Vuelta y cena tranquila",ir:["tte",25,"Metro Bakerloo a Lambeth North",1]}],
 a:["Confirmen los trenes unos días antes: los fines de semana suele haber obras.","Los turnos guiados de la Bodleiana se agotan. Reserven apenas abran las fechas."]},

{f:"2027-02-07",c:"lon",t:"Camden y Museo Británico",p:[
 {h:"08:00",t:"Desayuno",n:"Bus Cafe o hostel."},
 {h:"09:00–12:00",l:"camden",ir:["tte",20,"Metro Northern desde Waterloo, £3,10",1],de:"lonhostel"},
 {h:"12:30–13:30",l:"camdenmkt",n:"Almuerzo en el mercado.",ir:["pie"]},
 {h:"14:00–17:00",l:"britishm",n:"Gratis. Conviene reservar turno.",ir:["tte",20,"Metro Northern a Tottenham Court Road, £3,10",1]},
 {h:"17:00–20:00",l:"soho",ir:["pie"]},
 {h:"21:00",t:"Cena o pub",n:"Por la zona o en el hostel."},
 {h:"Después",l:"lonhostel",t:"Vuelta al hostel",ir:["tte",20,"Metro Bakerloo de Oxford Circus a Lambeth North"]}],
 a:["Los domingos las tiendas grandes de Oxford Street cierran a las 18:00. Hagan las compras primero.","En el museo, las salas 7, 9 y 10 cierran a las 15:00: tu guía empieza por ahí."]},

{f:"2027-02-08",c:"lon",t:"Abbey Road, Notting Hill e Historia Natural",p:[
 {h:"07:30–08:30",t:"Desayuno",n:"Bus Cafe o hostel."},
 {h:"09:00–09:30",l:"abbeyroad",n:"Foto en el paso de cebra.",ir:["tte",35,"Metro Jubilee de Waterloo a St John's Wood y 5 minutos a pie"],de:"lonhostel"},
 {h:"10:00–12:00",l:"nottinghill",ir:["tte",30,"Bus o metro. Mirá la ruta en vivo"]},
 {h:"12:00–13:00",l:"portobello",n:"Los lunes hay menos puestos que el sábado.",ir:["pie"]},
 {h:"13:00–14:00",t:"Almuerzo",n:"Lugar a definir."},
 {h:"15:00–17:00",l:"nhm",n:"Gratis. Conviene reservar turno.",ir:["tte",20,"Bus 52 y tramo a pie",1]},
 {h:"Desde 17:00",t:"Tiempo libre",n:"Hasta la cena, a las 21."},
 {h:"21:00",l:"lonhostel",t:"Cena o pub, y vuelta al hostel",ir:["tte",40,"Metro desde South Kensington"]}],
 a:["El bus 52 pasa por Kensington Road, junto al Royal Albert Hall: desde ahí quedan unos 12 minutos a pie hasta el museo."]},

{f:"2027-02-09",c:"lon",t:"Hyde Park y London Eye",p:[
 {h:"08:00",t:"Desayuno",n:"Bus Cafe."},
 {h:"09:00–12:00",l:"hyde",n:"Parque y fuente de Diana.",ir:["tte",30,"Metro Jubilee, £3,10",1],de:"lonhostel"},
 {h:"09:00–12:00",l:"albert",ir:["pie"]},
 {h:"12:00–13:00",t:"Almuerzo",n:"Lugar a definir."},
 {h:"13:30–16:00",l:"tussauds",n:"£27, o £49 combinada con el London Eye.",ir:["tte",30,"Metro hasta Baker Street. Tu plan calcula 20 minutos por Jubilee"]},
 {h:"17:00–18:00",l:"londoneye",n:"Con entrada para horario fijo.",ir:["tte",30,"Metro Bakerloo o Jubilee de Baker Street a Waterloo y 6 minutos a pie"]},
 {h:"Después",l:"lonhostel",t:"Vuelta al hostel",n:"Mañana salen temprano al aeropuerto.",ir:["pie"]}],
 a:["Comparen el pase combinado con las entradas sueltas y confirmen los dos horarios."]},

{f:"2027-02-10",c:"ber",t:"Vuelo y Berlín monumental",p:[
 {h:"07:00",l:"lonhostel",t:"Desayuno y salida",a:"Si desayunan hasta las 08:00 no llegan 08:30: el viaje dura unos 42 minutos. Salgan a las 07:30 o antes."},
 {h:"08:30",l:"lcy",n:"Hora objetivo de llegada.",ir:["tte",42,"Bus y DLR, £3,10",1]},
 {h:"11:00",t:"Sale el vuelo a Berlín",n:"Llega 13:40, hora de Berlín.",ic:"v"},
 {h:"13:40",l:"ber",t:"Llegada a Berlín",n:"Dejar margen para el equipaje.",ic:"v"},
 {h:"14:40",l:"berhostel",t:"Llegada al hostel",ir:["tte",50,"Tren regional o S-Bahn y U-Bahn, con boleto ABC. Tu plan calcula 20 minutos en auto"]},
 {h:"16:00–18:30",l:"brandeburgo",ir:["tte",35,"Transporte público",1]},
 {h:"16:00–18:30",l:"memorialjudio",ir:["pie"]},
 {h:"16:00–18:30",l:"potsdamer",ir:["pie"]},
 {h:"19:00–20:00",l:"reichstag",n:"Gratis, con reserva previa. Llevar pasaporte.",ir:["pie"]},
 {h:"Opcional",l:"tiergarten",op:1,n:"Si queda tiempo.",ir:["pie"]},
 {h:"21:00",t:"Cena en restaurante o bar",n:"Lugar a definir."},
 {h:"Después",l:"berhostel",t:"Vuelta al hostel",ir:["tte",40,"Transporte público"]}],
 a:["El Reichstag se reserva gratis en bundestag.de y piden el nombre completo de cada persona. Los turnos se agotan semanas antes.","Los 20 minutos en auto del aeropuerto al hostel son optimistas. Si el vuelo llega en hora, igual tienen margen hasta las 16."],m:"berlin"},

{f:"2027-02-11",c:"ber",t:"Muro, nazismo y memoria judía",p:[
 {h:"08:00–08:30",t:"Desayuno en el hostel"},
 {h:"09:00–10:30",l:"eastside",ir:["pie"],de:"berhostel"},
 {h:"11:00–13:00",l:"topografia",n:"Gratis.",ir:["tte",30,"Transporte público",1]},
 {h:"13:30–15:00",l:"checkpoint",n:"Paseo y almuerzo por la zona.",ir:["pie"]},
 {h:"15:00–18:00",l:"museojudio",ir:["pie"]},
 {h:"Opcional",l:"bebelplatz",op:1,n:"Paseo si queda tiempo.",ir:["tte",20,"Metro U6 de Hallesches Tor a Unter den Linden"]},
 {h:"21:00",l:"berhostel",t:"Cena en el hostel",ir:["tte",25,"Transporte público"]}],
 a:["Es un día emocionalmente cargado: no hace falta ver todo.","Tu tabla anota «N65 + N2» para ir a Topografía del Terror. Las líneas N son nocturnas: a esa hora usá la ruta en vivo.","Confirmen horario y entrada del Museo Judío para febrero."]},

{f:"2027-02-12",c:"ber",t:"Sachsenhausen e Isla de los Museos",m:"berlin",p:[
 {h:"06:00",l:"berhostel",t:"Levantarse"},
 {h:"08:30–11:30",l:"sachsenhausen",n:"Gratis. Salir del hostel a las 07:00.",ir:["tte",90,"S1 hasta Oranienburg y bus. Boleto ABC",1]},
 {h:"13:30–14:00",l:"nikolai",n:"Visita breve y almuerzo.",ir:["tte",90,"S1 y U8",1]},
 {h:"14:30–16:00",l:"dom",n:"15 €. Visita interior.",ir:["pie"]},
 {h:"16:00–18:00",l:"neues",n:"14 €. Conviene reservar.",ir:["pie"],a:"Suele cerrar a las 18:00: vayan primero a Nefertiti."},
 {h:"18:00–19:00",l:"fernsehturm",n:"La torre, solo por fuera.",ir:["pie"]},
 {h:"Noche",l:"berhostel",t:"Cena y noche libre",ir:["tte",15,"Metro U8 de Alexanderplatz a Heinrich-Heine-Straße, directo"]}],
 a:["Es el día más ajustado del viaje. Si se atrasan, lo más fácil de recortar es Nikolaiviertel.","Que el memorial sea gratuito no incluye el traslado: hace falta boleto ABC.","Llevá abrigo de verdad: el memorial es casi todo al aire libre."]},

{f:"2027-02-13",c:"ber",t:"Berlín occidental",p:[
 {h:"10:00",t:"Desayuno en el hostel"},
 {h:"10:45–11:30",l:"gedachtnis",n:"Gratis.",ir:["tte",35,"Transporte público",1],de:"berhostel"},
 {h:"11:30–12:30",l:"kudamm",n:"Paseo por la avenida.",ir:["pie"]},
 {h:"12:30–13:30",l:"wittenberg",n:"Paseo y almuerzo.",ir:["pie"]},
 {h:"Sin horario",t:"«Vuelta Favott»",n:"Está así en tu itinerario, sin más datos. Si me decís qué es, lo completo."},
 {h:"14:00–15:00",l:"kadewe",ir:["pie"]},
 {h:"15:30–16:30",l:"bikini",ir:["pie"]},
 {h:"Desde 16:30",t:"Tiempo libre",n:"Compras, paseo o descanso."},
 {h:"21:00",l:"berhostel",t:"Cena en el hostel",ir:["tte",35,"Transporte público"]}],
 a:["Aprovechen para comprar hoy: el domingo cierran los negocios y los supermercados."]},

{f:"2027-02-14",c:"ber",t:"Memorial del Muro y Prenzlauer Berg",p:[
 {h:"08:00–08:30",t:"Desayuno en el hostel"},
 {h:"09:00–11:30",l:"wallmemorial",n:"Gratis.",ir:["tte",25,"Metro U8 de Heinrich-Heine-Straße a Bernauer Straße, directo",1],de:"berhostel",a:"El centro de documentación suele abrir a las 10:00. Empezá por la parte al aire libre."},
 {h:"11:30–14:30",l:"mauerpark",n:"Paseo y almuerzo en la feria.",ir:["pie"]},
 {h:"14:30–16:30",l:"prenzlauer",ir:["pie"]},
 {h:"Desde 16:30",t:"Tiempo libre",n:"Última tarde en Berlín."},
 {h:"Noche",l:"berhostel",t:"Vuelta y valija",ir:["tte",30,"Metro U2 a Alexanderplatz y U8"]}],
 a:["Mañana el tren sale 06:23: preparen la valija a la tarde."]},

{f:"2027-02-15",c:"prg",t:"Llegada y Ciudad Vieja",p:[
 {h:"05:00",l:"berhostel",t:"Levantarse y salir"},
 {h:"06:23",l:"berhbf",t:"Sale el tren a Praga",n:"Berlin Hbf a Praha-Holešovice. Llega 10:21.",ir:["tte",30,"Transporte público",1],ic:"t"},
 {h:"10:21",l:"holesovice",t:"Llegada a Praga",ic:"t"},
 {h:"11:00",l:"prghostel",t:"Dejar el equipaje en el hostel",n:"Confirmar que se pueda antes del check-in.",ir:["tte",25,"Metro C a Florenc y B a Národní třída",1]},
 {h:"11:30–12:00",l:"polvora",ir:["pie"]},
 {h:"12:00–12:30",l:"tyn",n:"Confirmar acceso.",ir:["pie"],a:"Los lunes está cerrada. Hoy se ve por fuera."},
 {h:"12:30–14:00",l:"plazavieja",n:"Caminata y almuerzo.",ir:["pie"]},
 {h:"14:00–16:00",l:"orloj",n:"USD 20 previstos.",ir:["pie"]},
 {h:"16:00–18:00",l:"klementinum",n:"USD 16 previstos. Visita guiada con horario.",ir:["pie"]},
 {h:"18:00–20:00",l:"carlos",n:"Caminata y vistas nocturnas.",ir:["pie"]},
 {h:"21:00–22:00",l:"prghostel",t:"Cena tranquila en el hostel",ir:["pie"]}],
 a:["La iglesia de Týn cierra los lunes, y hoy es lunes. En febrero abre de martes a jueves de 10 a 13 y de 15 a 17: el miércoles 17 queda cerca, antes o después de Josefov.","Tu plan indica comprar Orloj y Klementinum el 1 de febrero."],m:"praga"},

{f:"2027-02-16",c:"prg",t:"Castillo y Malá Strana",p:[
 {h:"07:00–08:00",t:"Desayuno en el hostel"},
 {h:"09:00–13:00",l:"castillo",n:"USD 20. Catedral de San Vito y Callejón del Oro.",ir:["tte",20,"Tranvía 22 hasta Pražský hrad, o unos 35 minutos a pie",1],de:"prghostel"},
 {h:"13:30–14:30",t:"Almuerzo",n:"Lugar a definir."},
 {h:"14:30–18:00",l:"mala",n:"Caminata por el barrio.",ir:["pie"]},
 {h:"14:30–18:00",l:"lennon",ir:["pie"]},
 {h:"14:30–18:00",l:"kampa",ir:["pie"]},
 {h:"18:00–20:00",t:"Tiempo libre",n:"Paseo, descanso o café."},
 {h:"20:30–22:00",t:"Cena o bar",n:"Lugar a definir."},
 {h:"Después",l:"prghostel",t:"Vuelta al hostel",ir:["pie"]}],
 a:["El orden permite bajar caminando del Castillo al barrio.","Hay control de seguridad en la entrada: lleven pasaporte y poca carga."]},

{f:"2027-02-17",c:"prg",t:"Barrio Judío y Museo del Comunismo",p:[
 {h:"08:00–09:00",t:"Desayuno en el hostel"},
 {h:"10:00–13:00",l:"josefov",n:"Sinagogas y antiguo cementerio.",ir:["pie"],de:"prghostel"},
 {h:"13:00–14:00",t:"Almuerzo",n:"Lugar a definir."},
 {h:"15:00–17:00",l:"comunismo",n:"16 € previstos.",ir:["pie"]},
 {h:"Después",t:"Tiempo libre",n:"Recorrido a elección."},
 {h:"20:00–22:00",l:"prghostel",t:"Cena tranquila en el hostel",ir:["pie"]}],
 a:["Buen día para entrar a la iglesia de Týn, que el lunes estaba cerrada: abre de 10 a 13 y de 15 a 17.","Los hombres se cubren la cabeza en las sinagogas; suelen dar una kipá en la entrada."]},

{f:"2027-02-18",c:"prg",t:"Vyšehrad y Museo Nacional",p:[
 {h:"07:00–08:00",t:"Desayuno en el hostel"},
 {h:"09:00–12:00",l:"vysehrad",n:"Parque gratis; tours pagos, 15 € previstos.",ir:["pie"],de:"prghostel"},
 {h:"12:30–13:30",t:"Almuerzo",n:"Lugar a definir."},
 {h:"14:30–16:30",l:"museonac",n:"15 € previstos.",ir:["pie"]},
 {h:"Después",t:"Tiempo libre",n:"Paseo o descanso."},
 {h:"20:00–22:00",t:"Cena, bar o joda",n:"Última noche en Praga."},
 {h:"Después",l:"prghostel",t:"Vuelta al hostel",ir:["pie"]}],
 a:["Museo Nacional: sacá la entrada dentro de los 30 días previos, o sea desde el 19 de enero."]},

{f:"2027-02-19",c:"prg",t:"Último paseo y vuelo a Barcelona",p:[
 {h:"09:00–10:00",l:"prghostel",t:"Desayuno y check-out",n:"Preguntar si se puede dejar el equipaje."},
 {h:"Sin horario",t:"Tiempo libre",n:"Último recorrido por Praga."},
 {h:"Opcional",l:"letna",op:1,n:"Mirador del Moldava para el paseo final.",ir:["pie"]},
 {h:"18:00",l:"prgair",n:"Hora sugerida de llegada. El vuelo sale 20:15.",ir:["tte",50,"Metro A a Nádraží Veleslavín y trolebús 59. Sumá el tiempo de buscar las valijas"]},
 {h:"20:15",t:"Sale el vuelo a Barcelona",n:"Llega 22:40.",ic:"v"},
 {h:"22:40",l:"bcnair",t:"Llegada a Barcelona",ic:"v"},
 {h:"Noche",l:"generator",t:"Llegada al hostel Generator",ir:["tte",50,"Aerobús a Plaça de Catalunya y metro o taxi"]}],
 a:["El hostel de esta noche es el Generator, no el St Christopher's. Avisen que llegan cerca de la medianoche."],m:"praga"},

{f:"2027-02-20",c:"bc2",t:"Día libre en Barcelona",p:[
 {h:"Libre",l:"generator",t:"Salida del hostel",n:"Tu itinerario no tiene plan para este día. Estas son ideas para armarlo."},
 {h:"Idea",l:"santpau",op:1,n:"Figura entre los «lugares extra» de tu guía.",ir:["pie"]},
 {h:"Idea",l:"bornccm",op:1,n:"El lunes 25 estaba cerrado; los sábados abre.",ir:["tte",25,"Metro. Mirá la ruta en vivo"]},
 {h:"Idea",l:"mnac",op:1,n:"También está entre tus «lugares extra».",ir:["tte",30,"Metro hasta Espanya"]},
 {h:"20:00",l:"fontmagica",op:1,n:"Los sábados de invierno hay función a las 20:00 y 20:30, según el horario publicado.",ir:["pie"],a:"Suele parar por mantenimiento en invierno. Confirmá el día anterior."},
 {h:"Noche",l:"generator",t:"Vuelta y valija",ir:["tte",30,"Metro"]}],
 a:["Día sin plan en tus itinerarios: todo lo de abajo son sugerencias mías, basadas en los extras de tu guía y en lo que quedó cerrado la primera vez."]},

{f:"2027-02-21",c:"bc2",t:"Vuelta a Buenos Aires",p:[
 {h:"08:00",l:"generator",t:"Salida del hostel"},
 {h:"09:00",l:"bcnair",t:"Aeropuerto de Barcelona",n:"Hora sugerida.",ir:["tte",50,"Metro o taxi a Plaça de Catalunya y Aerobús"]},
 {h:"11:50",t:"Sale el vuelo a Buenos Aires",n:"Tu itinerario indica llegada 09:40 a Aeroparque (AEP), sin aclarar el día.",ic:"v"}],
 a:["El plan anota salida 11:50 y llegada 09:40 a Aeroparque. Eso supone llegar el lunes 22, con escala. Confirmalo en el pasaje."]}
];

/* TRASLADOS ENTRE CIUDADES */
const TRASLADOS = [
 ["2027-01-23","v","Buenos Aires","Barcelona","17:00","14:20 (+1)","EZE a BCN"],
 ["2027-01-28","t","Barcelona","París","09:20","16:19","Sants a Gare de Lyon"],
 ["2027-02-01","t","París","Ámsterdam","06:22","09:50","Gare du Nord a Centraal"],
 ["2027-02-04","t","Ámsterdam","Londres","06:40","09:57","Centraal a St Pancras"],
 ["2027-02-10","v","Londres","Berlín","11:00","13:40","LCY a BER"],
 ["2027-02-15","t","Berlín","Praga","06:23","10:21","Hbf a Holešovice"],
 ["2027-02-19","v","Praga","Barcelona","20:15","22:40","PRG a BCN"],
 ["2027-02-21","v","Barcelona","Buenos Aires","11:50","09:40","BCN a AEP"]
];

/* GUÍAS DE MUSEOS. Cada obra: [nombre, sala, qué es] */
const GUIAS = {
louvre:{n:"Museo del Louvre",c:"par",f:"2027-01-29",h:"18:00 a 20:30",i:["Llegá 17:40: hay control de seguridad.","Dejá 2 o 3 minutos por obra, y más en las que te atrapen.","Empiezan a desalojar las salas a las 20:30."],
 img:["guia-louvre","plano-louvre-2","plano-louvre-1"],s:[
 {h:"18:00–18:25",t:"Ala Denon: escultura",o:[["El esclavo moribundo","Sala 403, planta 0","Miguel Ángel, 1513-1516. Hecho para la tumba del papa Julio II. Más que morir, parece dormirse. A su lado está El esclavo rebelde."],["Victoria de Samotracia","Sala 703, planta 1","La diosa Niké posándose en la proa de un barco, hacia 190 a. C. Se encontró en más de cien pedazos. El viento se nota en la tela."]]},
 {h:"18:25–18:35",t:"Galería de Apolo",o:[["Galería de Apolo","Sala 705, planta 1","Luis XIV la mandó decorar y fue el ensayo de la Galería de los Espejos. Acá se robaron ocho joyas de la Corona en octubre de 2025; puede haber cambios en lo que se exhibe."]]},
 {h:"18:35–18:45",t:"Exploración libre: Renacimiento italiano",o:[]},
 {h:"18:45–19:00",t:"Sala de los Estados",o:[["La Gioconda","Sala 711, planta 1","Leonardo da Vinci, 1503-1519. Mide solo 77 por 53 cm. El esfumado hace que la sonrisa cambie según dónde mires. Su fama mundial explotó con el robo de 1911."],["Las bodas de Caná","Sala 711, planta 1","Veronés, 1563. Está justo enfrente y es la pintura más grande del museo: casi 7 por 10 metros. Napoleón se la llevó de Venecia."]]},
 {h:"19:00–19:15",t:"Grandes pinturas francesas",o:[["La consagración de Napoleón","Sala 702, planta 1","David, 1805-1807. Napoleón corona a Josefina. Su madre no fue a la ceremonia, pero igual aparece pintada en el palco."],["La Libertad guiando al pueblo","Sala 700, planta 1","Delacroix, 1830. Es sobre la revolución de julio de 1830, no sobre la de 1789."],["La balsa de la Medusa","Sala 700, planta 1","Géricault, 1818-1819. Un naufragio real y un escándalo político. El pintor entrevistó a sobrevivientes."]]},
 {h:"19:15–19:50",t:"Ala Sully: Grecia y Egipto",o:[["Venus de Milo","Sala 345, planta 0","Mármol griego del siglo II a. C., hallado en 1820 en la isla de Milos. Nadie sabe qué hacía con los brazos."],["Antigüedades egipcias","Exploración libre, 10 minutos","Sarcófagos, estatuas y objetos funerarios."],["El escriba sentado","Sala 635, planta 1","Hacia 2500 a. C. Sus ojos de cristal de roca parecen seguirte."]]},
 {h:"19:50–20:20",t:"Ala Richelieu",o:[["Código de Hammurabi","Sala 227, planta 0","Babilonia, siglo XVIII a. C. Casi 300 leyes en una piedra de más de 2 metros. De ahí viene «ojo por ojo»."],["Aposentos de Napoleón III","Sala 544, planta 1","Salones del Segundo Imperio, con todo su dorado y terciopelo. Hasta 1989 los usó el Ministerio de Finanzas."]]},
 {h:"20:20–20:30",t:"Salida hacia la Pirámide",o:[]}]},
armee:{n:"Museo del Ejército – Los Inválidos",c:"par",f:"2027-01-31",h:"14:00 a 16:30",i:["Tu itinerario reserva de 13 a 17; la guía usa de 14 a 16:30, así que sobra margen.","Verificá accesos y obras en renovación el mismo día.","Entrada por Place Vauban."],
 img:["guia-armee","plano-armee"],s:[
 {h:"14:00–14:10",t:"Acceso y controles",o:[]},
 {h:"14:10–14:30",t:"Cúpula de Los Inválidos",o:[["Tumba de Napoleón","Bajo la cúpula","Sus restos volvieron de Santa Elena en 1840. Doce Victorias rodean el sarcófago. Para verlo desde arriba hay que inclinarse: queda como una reverencia."],["Tumba del mariscal Foch","Capilla lateral","Comandante aliado en 1918. Ocho soldados de bronce cargan su cuerpo."]]},
 {h:"14:30–14:40",t:"Catedral de San Luis",o:[["Catedral de San Luis","Junto a la cúpula","La iglesia de los soldados. Cuelgan banderas tomadas a los enemigos."]]},
 {h:"14:40–14:45",t:"Patio de Honor",o:[["Patio de Honor","Centro del edificio","Cañones históricos y, en lo alto, una estatua de Napoleón."]]},
 {h:"14:45–15:00",t:"Armas y armaduras antiguas",o:[["Armadura de los leones","Armas antiguas","Armadura de parada del siglo XVI, decorada con cabezas de león. Era para lucirse, no para pelear."]]},
 {h:"15:00–15:40",t:"Época napoleónica",o:[["Napoleón I en el trono imperial","De Luis XIV a Napoleón III","Ingres, 1806. Lo pinta como un dios antiguo. En su momento la criticaron por rígida."],["Bicornio y abrigo de Napoleón","De Luis XIV a Napoleón III","El sombrero se lo ponía de costado para que lo reconocieran en la batalla."],["Collar de la Legión de Honor","De Luis XIV a Napoleón III","Napoleón creó la orden en 1802 para premiar el mérito y no la cuna."],["Napoleón en Fontainebleau","De Luis XIV a Napoleón III","Paul Delaroche lo muestra derrotado, días antes de abdicar en 1814."],["Coraza del carabinero Fauveau","De Luis XIV a Napoleón III","Una bala de cañón la atravesó en Waterloo. Es una de las piezas más impactantes del museo."]]},
 {h:"15:40–16:20",t:"Las dos guerras mundiales",o:[["Taxi del Marne","Primera Guerra","En septiembre de 1914 cientos de taxis de París llevaron soldados al frente."],["Corneta del armisticio","Primera Guerra","Con ella se tocó el alto el fuego en noviembre de 1918."],["Máquina Enigma","Segunda Guerra","Cifraba los mensajes alemanes. Descifrarla ayudó a acortar la guerra."],["Micrófono de la BBC","Segunda Guerra","Recuerda los mensajes de De Gaulle a la Resistencia desde Londres, que empezaron el 18 de junio de 1940."]]},
 {h:"16:20–16:30",t:"Margen libre y salida",o:[]}]},
rijks:{n:"Rijksmuseum",c:"ams",f:"2027-02-02",h:"15:00 a 16:30",i:["Cierra a las 17:00.","Los minutos son ajustados: si algo te atrapa, recortá la exploración libre del final."],
 img:["guia-rijks"],s:[
 {h:"15:00–15:08",t:"Ingreso, piso 2 y Gran Vestíbulo",o:[]},
 {h:"15:08–15:17",t:"Sala 2.8",o:[["Autorretrato de Rembrandt","Sala 2.8","De joven, hacia 1628, con la cara en sombra: estaba probando la luz."],["La ratificación de la Paz de Münster","Sala 2.8","Gerard ter Borch, 1648. El momento en que España reconoce la independencia holandesa. El pintor estuvo ahí y se incluyó."]]},
 {h:"15:17–15:32",t:"Galería de Honor",o:[["El alegre bebedor","Galería de Honor","Frans Hals, hacia 1629. Pinceladas sueltas, como una foto espontánea."],["La lechera","Galería de Honor","Vermeer, hacia 1660. Mirá los puntitos de luz sobre el pan."],["La callejuela","Galería de Honor","Vermeer. Una calle común de Delft; es una de sus dos únicas vistas de exterior conocidas."],["El cisne amenazado","Galería de Honor","Jan Asselijn, hacia 1650. Fue la primera compra del museo, en 1800."],["La novia judía","Galería de Honor","Rembrandt, hacia 1665. Van Gogh dijo que daría diez años de vida por quedarse dos semanas mirándolo."]]},
 {h:"15:32–15:39",t:"La ronda de noche",o:[["La ronda de noche","Sala propia","Rembrandt, 1642. No es de noche: el barniz se oscureció. En vez de una fila de retratos pintó una milicia en movimiento. Puede verse en plena restauración, detrás de un vidrio."]]},
 {h:"15:39–15:49",t:"Salas 2.15 y 2.16, y biblioteca",o:[["Escudo del HMS Royal Charles","Sala 2.15","Trofeo del buque insignia inglés, capturado en 1667 en el río Medway."],["Maqueta del William Rex","Sala 2.15","Un buque de guerra de 1698 en miniatura, de casi 5 metros."],["Biblioteca Cuypers","Desde el balcón","La biblioteca de historia del arte más grande del país. Silencio: hay gente estudiando."]]},
 {h:"15:49–16:06",t:"Piso 1",o:[["La batalla de Waterloo","Sala 1.12","Pieneman, 1824. La pintura más grande del museo: más de 8 metros de ancho."],["Autorretrato de Van Gogh","Sala 1.18","De 1887, en París. Se pintaba a sí mismo porque no podía pagar modelos."]]},
 {h:"16:06–16:30",t:"Exploración libre y salida por el piso 0",o:[]}]},
britishm:{n:"Museo Británico",c:"lon",f:"2027-02-07",h:"14:00 a 17:00",i:["Las salas 7, 9 y 10 (Asiria) cierran a las 15:00: por eso se empieza ahí.","Entrada gratuita por Great Russell Street."],
 img:["guia-britanico","plano-britanico-1","plano-britanico-2","plano-britanico-3"],s:[
 {h:"14:00–14:25",t:"Imperio asirio, planta baja",o:[["Lamassu","Salas 6 a 10","Toros alados con cabeza humana que cuidaban las puertas del palacio. Tienen cinco patas: de frente están quietos y de costado caminan."],["La caza de leones de Asurbanipal","Sala 10","Nínive, hacia 645 a. C. Mirá la leona herida: es de lo más conmovedor del arte antiguo."],["Relieves de Laquis","Sala 10","El asedio de una ciudad de Judá en 701 a. C., que también cuenta la Biblia."]]},
 {h:"14:25–14:40",t:"Egipto: esculturas",o:[["Piedra de Rosetta","Sala 4","196 a. C. El mismo decreto en jeroglífico, demótico y griego. Con ella Champollion descifró los jeroglíficos en 1822."],["Busto colosal de Ramsés II","Sala 4","Pesa 7 toneladas. El agujero del pecho sería de un intento de llevárselo."]]},
 {h:"14:40–15:05",t:"Antigua Grecia",o:[["Mármoles del Partenón","Sala 18","Siglo V a. C. Lord Elgin se los llevó de Atenas a comienzos del siglo XIX. Grecia pide su devolución."],["Monumento de las Nereidas","Sala 17","Una tumba con forma de templo, traída de la actual Turquía."],["Mausoleo de Halicarnaso","Sala 21","Restos de una de las siete maravillas. De ahí viene la palabra mausoleo."]]},
 {h:"15:05–15:15",t:"Oceanía y Gran Patio",o:[["Moái Hoa Hakananai'a","Sala 24","De Rapa Nui. Marinos británicos se lo llevaron en 1868; la isla lo reclama. Mirá los grabados de la espalda."],["Gran Patio","Centro del museo","El techo de Norman Foster tiene más de 3.000 vidrios, todos distintos."]]},
 {h:"15:15–15:30",t:"Egipto: vida y muerte, planta superior",o:[["Momias, sarcófagos y objetos funerarios","Salas 61 a 66","Incluye momias de animales y los frescos de la tumba de Nebamun, en la sala 61."]]},
 {h:"15:30–15:45",t:"Mesopotamia y Persia",o:[["Estandarte de Ur","Sala 56","Hacia 2500 a. C. De un lado la guerra, del otro la paz, en lapislázuli y nácar."],["Juego Real de Ur","Sala 56","4.500 años. Se pueden jugar partidas hoy porque se encontraron las reglas en una tablilla."],["Cilindro de Ciro","Sala 52","539 a. C. Algunos lo llaman la primera declaración de derechos."]]},
 {h:"15:45–16:00",t:"Europa medieval y anglosajona",o:[["Casco de Sutton Hoo","Sala 41","Siglo VII, de un barco funerario. Se armó con cientos de fragmentos. Las cejas, nariz y bigote forman un ave en vuelo."],["Ajedrez de Lewis","Sala 40","Siglo XII, en marfil de morsa. Las reinas parecen preocupadas y un guerrero muerde su escudo."]]},
 {h:"16:00–16:50",t:"Exploración libre",o:[["Imperio romano","Salas 69 a 73",""],["Mundo islámico","Salas 42 y 43",""],["China e India","Sala 33",""],["América prehispánica","Salas 26 y 27",""],["Galería de la Ilustración","Sala 1",""]]},
 {h:"16:50–17:00",t:"Salida por el Gran Patio",o:[]}]},
natgallery:{n:"National Gallery",c:"lon",f:"2027-02-05",h:"2 horas",i:["Tu guía dice lunes 8, de 10 a 12; tu itinerario dice viernes 5, de 19 a 21. Los tiempos de abajo son minutos desde que entrás, así sirven para cualquiera de los dos.","Las salas se verificaron el 21/12/2026: revisalas antes de ir.","No disponibles: Baco y Ariadna (restauración), La batalla de San Romano (préstamo) y El sultán Mehmet II (préstamo)."],
 img:["guia-natgallery","plano-natgallery-1","plano-natgallery-2","plano-natgallery-3"],s:[
 {h:"0–10 min",t:"Ingreso por Sainsbury Wing y subida al nivel 2",o:[]},
 {h:"10–25 min",t:"Renacimiento temprano",o:[["La Virgen de las rocas","Sala 51","Leonardo da Vinci. Hay otra versión en el Louvre, que verías la semana anterior."],["Venus y Marte","Sala 62","Botticelli, hacia 1485. El amor venció a la guerra: Marte duerme y unos faunitos juegan con su lanza."],["Cartón de Burlington House","Sala 51a, opcional","Dibujo grande de Leonardo, frágil y con poca luz."],["Retrato del dux Leonardo Loredan","Sala 63, opcional","Giovanni Bellini. Mirá la seda, casi se puede tocar."]]},
 {h:"25–45 min",t:"Barroco europeo",o:[["Autorretrato a los 34 años","Sala 15","Rembrandt, en la cima de su éxito, en pose de maestro del Renacimiento."],["La Venus del espejo","Sala 19","Velázquez, su único desnudo conservado. En 1914 una sufragista la atacó con un cuchillo."]]},
 {h:"45–55 min",t:"Renacimiento septentrional",o:[["Los embajadores","Sala 4","Holbein, 1533. La mancha del piso es una calavera: se ve bien parándose bien al costado derecho."]]},
 {h:"55–70 min",t:"Barroco italiano",o:[["La cena de Emaús","Sala 32","Caravaggio, 1601. La canasta de frutas parece a punto de caerse del cuadro."]]},
 {h:"70–90 min",t:"Romanticismo e impresionismo",o:[["El Temerario","Sala 40","Turner, 1839. Un viejo buque de Trafalgar remolcado al desguace por un barquito a vapor."],["Lluvia, vapor y velocidad","Sala 40","Turner, 1844. Buscá la liebre que corre delante del tren."],["Los girasoles","Sala 43","Van Gogh, 1888. Los pintó para decorar la pieza de Gauguin."],["El estanque de los nenúfares","Sala 46","Monet, 1899. El puente japonés de su jardín en Giverny."]]},
 {h:"90–115 min",t:"Exploración libre: salas 38 a 46",o:[]},
 {h:"115–120 min",t:"Salida por el nivel 0",o:[]}]}
};
