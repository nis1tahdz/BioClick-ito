const categoriaSnacks = {
  id: "snacks",
  nombre: "Snacks, Bebidas y Café",
  descripcion: "Café, agua embotellada, botanas, pan dulce, chocolate, miel, galletas integrales, bebidas vegetales, té e infusiones y jugos naturales evaluados en Oaxaca.",
  productos: [
    {
      nombre: "Café",
      imagen: "img/composta-organica.jpg",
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
          marca: "Cooperativa Michiza (Oaxaca)",
          imagen: "img/cafe-michiza.jpg",
          tags: ["organico", "local"],
          alcanceMarca: "Aplica al 100 % de las presentaciones de Cooperativa Michiza, organización oaxaqueña certificada en producción orgánica y comercio justo.",
          impactoAmbiental: "Cultivado bajo sombra en comunidades indígenas de la Sierra de Oaxaca sin agroquímicos sintéticos, conservando la biodiversidad forestal y los mantos acuíferos locales.",
          tratoTrabajadores: "Cooperativa integrada por pequeños productores campesinos e indígenas de Oaxaca bajo certificación de Comercio Justo (Fairtrade), asegurando precios base dignos y desarrollo comunitario.",
          dondeConseguir: "Cafeterías y expendios Michiza en el Centro de Oaxaca (Independencia y Allende) y tiendas orgánicas.",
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
          marca: "Café Blasón (Oaxaca)",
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
          marca: "Café Punta del Cielo",
          imagen: "img/cafe-puntadelcielo.jpg",
          tags: [],
          alcanceMarca: "Aplica a sus presentaciones de café tostado y molido 100 % puro de altura (en bolsa o lata metálica reciclable) verificadas por PROFECO.",
          impactoAmbiental: "Grano 100 % mexicano cultivado bajo sombra sin azúcares añadidos ni sustitutos, con opciones en envase metálico reutilizable.",
          tratoTrabajadores: "Operado bajo estándares laborales formales y programas de compra directa a productores cafetaleros mexicanos.",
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
      imagen: "img/acopio-pet-tapitas.jpg",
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
      notaGeneral: "Evaluadas por agricultura orgánica certificada, procesos horneados o tostados sin aceite añadido, menor contenido de sodio (NOM-051) y trazabilidad de marca registrada.",
      fuenteRespaldo: "PROFECO • NOM-051 • Sagarpa Orgánico",
      datoExtra: {
        titulo: "Cómo elegir botanas empaquetadas con menor impacto",
        texto: "Al comprar botanas de marca registrada, prioriza aquellas con certificación orgánica o procesos de horneado/tostado sin aceite ni sellos de exceso de sodio (NOM-051). Elige presentaciones familiares o comparte en porciones para reducir la cantidad de empaques individuales por consumo.",
        textoLink: "Consultar estudio de calidad de botanas y cacahuates (PROFECO)",
        url: "https://revistadelconsumidor.profeco.gob.mx/"
      },
      top3: [
        {
          puesto: 1,
          marca: "Aires de Campo (Botanas Orgánicas de Amaranto y Maíz)",
          imagen: "img/botanas-aires.jpg",
          tags: ["organico"],
          alcanceMarca: "Aplica a su línea de botanas orgánicas horneadas de amaranto, maíz azul y nopal certificadas.",
          impactoAmbiental: "Ingredientes cultivados bajo agricultura orgánica certificada en México sin pesticidas ni fertilizantes sintéticos, horneados sin grasas trans.",
          tratoTrabajadores: "Modelo de comercio justo que articula y paga precios justos a familias y cooperativas de pequeños productores rurales en México.",
          dondeConseguir: "Supermercados (Walmart, Chedraui), tiendas naturistas y tiendas orgánicas en Oaxaca.",
          fuentes: [
            {
              titulo: "Aires de Campo – Red de Productores Orgánicos de México",
              url: "https://airesdecampo.com/"
            }
          ]
        },
        {
          puesto: 2,
          marca: "Mafer (Cacahuates Tostados sin Aceite)",
          imagen: "img/botanas-mafer.jpg",
          tags: [],
          alcanceMarca: "Aplica específicamente a su presentación 'Tostados sin Aceite' (alimento entero sin harinas, azúcares añadidos ni frituras).",
          impactoAmbiental: "Mínimo grado de procesamiento industrial (semilla entera tostada en seco sin aceites vegetales refinados) y aprovechamiento de leguminosa de bajo requerimiento hídrico.",
          tratoTrabajadores: "Manufactura en México bajo estándares auditados de seguridad industrial, calidad alimentaria y abastecimiento formal.",
          dondeConseguir: "Supermercados, Oxxo, Pitico y tiendas de abarrotes en Oaxaca.",
          fuentes: [
            {
              titulo: "PROFECO – Revista del Consumidor: Estudio de Calidad de Cacahuates",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            }
          ]
        },
        {
          puesto: 3,
          marca: "Susalia (Susalitas / Botanas Horneadas)",
          imagen: "img/botanas-susalia.jpg",
          tags: ["organico"],
          alcanceMarca: "Aplica a sus botanas horneadas elaboradas con maíz y nopal (Susalitas y totopos horneados).",
          impactoAmbiental: "Proceso de horneado que reduce drásticamente el uso de aceites vegetales refinados frente a las botanas fritas tradicionales, utilizando nopal mexicano.",
          tratoTrabajadores: "Empresa 100 % mexicana con abastecimiento agrícola nacional y estándares formales de manufactura.",
          dondeConseguir: "Supermercados, Oxxo, farmacias y tiendas de autoservicio en Oaxaca.",
          fuentes: [
            {
              titulo: "PROFECO – Revista del Consumidor: Estudio de Botanas",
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
          marca: "Panaderías Tradicionales de Oaxaca",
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
      imagen: "img/acopio-vidrio.jpg",
      notaGeneral: "Evaluada por pureza 100 % abeja sin jarabes de maíz añadidos (PROFECO), protección de polinizadores y envases de vidrio.",
      fuenteRespaldo: "PROFECO • SENASICA • CONABIO",
      datoExtra: {
        titulo: "Importancia de las abejas polinizadoras y reutilización de frascos de vidrio",
        texto: "Las abejas polinizan más del 75 % de los cultivos alimentarios del mundo. Comprar miel pura certificada protege los ecosistemas y a los apicultores mexicanos. Además, los frascos de vidrio de miel son herméticos y reutilizables de por vida para guardar especias, semillas o café.",
        textoLink: "Consultar estudio de calidad de miel de abeja (PROFECO)",
        url: "https://revistadelconsumidor.profeco.gob.mx/"
      },
      top3: [
        {
          puesto: 1,
          marca: "Aires de Campo (Miel Orgánica)",
          imagen: "img/miel-aires.jpg",
          tags: ["organico", "sin-plastico"],
          alcanceMarca: "Aplica a su miel de abeja multifloral certificada bajo el Distintivo Nacional Orgánico y calificada como excelente por PROFECO.",
          impactoAmbiental: "Colmenas ubicadas en zonas libres de agroquímicos sintéticos y pesticidas neonicotinoides, envasada en frasco de vidrio reciclable.",
          tratoTrabajadores: "Comercio justo auditado con cooperativas apícolas mexicanas.",
          dondeConseguir: "Supermercados en Oaxaca (Walmart, Soriana, Chedraui).",
          fuentes: [
            {
              titulo: "PROFECO – Revista del Consumidor: Estudio de Calidad de Miel",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            },
            {
              titulo: "Aires de Campo – Reporte de Impacto",
              url: "https://airesdecampo.com/"
            }
          ]
        },
        {
          puesto: 2,
          marca: "Campo Vivo (Miel Orgánica)",
          imagen: "img/miel-campovivo.jpg",
          tags: ["organico", "sin-plastico"],
          alcanceMarca: "Aplica a su miel de abeja 100 % pura y orgánica verificada en laboratorio por PROFECO en frasco de vidrio.",
          impactoAmbiental: "Apicultura orgánica certificada que protege polinizadores nativos y evita residuos plásticos mediante envase de vidrio.",
          tratoTrabajadores: "Empresa B certificada con esquemas de pago justo a apicultores mexicanos.",
          dondeConseguir: "Supermercados en Oaxaca como Chedraui y Walmart.",
          fuentes: [
            {
              titulo: "PROFECO – Revista del Consumidor: Estudio de Calidad de Miel",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            },
            {
              titulo: "B Lab Global – Empresas B Certificadas",
              url: "https://www.bcorporation.net/"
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
      notaGeneral: "Evaluadas por uso de harina de grano entero o amaranto mexicano, ausencia de grasas trans y menor cantidad de sellos NOM-051.",
      fuenteRespaldo: "PROFECO • NOM-051",
      datoExtra: {
        titulo: "Reducción de empaques individuales y elección de granos mexicanos",
        texto: "Muchas galletas industriales vienen en paquetitos individuales dentro de otra bolsa plástica, multiplicando la basura. Para reducir residuos entre clases, lleva tus galletas en un recipiente reutilizable o elige marcas mexicanas que emplean amaranto y avena integral.",
        textoLink: "Consultar estudio de calidad de galletas (PROFECO)",
        url: "https://revistadelconsumidor.profeco.gob.mx/"
      },
      top3: [
        {
          puesto: 1,
          marca: "Taifeld's (Galletas Integrales de Amaranto)",
          imagen: "img/galletas-taifelds.jpg",
          tags: ["organico"],
          alcanceMarca: "Aplica a su línea de galletas integrales elaboradas con amaranto mexicano y grano entero sin conservadores ni grasas trans.",
          impactoAmbiental: "Aprovecha el amaranto (cultivo nativo mexicano de bajo requerimiento hídrico y alta resistencia climática) sin grasas hidrogenadas.",
          tratoTrabajadores: "Empresa mexicana con abastecimiento agrícola nacional y estándares formales de producción.",
          dondeConseguir: "Supermercados en Oaxaca (Chedraui, Walmart, Soriana).",
          fuentes: [
            {
              titulo: "CONABIO – Amaranto y Cultivos Tradicionales Mexicanos",
              url: "https://www.gob.mx/conabio"
            },
            {
              titulo: "PROFECO – Revista del Consumidor: Estudio de Calidad de Galletas",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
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
          marca: "Gamesa Habaneras (Integrales / Bran)",
          imagen: "img/galletas-habanas.jpg",
          tags: [],
          alcanceMarca: "Aplica específicamente a Gamesa Habaneras Integrales y Habaneras Bran con salvado de trigo y grano entero.",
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
      imagen: "img/acopio-carton-tetrapak.jpg",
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
              titulo: "PROFECO – Revista del Consumidor: Estudio de Calidad de Bebidas Vegetales",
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
              titulo: "PROFECO – Revista del Consumidor: Estudio de Calidad de Bebidas Vegetales",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            }
          ]
        }
      ]
    },
    {
      nombre: "Té e Infusiones",
      imagen: "img/te.jpg",
      notaGeneral: "Evaluados por venta en hoja suelta sin microplásticos termosellados o cajas de cartón reciclable con hierbas naturales.",
      fuenteRespaldo: "CONABIO • SEMARNAT",
      datoExtra: {
        titulo: "Evita microplásticos en bolsitas termoselladas y composta tus infusiones",
        texto: "Muchas bolsitas piramidales o termoselladas contienen polipropileno que libera microplásticos al entrar en contacto con agua hirviendo. Optar por té en hoja suelta con infusor metálico o bolsitas de celulosa sin grapas te permite compostar los restos herbales directamente en macetas.",
        textoLink: "Explorar plantas medicinales y aromáticas de México (CONABIO)",
        url: "https://www.gob.mx/conabio"
      },
      top3: [
        {
          puesto: 1,
          marca: "Euro Té (Hoja Suelta en Lata)",
          imagen: "img/te-eurote.jpg",
          tags: ["sin-plastico"],
          alcanceMarca: "Aplica a toda su línea de infusiones y tés en hoja suelta (loose leaf) en lata metálica reutilizable.",
          impactoAmbiental: "Elimina bolsitas individuales desechables con plásticos termosellados y se comercializa en latas metálicas rellenables de larga duración.",
          tratoTrabajadores: "Empresa mexicana con comercio ético y trazabilidad de origen.",
          dondeConseguir: "Tiendas especializadas, cafeterías y supermercados en Oaxaca.",
          fuentes: [
            {
              titulo: "SEMARNAT – Guía de Reducción de Plásticos de un Solo Uso",
              url: "https://www.gob.mx/semarnat"
            }
          ]
        },
        {
          puesto: 2,
          marca: "McCormick (Infusiones Naturales)",
          imagen: "img/te-mccormick.jpg",
          tags: ["sin-plastico"],
          alcanceMarca: "Aplica a sus presentaciones de manzanilla, hierbabuena y tila natural en caja de cartón reciclable.",
          impactoAmbiental: "Ingredientes herbales naturales sin saborizantes artificiales en empaque exterior de cartón 100 % reciclable.",
          tratoTrabajadores: "Operado por Grupo Herdez bajo estándares laborales auditados y cadenas de suministro agrícola en México.",
          dondeConseguir: "Supermercados, Pitico, Oxxo y tiendas de abarrotes en Oaxaca.",
          fuentes: [
            {
              titulo: "Grupo Herdez – Informe Anual de Sustentabilidad",
              url: "https://grupoherdez.com.mx/sustentabilidad/"
            }
          ]
        },
        {
          puesto: 3,
          marca: "Laggs (Manzanilla y Hierbabuena Natural)",
          imagen: "img/te-laggs.jpg",
          tags: ["sin-plastico"],
          alcanceMarca: "Aplica a sus presentaciones herbales tradicionales sin colorantes en caja de cartón reciclable.",
          impactoAmbiental: "Infusiones herbales tradicionales con empaque exterior de cartón reciclable y bajo procesamiento.",
          tratoTrabajadores: "Manufactura nacional con estándares formales de seguridad laboral e inocuidad.",
          dondeConseguir: "Supermercados y tiendas de colonia en Oaxaca.",
          fuentes: [
            {
              titulo: "SEMARNAT – Consumo Responsable",
              url: "https://www.gob.mx/semarnat"
            }
          ]
        }
      ]
    },
    {
      nombre: "Jugos y Néctares Naturales",
      imagen: "img/acopio-pet-tapitas.jpg",
      notaGeneral: "Evaluados por contenido 100 % jugo de fruta sin azúcares añadidos (PROFECO), envases de vidrio o cartón FSC y cooperativas mexicanas.",
      fuenteRespaldo: "PROFECO • FSC México • ECOCE",
      datoExtra: {
        titulo: "Consumo de fruta fresca de temporada en Oaxaca frente a jugos ultraprocesados",
        texto: "La mayoría de los néctares comerciales contienen alta cantidad de azúcares añadidos y generan envases desechables. En Oaxaca contamos con fruta fresca todo el año (naranja, piña, limón, mango, guayaba); preparar aguas frescas en casa en jarra o termo evita residuos y es mucho más saludable.",
        textoLink: "Consultar estudio de calidad de jugos y bebidas saborizadas (PROFECO)",
        url: "https://revistadelconsumidor.profeco.gob.mx/"
      },
      top3: [
        {
          puesto: 1,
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
          puesto: 2,
          marca: "Del Valle (100 % Jugo sin Azúcar Añadida)",
          imagen: "img/jugos-delvalle.jpg",
          tags: ["sin-plastico"],
          alcanceMarca: "Aplica exclusivamente a su línea '100 % Jugo' en envase de cartón FSC o vidrio (no a sus néctares con azúcar añadida).",
          impactoAmbiental: "Elaborado únicamente con jugo concentrado reconstituido sin azúcares añadidos ni colorantes, en cartón certificado FSC.",
          tratoTrabajadores: "Cadenas de suministro auditadas con citricultores mexicanos y protocolos formales de seguridad laboral.",
          dondeConseguir: "Supermercados y tiendas de conveniencia en Oaxaca.",
          fuentes: [
            {
              titulo: "PROFECO – Revista del Consumidor: Estudio de Jugos Envasados",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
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