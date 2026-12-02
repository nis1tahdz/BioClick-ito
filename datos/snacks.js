const categoriaSnacks = {
  id: "snacks",
  nombre: "Snacks, Bebidas y Café",
  descripcion: "Café, agua embotellada, botanas, pan dulce, chocolate, miel, galletas integrales, bebidas vegetales, té e infusiones y jugos naturales evaluados en Oaxaca.",
  productos: [
    {
      nombre: "Café",
      imagen: "img/cafe.jpg",
      notaGeneral: "Evaluado por cultivo bajo sombra en regiones cafetaleras de Oaxaca, comercio justo con cooperativas locales y ausencia de aditivos.",
      fuenteRespaldo: "PROFECO • SENASICA • Comercio Justo",
      datoExtra: {
        titulo: "Aprovechamiento de la borra de café y compra directa en Oaxaca",
        texto: "Los posos o borra de café usado no deben ir a la basura común: funcionan como abono orgánico rico en nitrógeno para plantas y macetas, o como exfoliante natural. En Oaxaca de Juárez puedes adquirir café de altura a granel en expendios locales llevando tu propio frasco hermético.",
        textoLink: "Consultar estudio de calidad de café tostado y molido (PROFECO)",
        url: "https://revistadelconsumidor.profeco.gob.mx/"
      },
      top3: [
        {
          puesto: 1,
          marca: "Cooperativa Michiza",
          imagen: "img/cafe-michiza.jpg",
          tags: ["organico", "local"],
          alcanceMarca: "Aplica al 100 % de las presentaciones de Cooperativa Michiza, organización oaxaqueña certificada en producción orgánica y comercio justo.",
          impactoAmbiental: "Cultivado bajo sombra en comunidades indígenas de la Sierra de Oaxaca sin agroquímicos sintéticos, conservando la biodiversidad forestal y los mantos acuíferos locales.",
          tratoTrabajadores: "Cooperativa integrada por pequeños productores campesinos e indígenas de Oaxaca bajo certificación de Comercio Justo (Fairtrade), asegurando precios base dignos y desarrollo comunitario.",
          dondeConseguir: "Tiendas orgánicas, cafeterías de especialidad y puntos de comercio justo en Oaxaca de Juárez.",
          fuentes: [
            {
              titulo: "SENASICA – Certificación Orgánico México",
              url: "https://www.gob.mx/senasica"
            },
            {
              titulo: "Fairtrade International – Estándares de Comercio Justo para Café",
              url: "https://www.fairtrade.net/"
            }
          ]
        },
        {
          puesto: 2,
          marca: "Café Blasón",
          imagen: "img/cafe-blason.jpg",
          tags: ["local"],
          alcanceMarca: "Aplica a sus líneas de café tostado y molido 100 % puro (como Pluma Hidalgo y Gourmet), verificadas por PROFECO sin adulteraciones con garbanzo o maíz.",
          impactoAmbiental: "Marca nacida en Oaxaca que procesa grano nacional de altura con trazabilidad regional y empaques con válvula de conservación de aroma.",
          tratoTrabajadores: "Fomenta la cadena productiva cafetalera en Oaxaca mediante centros de acopio regionales y empleo formal en planta.",
          dondeConseguir: "Supermercados (Chedraui, Soriana, Walmart), Pitico, Oxxo y cafeterías en Oaxaca.",
          fuentes: [
            {
              titulo: "PROFECO – Revista del Consumidor: Estudio de Calidad de Café",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            },
            {
              titulo: "Café Blasón – Origen y Trazabilidad en Oaxaca",
              url: "https://cafeblason.com/"
            }
          ]
        },
        {
          puesto: 3,
          marca: "Garat",
          imagen: "img/cafe-garat.jpg",
          tags: [],
          alcanceMarca: "Aplica a sus presentaciones de café tostado y molido 100 % puro (Gourmet y Regular) evaluadas favorablemente por PROFECO.",
          impactoAmbiental: "Grano 100 % arábica mexicano sin azúcares añadidos ni sustitutos, evaluado favorablemente por PROFECO en pureza y contenido de cafeína.",
          tratoTrabajadores: "Operado bajo estándares laborales formales y programas de abastecimiento responsable con caficultores mexicanos.",
          dondeConseguir: "Supermercados y tiendas de autoservicio en Oaxaca.",
          fuentes: [
            {
              titulo: "PROFECO – Revista del Consumidor: Estudio de Calidad de Café",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            }
          ]
        }
      ]
    },
    {
      nombre: "Agua Embotellada",
      imagen: "img/agua.jpg",
      notaGeneral: "Evaluada por porcentaje de resina reciclada (rPET) en botellas, ausencia de sodio añadido y programas de acopio post-consumo.",
      fuenteRespaldo: "PROFECO • ECOCE • SEMARNAT",
      datoExtra: {
        titulo: "Acopio de tapitas y reciclaje de botellas PET en Oaxaca",
        texto: "Separa las taparroscas plásticas limpias para depositarlas en contenedores universitarios (facultades e institutos en Oaxaca de Juárez) o puntos de Banco de Tapitas A.C. para apoyar tratamientos oncológicos infantiles. Aplasta la botella de PET vacía y entrégala en centros de acopio registrados en ECOCE; como mejor hábito, rellena tu propio termo en garrafones.",
        textoLink: "Consultar puntos de acopio de tapitas en Banco de Tapitas A.C.",
        url: "https://www.bancodetapitas.org/"
      },
      top3: [
        {
          puesto: 1,
          marca: "Ciel (Botella Azul / rPET)",
          imagen: "img/agua-ciel.jpg",
          tags: ["sin-plastico"],
          alcanceMarca: "Aplica específicamente a sus botellas fabricadas con resina 100 % reciclada (rPET / Botella Azul) y presentaciones retornables.",
          impactoAmbiental: "Utiliza botellas elaboradas con plástico 100 % reciclado de grado alimenticio (rPET), reduciendo la extracción de petróleo virgen y facilitando su reincorporación circular.",
          tratoTrabajadores: "Operación embotelladora formal con estándares auditados de seguridad industrial y programas activos de acopio comunitario.",
          dondeConseguir: "Tiendas de abarrotes, Oxxo, Pitico y supermercados en Oaxaca.",
          fuentes: [
            {
              titulo: "ECOCE – Economía Circular y Acopio de Envases PET en México",
              url: "https://www.ecoce.mx/"
            },
            {
              titulo: "PROFECO – Revista del Consumidor: Calidad de Agua Embotellada",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            }
          ]
        },
        {
          puesto: 2,
          marca: "Epura",
          imagen: "img/agua-epura.jpg",
          tags: ["sin-plastico"],
          alcanceMarca: "Aplica a sus presentaciones individuales con resina reciclada y garrafones retornables de uso múltiple.",
          impactoAmbiental: "Incorpora plástico reciclado en sus envases ligeros y cuenta con metas auditadas de reducción de gramaje de PET y eficiencia hídrica en planta.",
          tratoTrabajadores: "Cuenta con certificaciones laborales formales y protocolos internacionales de seguridad ocupacional en México.",
          dondeConseguir: "Supermercados, Oxxo, Pitico y tiendas de colonia en Oaxaca.",
          fuentes: [
            {
              titulo: "PROFECO – Revista del Consumidor: Calidad de Agua Embotellada",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            },
            {
              titulo: "ECOCE – Directorio Nacional de Acopio",
              url: "https://www.ecoce.mx/"
            }
          ]
        },
        {
          puesto: 3,
          marca: "Bonafont",
          imagen: "img/agua-bonafont.jpg",
          tags: ["sin-plastico"],
          alcanceMarca: "Aplica a sus botellas fabricadas con resina reciclada y su sistema de garrafones retornables.",
          impactoAmbiental: "Impulsa esquemas de recolección de botellas post-consumo en alianza con recicladores urbanos para fabricar nuevos envases con material reciclado.",
          tratoTrabajadores: "Empresa certificada bajo estándares internacionales de impacto social y condiciones laborales reguladas en México.",
          dondeConseguir: "Supermercados, tiendas de conveniencia y abarrotes en Oaxaca.",
          fuentes: [
            {
              titulo: "PROFECO – Revista del Consumidor: Calidad de Agua Embotellada",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            },
            {
              titulo: "ECOCE – Guía de Separación de Envases",
              url: "https://www.ecoce.mx/"
            }
          ]
        }
      ]
    },
    {
      nombre: "Botanas",
      imagen: "img/botanas.jpg",
      notaGeneral: "Evaluadas por ingredientes naturales sin colorantes sintéticos, menor cantidad de sellos NOM-051 y origen mexicano.",
      fuenteRespaldo: "NOM-051 • PROFECO",
      datoExtra: {
        titulo: "Alternativas a granel en Oaxaca y manejo de envolturas metalizadas",
        texto: "Las bolsas metalizadas de frituras (polipropileno biorientado) tienen baja tasa de reciclaje local. Para reducir estos residuos en Oaxaca de Juárez, puedes comprar cacahuates, pepitas, chapulines o totopos horneados a granel llevando tu propia bolsa de tela en los mercados Benito Juárez y 20 de Noviembre.",
        textoLink: "Consultar criterios de etiquetado frontal NOM-051 (PROFECO)",
        url: "https://revistadelconsumidor.profeco.gob.mx/"
      },
      top3: [
        {
          puesto: 1,
          marca: "Susalia",
          imagen: "img/botanas-susalia.jpg",
          tags: ["organico"],
          alcanceMarca: "Aplica a su línea de totopos, tostadas y churritos horneados elaborados con maíz nixtamalizado y nopal.",
          impactoAmbiental: "Productos horneados (no fritos en aceites refinados) hechos con maíz mexicano y nopal, libres de colorantes artificiales y conservadores sintéticos.",
          tratoTrabajadores: "Empresa mexicana con cadenas de suministro agrícola nacional y condiciones laborales formales.",
          dondeConseguir: "Supermercados en Oaxaca como Chedraui, Soriana y Walmart.",
          fuentes: [
            {
              titulo: "Susalia – Ingredientes Naturales y Proceso Horneado",
              url: "https://susalia.com/"
            },
            {
              titulo: "PROFECO – Revista del Consumidor: Etiquetado NOM-051",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            }
          ]
        },
        {
          puesto: 2,
          marca: "Aires de Campo (Botanas)",
          imagen: "img/botanas-aires.jpg",
          tags: ["organico"],
          alcanceMarca: "Aplica a toda su línea de botanas orgánicas (totopos de maíz azul/amarillo y semillas certificadas).",
          impactoAmbiental: "Elaboradas con maíz criollo orgánico libre de organismos genéticamente modificados y pesticidas sintéticos, preservando la agrobiodiversidad mexicana.",
          tratoTrabajadores: "Comercio justo auditado con pequeños agricultores mexicanos bajo el Distintivo Nacional Orgánico.",
          dondeConseguir: "Supermercados en Oaxaca (Walmart, Soriana, Chedraui).",
          fuentes: [
            {
              titulo: "Aires de Campo – Reporte de Impacto",
              url: "https://airesdecampo.com/"
            },
            {
              titulo: "SENASICA – Certificación Orgánico México",
              url: "https://www.gob.mx/senasica"
            }
          ]
        },
        {
          puesto: 3,
          marca: "Nishikawa (Cacahuates Naturales)",
          imagen: "img/botanas-nishikawa.jpg",
          tags: [],
          alcanceMarca: "Aplica específicamente a sus presentaciones de cacahuate natural tostado sin cubierta frita ni exceso de sodio.",
          impactoAmbiental: "Snack mínimamente procesado sin colorantes artificiales ni aceites hidrogenados, con alto aporte de proteína vegetal.",
          tratoTrabajadores: "Empresa mexicana establecida con estándares formales de seguridad industrial y empleo.",
          dondeConseguir: "Supermercados, Pitico y tiendas de abarrotes en Oaxaca.",
          fuentes: [
            {
              titulo: "PROFECO – Revista del Consumidor: Estudio de Calidad en Botanas",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            }
          ]
        }
      ]
    },
    {
      nombre: "Pan Dulce y Repostería",
      imagen: "img/pan.jpg",
      notaGeneral: "Evaluado por elaboración artesanal local sin conservadores sintéticos ni envolturas plásticas individuales.",
      fuenteRespaldo: "Consumo Local Oaxaca • NOM-051",
      datoExtra: {
        titulo: "Consumo sin empaque plástico en panaderías tradicionales de Oaxaca",
        texto: "Cada pieza de pan industrial genera una bolsa plástica individual de un solo uso y contiene conservadores y grasas refinadas. Llevar tu propia bolsa de manta o canasta a las panaderías tradicionales de tu colonia o mercados de Oaxaca elimina el residuo plástico y apoya directamente la economía familiar local.",
        textoLink: "Guía de consumo responsable y reducción de plásticos (SEMARNAT)",
        url: "https://www.gob.mx/semarnat"
      },
      top3: [
        {
          puesto: 1,
          marca: "Panaderías Tradicionales de Barrio (Oaxaca)",
          imagen: "img/pan-local.jpg",
          tags: ["sin-plastico", "local"],
          alcanceMarca: "Aplica al pan artesanal horneado diariamente en panaderías de colonia y mercados locales de Oaxaca comprado sin bolsa plástica desechable.",
          impactoAmbiental: "Cero empaques plásticos individuales al llevar bolsa reutilizable, huella de transporte mínima y ausencia de conservadores químicos industriales.",
          tratoTrabajadores: "Sustenta directamente a maestros panaderos y familias locales en los Valles Centrales de Oaxaca.",
          dondeConseguir: "Panaderías de barrio, Mercado Benito Juárez, Mercado 20 de Noviembre y Mercado Sánchez Pascuas en Oaxaca.",
          fuentes: [
            {
              titulo: "SEMARNAT – Estrategia Nacional para la Reducción de Plásticos de un Solo Uso",
              url: "https://www.gob.mx/semarnat"
            }
          ]
        },
        {
          puesto: 2,
          marca: "Bimbo (Línea Cero Cero / Integral)",
          imagen: "img/pan-bimbo.jpg",
          tags: ["sin-plastico"],
          alcanceMarca: "Aplica exclusivamente a su pan de caja Integral y Cero Cero (sin azúcares ni grasas añadidas) en bolsa biodegradable certificada.",
          impactoAmbiental: "Utiliza envolturas con tecnología biodegradable certificada y opera con plantas abastecidas por energía renovable en México.",
          tratoTrabajadores: "Empresa mexicana con programas auditados de seguridad laboral, prestaciones superiores a la ley y compras agrícolas sustentables.",
          dondeConseguir: "Tiendas de abarrotes, Oxxo, Pitico y supermercados en Oaxaca.",
          fuentes: [
            {
              titulo: "Grupo Bimbo – Informe Anual de Sustentabilidad",
              url: "https://www.grupobimbo.com/es/sustentabilidad"
            },
            {
              titulo: "PROFECO – Revista del Consumidor: Estudio de Panes de Caja",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            }
          ]
        },
        {
          puesto: 3,
          marca: "Oroweat (Granos Enteros)",
          imagen: "img/pan-oroweat.jpg",
          tags: ["sin-plastico"],
          alcanceMarca: "Aplica a sus presentaciones de pan integral con granos enteros y semillas sin jarabe de maíz de alta fructosa.",
          impactoAmbiental: "Elaborado con harina de grano entero, sin colorantes ni saborizantes artificiales, y envasado en bolsa con aditivo biodegradable.",
          tratoTrabajadores: "Operado bajo estándares internacionales de cumplimiento laboral y seguridad alimentaria.",
          dondeConseguir: "Supermercados en Oaxaca (Walmart, Chedraui, Soriana).",
          fuentes: [
            {
              titulo: "PROFECO – Revista del Consumidor: Estudio de Panes de Caja",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            }
          ]
        }
      ]
    },
    {
      nombre: "Chocolate de Mesa",
      imagen: "img/chocolate.jpg",
      notaGeneral: "Evaluado por alto porcentaje de cacao real oaxaqueño, ausencia de grasas vegetales sustitutas y producción artesanal.",
      fuenteRespaldo: "PROFECO • Productores Oaxaca",
      datoExtra: {
        titulo: "Tradición cacaotera en Oaxaca y empaques de papel reciclable",
        texto: "El chocolate tradicional oaxaqueño se envuelve habitualmente en papel encerado o cajas de cartón sin plásticos multicapa. Preferir chocolate artesanal molido en Oaxaca conserva la biodiversidad de sistemas agroforestales de cacao en el sur de México y evita saborizantes artificiales.",
        textoLink: "Consultar estudio de calidad de chocolate para mesa (PROFECO)",
        url: "https://revistadelconsumidor.profeco.gob.mx/"
      },
      top3: [
        {
          puesto: 1,
          marca: "Chocolate Mayordomo",
          imagen: "img/chocolate-mayordomo.jpg",
          tags: ["sin-plastico", "local"],
          alcanceMarca: "Aplica a sus presentaciones tradicionales en tablilla y molido (Semiamargo, Clásico y con Almendra) en envase de cartón/papel.",
          impactoAmbiental: "Empresa oaxaqueña que utiliza cacao natural sin grasas vegetales hidrogenadas y empaques mayoritariamente de cartón reciclable.",
          tratoTrabajadores: "Genera empleos directos en Oaxaca de Juárez y sostiene vínculos comerciales con productores de cacao del sureste mexicano.",
          dondeConseguir: "Sucursales Mayordomo en el Centro Histórico, mercados y supermercados en Oaxaca.",
          fuentes: [
            {
              titulo: "PROFECO – Revista del Consumidor: Estudio de Calidad de Chocolate para Mesa",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            },
            {
              titulo: "Chocolate Mayordomo de Oaxaca – Tradición y Elaboración",
              url: "https://chocolatemayordomo.com.mx/"
            }
          ]
        },
        {
          puesto: 2,
          marca: "Chocolate La Soledad",
          imagen: "img/chocolate-soledad.jpg",
          tags: ["sin-plastico", "local"],
          alcanceMarca: "Aplica a toda su línea artesanal oaxaqueña molida con cacao, azúcar y canela natural.",
          impactoAmbiental: "Producción local en Oaxaca de Juárez con ingredientes naturales mínimos, sin conservadores sintéticos ni exceso de embalaje plástico.",
          tratoTrabajadores: "Negocio tradicional oaxaqueño que preserva oficios artesanales locales y comercio regional directo.",
          dondeConseguir: "Calle Mina (zona de molinos), Mercado 20 de Noviembre y tiendas locales en Oaxaca.",
          fuentes: [
            {
              titulo: "CONABIO – Cacao Mexicano y Sistemas Agroforestales Sustentables",
              url: "https://www.gob.mx/conabio"
            }
          ]
        },
        {
          puesto: 3,
          marca: "Chocolate Guelaguetza",
          imagen: "img/chocolate-guelaguetza.jpg",
          tags: ["sin-plastico", "local"],
          alcanceMarca: "Aplica a sus presentaciones tradicionales oaxaqueñas en tablilla y polvo en envases reciclables.",
          impactoAmbiental: "Elaboración regional en Oaxaca con cacao seleccionado y empaques de cartón reciclable de bajo impacto.",
          tratoTrabajadores: "Empresa familiar oaxaqueña con empleo formal local y abastecimiento regional.",
          dondeConseguir: "Tiendas regionales, mercados y supermercados en Oaxaca.",
          fuentes: [
            {
              titulo: "PROFECO – Revista del Consumidor: Estudio de Chocolate para Mesa",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            }
          ]
        }
      ]
    },
    {
      nombre: "Miel de Abeja",
      imagen: "img/miel.jpg",
      notaGeneral: "Evaluada por pureza 100 % abeja sin jarabes de maíz añadidos (PROFECO), protección de polinizadores y envases de vidrio.",
      fuenteRespaldo: "PROFECO • SENASICA • CONABIO",
      datoExtra: {
        titulo: "Importancia de las abejas polinizadoras y reutilización de frascos de vidrio",
        texto: "Las abejas polinizan más del 75 % de los cultivos alimentarios del mundo. Comprar miel pura a apicultores de Oaxaca protege los ecosistemas de montaña y selva baja. Además, los frascos de vidrio de miel son herméticos y reutilizables de por vida para guardar especias, semillas o café.",
        textoLink: "Consultar estudio de calidad de miel de abeja (PROFECO)",
        url: "https://revistadelconsumidor.profeco.gob.mx/"
      },
      top3: [
        {
          puesto: 1,
          marca: "Apicultores Locales y Cooperativas de Oaxaca",
          imagen: "img/miel-oaxaca.jpg",
          tags: ["local", "organico", "sin-plastico"],
          alcanceMarca: "Aplica a miel multifloral y de azahar producida por apicultores locales de las regiones Sierra, Mixteca y Costa de Oaxaca.",
          impactoAmbiental: "Apicultura de bajo impacto que conserva la flora nativa y polinizadores locales en Oaxaca, envasada en vidrio reutilizable.",
          tratoTrabajadores: "Comercio directo sin intermediarios con familias apicultoras oaxaqueñas.",
          dondeConseguir: "Tianguis Orgánico El Pochote, Mercado Benito Juárez y tiendas de productores en Oaxaca.",
          fuentes: [
            {
              titulo: "CONABIO – Polinizadores y Apicultura Sustentable en México",
              url: "https://www.gob.mx/conabio"
            }
          ]
        },
        {
          puesto: 2,
          marca: "Aires de Campo (Miel Orgánica)",
          imagen: "img/miel-aires.jpg",
          tags: ["organico", "sin-plastico"],
          alcanceMarca: "Aplica a su miel de abeja multifloral certificada bajo el Distintivo Nacional Orgánico.",
          impactoAmbiental: "Colmenas ubicadas en zonas libres de agroquímicos sintéticos y pesticidas neonicotinoides, envasada en frasco de vidrio reciclable.",
          tratoTrabajadores: "Comercio justo auditado con cooperativas apícolas mexicanas.",
          dondeConseguir: "Supermercados en Oaxaca (Walmart, Soriana, Chedraui).",
          fuentes: [
            {
              titulo: "Aires de Campo – Reporte de Impacto",
              url: "https://airesdecampo.com/"
            },
            {
              titulo: "SENASICA – Certificación Orgánico México",
              url: "https://www.gob.mx/senasica"
            }
          ]
        },
        {
          puesto: 3,
          marca: "Carlota (Miel Pura de Abeja)",
          imagen: "img/miel-carlota.jpg",
          tags: ["sin-plastico"],
          alcanceMarca: "Aplica a sus presentaciones de miel 100 % pura de abeja en frasco de vidrio verificadas sin adulteración por PROFECO.",
          impactoAmbiental: "Pureza comprobada en laboratorio sin jarabe de alta fructosa y envasada en vidrio reciclable.",
          tratoTrabajadores: "Operado bajo estándares formales de calidad e inocuidad alimentaria en México.",
          dondeConseguir: "Supermercados y tiendas de autoservicio en Oaxaca.",
          fuentes: [
            {
              titulo: "PROFECO – Revista del Consumidor: Estudio de Calidad de Miel",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            }
          ]
        }
      ]
    },
    {
      nombre: "Galletas Integrales",
      imagen: "img/galletas.jpg",
      notaGeneral: "Evaluadas por uso de harina de grano entero, ausencia de grasas trans y menor cantidad de sellos NOM-051.",
      fuenteRespaldo: "PROFECO • NOM-051",
      datoExtra: {
        titulo: "Alternativas locales de repostería de maíz y reducción de empaques metalizados",
        texto: "Muchas galletas industriales vienen en empaques individuales dentro de otro paquete plástico. Para reducir basura entre clases, lleva tus galletas en un recipiente reutilizable o elige galletas de maíz y amaranto elaboradas localmente en Oaxaca.",
        textoLink: "Consultar estudio de calidad de galletas (PROFECO)",
        url: "https://revistadelconsumidor.profeco.gob.mx/"
      },
      top3: [
        {
          puesto: 1,
          marca: "Galletas Artesanales de Maíz y Amaranto (Oaxaca)",
          imagen: "img/galletas-oaxaca.jpg",
          tags: ["local", "sin-plastico"],
          alcanceMarca: "Aplica a galletas horneadas localmente con amaranto, maíz criollo o avena vendidas en bolsas de papel o a granel.",
          impactoAmbiental: "Ingredientes tradicionales mexicanos sin aceite de palma ni conservadores sintéticos, con mínima huella de transporte.",
          tratoTrabajadores: "Apoya talleres familiares y productores artesanales en Oaxaca de Juárez.",
          dondeConseguir: "Tianguis Orgánico El Pochote, mercados locales y cafeterías independientes en Oaxaca.",
          fuentes: [
            {
              titulo: "CONABIO – Amaranto y Cultivos Tradicionales Mexicanos",
              url: "https://www.gob.mx/conabio"
            }
          ]
        },
        {
          puesto: 2,
          marca: "Quaker (Galletas de Avena Integral)",
          imagen: "img/galletas-quaker.jpg",
          tags: [],
          alcanceMarca: "Aplica a sus presentaciones elaboradas con avena de grano entero sin grasas trans.",
          impactoAmbiental: "Incorpora avena integral de bajo impacto hídrico y cumple con estándares verificados de etiquetado nutricional.",
          tratoTrabajadores: "Operado bajo normativas laborales formales y programas de agricultura responsable.",
          dondeConseguir: "Supermercados, Oxxo y tiendas de conveniencia en Oaxaca.",
          fuentes: [
            {
              titulo: "PROFECO – Revista del Consumidor: Estudio de Calidad de Galletas",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            }
          ]
        },
        {
          puesto: 3,
          marca: "Gamesa (Línea Habanas Integrales)",
          imagen: "img/galletas-habanas.jpg",
          tags: [],
          alcanceMarca: "Aplica específicamente a la línea Habanas Integrales (con salvado de trigo y grano entero).",
          impactoAmbiental: "Mayor contenido de fibra natural frente a galletas refinadas y manufactura nacional auditada.",
          tratoTrabajadores: "Plantas en México con programas formales de seguridad laboral y eficiencia energética.",
          dondeConseguir: "Tiendas de abarrotes, Pitico, Oxxo y supermercados en Oaxaca.",
          fuentes: [
            {
              titulo: "PROFECO – Revista del Consumidor: Estudio de Calidad de Galletas",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            }
          ]
        }
      ]
    },
    {
      nombre: "Bebidas Vegetales",
      imagen: "img/bebida-vegetal.jpg",
      notaGeneral: "Evaluadas por menor huella hídrica y de carbono frente a lácteos convencionales, contenido real de semilla/grano (PROFECO) y envases FSC.",
      fuenteRespaldo: "PROFECO • FSC México",
      datoExtra: {
        titulo: "Por qué la bebida de avena y soya tienen menor huella ecológica",
        texto: "A diferencia de la almendra (que requiere grandes volúmenes de agua en zonas áridas), las bebidas de avena y soya producen hasta 70 % menos emisiones de gases de efecto invernadero y consumen mucha menos agua. Recuerda enjuagar y aplastar el envase de cartón para entregarlo en puntos ECOCE en Oaxaca.",
        textoLink: "Consultar estudio de calidad de bebidas vegetales (PROFECO)",
        url: "https://revistadelconsumidor.profeco.gob.mx/"
      },
      top3: [
        {
          puesto: 1,
          marca: "Silk (Avena / Soya sin Azúcar)",
          imagen: "img/bebida-silk.jpg",
          tags: ["sin-plastico"],
          alcanceMarca: "Aplica a sus presentaciones sin azúcar añadida en envase de cartón certificado FSC.",
          impactoAmbiental: "Menor huella hídrica y de carbono, libre de lactosa y colorantes artificiales, con envases certificados por manejo forestal responsable (FSC).",
          tratoTrabajadores: "Empresa certificada bajo estándares internacionales de impacto social y ambiental.",
          dondeConseguir: "Supermercados en Oaxaca (Walmart, Chedraui, Soriana).",
          fuentes: [
            {
              titulo: "PROFECO – Revista del Consumidor: Estudio de Calidad de Bebidas Vegetales",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            },
            {
              titulo: "FSC México – Certificación Forestal",
              url: "https://mx.fsc.org/"
            }
          ]
        },
        {
          puesto: 2,
          marca: "Ades (Natural sin Azúcar)",
          imagen: "img/bebida-ades.jpg",
          tags: ["sin-plastico"],
          alcanceMarca: "Aplica a su bebida de soya natural sin azúcares añadidos evaluada por PROFECO.",
          impactoAmbiental: "Elaborada con soya cultivada sin deforestación y envasada en cartón reciclable con certificado FSC.",
          tratoTrabajadores: "Estándares formales de seguridad laboral y programas de acopio de envases post-consumo.",
          dondeConseguir: "Supermercados, Oxxo y tiendas de autoservicio en Oaxaca.",
          fuentes: [
            {
              titulo: "PROFECO – Revista del Consumidor: Estudio de Bebidas Vegetales",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            }
          ]
        },
        {
          puesto: 3,
          marca: "Calahua (Bebida de Coco)",
          imagen: "img/bebida-calahua.jpg",
          tags: ["sin-plastico"],
          alcanceMarca: "Aplica a sus presentaciones de bebida de coco mexicano sin azúcar añadida.",
          impactoAmbiental: "Aprovecha cocos cultivados en costas mexicanas sin necesidad de importación transoceánica, en envase de cartón reciclable.",
          tratoTrabajadores: "Empresa mexicana que impulsa cadenas productivas agrícolas en zonas costeras del país.",
          dondeConseguir: "Supermercados en Oaxaca (Chedraui, Soriana, Walmart).",
          fuentes: [
            {
              titulo: "PROFECO – Revista del Consumidor: Estudio de Bebidas Vegetales",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            }
          ]
        }
      ]
    },
    {
      nombre: "Té e Infusiones",
      imagen: "img/te.jpg",
      notaGeneral: "Evaluados por venta a granel o bolsitas biodegradables libres de microplásticos (polipropileno termosellado) y hierbas locales.",
      fuenteRespaldo: "CONABIO • SEMARNAT",
      datoExtra: {
        titulo: "Evita microplásticos en bolsitas de té y aprovecha la herbolaria de Oaxaca",
        texto: "Muchas bolsitas comerciales de té usan selladores plásticos que liberan millones de microplásticos al entrar en contacto con agua hirviendo. En Oaxaca de Juárez puedes comprar manzanilla, hierbabuena, cedrón, toronjil o flor de jamaica natural a granel en los mercados locales e infusionarlos con un colador metálico.",
        textoLink: "Explorar plantas medicinales y aromáticas de México (CONABIO)",
        url: "https://www.gob.mx/conabio"
      },
      top3: [
        {
          puesto: 1,
          marca: "Hierbas Aromáticas a Granel (Mercados de Oaxaca)",
          imagen: "img/te-oaxaca.jpg",
          tags: ["local", "organico", "sin-plastico"],
          alcanceMarca: "Aplica a manzanilla, hierbabuena, jamaica, pericón y toronjil cultivados en Oaxaca y vendidos secos a granel.",
          impactoAmbiental: "Cero bolsitas desechables con microplásticos, cero cajas individuales y residuos 100 % compostables tras infusionar.",
          tratoTrabajadores: "Sustenta directamente a productores y hierberos tradicionales en los mercados de Oaxaca.",
          dondeConseguir: "Mercado Benito Juárez, Mercado 20 de Noviembre y Mercado Sánchez Pascuas en Oaxaca.",
          fuentes: [
            {
              titulo: "CONABIO – Biodiversidad y Herbolaria Tradicional Mexicana",
              url: "https://www.gob.mx/conabio"
            }
          ]
        },
        {
          puesto: 2,
          marca: "Euro Té (Hojas Sueltas)",
          imagen: "img/te-eurote.jpg",
          tags: ["sin-plastico"],
          alcanceMarca: "Aplica a sus presentaciones en hoja suelta (loose leaf) en lata metálica reutilizable.",
          impactoAmbiental: "Elimina bolsitas individuales desechables y se comercializa en latas metálicas rellenables de larga duración.",
          tratoTrabajadores: "Empresa mexicana con comercio ético y trazabilidad de origen.",
          dondeConseguir: "Tiendas especializadas y supermercados en Oaxaca.",
          fuentes: [
            {
              titulo: "SEMARNAT – Guía de Reducción de Plásticos de un Solo Uso",
              url: "https://www.gob.mx/semarnat"
            }
          ]
        },
        {
          puesto: 3,
          marca: "Laggs / McCormick (Cajas de Cartón Reciclable)",
          imagen: "img/te-mccormick.jpg",
          tags: ["sin-plastico"],
          alcanceMarca: "Aplica a sus presentaciones de manzanilla y hierbabuena natural sin saborizantes artificiales en caja de cartón.",
          impactoAmbiental: "Ingredientes herbales naturales en empaque exterior de cartón 100 % reciclable.",
          tratoTrabajadores: "Operado bajo estándares laborales auditados y cadenas de suministro agrícola en México.",
          dondeConseguir: "Supermercados, Pitico, Oxxo y tiendas de abarrotes en Oaxaca.",
          fuentes: [
            {
              titulo: "Grupo Herdez – Informe Anual de Sustentabilidad",
              url: "https://grupoherdez.com.mx/sustentabilidad/"
            }
          ]
        }
      ]
    },
    {
      nombre: "Jugos y Néctares Naturales",
      imagen: "img/jugos.jpg",
      notaGeneral: "Evaluados por contenido 100 % jugo de fruta sin azúcares añadidos (PROFECO), envases de vidrio o cartón FSC y producción local.",
      fuenteRespaldo: "PROFECO • FSC México",
      datoExtra: {
        titulo: "Consumo de fruta fresca de temporada en Oaxaca frente a jugos ultraprocesados",
        texto: "La mayoría de los néctares comerciales contienen alta cantidad de azúcares añadidos y generan envases desechables. En Oaxaca contamos con fruta fresca todo el año (naranja, piña, limón, mango, guayaba); preparar aguas frescas en casa en jarra o termo evita residuos y es mucho más saludable.",
        textoLink: "Consultar estudio de calidad de jugos y bebidas saborizadas (PROFECO)",
        url: "https://revistadelconsumidor.profeco.gob.mx/"
      },
      top3: [
        {
          puesto: 1,
          marca: "Jugos Frescos Exprimidos al Momento (Mercados Oaxaca)",
          imagen: "img/jugos-oaxaca.jpg",
          tags: ["local", "sin-plastico", "organico"],
          alcanceMarca: "Aplica a jugos naturales recién exprimidos en mercados locales servidos en vaso de vidrio o en tu propio termo.",
          impactoAmbiental: "Cero envases industriales, fruta regional de temporada y cáscaras aprovechables para composta orgánica.",
          tratoTrabajadores: "Apoya directamente a locatarios y citricultores de las regiones de Oaxaca.",
          dondeConseguir: "Mercado Benito Juárez, Mercado 20 de Noviembre y juguerías locales en Oaxaca.",
          fuentes: [
            {
              titulo: "SEMARNAT – Consumo Local y Cero Residuos",
              url: "https://www.gob.mx/semarnat"
            }
          ]
        },
        {
          puesto: 2,
          marca: "Jumex Único Fresco (100 % Jugo)",
          imagen: "img/jugos-unicofresco.jpg",
          tags: ["sin-plastico"],
          alcanceMarca: "Aplica específicamente a la línea 'Único Fresco' (100 % jugo sin azúcar añadida en cartón certificado FSC).",
          impactoAmbiental: "Elaborado con 100 % jugo de fruta sin azúcares añadidos ni conservadores artificiales, envasado en cartón certificado FSC.",
          tratoTrabajadores: "Empresa mexicana con programas de compra directa a fruticultores nacionales y seguridad industrial.",
          dondeConseguir: "Supermercados y tiendas de autoservicio en Oaxaca.",
          fuentes: [
            {
              titulo: "PROFECO – Revista del Consumidor: Estudio de Jugos Envasados",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            },
            {
              titulo: "FSC México – Certificación Forestal",
              url: "https://mx.fsc.org/"
            }
          ]
        },
        {
          puesto: 3,
          marca: "Boing! (Envase de Vidrio o Cartón)",
          imagen: "img/jugos-boing.jpg",
          tags: ["sin-plastico"],
          alcanceMarca: "Aplica a sus presentaciones en botella de vidrio retornable/reciclable o envase de cartón.",
          impactoAmbiental: "Elaborado con pulpa de fruta natural mexicana sin gas ni conservadores artificiales, con opción en vidrio reciclable.",
          tratoTrabajadores: "Cooperativa Pascual (sociedad cooperativa de trabajadores mexicanos) reconocida por democracia laboral y comercio justo con fruticultores.",
          dondeConseguir: "Tiendas de abarrotes, fondas, Pitico y supermercados en Oaxaca.",
          fuentes: [
            {
              titulo: "Sociedad Cooperativa Trabajadores de Pascual – Modelo Cooperativo",
              url: "https://www.pascual.com.mx/"
            },
            {
              titulo: "PROFECO – Revista del Consumidor: Bebidas con Fruta",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            }
          ]
        }
      ]
    }
  ]
};