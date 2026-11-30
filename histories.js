// Historias basadas en fuentes documentales. Relatos originales de síntesis,
// sin diálogos inventados, víctimas no verificadas ni fechas discutidas presentadas como certezas.
// El catálogo conserva los estados y coordenadas por separado en data.js.
const SCIELO = 'https://www.scielo.cl/scielo.php?pid=S0718-669X2019000100087&script=sci_arttext';
const ASCENVAL = 'https://www.ascenval.cl/ascensores';
const ARCHIVO = 'https://ascensoresvalparaiso.org/estado/desaparecido';
export const HISTORIES = {
  'concepcion': {
    paragraphs: [
      'En 1883, cuando las calles del puerto concentraban el comercio y la actividad financiera, una nueva máquina comenzó a vencer la cuesta del cerro Concepción. El funicular unió el sector de la Cruz de Reyes, frente al reloj Turri, con el paseo Gervasoni y abrió una manera distinta de moverse por la ciudad.',
      'Su éxito fue inmediato: un estudio histórico recoge 234.178 viajes durante el primer año de funcionamiento, una cifra notable para el Valparaíso de entonces. Los primeros sistemas utilizaban el agua como contrapeso y carros de madera. El ascensor Concepción se convirtió así en el punto de partida de una red que transformaría la movilidad de los cerros.'
    ], sources:[SCIELO]
  },
  'cordillera': {
    paragraphs: [
      'Tras el éxito de Concepción, en 1886 llegó el turno del cerro Cordillera. A diferencia de los sectores con fuertes vínculos comerciales y residencias acomodadas, Cordillera representaba una parte importante de la vida popular del puerto; por eso la nueva conexión tuvo un significado especial.',
      'La Compañía de Ascensores Mecánicos estuvo detrás de la instalación. Su historia recuerda que los ascensores no fueron diseñados solamente para mostrar la bahía a los visitantes: eran un transporte cotidiano para subir compras, llegar al trabajo y unir barrios separados por una topografía difícil.'
    ], sources:[SCIELO]
  },
  'artilleria': {
    paragraphs: [
      'Artillería nació en la última década del siglo XIX, cuando el sector de la Aduana y la Escuela Naval convocaban numerosos desplazamientos hacia el cerro. Su sistema doble, con cuatro vías, buscaba responder a una demanda superior a la de otros ascensores.',
      'Un texto de 1910 citado por investigadores señala que uno de sus carros podía transportar alrededor de treinta personas. Fue una de las máquinas de mayor capacidad de la ciudad y terminó ligada al paseo 21 de Mayo y a sus vistas sobre el puerto. Ascenval lo registra sin servicio desde abril de 2021.'
    ], sources:[SCIELO,'https://www.ascenval.cl/ascensores/artilleria']
  },
  'el-peral': {
    paragraphs: [
      'A comienzos del siglo XX, el crecimiento del cerro Alegre impulsó una conexión entre la plaza de Justicia y las calles de las alturas. En 1901 la Sociedad de Ascensores del Cerro Alegre habilitó El Peral, una empresa que unía inversión privada y necesidad de transporte.',
      'Con el paso de los años, la estación superior quedó vinculada al paseo Yugoslavo y al Palacio Baburizza. Hoy su viaje permite apreciar cómo una obra nacida para facilitar la vida diaria pasó a formar parte del paisaje cultural y turístico porteño.'
    ], sources:[SCIELO]
  },
  'reina-victoria': {
    paragraphs: [
      'El Reina Victoria se sumó a la expansión de los funiculares del cerro Concepción y Alegre a comienzos del siglo XX. Su trazado enlaza la calle Elías con las calles y paseos de las alturas, en un barrio que creció entre comercios, viviendas y la presencia de comunidades inmigrantes.',
      'El empresario Federico Page participó en el impulso de varios ascensores de esa época. El Reina Victoria sobrevivió como uno de los símbolos más fotografiados del casco histórico, recordando los años en que la ciudad buscó resolver sus pendientes con ingeniosas máquinas.'
    ], sources:[SCIELO]
  },
  'espiritu-santo': {
    paragraphs: [
      'Espíritu Santo conecta la zona de calle Aldunate con el cerro Bellavista. Su recorrido breve resume una idea sencilla pero poderosa: en Valparaíso, unos pocos metros de ascenso pueden transformar un largo camino de escaleras en un traslado mucho más accesible.',
      'Inaugurado en los primeros años del siglo XX, hoy es parte del entorno cultural del Museo a Cielo Abierto. Aunque el visitante suele asociarlo a murales y paseos, su razón de ser ha sido siempre facilitar el movimiento diario entre la parte baja y las viviendas del cerro.'
    ], sources:[SCIELO,ASCENVAL]
  },
  'san-agustin': {
    paragraphs: [
      'San Agustín se incorporó al mapa de ascensores en 1913, reforzando la conexión entre el Barrio Puerto y el cerro Cordillera. Mientras otro ascensor servía a un sector cercano, esta instalación abrió una alternativa de subida para residentes que necesitaban llegar a diferentes alturas del cerro.',
      'La historia de San Agustín refleja una característica del transporte porteño: varios ascensores podían servir a un mismo cerro sin ser redundantes. Cada acceso respondía al recorrido real de los vecinos, a las calles disponibles y a la posición de sus casas.'
    ], sources:[SCIELO,ASCENVAL]
  },
  'baron': {
    paragraphs: [
      'Barón fue un hito técnico: el primer ascensor porteño impulsado con energía eléctrica. Su construcción marcó un cambio frente a los mecanismos hidráulicos y de contrapeso que habían caracterizado a las primeras instalaciones.',
      'El cerro estaba profundamente vinculado al mundo del ferrocarril y a sus trabajadores. Un estudio histórico explica que el servicio acercó al plan a una población numerosa, cuyo desplazamiento diario no podía depender solamente de las escaleras. La historia de Barón es también la historia del trabajo y de la modernización urbana.'
    ], sources:[SCIELO]
  },
  'polanco': {
    paragraphs: [
      'En 1916 el cerro Polanco estrenó una máquina distinta a las demás. Mientras casi todos los llamados ascensores de Valparaíso son funiculares que avanzan por rieles inclinados, Polanco asciende verticalmente, después de que el usuario cruza un túnel de acceso.',
      'Los periódicos de la época lo celebraron como una muestra de ingeniería moderna en un barrio populoso. Su torre y pasarela se transformaron en una imagen emblemática de Valparaíso. Para planificar una visita es esencial comprobar su estado: Ascenval registra un cierre desde septiembre de 2024.'
    ], sources:[SCIELO,'https://www.ascenval.cl/ascensores/polanco']
  },
  'villaseca': {
    paragraphs: [
      'Villaseca fue uno de los enlaces mecánicos del amplio sector de Playa Ancha, donde el crecimiento de la ciudad hacia las alturas hizo indispensable acercar la vida cotidiana al plan. La estación baja se encontraba en el sector de Antonio Varas y la alta llegaba hacia Pedro León Gallo.',
      'Aunque hoy sus carros no forman parte del transporte activo, su trazado permite comprender cómo las máquinas se adaptaban a quebradas y laderas que, para los peatones, exigían un esfuerzo constante. Ascenval señala que está fuera de servicio desde 2006.'
    ], sources:[ASCENVAL,'https://www.ascenval.cl/ascensores/villaseca']
  },
  'mariposas': {
    paragraphs: [
      'El ascensor Mariposas sirvió a un cerro de fuerte pendiente y recorrido exigente. Durante sus primeros años enfrentó problemas técnicos que obligaron a intervenir el trazado y sus sistemas de seguridad, una preocupación frecuente cuando los funiculares aún eran una tecnología nueva para la ciudad.',
      'La prensa de 1907, citada en una investigación académica, describe mejoras como el cambio de durmientes, la incorporación de vías y el refuerzo de los frenos. Su trayectoria es un ejemplo de cómo la red porteña fue ajustándose mediante aprendizaje, reparaciones y soluciones de ingeniería.'
    ], sources:[SCIELO,ASCENVAL]
  },
  'florida': {
    paragraphs: [
      'Florida apareció durante la gran expansión de los ascensores de comienzos del siglo XX. Vinculaba calles del plan con el cerro del mismo nombre, una geografía donde caminar entre estaciones exigía salvar numerosos desniveles.',
      'Como otros proyectos impulsados en la época del empresario Federico Page, nació dentro de un período de intensa inversión privada en transporte de pasajeros. Ascenval registra que no presta servicio desde 2009 y menciona dificultades en los procesos de recuperación.'
    ], sources:[SCIELO,ASCENVAL]
  },
  'lecheros': {
    paragraphs: [
      'Lecheros fue construido para conectar el sector cercano a la avenida Argentina con un cerro vinculado al crecimiento de los barrios trabajadores. Formó parte del conjunto de pequeñas empresas que extendieron la movilidad mecánica a las laderas orientales de Valparaíso.',
      'La llegada posterior de buses y automóviles cambió el lugar que ocupaban estas máquinas, pero no eliminó el valor de sus estructuras históricas. Ascenval lo registra fuera de servicio desde 2007, con iniciativas de recuperación sometidas a distintas etapas de diseño.'
    ], sources:[SCIELO,ASCENVAL]
  },
  'larrain': {
    paragraphs: [
      'El ascensor Larraín sirvió a las familias del cerro del mismo nombre desde comienzos del siglo XX. Sus estaciones estaban ligadas a los recorridos hacia los lugares de trabajo, las escuelas y el centro, mucho antes de que las calles altas contaran con las alternativas actuales de locomoción.',
      'La historia del ascensor recuerda la importancia de los viajes breves: para un residente, subir o bajar unos metros puede representar una gran diferencia cuando el recorrido alternativo es una escalera interminable. Ascenval indica que Larraín está fuera de servicio desde 2010.'
    ], sources:[ASCENVAL,SCIELO]
  },
  'monjas': {
    paragraphs: [
      'El ascensor Monjas comenzó a operar en el ciclo de expansión del puerto de comienzos del siglo XX. Unía el entorno de avenida Francia con un sector alto cuyo poblamiento aumentaba, ayudando a acortar recorridos cotidianos.',
      'Su valor no se limita a los antiguos carros o a las piezas de su mecanismo: representa un modo de unir comunidades en una ciudad de grandes pendientes. Ascenval registra su cierre desde 2009 y señala que las obras de recuperación quedaron abandonadas en 2019.'
    ], sources:[ASCENVAL,SCIELO]
  },
  'la-cruz': {
    paragraphs: [
      'La Cruz fue un ascensor pensado para el movimiento diario entre el sector de avenida Francia y las alturas del cerro. Su inauguración a comienzos del siglo XX se celebró en un ambiente festivo: la prensa de la época describió calles adornadas, música y participación de los vecinos.',
      'Ese entusiasmo habla de la trascendencia que podía tener un funicular para un barrio. En vez de un espectáculo pasajero, los habitantes ganaban una conexión que prometía transformar sus desplazamientos. Hoy Ascenval lo presenta como un ascensor privado, sin servicio desde 1992.'
    ], sources:[SCIELO,'https://www.ascenval.cl/ascensores/la-cruz']
  },
  'van-buren': {
    paragraphs: [
      'No todos los ascensores porteños nacieron para cobrar pasajes al público. El antiguo Hospital San Juan de Dios, antecesor del Carlos Van Buren, necesitaba mover personas y materiales entre dependencias emplazadas a diferentes alturas. Esa necesidad dio origen a instalaciones mecánicas de uso institucional.',
      'El ascensor del Hospital Van Buren pertenece a esa tradición especial. A diferencia de los circuitos turísticos del puerto, su acceso y funcionamiento dependen del recinto asistencial. Su historia ayuda a entender cómo la tecnología del ascenso también apoyó tareas de salud y atención de pacientes.'
    ], sources:[SCIELO,ASCENVAL]
  },
  'san-juan': {
    paragraphs: [
      'A fines del siglo XIX el Hospital San Juan de Dios contó con una instalación destinada al traslado interno de pacientes y personal. Fue una solución particular frente a las fuertes diferencias de altura que separaban las áreas del establecimiento.',
      'Los registros históricos sitúan su construcción hacia 1898. Su destino final es menos claro: algunas fuentes relacionan su desaparición con el terremoto de 1906, pero no existe una fecha de destrucción plenamente confirmada. Este ascensor no debe confundirse con la instalación posterior del Hospital Carlos Van Buren.'
    ], sources:[SCIELO,'https://www.ascenval.cl/documentos/Las%20Canas%20Memoria.pdf']
  },
  'bellavista': {
    paragraphs: [
      'El antiguo Bellavista apareció en 1899, cuando los funiculares comenzaban a conquistar cerros más allá de las primeras instalaciones del centro. Permitía alcanzar el cerro desde el sector de calle Condell, facilitando un trayecto que por otros medios obligaba a subir escaleras.',
      'Hoy quedan registros históricos de aquella máquina y del lugar que ocupó. Su desaparición recuerda que el conjunto patrimonial de Valparaíso no se compone únicamente de los ascensores que todavía es posible visitar: otros existieron y transformaron durante décadas la forma de habitar cada ladera.'
    ], sources:[SCIELO,ARCHIVO]
  },
  'panteon': {
    paragraphs: [
      'El ascensor Panteón se levantó junto a un sector singular de Valparaíso: el acceso hacia el cerro y los antiguos cementerios. Comenzó a funcionar al iniciarse el siglo XX y formó parte del primer gran ciclo de expansión de ascensores privados de la ciudad.',
      'Las postales antiguas conservadas por la Biblioteca Nacional permiten recordar el aspecto de su instalación, hoy desaparecida. Más que una curiosidad, fue una respuesta de transporte para un área urbana donde las pendientes y los servicios del cerro marcaban los recorridos de vecinos y visitantes.'
    ], sources:[SCIELO,'https://commons.wikimedia.org/wiki/File:Ascensor_Panteon.jpg']
  },
  'ferroviario': {
    paragraphs: [
      'El Ferroviario fue inaugurado en 1902 en el entorno del cerro Barón, muy cerca de la actividad del ferrocarril. Su estación baja estaba relacionada con la avenida España y su acceso superior con la zona que luego se conocería por el Hospital Ferroviario.',
      'Su historia es breve dentro del conjunto de ascensores porteños, pero reveladora: la ciudad necesitaba conexiones mecánicas no solo cerca del puerto comercial, sino también junto a las instalaciones laborales e industriales que congregaban a miles de personas.'
    ], sources:['https://ascensoresvalparaiso.org/estado/desaparecido',SCIELO]
  },
  'esmeralda': {
    paragraphs: [
      'El ascensor Esmeralda conectaba la calle del mismo nombre con las alturas del cerro Concepción, en pleno entorno comercial del antiguo Valparaíso. Perteneció al grupo de ascensores que surgió antes de 1910 para unir oficinas, viviendas y paseos en una zona de gran actividad.',
      'Desapareció después de un incendio en 1948, según el catálogo histórico de Ascensores de Valparaíso. Hoy sobrevive sobre todo en postales y fotografías antiguas: testimonios de una máquina que formó parte de la vida diaria y que dejó de existir mucho antes de la era turística actual.'
    ], sources:[SCIELO,ARCHIVO]
  },
  'arrayan': {
    paragraphs: [
      'El Arrayán se construyó para conectar el sector cercano a la Aduana, por calle Bustamante, con las calles altas del cerro. Fue una de las iniciativas empresariales asociadas a Federico Page durante la expansión de ascensores de la primera década del siglo XX.',
      'Su servicio cesó en la década de 1970 y la estructura desapareció. Ascenval señala que actualmente solo queda el terreno municipal. Las fotografías históricas permiten reconstruir parte de su apariencia y muestran por qué los vecinos siguen hablando de su recuperación incluso después de tantos años.'
    ], sources:[SCIELO,'https://www.ascenval.cl/ascensores/arrayan']
  },
  'santo-domingo': {
    paragraphs: [
      'El ascensor Santo Domingo comenzó a prestar servicio hacia 1910. Comunicaba la parte baja del barrio Puerto, en el sector de Cajilla, con las alturas del cerro, donde sus vecinos necesitaban un trayecto más directo para salir a trabajar o volver a casa.',
      'Dejó de funcionar en 1974 y su infraestructura desapareció después. Ascenval describe que no existe, hasta su último registro, un proyecto concreto de recuperación. Las fotografías de sus restos recuerdan una conexión perdida entre la ciudad y uno de sus cerros históricos.'
    ], sources:['https://www.ascenval.cl/ascensores/santo-domingo','https://ascensoresvalparaiso.org/ascensores/santo-domingo']
  },
  'placeres': {
    paragraphs: [
      'El ascensor Los Placeres comenzó a funcionar hacia 1913 y conectó el sector de bajada Yolanda con la parte alta del cerro. Fue proyectado para reducir un largo rodeo: dos puntos cercanos en línea recta podían estar separados por un trayecto muy exigente a causa de las pendientes.',
      'Su recorrido fue una pieza de la movilidad barrial durante décadas. Los registros históricos mencionan etapas de funcionamiento con distintos sistemas de tracción y su posterior pérdida como servicio regular, vinculada al avance de otros medios de transporte.'
    ], sources:['https://valparaisologia.cl/category/ascensores-valparaiso/',SCIELO]
  },
  'merced': {
    paragraphs: [
      'El ascensor Merced se ubicaba hacia el término de calle Casablanca y comunicaba con un pasaje de las alturas del cerro. Como otros ascensores de 1914, surgió en un período en que los residentes buscaban nuevas vías para salir de barrios de fuerte desnivel.',
      'Su existencia fue mucho más breve que la de los funiculares emblemáticos que aún recorren Valparaíso. Precisamente por eso las fotografías y menciones documentales son importantes: permiten rescatar del olvido pequeñas obras que una vez hicieron más cercana la ciudad a sus habitantes.'
    ], sources:[SCIELO,ARCHIVO]
  },
  'ramaditas': {
    paragraphs: [
      'Inaugurado el 21 de noviembre de 1914, Ramaditas conectó avenida Santa Elena con la parte alta del cerro del mismo nombre. La instalación fue construida por Juan Segundo Naylor y sirvió durante casi veintisiete años a un sector que necesitaba una conexión directa con el plan.',
      'Su final llegó durante el temporal de agosto de 1941: un deslizamiento destruyó parte de la vía y la estación inferior. El ascensor nunca volvió a operar. Las imágenes posteriores muestran sobre todo el lugar donde estuvo y sus escasos vestigios, por eso es importante distinguir una fotografía histórica de una imagen actual de su emplazamiento.'
    ], sources:['https://ascensoresvalparaiso.org/ascensores/ramaditas','https://www.geocities.ws/valpoascensores/ramaditas.html']
  },
  'delicias': {
    paragraphs: [
      'Las Delicias fue una conexión singular: a diferencia de otros funiculares que partían casi desde el plan, su estación inferior ya se encontraba en una cota alta, en el entorno de calle Jorge Ossandón, y la superior alcanzaba la calle Antofagasta.',
      'La documentación histórica sitúa su período de funcionamiento aproximadamente entre 1925 y 1960. Daba acceso al sector del barrio O’Higgins y evitaba parte del recorrido por las empinadas quebradas. Después de su desaparición quedaron vestigios y fotografías del emplazamiento, testimonio de un ascensor que no siempre aparece en los recorridos turísticos de la ciudad.'
    ], sources:['https://ascensoresvalparaiso.org/ascensores/las-delicias','https://www.geocities.ws/valpoascensores/delicias.html']
  },
  'las-canas': {
    paragraphs: [
      'Durante más de medio siglo, el ascensor Las Cañas unió la calle Luis Cousiño con la avenida Alemania. Desde su entrada en funcionamiento alrededor de 1925, fue parte del trayecto cotidiano entre el plan y las alturas del cerro. Su recorrido atravesaba una pendiente pronunciada, junto a una escalera que los vecinos conocieron como la “escalera de la muerte”.',
      'El 24 de junio de 1980 ocurrió el accidente que terminó para siempre con el servicio. Según Ascenval, se rompió el eje de uno de los tambores enrolladores y los carros se precipitaron, destruyendo la estación inferior. Otras crónicas mencionan problemas en el cable de tracción, por lo que conviene no dar por comprobada una secuencia técnica más detallada. La magnitud del episodio y su desenlace para el transporte del cerro sí están documentados.',
      'La municipalidad adquirió el terreno en 1992. La estación superior, que aún conservaba valiosas piezas originales, fue demolida en 2011 después de los daños atribuidos al terremoto de 2010. Las fuentes dan cuenta de intentos posteriores de recuperación, pero no de un retorno del servicio. Hoy la historia de Las Cañas es una historia de movilidad perdida, patrimonio y memoria barrial.'
    ], sources:['https://www.ascenval.cl/ascensores/las-canas','https://ascensoresvalparaiso.org/content/demolicion-pone-fin-la-historia-del-antiguo-ascensor-las-canas']
  },
  'perdices': {
    paragraphs: [
      'El ascensor Perdices se inauguró hacia 1931, en el tramo final de la época de construcción masiva de funiculares en Valparaíso. Su ruta comunicaba avenida Perdices con el Camino Cintura, facilitando el ascenso entre calles que el terreno mantenía alejadas en la práctica.',
      'La empresa que lo promovió estuvo integrada por inversionistas vinculados al cerro. El servicio dejó de funcionar décadas después, y sus instalaciones desaparecieron progresivamente. Fotografías antiguas y la memoria de los residentes son hoy los principales testimonios de aquella conexión.'
    ], sources:[SCIELO,ARCHIVO]
  }
};
