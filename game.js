/* ============ Diccionario ============
       Listas base en español (sin acentos; la ñ se mantiene).
       De cada verbo se generan sus conjugaciones regulares y de cada
       sustantivo/adjetivo sus plurales y variantes de género, así el
       diccionario final acepta decenas de miles de formas reales. */
    var VERBS = ("hablar cantar bailar mirar escuchar estudiar trabajar cocinar limpiar comprar pagar cobrar " +
    "llegar llevar dejar tomar pasar quedar entrar buscar gritar llorar caminar nadar saltar correr comer beber " +
    "vivir escribir leer abrir cerrar pensar contar dormir pedir seguir encontrar volver salir venir tener hacer " +
    "decir poder querer saber poner conocer dar ver jugar empezar entender perder sentir preferir repetir servir " +
    "vestir reir sonreir caer traer oir amar odiar esperar desear necesitar ayudar enseñar aprender comprender " +
    "responder preguntar explicar mostrar presentar saludar visitar invitar llamar mandar enviar recibir guardar " +
    "sacar meter subir bajar cruzar girar parar frenar acelerar manejar viajar volar navegar pescar cazar plantar " +
    "regar cosechar cortar pegar pintar dibujar coser tejer bordar lavar planchar barrer ordenar arreglar reparar " +
    "romper quemar mojar secar calentar enfriar hervir freir hornear mezclar batir pelar picar probar oler tocar " +
    "escuchar mirar observar notar descubrir inventar crear diseñar construir fabricar producir vender alquilar " +
    "prestar deber ahorrar gastar ganar perder apostar jugar entrenar competir ganar empatar marcar patear atajar " +
    "cabecear gambetear remar escalar bucear esquiar patinar pedalear trotar elongar respirar meditar rezar soñar " +
    "despertar acostar levantar sentar parar acostarse dormirse quedarse irse venirse ponerse sacarse vestirse " +
    "bañarse ducharse afeitarse peinarse maquillarse prepararse apurarse preocuparse alegrarse enojarse calmarse " +
    "acordarse olvidarse acordar olvidar recordar imaginar suponer creer dudar sospechar confiar temer esperar " +
    "aguantar soportar tolerar permitir prohibir obligar mandar ordenar pedir rogar suplicar agradecer felicitar " +
    "saludar despedir abrazar besar acariciar golpear empujar tirar arrastrar levantar bajar sostener soltar agarrar " +
    "atrapar lanzar patear cabecear driblar regatear rematar definir convertir fallar errar acertar adivinar " +
    "calcular medir pesar contar sumar restar multiplicar dividir comparar ordenar clasificar elegir escoger votar " +
    "ganar perder gobernar mandar obedecer protestar reclamar exigir negociar firmar acordar pactar pelear luchar " +
    "defender atacar proteger cuidar curar sanar enfermar doler sangrar toser estornudar vomitar marear desmayar " +
    "nacer crecer envejecer morir vivir existir durar tardar demorar apurar adelantar atrasar empezar terminar " +
    "comenzar finalizar continuar seguir parar detener interrumpir repetir repasar practicar ensayar actuar cantar " +
    "tocar afinar grabar filmar fotografiar imprimir publicar editar traducir interpretar narrar contar relatar " +
    "describir resumir analizar criticar opinar comentar debatir discutir conversar charlar platicar murmurar " +
    "susurrar gritar chillar silbar tararear bostezar roncar soplar aspirar oler saborear masticar tragar escupir " +
    "lamer morder chupar sorber brindar celebrar festejar invitar agasajar regalar sorprender emocionar conmover " +
    "asustar espantar aterrar preocupar inquietar molestar fastidiar aburrir cansar agotar hartar encantar gustar " +
    "fascinar interesar importar convenir corresponder pertenecer parecer resultar quedar faltar sobrar bastar " +
    "alcanzar tocar caber entrar salir subir bajar llegar partir regresar volver quedarse marcharse alejarse acercarse " +
    "esconderse asomarse agacharse estirarse encogerse acostarse sentarse pararse arrodillarse inclinarse apoyarse " +
    "colgarse balancearse mecerse hamacarse columpiarse resbalarse tropezarse caerse levantarse apurarse demorarse " +
    "retrasarse adelantarse prepararse organizarse arreglarse vestirse desvestirse calzarse descalzarse abrigarse " +
    "desabrigarse taparse destaparse secarse mojarse ensuciarse limpiarse mancharse cortarse quemarse golpearse " +
    "lastimarse curarse sanarse recuperarse mejorarse empeorarse enfermarse resfriarse engriparse contagiarse vacunarse " +
    "operarse internarse atenderse revisarse controlarse pesarse medirse probarse mirarse peinarse afeitarse cortarse " +
    "pintarse maquillarse perfumarse broncearse quemarse ampollarse hincharse deshincharse relajarse distenderse " +
    "concentrarse enfocarse distraerse entretenerse divertirse aburrirse cansarse agotarse dormirse despertarse " +
    "levantarse acostarse sentarse pararse moverse quietarse calmarse tranquilizarse serenarse alterarse exaltarse " +
    "emocionarse conmoverse sensibilizarse endurecerse ablandarse fortalecerse debilitarse recuperarse reponerse " +
    "alimentarse hidratarse nutrirse desnutrirse engordar adelgazar enflaquecer engordarse adelgazarse ejercitarse " +
    "entrenarse prepararse capacitarse formarse educarse instruirse ilustrarse cultivarse superarse perfeccionarse " +
    "especializarse actualizarse modernizarse adaptarse acostumbrarse habituarse familiarizarse integrarse incorporarse " +
    "sumarse unirse juntarse reunirse encontrarse cruzarse chocarse toparse enfrentarse medirse desafiarse retarse " +
    "competirse disputarse pelearse reconciliarse amigarse enemistarse distanciarse alejarse acercarse arrimarse " +
    "pegarse despegarse soltarse agarrarse sostenerse apoyarse respaldarse recostarse acostarse tumbarse echarse " +
    "sentarse acomodarse ubicarse situarse colocarse posicionarse pararse plantarse instalarse establecerse radicarse " +
    "mudarse trasladarse desplazarse moverse correrse apartarse retirarse marcharse irse largarse escaparse fugarse " +
    "huir escapar zafar safar salvar rescatar liberar soltar largar dejar abandonar descuidar atender cuidar vigilar " +
    "custodiar guardar proteger defender amparar respaldar apoyar sostener mantener conservar preservar cuidar " +
    "alimentar criar educar enseñar instruir formar entrenar preparar capacitar habilitar autorizar permitir dejar " +
    "prohibir impedir evitar prevenir impedir frenar detener parar bloquear tapar cerrar clausurar sellar lacrar " +
    "abrir destapar descorchar desatar desabrochar desabotonar desanudar desenredar desenroscar destornillar desarmar " +
    "desmontar desarmar deshacer desarmar desarmar armar montar ensamblar unir pegar soldar coser tejer trenzar " +
    "anudar atar amarrar sujetar fijar clavar atornillar enroscar encajar encastrar empotrar incrustar insertar meter " +
    "introducir colocar poner ubicar situar acomodar ordenar organizar clasificar agrupar separar dividir partir " +
    "cortar trozar picar rebanar filetear rallar moler triturar machacar aplastar prensar exprimir escurrir colar " +
    "filtrar tamizar cernir mezclar revolver batir amasar estirar aplanar alisar pulir lijar barnizar pintar colorear " +
    "teñir blanquear oscurecer aclarar iluminar alumbrar encender apagar prender apagar conectar desconectar enchufar " +
    "desenchufar cargar descargar recargar alimentar abastecer proveer suministrar surtir dotar equipar amueblar " +
    "decorar adornar ornamentar embellecer arreglar acondicionar remodelar refaccionar renovar restaurar reconstruir " +
    "reedificar repintar retechar repavimentar reasfaltar rellenar nivelar emparejar alisar allanar aplanar compactar " +
    "excavar cavar perforar taladrar agujerear horadar picar demoler derribar tumbar voltear derrumbar desplomar " +
    "desmoronar desarmar desmantelar desmontar desarmar desarmar desarmar desarmar desarmar desarmar desarmar desarmar " +
    "ser estar haber tener hacer poder decir ir ver dar saber querer llegar pasar deber poner parecer quedar creer " +
    "hablar llevar dejar nada seguir encontrar llamar venir pensar salir volver tomar conocer vivir sentir tratar " +
    "mirar contar empezar esperar buscar existir entrar trabajar escribir perder producir ocurrir entender pedir " +
    "recibir recordar terminar permitir conseguir comenzar servir sacar necesitar resultar cambiar presentar considerar " +
    "oir jugar salir conocer volver tomar vivir sentir tratar mirar contar empezar esperar buscar existir entrar " +
    "abrazar acabar aceptar acompañar aconsejar acostar actuar admirar admitir adorar adornar advertir afectar afirmar " +
    "agarrar agradar agradecer agregar aguantar ahogar ahorrar aislar ajustar alcanzar alegrar alejar alertar alimentar " +
    "aliviar almacenar alojar alquilar alterar alumbrar amar amenazar ampliar analizar andar animar anunciar apagar " +
    "apartar apoyar apreciar aprender apretar aprobar aprovechar apuntar apurar arañar arder armar arrancar arrastrar " +
    "arreglar arriesgar arrimar arrojar arrugar ascender asegurar asesinar asignar asistir asociar asomar asombrar " +
    "aspirar asustar atacar atajar atar atender aterrar atinar atizar atraer atrasar atreverse aturdir aumentar " +
    "ausentar autorizar avanzar averiguar avisar ayudar bailar bajar balancear bañar barrer basar bastar batir bautizar " +
    "beber bendecir besar brindar brillar brincar bromear brotar bucear buscar caber cabalgar cazar caer calcular " +
    "calentar calificar callar calmar calzar cambiar caminar cancelar cansar cantar capacitar capturar cargar casar " +
    "castigar catalogar causar cavar cazar ceder celebrar cenar censurar cepillar cerrar certificar cesar charlar " +
    "chillar chocar chupar citar civilizar clasificar clavar cobrar cocinar coger colaborar colgar colocar colorear " +
    "combatir combinar comenzar comer cometer comparar compartir competir completar complicar comprar comprender comprobar " +
    "comprometer comunicar conceder concentrar concluir condenar condimentar conducir conectar confesar confiar confirmar " +
    "confundir congelar conocer conquistar conseguir conservar considerar consistir consolar constituir construir consultar " +
    "consumir contactar contagiar contemplar contener contestar continuar contraer contratar controlar convencer conversar " +
    "convertir convivir convocar cooperar copiar corregir correr corresponder cortar cosechar coser costar crear crecer " +
    "creer criar criticar cruzar cuadrar cubrir cuidar culminar cultivar cumplir curar custodiar dañar dar deber " +
    "debatir decidir declarar decorar dedicar deducir defender definir dejar delegar delirar demandar demorar demostrar " +
    "denunciar depender depositar deprimir derivar derramar derretir derribar derrotar desacelerar desaparecer desarrollar " +
    "desatar desayunar descansar descargar descender desconectar desconocer descontar describir descubrir descuidar desear " +
    "desechar desembarcar desempeñar desenchufar desenredar desenterrar desenvolver deshacer deshinchar desinflar desinstalar " +
    "desistir desmayar desmentir desmontar desnudar desobedecer desocupar desordenar desorientar despedir despegar despeinar " +
    "despejar despertar despintar desplazar desplegar desplomar despojar despreciar desprender desproteger desvestir desvelar " +
    "desviar detallar detectar detener deteriorar determinar detestar detonar devolver devorar diagnosticar dialogar dibujar " +
    "dictar diferenciar dificultar difundir digerir dirigir discernir disciplinar disculpar discutir diseñar disfrazar " +
    "disfrutar disminuir disolver disparar disponer disputar distanciar distinguir distraer distribuir disuadir divertir " +
    "dividir divorciar divulgar doblar documentar doler dominar donar dormir dosificar dotar dramatizar drenar drogar " +
    "dudar duplicar durar echar editar educar efectuar ejecutar ejercitar elaborar elegir elevar eliminar elogiar eludir " +
    "emanar embarazar embarcar embargar embellecer embestir embolsar emboscar embotellar embriagar embrollar embrujar embuchar " +
    "embutir emerger emigrar emitir emocionar empacar empalmar empañar empapar empaquetar emparejar emparentar empatar " +
    "empatizar empecinar empedrar empeñar empeorar empezar empinar emplazar emplear empobrecer empollar empolvar empotrar " +
    "emprender empujar empuñar enamorar encabezar encadenar encajar encajonar encallar encaminar encantar encaprichar encarar " +
    "encarcelar encarecer encargar encarnar encarrilar encasillar encauzar encender encerrar encestar enchapar encharcar " +
    "enchufar encimar encoger encolar encomendar encontrar encorvar encrespar encuadrar encubrir encuestar enderezar endeudar " +
    "endosar endulzar endurecer enemistar energizar enfermar enflaquecer enfocar enfrentar enfriar enfurecer enganchar " +
    "engañar engarzar engendrar englobar engordar engrandecer engrasar engreir engrillar engrupir enguatar engullir " +
    "enhebrar enhestar enhorquetar enjabonar enjaezar enjaguar enjambrar enjaular enjuagar enjuiciar enjugar enjutar " +
    "enlazar enlodar enloquecer enlosar enlucir enlutar enmadejar enmaderar enmagrecer enmalezarse enmallar enmantar " +
    "enmarañar enmarcar enmascarar enmasillar enmendar enmohecer enmudecer ennegrecer ennoblecer enojar enorgullecer " +
    "enquistar enrabiar enraizar enramar enranciar enrarecer enrasar enredar enrejar enrejillar enripiar enriquecer " +
    "enriscar enrocar enrojecer enrolar enronquecer enroscar enrostrar enrular enrumbar ensacar ensalivar ensalmar " +
    "ensalzar ensamblar ensanchar ensangrentar ensañar ensartar ensayar enscarecer ensebar enseguida enseñar enseñorear " +
    "ensellar ensemillar ensenar enserenar ensillar ensilvecer ensimismar ensoberbecer ensombrecer ensopar ensordecer " +
    "ensortijar ensuciar ensueñar entablar entabicar entablillar entaconar entalar entalegar entallar entamar entapizar " +
    "entarimar entarugar entarugar entarugar entarugar entarugar entarugar entarugar entarugar entarugar entarugar").split(/\s+/);
    var NOUNS = ("casa mesa silla puerta ventana techo pared piso cocina baño dormitorio living comedor patio jardin " +
    "terraza balcon escalera pasillo entrada salida llave cerradura timbre espejo cuadro lampara sofa sillon cama " +
    "almohada sabana frazada manta colcha cortina alfombra mueble estante biblioteca escritorio computadora telefono " +
    "celular televisor radio heladera horno cocina lavarropas secadora plancha aspiradora ventilador calefactor " +
    "aire acondicionado calefon termotanque canilla pileta ducha bañera inodoro bidet toalla jabon shampoo peine " +
    "cepillo pasta dientes afeitadora secador perfume crema locion maquillaje labial rimel esmalte tijera aguja " +
    "hilo boton cierre bolsillo cartera mochila valija bolso billetera monedero paraguas sombrero gorra bufanda " +
    "guante campera buzo remera camisa pantalon pollera vestido traje corbata cinturon zapato zapatilla bota sandalia " +
    "ojota media calcetin ropa interior pijama bata delantal uniforme guardapolvo chaleco sweater pulover saco " +
    "tapado impermeable piloto poncho ruana manta frazada acolchado edredon sabana funda almohadon cojin tapete " +
    "mesa silla banco banqueta taburete mesa ratona mesa luz velador lampara araña plafon aplique farol farola " +
    "calle avenida vereda esquina cuadra barrio ciudad pueblo campo montaña rio lago mar playa isla puerto puente " +
    "tunel autopista ruta camino sendero plaza parque jardin bosque selva desierto valle cerro colina llanura meseta " +
    "volcan glaciar cascada arroyo laguna estanque represa dique muelle escollera faro baliza boya barco velero " +
    "lancha bote canoa kayak yate crucero carguero petrolero submarino avion helicoptero globo dirigible cohete " +
    "satelite tren subte colectivo omnibus micro camion camioneta auto coche moto bicicleta triciclo monopatin " +
    "patineta patin rollers skate longboard carrito cochecito silla ruedas andador baston muleta protesis anteojo " +
    "lente lupa telescopio microscopio binocular camara foto video filmadora grabadora parlante auricular microfono " +
    "teclado mouse pantalla monitor impresora escaner disco memoria bateria cargador cable enchufe adaptador control " +
    "remoto antena router modem servidor red internet wifi correo mensaje carta paquete encomienda telegrama fax " +
    "diario revista libro cuaderno lapiz lapicera birome marcador crayon tiza borrador regla compas escuadra " +
    "transportador calculadora mochila cartuchera carpeta folio sobre sello estampilla tarjeta papel carton caja " +
    "bolsa frasco botella lata tarro pote balde tacho cesto canasta bandeja plato vaso taza copa jarra tetera " +
    "cafetera pava mate bombilla termo yerba azucar cafe te leche crema manteca queso pan factura medialuna torta " +
    "pastel galleta alfajor chocolate caramelo chicle helado flan budin gelatina dulce mermelada miel jarabe salsa " +
    "mayonesa ketchup mostaza aceite vinagre sal pimienta oregano perejil ajo cebolla papa batata zanahoria tomate " +
    "lechuga espinaca acelga zapallo calabaza choclo arveja chaucha poroto lenteja garbanzo arroz fideo pasta pizza " +
    "empanada tarta milanesa bife asado vacio matambre entraña chorizo morcilla salchicha hamburguesa sandwich tostado " +
    "ensalada sopa guiso estofado locro humita tamal arepa taco burrito ceviche sushi ramen paella tortilla omelette " +
    "huevo revuelto duro frito poche pasado agua mineral soda jugo gaseosa cerveza vino champagne whisky vodka ron " +
    "ginebra fernet vermut aperitivo licor sidra anana manzana pera banana naranja mandarina limon pomelo uva frutilla " +
    "cereza durazno ciruela damasco pelon melon sandia kiwi mango papaya maracuya coco nuez almendra mani avellana " +
    "castaña pasa ciruela higo datil aceituna palta pepino rabanito remolacha brocoli coliflor repollo apio hinojo " +
    "puerro verdeo ciboulette albahaca romero tomillo laurel comino curcuma jengibre canela vainilla clavo nuez moscada " +
    "perro gato caballo vaca toro oveja cabra cerdo chancho gallina gallo pollo pato ganso pavo paloma loro canario " +
    "aguila halcon buho lechuza cuervo golondrina gorrion zorzal calandria hornero tero chimango carancho ñandu avestruz " +
    "pinguino foca lobo marino ballena delfin tiburon pez pescado trucha salmon atun sardina anchoa merluza lenguado " +
    "pulpo calamar camaron langostino cangrejo ostra mejillon almeja caracol babosa lombriz hormiga abeja avispa mosca " +
    "mosquito mariposa polilla escarabajo grillo langosta cucaracha araña alacran escorpion serpiente vibora lagarto " +
    "iguana tortuga rana sapo cocodrilo yacare leon tigre leopardo jaguar puma guepardo hiena lobo zorro coyote oso " +
    "panda koala canguro mono gorila chimpance orangutan elefante rinoceronte hipopotamo jirafa cebra bufalo bisonte " +
    "ciervo venado alce reno camello llama alpaca vicuña guanaco burro mula yegua potrillo ternero cordero cabrito " +
    "lechón cachorro gatito pollito patito corderito cabritillo ternerito potrillo potranca yegua padrillo semental " +
    "cabeza cara ojo nariz boca oreja cuello hombro brazo codo muñeca mano dedo pulgar indice mayor anular meñique " +
    "pecho espalda cintura cadera pierna rodilla tobillo pie talon planta dedo uña pelo cabello barba bigote ceja " +
    "pestaña parpado mejilla frente menton mandibula diente muela lengua labio garganta nuca hombro axila ombligo " +
    "costilla columna vertebra pelvis femur tibia perone humero radio cubito clavicula omoplato esternon craneo " +
    "cerebro corazon pulmon higado riñon estomago intestino pancreas bazo vejiga prostata utero ovario testiculo " +
    "sangre vena arteria nervio musculo tendon ligamento cartilago hueso piel grasa sudor lagrima saliva orina " +
    "familia padre madre hijo hija hermano hermana abuelo abuela nieto nieta tio tia primo prima sobrino sobrina " +
    "esposo esposa marido mujer novio novia amigo amiga vecino vecina compañero compañera socio socia jefe jefa " +
    "empleado empleada obrero obrera maestro maestra profesor profesora alumno alumna estudiante director directora " +
    "rector rectora decano decana secretario secretaria tesorero tesorera presidente presidenta ministro ministra " +
    "gobernador gobernadora intendente intendenta concejal diputado diputada senador senadora juez jueza fiscal " +
    "abogado abogada escribano escribana contador contadora medico medica enfermero enfermera dentista oculista " +
    "pediatra cardiologo neurologo dermatologo psiquiatra psicologo psicologa terapeuta kinesiologo fonoaudiologo " +
    "nutricionista veterinario veterinaria ingeniero ingeniera arquitecto arquitecta diseñador diseñadora programador " +
    "programadora analista tecnico tecnica electricista plomero gasista carpintero herrero albañil pintor pintora " +
    "jardinero jardinera cocinero cocinera mozo moza camarero camarera cajero cajera vendedor vendedora comerciante " +
    "empresario empresaria productor productora agricultor ganadero tambero chacarero peon capataz encargado encargada " +
    "portero portera sereno serena vigilante guardia policia bombero bombera soldado marinero aviador piloto copiloto " +
    "azafata comisario comisaria inspector inspectora detective espia ladron ladrona delincuente criminal asesino " +
    "victima testigo acusado acusada imputado imputada condenado condenada preso presa carcelero carcelera verdugo " +
    "escuela colegio universidad facultad instituto academia jardin maternal primaria secundaria terciario posgrado " +
    "maestria doctorado curso taller seminario congreso conferencia charla clase leccion examen parcial final recuperatorio " +
    "tarea trabajo practico monografia tesis tesina ensayo resumen apunte fotocopia libro manual diccionario enciclopedia " +
    "atlas mapa globo terraqueo lamina poster afiche cartel letrero aviso anuncio publicidad propaganda comercial spot " +
    "pelicula serie novela documental noticiero programa canal emisora radio podcast streaming plataforma aplicacion " +
    "juego videojuego consola joystick control pantalla teclado mouse auricular parlante camara microfono impresora " +
    "futbol basquet voley tenis rugby hockey golf boxeo karate judo taekwondo lucha esgrima tiro arco flecha remo " +
    "canotaje vela surf windsurf kitesurf buceo natacion atletismo maraton triatlon ciclismo motociclismo automovilismo " +
    "equitacion polo pato bochas tejo sapo truco mus escoba chinchon canasta bridge ajedrez damas domino dados cartas " +
    "pelota balon raqueta paleta palo bate guante casco rodillera codera canillera botin zapatilla camiseta pantalon " +
    "short media gorra visera muñequera vincha toalla botella cantimplora mochila bolso valija carpa bolsa dormir " +
    "colchoneta linterna farol vela fosforo encendedor navaja cuchillo tenedor cuchara cucharita plato vaso taza " +
    "olla sarten cacerola fuente bandeja asadera parrilla churrasquera horno cocina anafe garrafa leña carbon ceniza " +
    "fuego llama humo chispa brasa tizón leño tronco rama hoja flor fruto semilla raiz tallo corteza savia polen " +
    "nectar petalo capullo boton rosa clavel jazmin margarita girasol tulipan orquidea lirio azucena violeta pensamiento " +
    "petunia geranio malvon helecho cactus suculenta bonsai palmera pino roble eucalipto sauce alamo tilo jacaranda " +
    "ceibo lapacho palo borracho ombu algarrobo quebracho tala espinillo chañar calden pehuen araucaria lenga ñire " +
    "coihue rauli roble pellin mañiu cipres cedro caoba nogal cerezo manzano peral duraznero ciruelo damasquero limonero " +
    "naranjo mandarino pomelo olivo vid parra higuera nogal avellano castaño almendro pistacho mani girasol soja maiz " +
    "trigo avena cebada centeno sorgo mijo arroz algodon lino caña azucar tabaco yerba mate te cafe cacao vainilla " +
    "sol luna estrella planeta cometa asteroide meteoro galaxia universo cosmos orbita eclipse equinoccio solsticio " +
    "amanecer atardecer anochecer mediodia medianoche madrugada mañana tarde noche dia semana mes año siglo decada " +
    "milenio era epoca periodo temporada estacion primavera verano otoño invierno lluvia tormenta trueno relampago " +
    "rayo granizo nieve hielo escarcha rocio niebla neblina viento brisa rafaga huracan tornado ciclon tifon monzon " +
    "sequia inundacion terremoto sismo temblor maremoto tsunami erupcion volcan avalancha alud derrumbe incendio " +
    "amor odio alegria tristeza miedo ira enojo furia calma paz tranquilidad ansiedad angustia preocupacion estres " +
    "cansancio sueño hambre sed frio calor dolor placer gusto disgusto asco verguenza orgullo humildad envidia celos " +
    "culpa remordimiento arrepentimiento perdon gratitud esperanza ilusion sueño pesadilla recuerdo memoria olvido " +
    "idea pensamiento opinion creencia duda certeza verdad mentira secreto rumor noticia chisme cuento historia leyenda " +
    "mito fabula poesia poema cancion musica melodia ritmo armonia acorde nota tono timbre volumen silencio ruido " +
    "sonido voz grito susurro risa llanto sollozo suspiro bostezo estornudo tos hipo ronquido silbido aplauso ovacion " +
    "alto bajo grande chico pequeño enorme gigante diminuto largo corto ancho angosto grueso fino gordo flaco pesado " +
    "liviano duro blando suave aspero rugoso liso brillante opaco claro oscuro luminoso sombrio transparente opaco " +
    "nuevo viejo antiguo moderno joven anciano reciente pasado futuro presente primero ultimo siguiente anterior " +
    "proximo lejano cercano distante proximo remoto interno externo superior inferior central lateral frontal trasero " +
    "derecho izquierdo recto curvo torcido inclinado vertical horizontal diagonal perpendicular paralelo oblicuo redondo " +
    "cuadrado rectangular triangular circular ovalado esferico cubico cilindrico conico piramidal plano concavo convexo " +
    "bueno malo mejor peor excelente pesimo regular normal raro extraño comun corriente ordinario especial particular " +
    "general universal local nacional internacional mundial regional provincial municipal urbano rural campestre serrano " +
    "costero isleño continental peninsular austral boreal oriental occidental septentrional meridional tropical templado " +
    "frio calido templado fresco humedo seco arido lluvioso nevado ventoso nublado despejado soleado tormentoso " +
    "feliz triste contento enojado furioso tranquilo nervioso ansioso preocupado cansado descansado dormido despierto " +
    "hambriento sediento enfermo sano fuerte debil poderoso impotente capaz incapaz habil torpe listo tonto inteligente " +
    "sabio ignorante culto inculto educado maleducado amable grosero simpatico antipatico agradable desagradable lindo " +
    "feo hermoso bello precioso horrible espantoso atractivo repulsivo elegante desaliñado prolijo desprolijo ordenado " +
    "desordenado limpio sucio pulcro mugriento impecable manchado roto entero sano quebrado rajado astillado abollado " +
    "rayado gastado nuevo usado flamante reluciente opaco brillante mate satinado lustroso encerado barnizado pintado " +
    "rojo azul verde amarillo naranja violeta rosa marron gris negro blanco celeste turquesa dorado plateado bronce " +
    "cobrizo beige crema hueso marfil coral salmon fucsia magenta lila lavanda oliva esmeralda jade aguamarina cian " +
    "indigo granate bordo carmesi escarlata bermellon ocre siena umbra sepia caqui mostaza limon lima menta pistacho " +
    "rico pobre caro barato gratuito costoso economico lujoso humilde sencillo ostentoso modesto esplendido magnifico " +
    "grandioso majestuoso imponente soberbio altivo arrogante humilde modesto sencillo llano franco sincero honesto " +
    "deshonesto leal desleal fiel infiel constante inconstante firme inestable seguro inseguro cierto incierto verdadero " +
    "falso autentico apocrifo legitimo ilegitimo legal ilegal licito ilicito permitido prohibido obligatorio optativo " +
    "necesario innecesario util inutil provechoso perjudicial beneficioso dañino saludable nocivo toxico venenoso " +
    "peligroso seguro riesgoso arriesgado temerario prudente cauteloso precavido descuidado negligente atento distraido " +
    "concentrado disperso enfocado desenfocado orientado desorientado ubicado perdido encontrado escondido visible " +
    "invisible oculto manifiesto evidente obvio claro oscuro confuso nitido borroso definido indefinido preciso impreciso " +
    "exacto inexacto correcto incorrecto acertado errado equivocado cierto falso veraz mendaz sincero hipocrita franco " +
    "reservado comunicativo callado hablador locuaz taciturno extrovertido introvertido sociable huraño amigable hostil " +
    "cordial frio calido afectuoso cariñoso tierno duro severo estricto flexible rigido blando firme debil fuerte " +
    "resistente fragil delicado tosco fino grueso sutil evidente notorio manifiesto patente latente oculto secreto " +
    "publico privado intimo personal impersonal propio ajeno comun particular general especial ordinario extraordinario " +
    "normal anormal regular irregular uniforme variado homogeneo heterogeneo simple complejo sencillo complicado facil " +
    "dificil arduo laborioso trabajoso penoso doloroso placentero agradable desagradable grato ingrato ameno aburrido " +
    "divertido entretenido interesante aburrido tedioso monotono variado dinamico estatico activo pasivo energico apatico " +
    "vivaz apagado encendido prendido apagado iluminado oscurecido alumbrado sombreado soleado nublado despejado cubierto " +
    "descubierto tapado destapado abierto cerrado clausurado sellado lacrado firmado rubricado sellado timbrado fechado " +
    "numerado foliado paginado encuadernado empastado impreso manuscrito mecanografiado digitalizado escaneado fotocopiado " +
    "pibe piba laburo quilombo bondi colectivo subte tren vereda pileta remera zapatilla campera buzo pollera heladera " +
    "lavarropas secarropas calefon termotanque canilla pileta bacha mesada alacena bajo mesada anafe horno parrilla " +
    "quincho galeria patio fondo frente vereda cordon cuneta bocacalle semaforo senda peatonal loma burro baden " +
    "rotonda distribuidor empalme cruce paso nivel barrera anden estacion terminal aeropuerto puerto aduana frontera " +
    "limite mojón hito señal cartel letrero aviso anuncio publicidad propaganda afiche poster pancarta bandera estandarte " +
    "escudo himno marcha cancion cueca zamba chacarera gato escondido malambo pericón vals tango milonga candombe " +
    "murga comparsa carnaval corso desfile procesion peregrinacion romeria fiesta festival feria exposicion muestra " +
    "concurso certamen campeonato torneo liga copa trofeo medalla diploma certificado titulo grado posgrado maestria " +
    "doctorado licenciatura tecnicatura profesorado magisterio bachillerato perito tecnico analista programador diseñador " +
    "mate bombilla yerba termo pava asado parrilla choripan morcipan vacio matambre entraña costilla asado tira chorizo " +
    "morcilla chinchulin molleja riñon higado corazon lengua mondongo tripa cuajo achura provoleta queso cabra oveja " +
    "empanada humita locro carbonada puchero guiso estofado carbonada mazamorra api chicha aloja guarapo pulque mezcal " +
    "tequila pisco singani caña aguardiente grapa orujo anis fernet vermut campari aperol spritz mojito caipirinha " +
    "daiquiri margarita negroni manhattan martini gimlet collins sour fizz flip julep smash cobbler toddy grog punch").split(/\s+/);
    var EXPLICIT = ("soy eres somos son era eras eramos eran fui fuiste fuimos fueron sea seas seamos sean siendo sido " +
    "estoy estas estamos estan estaba estabas estabamos estaban estuve estuviste estuvimos estuvieron este estes estemos esten estando estado " +
    "tengo tienes tenemos tienen tenia tenias teniamos tenian tuve tuviste tuvimos tuvieron tenga tengas tengamos tengan teniendo tenido tenes " +
    "vengo vienes venimos vienen venia venias veniamos venian vine viniste vinimos vinieron venga vengas vengamos vengan viniendo venido venis " +
    "voy vas vamos van iba ibas ibamos iban vaya vayas vayamos vayan yendo ido " +
    "hago haces hacemos hacen hacia hacias haciamos hacian hice hiciste hicimos hicieron haga hagas hagamos hagan haciendo hecho hecha hechos hechas " +
    "digo dices decimos dicen decia decias deciamos decian dije dijiste dijimos dijeron diga digas digamos digan diciendo dicho dicha dichos dichas decime " +
    "puedo puedes podemos pueden podia podias podiamos podian pude pudiste pudimos pudieron pueda puedas podamos puedan pudiendo podido podes " +
    "quiero quieres queremos quieren queria querias queriamos querian quise quisiste quisimos quisieron quiera quieras queramos quieran queriendo querido queres " +
    "se sabes sabemos saben sabia sabias sabiamos sabian supe supiste supimos supieron sepa sepas sepamos sepan sabiendo sabido " +
    "pongo pones ponemos ponen ponia ponias poniamos ponian puse pusiste pusimos pusieron ponga pongas pongamos pongan poniendo puesto puesta puestos puestas " +
    "conozco conoces conocemos conocen conocia conoci conociste conocio conozca conozcas conozcan conociendo conocido " +
    "salgo sales salimos salen salia sali saliste salio salga salgas salgan saliendo salido salis " +
    "traigo traes traemos traen traia traje trajiste trajimos trajeron traiga traigas traigan trayendo traido " +
    "oigo oyes oimos oyen oia oi oiste oyo oyeron oiga oigas oigan oyendo oido " +
    "veo ves vemos ven veia veias veiamos veian vi viste vimos vieron vea veas veamos vean viendo visto vista vistos vistas " +
    "doy das damos dan daba dabas dabamos daban di diste dimos dieron de des demos den dando dado dada dados dadas " +
    "juego juegas jugamos juegan jugue jugaste jugo jugaron juegue juegues jueguen jugando jugado " +
    "pienso piensas pensamos piensan piense pienses piensen pensando pensado " +
    "cuento cuentas contamos cuentan cuente cuentes cuenten contando contado " +
    "duermo duermes dormimos duermen durmio durmieron duerma duermas duerman durmiendo dormido dormida " +
    "pido pides pedimos piden pidio pidieron pida pidas pidan pidiendo pedido " +
    "sigo sigues seguimos siguen siguio siguieron siga sigas sigan siguiendo seguido " +
    "encuentro encuentras encontramos encuentran encuentre encuentres encuentren encontrando encontrado " +
    "vuelvo vuelves volvemos vuelven vuelva vuelvas vuelvan volviendo vuelto vuelta vueltos vueltas " +
    "empiezo empiezas empezamos empiezan empiece empieces empiecen empezando empezado " +
    "entiendo entiendes entendemos entienden entienda entiendas entiendan entendiendo entendido " +
    "pierdo pierdes perdemos pierden pierda pierdas pierdan perdiendo perdido perdida " +
    "cierro cierras cerramos cierran cierre cierres cierren cerrando cerrado cerrada " +
    "siento sientes sentimos sienten sintio sintieron sienta sientas sientan sintiendo sentido " +
    "prefiero prefieres preferimos prefieren prefirio prefirieron prefiera prefieras prefieran prefiriendo preferido " +
    "repito repites repetimos repiten repitio repitieron repita repitas repitan repitiendo repetido " +
    "sirvo sirves servimos sirven sirvio sirvieron sirva sirvas sirvan sirviendo servido " +
    "visto vistes vestimos visten vistio vistieron vista vistas vistan vistiendo vestido vestida " +
    "rio ries reimos rien rio rieron ria rias rian riendo reido " +
    "sonrio sonries sonreimos sonrien sonrio sonrieron sonria sonrias sonrian sonriendo " +
    "caigo caes caemos caen cayo cayeron caiga caigas caigan cayendo caido caida " +
    "leo lees leemos leen leyo leyeron lea leas lean leyendo leido " +
    "creo crees creemos creen creyo creyeron crea creas crean creyendo creido " +
    "hay habia hubo habra habria haya hayas hayan habiendo habido " +
    "sos che dale mirame fijate venite andate quedate sentate parate acostate levantate despertate apurate calmate " +
    "para pero porque cuando donde como los las una uno unos unas del con sin por entre sobre desde hasta hacia " +
    "segun contra ante tras durante mediante mas menos muy mucho mucha muchos muchas poco poca pocos pocas todo " +
    "toda todos todas otro otra otros otras mismo misma mismos mismas cada algo nada alguien nadie siempre nunca " +
    "jamas tambien tampoco quizas hoy ayer manana ahora luego despues antes pronto tarde temprano aqui alli ahi " +
    "aca alla cerca lejos dentro fuera arriba abajo delante detras encima debajo bien mal mejor peor asi aun " +
    "todavia ya vez veces mes meses año años dia dias sol mar rio luz voz pez rey ley ala eco ola oro oso ave " +
    "sal ajo uva te cafe pie mano dedo ojo oido nariz boca pelo cara cuello pecho espalda pierna rodilla tobillo " +
    "cero dos tres cuatro cinco seis siete ocho nueve diez once doce trece catorce quince veinte treinta cuarenta " +
    "cincuenta sesenta setenta ochenta noventa cien ciento mil millon millones primero segundo tercero cuarto quinto " +
    "sexto septimo octavo noveno decimo ultimo proximo anterior siguiente " +
    "nosotros nosotras vosotros vosotras ellos ellas usted ustedes mio mia mios mias tuyo tuya tuyos tuyas suyo suya " +
    "suyos suyas nuestro nuestra nuestros nuestras este esta estos estas ese esa esos esas aquel aquella aquellos " +
    "aquellas esto eso aquello quien quienes cual cuales cuanto cuanta cuantos cuantas " +
    "lunes martes miercoles jueves viernes sabado domingo enero febrero marzo abril mayo junio julio agosto " +
    "septiembre setiembre octubre noviembre diciembre primavera verano otono invierno " +
    "luces veces peces felices capaces voces cruces narices lapices raices jueces actrices cicatrices matrices " +
    "directrices emperatrices institutrices actrices cantatrices " +
    "futbol basquet voley tenis rugby hockey golf boxeo karate judo gol goles cancha arco penal tiro libre corner " +
    "offside orsai referi arbitro linea juez hincha hinchada tribuna platea popular cabecera vestuario banco suplente " +
    "titular capitan tecnico entrenador preparador fisico kinesiologo utilero masajista aguatero alcanza pelotas " +
    "gracias por favor perdon disculpa hola chau adios bienvenido bienvenida felicitaciones suerte salud provecho " +
    "salud chin chin brindis cumpleanos aniversario casamiento bautismo comunion confirmacion graduacion egreso " +
    "despedida bienvenida reunion juntada asado mateada merienda desayuno almuerzo cena brunch picnic campamento " +
    "excursion paseo viaje vacaciones feriado puente finde semana mesada quincena aguinaldo sueldo salario jornal " +
    "honorarios viaticos propina vuelto cambio billete moneda tarjeta debito credito efectivo cheque transferencia " +
    "deposito extraccion cajero banco sucursal cuenta caja ahorro corriente plazo fijo fondo inversion accion bono " +
    "titulo letra pagare hipoteca prenda credito prestamo deuda cuota interes mora recargo multa impuesto tasa " +
    "contribucion patente inmobiliario ganancias ingresos brutos monotributo autonomo jubilacion pension retiro " +
    "obra social prepaga mutual sindicato gremio paritaria convenio colectivo huelga paro piquete marcha protesta " +
    "reclamo petitorio asamblea cabildo plebiscito referendum eleccion votacion urna cuarto oscuro padron boleta " +
    "sobre urna mesa fiscal presidente vicepresidente gobernador intendente concejal diputado senador ministro secretario " +
    "subsecretario director gerente jefe supervisor capataz encargado operario empleado obrero peon changarin cuentapropista " +
    "emprendedor comerciante empresario industrial productor agropecuario ganadero tambero chacarero quintero puestero " +
    "domador resero tropero arriero baqueano rastreador pajaro gaucho paisano criollo gringo tano gallego turco " +
    "ruso polaco aleman frances ingles italiano espanol portugues brasilero uruguayo paraguayo boliviano peruano chileno " +
    "colombiano venezolano ecuatoriano mexicano cubano dominicano portorriqueno guatemalteco hondureno salvadoreno " +
    "nicaraguense costarricense panameno haitiano jamaiquino trinitario guyanes surinames beliceno bahames barbadeño " +
    "palabra niño niña arbol nacion rapido lento despacio tiempo gente vida mundo hombre mujer persona cosa lugar " +
    "momento caso punto forma parte lado tipo nombre numero ejemplo pregunta respuesta problema trabajo gobierno " +
    "empresa mercado precio dinero cuenta banco tarjeta credito deuda interes impuesto sueldo salario jubilacion " +
    "salud enfermedad remedio hospital clinica farmacia doctor doctora paciente tratamiento vacuna analisis sangre " +
    "cuerpo cabeza mano ojo cara pelo boca nariz oreja cuello hombro brazo pierna pie dedo corazon cerebro piel " +
    "hueso musculo nervio vena arteria pulmon higado riñon estomago intestino garganta lengua diente muela labio " +
    "frente mejilla menton ceja pestaña barba bigote uña rodilla tobillo codo muñeca cintura cadera espalda pecho " +
    "familia padre madre hijo hija hermano hermana abuelo abuela nieto nieta tio tia primo prima sobrino sobrina " +
    "esposo esposa marido novio novia amigo amiga vecino vecina compañero compañera jefe jefa empleado empleada " +
    "maestro maestra profesor profesora alumno alumna estudiante director directora secretario secretaria presidente " +
    "ministro ministra gobernador intendente juez jueza abogado abogada medico medica enfermero enfermera dentista " +
    "ingeniero ingeniera arquitecto arquitecta tecnico tecnica electricista plomero carpintero albañil pintor cocinero " +
    "mozo moza cajero cajera vendedor vendedora comerciante empresario productor agricultor ganadero policia bombero " +
    "soldado piloto marinero guardia vigilante portero sereno ladron victima testigo acusado preso carcel comisaria " +
    "escuela colegio universidad facultad instituto academia jardin primaria secundaria curso taller seminario clase " +
    "leccion examen tarea trabajo practico tesis ensayo resumen apunte libro cuaderno lapiz lapicera marcador tiza " +
    "borrador regla compas calculadora mochila cartuchera carpeta sobre sello tarjeta papel carton caja bolsa frasco " +
    "botella lata tarro balde tacho cesto canasta bandeja plato vaso taza copa jarra tetera cafetera pava mate " +
    "bombilla termo yerba azucar cafe leche crema manteca queso pan factura medialuna torta pastel galleta alfajor " +
    "chocolate caramelo helado flan dulce mermelada miel salsa aceite vinagre sal pimienta ajo cebolla papa batata " +
    "zanahoria tomate lechuga espinaca zapallo choclo arveja poroto lenteja garbanzo arroz fideo pasta pizza empanada " +
    "tarta milanesa bife asado vacio matambre chorizo morcilla salchicha hamburguesa sandwich ensalada sopa guiso " +
    "huevo jugo gaseosa cerveza vino champagne whisky vodka ron fernet sidra manzana pera banana naranja mandarina " +
    "limon pomelo uva frutilla cereza durazno ciruela melon sandia kiwi mango coco nuez almendra mani avellana " +
    "aceituna palta pepino remolacha brocoli coliflor repollo apio albahaca romero tomillo laurel comino canela vainilla " +
    "perro gato caballo vaca toro oveja cabra cerdo gallina gallo pollo pato ganso pavo paloma loro aguila buho " +
    "lechuza cuervo golondrina gorrion pinguino foca ballena delfin tiburon pescado trucha salmon atun sardina pulpo " +
    "calamar camaron cangrejo ostra mejillon caracol hormiga abeja avispa mosca mosquito mariposa escarabajo grillo " +
    "araña alacran serpiente vibora lagarto tortuga rana sapo cocodrilo leon tigre jaguar puma lobo zorro oso panda " +
    "koala canguro mono gorila elefante jirafa cebra ciervo venado camello llama alpaca burro mula yegua ternero " +
    "cordero cachorro gatito pollito casa mesa silla puerta ventana techo pared piso cocina baño dormitorio comedor " +
    "patio jardin terraza balcon escalera pasillo entrada salida llave cerradura timbre espejo cuadro lampara sofa " +
    "sillon cama almohada sabana frazada manta cortina alfombra mueble estante biblioteca escritorio computadora " +
    "telefono celular televisor radio heladera horno lavarropas plancha aspiradora ventilador canilla pileta ducha " +
    "bañera inodoro toalla jabon shampoo peine cepillo perfume crema tijera aguja hilo boton bolsillo cartera mochila " +
    "valija bolso billetera paraguas sombrero gorra bufanda guante campera buzo remera camisa pantalon pollera vestido " +
    "traje corbata cinturon zapato zapatilla bota sandalia media pijama bata uniforme chaleco saco tapado poncho " +
    "calle avenida vereda esquina cuadra barrio ciudad pueblo campo montaña rio lago mar playa isla puerto puente " +
    "tunel autopista ruta camino sendero plaza parque bosque selva desierto valle cerro colina llanura volcan cascada " +
    "arroyo laguna represa muelle faro barco velero lancha bote canoa yate crucero avion helicoptero globo cohete " +
    "tren subte colectivo omnibus micro camion camioneta auto coche moto bicicleta monopatin patineta carrito baston " +
    "anteojo lente lupa telescopio microscopio camara foto video parlante auricular microfono teclado pantalla monitor " +
    "impresora disco memoria bateria cargador cable enchufe control antena router correo mensaje carta paquete diario " +
    "revista pelicula serie novela documental noticiero programa canal emisora podcast juego videojuego consola pelota " +
    "balon raqueta paleta palo bate guante casco camiseta short gorra toalla botella mochila carpa linterna vela " +
    "fosforo encendedor navaja cuchillo tenedor cuchara olla sarten cacerola fuente parrilla horno leña carbon fuego " +
    "llama humo chispa brasa tronco rama hoja flor fruto semilla raiz tallo corteza petalo rosa clavel jazmin margarita " +
    "girasol tulipan orquidea lirio violeta helecho cactus palmera pino roble eucalipto sauce tilo ceibo ombu algarrobo " +
    "sol luna estrella planeta cometa galaxia universo orbita eclipse amanecer atardecer anochecer mediodia medianoche " +
    "madrugada mañana tarde noche dia semana mes año siglo decada estacion primavera verano otoño invierno lluvia " +
    "tormenta trueno relampago rayo granizo nieve hielo escarcha rocio niebla viento brisa huracan tornado sequia " +
    "inundacion terremoto sismo maremoto erupcion avalancha incendio amor odio alegria tristeza miedo ira enojo calma " +
    "paz ansiedad angustia preocupacion estres cansancio sueño hambre sed frio calor dolor placer gusto disgusto asco " +
    "verguenza orgullo envidia celos culpa perdon gratitud esperanza ilusion pesadilla recuerdo memoria olvido idea " +
    "pensamiento opinion creencia duda certeza verdad mentira secreto rumor noticia chisme cuento historia leyenda mito " +
    "fabula poesia poema cancion musica melodia ritmo armonia acorde nota tono silencio ruido sonido voz grito susurro " +
    "risa llanto suspiro bostezo estornudo tos hipo silbido aplauso alto bajo grande chico pequeño enorme gigante largo " +
    "corto ancho angosto grueso fino gordo flaco pesado liviano duro blando suave aspero rugoso liso brillante opaco " +
    "claro oscuro nuevo viejo antiguo moderno joven anciano reciente pasado futuro presente primero ultimo siguiente " +
    "anterior proximo lejano cercano distante interno externo superior inferior central lateral frontal trasero derecho " +
    "izquierdo recto curvo torcido inclinado vertical horizontal redondo cuadrado rectangular triangular circular bueno " +
    "malo mejor peor excelente pesimo regular normal raro extraño comun especial particular general local nacional " +
    "mundial regional urbano rural frio calido templado fresco humedo seco arido lluvioso nevado ventoso nublado " +
    "despejado soleado feliz triste contento enojado furioso tranquilo nervioso ansioso preocupado cansado descansado " +
    "dormido despierto hambriento sediento enfermo sano fuerte debil capaz incapaz habil torpe listo tonto inteligente " +
    "sabio ignorante culto educado amable grosero simpatico antipatico agradable lindo feo hermoso bello precioso " +
    "horrible atractivo elegante ordenado desordenado limpio sucio impecable manchado roto entero quebrado rajado gastado " +
    "usado rojo azul verde amarillo naranja violeta rosa marron gris negro blanco celeste turquesa dorado plateado " +
    "rico pobre caro barato gratuito costoso economico lujoso humilde sencillo modesto magnifico grandioso majestuoso " +
    "arrogante franco sincero honesto leal fiel constante firme seguro inseguro cierto incierto verdadero falso legitimo " +
    "ilegal permitido prohibido obligatorio necesario innecesario util inutil beneficioso dañino saludable nocivo toxico " +
    "peligroso riesgoso prudente cauteloso descuidado atento distraido concentrado orientado perdido encontrado escondido " +
    "visible invisible oculto evidente obvio confuso nitido borroso definido preciso exacto correcto incorrecto acertado " +
    "equivocado publico privado intimo personal propio ajeno simple complejo sencillo complicado facil dificil arduo " +
    "penoso doloroso placentero agradable grato ameno aburrido divertido entretenido interesante tedioso monotono variado " +
    "dinamico estatico activo pasivo energico apatico vivaz encendido apagado iluminado oscurecido abierto cerrado " +
    "sellado firmado fechado numerado impreso manuscrito digitalizado escaneado fotocopiado " +
    "jugador campeon goleador entrenador arquero defensor mediocampista delantero lateral volante enganche puntero " +
    "capitan suplente titular lesionado suspendido expulsado amonestado convertido errado atajado cabeceado pateado " +
    "regateado gambeteado rematado definido empatado ganado perdido jugado entrenado concentrado pretemporada " +
    "campeonato torneo liga copa final semifinal cuartos octavos grupos eliminatoria repechaje ascenso descenso " +
    "promedio tabla posiciones fixture fecha jornada ronda ida vuelta local visitante neutral sede estadio cancha " +
    "vestuario tunel platea tribuna popular cabecera alambrado foso banco suplentes cuerpo tecnico preparador " +
    "utilero masajista medico kinesiologo nutricionista psicologo manager dirigente presidente tesorero secretario " +
    "vocal revisor cuentas asamblea socio socia hincha hinchada barra brava bandera trapo bombo redoblante trompeta").split(/\s+/);

    var DICT = new Set();
    var PREFIX = new Set();
    function addWord(w) {
      if (w.length >= 3 && w.length <= 14 && /^[a-zñ]+$/.test(w)) DICT.add(w);
    }
    function addNoun(w) {
      addWord(w);
      var last = w.charAt(w.length - 1), stem = w.slice(0, -1);
      if ("aeiou".indexOf(last) >= 0) addWord(w + "s");
      else if (last === "z") { addWord(stem + "ces"); addWord(w + "es"); }
      else if (last !== "s") addWord(w + "es");
      if (last === "o") { addWord(stem + "a"); addWord(stem + "os"); addWord(stem + "as"); addWord(stem + "ito"); addWord(stem + "ita"); addWord(stem + "itos"); addWord(stem + "itas"); addWord(stem + "amente"); }
      if (last === "a") { addWord(stem + "o"); addWord(stem + "os"); addWord(stem + "as"); addWord(stem + "ito"); addWord(stem + "ita"); addWord(stem + "itos"); addWord(stem + "itas"); addWord(w + "mente"); }
      if (w.slice(-2) === "or") { addWord(w + "a"); addWord(w + "as"); addWord(w + "es"); }
      if (last === "e" || (last !== "o" && last !== "a" && "aeiou".indexOf(last) < 0)) addWord(w + "mente");
    }
    function addVerb(inf) {
      if (/arse$|erse$|irse$/.test(inf)) inf = inf.slice(0, -2);
      var end = inf.slice(-2);
      if (end !== "ar" && end !== "er" && end !== "ir") return;
      if (inf.length < 4) return;
      addWord(inf);
      var stem = inf.slice(0, -2), i, forms = [];
      if (end === "ar") {
        forms = ["o","as","a","amos","ais","an","aba","abas","abamos","aban","e","aste","o","amos","asteis","aron",
                 "e","es","e","emos","eis","en","ando","ado","ada","ados","adas","ara","aras","aramos","aran","ase","ases","asemos","asen"];
      } else if (end === "er") {
        forms = ["o","es","e","emos","eis","en","ia","ias","iamos","ian","i","iste","io","imos","isteis","ieron",
                 "a","as","a","amos","ais","an","iendo","ido","ida","idos","idas","iera","ieras","ieramos","ieran","iese","ieses","iesemos","iesen"];
      } else {
        forms = ["o","es","e","imos","is","en","ia","ias","iamos","ian","i","iste","io","imos","isteis","ieron",
                 "a","as","a","amos","ais","an","iendo","ido","ida","idos","idas","iera","ieras","ieramos","ieran","iese","ieses","iesemos","iesen"];
      }
      for (i = 0; i < forms.length; i++) addWord(stem + forms[i]);
      var fut = ["e","as","a","emos","eis","an"], cond = ["ia","ias","iamos","ian"];
      for (i = 0; i < fut.length; i++) addWord(inf + fut[i]);
      for (i = 0; i < cond.length; i++) addWord(inf + cond[i]);
      addWord(stem + (end === "ar" ? "a" : end === "er" ? "e" : "i")); /* imperativo / voseo */
    }
    (function buildDict() {
      var i;
      for (i = 0; i < VERBS.length; i++) addVerb(VERBS[i]);
      for (i = 0; i < NOUNS.length; i++) addNoun(NOUNS[i]);
      for (i = 0; i < EXPLICIT.length; i++) { addWord(EXPLICIT[i]); addNoun(EXPLICIT[i]); }
      DICT.forEach(function (w) {
        for (var k = 1; k < w.length; k++) PREFIX.add(w.slice(0, k));
      });
    })();

    /* ============ Solucionador y generación de tableros ============ */
    var neighborCache = {};
    function neighbors(n) {
      if (neighborCache[n]) return neighborCache[n];
      var all = [], r, c, dr, dc;
      for (r = 0; r < n; r++) for (c = 0; c < n; c++) {
        var list = [];
        for (dr = -1; dr <= 1; dr++) for (dc = -1; dc <= 1; dc++) {
          if (!dr && !dc) continue;
          var nr = r + dr, nc = c + dc;
          if (nr >= 0 && nr < n && nc >= 0 && nc < n) list.push(nr * n + nc);
        }
        all.push(list);
      }
      neighborCache[n] = all;
      return all;
    }
    function solveBoard(board, n) {
      var found = new Set(), neigh = neighbors(n), maxDepth = n === 4 ? 10 : 11;
      var used = new Array(n * n).fill(false);
      function dfs(idx, word) {
        if (word.length >= 3 && DICT.has(word)) found.add(word);
        if (word.length >= maxDepth) return;
        if (!PREFIX.has(word)) return;
        var ns = neigh[idx];
        for (var i = 0; i < ns.length; i++) {
          var j = ns[i];
          if (used[j]) continue;
          used[j] = true;
          dfs(j, word + board[j].toLowerCase());
          used[j] = false;
        }
      }
      for (var s = 0; s < n * n; s++) {
        used[s] = true;
        dfs(s, board[s].toLowerCase());
        used[s] = false;
      }
      return found;
    }
    var LETTER_WEIGHTS = [["A",12],["B",2],["C",4],["D",6],["E",13],["F",1],["G",2],["H",1],["I",6],["J",1],
      ["K",0.2],["L",5],["M",3],["N",7],["Ñ",0.6],["O",9],["P",3],["Q",1],["R",7],["S",8],["T",4],["U",4],
      ["V",1],["W",0.2],["X",0.4],["Y",1],["Z",1]];
    var LETTER_POOL = [];
    LETTER_WEIGHTS.forEach(function (pair) {
      var count = Math.round(pair[1] * 10);
      for (var i = 0; i < count; i++) LETTER_POOL.push(pair[0]);
    });
    function randomBoard(n) {
      var board = [], i;
      for (i = 0; i < n * n; i++) board.push(LETTER_POOL[Math.floor(Math.random() * LETTER_POOL.length)]);
      return board;
    }
    function boardStats(board, n) {
      var vowels = 0, rare = 0, counts = {}, maxRep = 0, i, ch;
      for (i = 0; i < board.length; i++) {
        ch = board[i];
        if ("AEIOU".indexOf(ch) >= 0) vowels++;
        if ("KWXZJÑQ".indexOf(ch) >= 0) rare++;
        counts[ch] = (counts[ch] || 0) + 1;
        if (counts[ch] > maxRep) maxRep = counts[ch];
      }
      return { vowels: vowels, rare: rare, maxRep: maxRep };
    }
    function generateBoard(n) {
      var best = null, bestScore = -1, attempt;
      var minVowels = n === 4 ? 5 : 8, maxVowels = n === 4 ? 8 : 12;
      var minWords = n === 4 ? 38 : 85, minLongest = n === 4 ? 6 : 7;
      for (attempt = 0; attempt < 90; attempt++) {
        var board = randomBoard(n), st = boardStats(board, n);
        if (st.vowels < minVowels || st.vowels > maxVowels || st.rare > (n === 4 ? 2 : 3) || st.maxRep > 4) continue;
        var words = solveBoard(board, n), longest = 0;
        words.forEach(function (w) { if (w.length > longest) longest = w.length; });
        var score = words.size + longest * 9;
        if (score > bestScore) { bestScore = score; best = { board: board, words: words, longest: longest }; }
        if (words.size >= minWords && longest >= minLongest) break;
      }
      return best;
    }

    /* ============ Juego ============ */
    var $ = function (id) { return document.getElementById(id); };
    var boardEl = $("board"), boardWrap = $("boardWrap"), wordBar = $("wordBar"),
        currentWordEl = $("currentWord"), wordHintEl = $("wordHint"), feedbackEl = $("feedback"),
        scoreNum = $("scoreNum"), timeNum = $("timeNum"), wordsNum = $("wordsNum"),
        timeStat = $("timeStat"), timerBar = $("timerBar"), timerFill = $("timerFill"),
        startOverlay = $("startOverlay"), pauseOverlay = $("pauseOverlay"), endModal = $("endModal"),
        confirmBtn = $("confirmBtn"), clearBtn = $("clearBtn"), hintBtn = $("hintBtn"), pauseBtn = $("pauseBtn"),
        foundChips = $("foundChips"), foundEmpty = $("foundEmpty"), bestLine = $("bestLine"),
        pathSvg = $("pathSvg"), pathLine = $("pathLine");

    var size = 4, duration = 90, soundOn = true;
    var board = [], boardWords = new Set(), rotation = 0;
    var path = [], playing = false, paused = false;
    var score = 0, found = new Set(), foundList = [], hintsUsed = 0, hinted = new Set();
    var remaining = duration, maxTime = duration, bestScore = null;
    var pressActive = false, addedDuringPress = 0;
    var timerId = null, lastTick = 0, lastWholeSecond = null;

    function pointsFor(len) {
      var table = { 3: 100, 4: 200, 5: 400, 6: 700, 7: 1100, 8: 1600, 9: 2200, 10: 3000 };
      if (table[len]) return table[len];
      return 3000 + (len - 10) * 800;
    }
    function fmtTime(sec) {
      sec = Math.max(0, Math.ceil(sec));
      return Math.floor(sec / 60) + ":" + String(sec % 60).padStart(2, "0");
    }
    function fmtNum(n) { return n.toLocaleString("es-AR"); }
    function setFeedback(html) { feedbackEl.innerHTML = html; }

    /* --- Sonido --- */
    var audioCtx = null;
    function beep(freq, dur, type, gain, delay) {
      if (!soundOn) return;
      try {
        if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        if (audioCtx.state === "suspended") audioCtx.resume();
        var t = audioCtx.currentTime + (delay || 0);
        var osc = audioCtx.createOscillator(), g = audioCtx.createGain();
        osc.type = type || "sine"; osc.frequency.value = freq;
        g.gain.setValueAtTime(gain || 0.08, t);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        osc.connect(g); g.connect(audioCtx.destination);
        osc.start(t); osc.stop(t + dur + 0.02);
      } catch (e) { /* sin sonido */ }
    }
    function vibrate(pattern) { if (navigator.vibrate) navigator.vibrate(pattern); }

    /* --- Tablero --- */
    function sourceIndex(dr, dc) {
      var r, c;
      if (rotation === 0) { r = dr; c = dc; }
      else if (rotation === 1) { r = size - 1 - dc; c = dr; }
      else if (rotation === 2) { r = size - 1 - dr; c = size - 1 - dc; }
      else { r = dc; c = size - 1 - dr; }
      return r * size + c;
    }
    function renderBoard() {
      boardEl.className = "board n" + size;
      boardEl.innerHTML = "";
      for (var dr = 0; dr < size; dr++) for (var dc = 0; dc < size; dc++) {
        var idx = sourceIndex(dr, dc);
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "tile";
        btn.dataset.idx = idx;
        btn.setAttribute("aria-label", "Letra " + board[idx]);
        btn.innerHTML = board[idx] + '<span class="ord"></span>';
        boardEl.appendChild(btn);
      }
      updatePathUI();
    }
    function tileEl(idx) { return boardEl.querySelector('[data-idx="' + idx + '"]'); }
    function adjacent(a, b) {
      var ar = Math.floor(a / size), ac = a % size, br = Math.floor(b / size), bc = b % size;
      return Math.abs(ar - br) <= 1 && Math.abs(ac - bc) <= 1 && a !== b;
    }
    function currentWord() { return path.map(function (i) { return board[i]; }).join(""); }

    function updatePathUI() {
      var tiles = boardEl.querySelectorAll(".tile");
      tiles.forEach(function (t) {
        var pos = path.indexOf(Number(t.dataset.idx));
        t.disabled = !playing || paused;
        t.classList.toggle("sel", pos >= 0);
        t.querySelector(".ord").textContent = pos >= 0 ? String(pos + 1) : "";
      });
      var word = currentWord(), lower = word.toLowerCase();
      currentWordEl.textContent = word;
      wordHintEl.style.display = word ? "none" : "";
      if (!playing && !word) wordHintEl.textContent = "Tocá «Empezar» y a buscar palabras";
      else if (playing && !word) wordHintEl.textContent = "Arrastrá sobre las letras…";
      wordBar.className = "wordbar";
      if (word.length >= 3) {
        if (found.has(lower)) wordBar.classList.add("is-found");
        else if (DICT.has(lower)) wordBar.classList.add("is-valid");
        else if (!PREFIX.has(lower)) wordBar.classList.add("is-dead");
      } else if (word.length === 2 && !PREFIX.has(lower)) {
        wordBar.classList.add("is-dead");
      }
      /* Línea del recorrido */
      var wrapRect = boardWrap.getBoundingClientRect();
      pathSvg.setAttribute("viewBox", "0 0 " + wrapRect.width + " " + wrapRect.height);
      var pts = path.map(function (idx) {
        var r = tileEl(idx).getBoundingClientRect();
        return (r.left - wrapRect.left + r.width / 2) + "," + (r.top - wrapRect.top + r.height / 2);
      });
      pathLine.setAttribute("points", pts.join(" "));
      refreshControls();
    }
    function refreshControls() {
      confirmBtn.disabled = !(playing && !paused && path.length >= 3);
      clearBtn.disabled = !(playing && path.length > 0);
      hintBtn.disabled = !(playing && !paused && hintsUsed < 3);
      hintBtn.textContent = hintsUsed >= 3 ? "Sin pistas" : "Pista (−50)" + (hintsUsed ? " · quedan " + (3 - hintsUsed) : "");
      pauseBtn.disabled = !playing;
    }
    function updateStats() {
      scoreNum.textContent = fmtNum(score);
      wordsNum.textContent = found.size;
      timeNum.textContent = fmtTime(remaining);
      var pct = maxTime > 0 ? Math.min(100, (remaining / maxTime) * 100) : 0;
      timerFill.style.width = pct + "%";
      var low = playing && remaining <= 10.5;
      timerBar.classList.toggle("low", low);
      timeStat.classList.toggle("time-low", low);
      bestLine.textContent = "Récord de esta sesión: " + (bestScore === null ? "—" : fmtNum(bestScore) + " puntos");
    }
    function renderFound() {
      var sorted = foundList.slice().sort(function (a, b) { return b.pts - a.pts || a.word.localeCompare(b.word); });
      foundChips.innerHTML = sorted.map(function (f) {
        return '<span class="chip">' + f.word + "<small>" + fmtNum(f.pts) + "</small></span>";
      }).join("");
      foundEmpty.style.display = foundList.length ? "none" : "";
    }

    function clearPath() { path = []; updatePathUI(); }
    function shakeWordBar() {
      wordBar.classList.remove("shake");
      void wordBar.offsetWidth;
      wordBar.classList.add("shake");
    }
    function floatPoints(text, idx) {
      var wrapRect = boardWrap.getBoundingClientRect();
      var r = tileEl(idx).getBoundingClientRect();
      var el = document.createElement("div");
      el.className = "float-pts";
      el.textContent = text;
      el.style.left = (r.left - wrapRect.left + r.width / 2) + "px";
      el.style.top = (r.top - wrapRect.top) + "px";
      boardWrap.appendChild(el);
      setTimeout(function () { el.remove(); }, 1050);
    }

    function submitWord() {
      if (!playing || paused || path.length < 3) return;
      var word = currentWord().toLowerCase();
      var lastIdx = path[path.length - 1];
      if (found.has(word)) {
        setFeedback("«<strong>" + word.toUpperCase() + "</strong>» ya la habías encontrado.");
        shakeWordBar(); beep(220, 0.16, "triangle", 0.07); vibrate(40);
      } else if (DICT.has(word)) {
        var pts = pointsFor(word.length);
        score += pts;
        found.add(word);
        foundList.push({ word: word, pts: pts });
        var bonus = word.length >= 8 ? 5 : word.length >= 6 ? 3 : 0;
        if (bonus) { remaining += bonus; maxTime += bonus; }
        setFeedback("¡<strong>" + word.toUpperCase() + "</strong>! +" + fmtNum(pts) + " puntos" + (bonus ? " y +" + bonus + " segundos" : "") + ".");
        floatPoints("+" + fmtNum(pts), lastIdx);
        beep(660, 0.12, "sine", 0.09); beep(880, 0.16, "sine", 0.09, 0.09);
        if (word.length >= 6) beep(1174, 0.2, "sine", 0.08, 0.18);
        vibrate(30);
        renderFound();
      } else {
        setFeedback("«<strong>" + word.toUpperCase() + "</strong>» no está en el diccionario.");
        shakeWordBar(); beep(150, 0.2, "sawtooth", 0.045); vibrate([50, 30, 50]);
      }
      path = [];
      updatePathUI();
      updateStats();
    }

    /* --- Interacción con las fichas --- */
    function pressTile(idx) {
      if (!playing || paused) return "none";
      if (path.length && idx === path[path.length - 1]) {
        if (path.length >= 3) { submitWord(); return "submitted"; }
        clearPath(); return "cleared";
      }
      var pos = path.indexOf(idx);
      if (pos >= 0) { path = path.slice(0, pos + 1); updatePathUI(); return "truncated"; }
      if (path.length && !adjacent(path[path.length - 1], idx)) {
        path = [idx]; updatePathUI(); beep(520, 0.05, "sine", 0.035); return "added";
      }
      path.push(idx);
      updatePathUI();
      beep(480 + path.length * 55, 0.05, "sine", 0.035);
      return "added";
    }
    boardEl.addEventListener("pointerdown", function (e) {
      var tile = e.target.closest(".tile");
      if (!tile || !playing || paused) return;
      e.preventDefault();
      try { boardEl.setPointerCapture(e.pointerId); } catch (err) {}
      pressActive = true;
      var result = pressTile(Number(tile.dataset.idx));
      addedDuringPress = result === "added" ? 1 : 0;
      if (result === "submitted" || result === "cleared") pressActive = false;
    });
    boardEl.addEventListener("pointermove", function (e) {
      if (!pressActive || !playing || paused) return;
      var el = document.elementFromPoint(e.clientX, e.clientY);
      var tile = el && el.closest ? el.closest(".tile") : null;
      if (!tile) return;
      var idx = Number(tile.dataset.idx);
      if (!path.length || idx === path[path.length - 1]) return;
      if (path.length >= 2 && idx === path[path.length - 2]) {
        path.pop(); updatePathUI(); beep(420, 0.04, "sine", 0.03); return;
      }
      if (path.indexOf(idx) >= 0) return;
      if (!adjacent(path[path.length - 1], idx)) return;
      path.push(idx);
      addedDuringPress++;
      updatePathUI();
      beep(480 + path.length * 55, 0.05, "sine", 0.035);
    });
    function endPress() {
      if (!pressActive) return;
      pressActive = false;
      if (addedDuringPress >= 2) {
        if (path.length >= 3) submitWord();
        else clearPath();
      }
      addedDuringPress = 0;
    }
    boardEl.addEventListener("pointerup", endPress);
    boardEl.addEventListener("pointercancel", endPress);
    boardEl.addEventListener("keydown", function (e) {
      var tile = e.target.closest(".tile");
      if (!tile || (e.key !== "Enter" && e.key !== " ")) return;
      e.preventDefault();
      pressTile(Number(tile.dataset.idx));
    });
    window.addEventListener("resize", updatePathUI);

    /* --- Flujo de la partida --- */
    function newBoard() {
      var gen = generateBoard(size);
      board = gen.board;
      boardWords = gen.words;
      rotation = 0;
      path = [];
      renderBoard();
    }
    function resetToStart(regen) {
      playing = false; paused = false;
      stopTimer();
      score = 0; found = new Set(); foundList = []; hintsUsed = 0; hinted = new Set();
      remaining = duration; maxTime = duration; path = [];
      if (regen) newBoard(); else renderBoard();
      boardWrap.classList.add("prestart");
      startOverlay.hidden = false;
      pauseOverlay.hidden = true;
      endModal.hidden = true;
      renderFound();
      updatePathUI(); updateStats();
    }
    function startGame() {
      score = 0; found = new Set(); foundList = []; hintsUsed = 0; hinted = new Set();
      remaining = duration; maxTime = duration; path = [];
      playing = true; paused = false; lastWholeSecond = null;
      boardWrap.classList.remove("prestart");
      startOverlay.hidden = true;
      pauseOverlay.hidden = true;
      endModal.hidden = true;
      renderFound();
      setFeedback("¡A buscar! Arrastrá sobre las letras y soltá para confirmar.");
      updatePathUI(); updateStats();
      beep(587, 0.1, "sine", 0.07); beep(880, 0.14, "sine", 0.07, 0.09);
      startTimer();
    }
    function startTimer() {
      stopTimer();
      lastTick = performance.now();
      timerId = setInterval(function () {
        var now = performance.now(), dt = (now - lastTick) / 1000;
        lastTick = now;
        if (!playing || paused) return;
        remaining -= dt;
        var whole = Math.ceil(remaining);
        if (remaining <= 5.5 && remaining > 0 && whole !== lastWholeSecond) {
          lastWholeSecond = whole;
          beep(1046, 0.07, "sine", 0.05);
        }
        if (remaining <= 0) { remaining = 0; updateStats(); endGame(); return; }
        updateStats();
      }, 100);
    }
    function stopTimer() { if (timerId) { clearInterval(timerId); timerId = null; } }
    function endGame() {
      playing = false; paused = false;
      stopTimer();
      path = [];
      if (bestScore === null || score > bestScore) bestScore = score;
      var missed = [];
      boardWords.forEach(function (w) { if (!found.has(w)) missed.push(w); });
      missed.sort(function (a, b) { return b.length - a.length || a.localeCompare(b); });
      var longest = foundList.reduce(function (best, f) { return !best || f.word.length > best.length ? f.word : best; }, null);
      $("finalScore").textContent = fmtNum(score) + " puntos";
      $("finalSummary").textContent =
        "Encontraste " + found.size + " de " + boardWords.size + " palabras posibles en este tablero" +
        (longest ? ". Tu palabra más larga: «" + longest.toUpperCase() + "» (" + longest.length + " letras)" : "") +
        ". Récord de la sesión: " + fmtNum(bestScore) + ".";
      $("finalFound").innerHTML = foundList.length
        ? foundList.slice().sort(function (a, b) { return b.pts - a.pts; }).map(function (f) {
            return '<span class="chip">' + f.word + "<small>" + fmtNum(f.pts) + "</small></span>";
          }).join("")
        : '<p class="empty-note">Ninguna esta vez. ¡La próxima sale!</p>';
      $("finalMissed").innerHTML = missed.length
        ? missed.slice(0, 24).map(function (w) {
            return '<span class="chip missed">' + w + "<small>" + w.length + " letras</small></span>";
          }).join("") + (missed.length > 24 ? '<span class="chip missed">y ' + (missed.length - 24) + " más…</span>" : "")
        : '<p class="empty-note">¡Las encontraste todas! Impresionante.</p>';
      endModal.hidden = false;
      setFeedback("Fin de la partida: <strong>" + fmtNum(score) + " puntos</strong> con " + found.size + " palabras.");
      beep(523, 0.14, "sine", 0.08); beep(659, 0.14, "sine", 0.08, 0.13); beep(784, 0.22, "sine", 0.08, 0.26);
      vibrate([60, 40, 60]);
      updatePathUI(); updateStats();
      $("againBtn").focus();
    }

    /* --- Botones --- */
    $("startBtn").addEventListener("click", startGame);
    $("againBtn").addEventListener("click", function () { newBoard(); startGame(); });
    $("closeEndBtn").addEventListener("click", function () {
      endModal.hidden = true;
      boardWrap.classList.add("prestart");
      startOverlay.hidden = false;
      setFeedback("Podés reintentar el mismo tablero con «Empezar» o pedir uno nuevo.");
      updatePathUI();
    });
    $("newBtn").addEventListener("click", function () {
      resetToStart(true);
      setFeedback("Tablero nuevo listo. Tocá «Empezar» cuando quieras.");
    });
    confirmBtn.addEventListener("click", submitWord);
    clearBtn.addEventListener("click", clearPath);
    $("rotateBtn").addEventListener("click", function () {
      rotation = (rotation + 1) % 4;
      path = [];
      renderBoard();
    });
    pauseBtn.addEventListener("click", function () {
      if (!playing) return;
      paused = true;
      pauseOverlay.hidden = false;
      updatePathUI();
    });
    $("resumeBtn").addEventListener("click", function () {
      paused = false;
      pauseOverlay.hidden = true;
      lastTick = performance.now();
      updatePathUI();
    });
    hintBtn.addEventListener("click", function () {
      if (!playing || paused || hintsUsed >= 3) return;
      var candidates = [];
      boardWords.forEach(function (w) { if (!found.has(w) && !hinted.has(w)) candidates.push(w); });
      if (!candidates.length) { setFeedback("No quedan palabras por descubrir en este tablero."); return; }
      candidates.sort(function (a, b) { return b.length - a.length || a.localeCompare(b); });
      var pick = candidates[Math.floor(Math.random() * Math.min(5, candidates.length))];
      hinted.add(pick);
      hintsUsed++;
      score = Math.max(0, score - 50);
      setFeedback("Pista: hay una palabra de <strong>" + pick.length + " letras</strong> que empieza con «<strong>" + pick.slice(0, 2).toUpperCase() + "</strong>».");
      beep(740, 0.1, "triangle", 0.06);
      updateStats(); refreshControls();
    });

    /* --- Ajustes --- */
    function segHandler(id, apply) {
      $(id).addEventListener("click", function (e) {
        var btn = e.target.closest("button");
        if (!btn) return;
        $(id).querySelectorAll("button").forEach(function (b) { b.setAttribute("aria-pressed", b === btn ? "true" : "false"); });
        apply(btn);
      });
    }
    segHandler("sizeSeg", function (btn) {
      size = Number(btn.dataset.size);
      resetToStart(true);
      setFeedback("Tablero de " + size + " × " + size + " listo. Tocá «Empezar» cuando quieras.");
    });
    segHandler("timeSeg", function (btn) {
      duration = Number(btn.dataset.time);
      resetToStart(false);
      setFeedback("Partidas de " + duration + " segundos. Tocá «Empezar» cuando quieras.");
    });
    segHandler("soundSeg", function (btn) { soundOn = btn.dataset.sound === "on"; });

    /* --- Arranque --- */
    newBoard();
    remaining = duration; maxTime = duration;
    renderFound();
    updatePathUI();
    updateStats();
