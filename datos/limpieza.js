const categoriaLimpieza = {
  id: "limpieza",
  nombre: "Limpieza del Hogar",
  descripcion: "Jabón en barra, detergente en polvo, lavatrastes, multiusos, suavizante, blanqueador sin cloro, limpiavidrios, fibras vegetales, bolsas compostables y desinfectante evaluados en Oaxaca.",
  productos: [
    {
      nombre: "Jabón en Barra para Lavandería",
      imagen: "img/jabon-barra.jpg",
      notaGeneral: "Evaluado por biodegradabilidad superior al 90 %, ausencia de fosfatos contaminantes y desempeño en pruebas de laboratorio de PROFECO.",
      fuenteRespaldo: "PROFECO • NMX-K-620",
      datoExtra: {
        titulo: "Reutilización de trozos de jabón y agua jabonosa en casa",
        texto: "Nunca tires los recortes pequeños de jabón en barra: júntalos en una bolsita de tela o derrítelos con un poco de agua caliente para hacer jabón líquido multiusos. Al usar jabón biodegradable sin fosfatos, el agua del último enjuague puede reutilizarse para lavar patios o banqueta en Oaxaca.",
        textoLink: "Consultar estudio de calidad de jabones de lavandería (PROFECO)",
        url: "https://revistadelconsumidor.profeco.gob.mx/"
      },
      top3: [
        {
          puesto: 1,
          marca: "Jabón Zote",
          imagen: "img/jabon-zote.jpg",
          tags: ["sin-plastico", "organico"],
          alcanceMarca: "Aplica a toda la línea de Jabón Zote en barra (blanco, rosa y azul), elaborado con sebo y aceite de coco biodegradables.",
          impactoAmbiental: "Fórmula altamente biodegradable libre de fosfatos y detergentes sintéticos derivados del petróleo; su envoltura es mínima y reciclable, y cuenta con alta calificación de desempeño en PROFECO.",
          tratoTrabajadores: "Fabricado en México por Fábrica de Jabón La Corona, empresa 100 % mexicana reconocida por estabilidad laboral y prestaciones superiores a la ley.",
          dondeConseguir: "Tiendas de abarrotes, mercados, Pitico y supermercados en Oaxaca.",
          fuentes: [
            {
              titulo: "PROFECO – Revista del Consumidor: Estudio de Calidad de Jabones de Lavandería",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            },
            {
              titulo: "Fábrica de Jabón La Corona – Compromiso Ambiental y Social",
              url: "https://www.lacorona.com.mx/"
            }
          ]
        },
        {
          puesto: 2,
          marca: "Jabón Tepeyac",
          imagen: "img/jabon-tepeyac.jpg",
          tags: ["sin-plastico", "organico"],
          alcanceMarca: "Aplica a sus presentaciones tradicionales en barra biodegradable para lavado de ropa.",
          impactoAmbiental: "Elaborado con aceites vegetales y materias primas biodegradables que no eutrofizan ríos ni mantos freáticos.",
          tratoTrabajadores: "Producido en México bajo estándares laborales formales y seguridad industrial auditada.",
          dondeConseguir: "Tiendas de colonia, mercados locales y supermercados en Oaxaca.",
          fuentes: [
            {
              titulo: "PROFECO – Revista del Consumidor: Estudio de Jabones en Barra",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            }
          ]
        },
        {
          puesto: 3,
          marca: "Jabón 1-2-3 en Barra",
          imagen: "img/jabon-123.jpg",
          tags: ["sin-plastico", "organico"],
          alcanceMarca: "Aplica específicamente a su presentación en barra biodegradable (con menor impacto de empaque que sus presentaciones en bolsa plástica).",
          impactoAmbiental: "Fórmula libre de fosfatos con tensoactivos biodegradables evaluados por PROFECO en eficiencia de lavado.",
          tratoTrabajadores: "Manufactura nacional con protocolos formales de bienestar laboral y seguridad industrial.",
          dondeConseguir: "Supermercados, Pitico y tiendas de abarrotes en Oaxaca.",
          fuentes: [
            {
              titulo: "PROFECO – Revista del Consumidor: Estudio de Jabones de Lavandería",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            }
          ]
        }
      ]
    },
    {
      nombre: "Detergente en Polvo",
      imagen: "img/detergente.jpg",
      notaGeneral: "Evaluado por biodegradabilidad verificada por PROFECO, ausencia de fosfatos y eficiencia de lavado en agua fría.",
      fuenteRespaldo: "PROFECO • SEMARNAT",
      datoExtra: {
        titulo: "Dosificación correcta y lavado con agua fría",
        texto: "Usar más detergente del indicado no limpia mejor: contamina el agua y exige más ciclos de enjuague. Lava con agua fría (ahorra hasta 80 % de energía frente al agua caliente) y reutiliza las bolsas plásticas limpias de detergente para residuos sanitarios.",
        textoLink: "Consultar estudio de calidad de detergentes en polvo (PROFECO)",
        url: "https://revistadelconsumidor.profeco.gob.mx/"
      },
      top3: [
        {
          puesto: 1,
          marca: "Detergente Roma",
          imagen: "img/detergente-roma.jpg",
          tags: ["organico"],
          alcanceMarca: "Aplica a toda la marca Roma, detergente multiusos biodegradable en polvo.",
          impactoAmbiental: "Detergente biodegradable libre de fosfatos evaluado por PROFECO con excelente desempeño en remoción de manchas y bajo impacto en cuerpos de agua.",
          tratoTrabajadores: "Producido por Fábrica de Jabón La Corona en México con condiciones laborales formales y políticas ambientales auditadas.",
          dondeConseguir: "Tiendas de abarrotes, mercados, Pitico y supermercados en Oaxaca.",
          fuentes: [
            {
              titulo: "PROFECO – Revista del Consumidor: Estudio de Calidad de Detergentes",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            },
            {
              titulo: "Fábrica de Jabón La Corona – Sustentabilidad",
              url: "https://www.lacorona.com.mx/"
            }
          ]
        },
        {
          puesto: 2,
          marca: "Detergente Blanca Nieves",
          imagen: "img/detergente-blancanieves.jpg",
          tags: ["organico"],
          alcanceMarca: "Aplica a todas sus presentaciones en polvo biodegradable libre de fosfatos.",
          impactoAmbiental: "Fórmula biodegradable que evita la proliferación de algas nocivas en ríos y lagunas al no contener fosfatos.",
          tratoTrabajadores: "Empresa mexicana con empleo formal estable y procesos industriales con tratamiento de aguas.",
          dondeConseguir: "Tiendas de barrio, Pitico y supermercados en Oaxaca.",
          fuentes: [
            {
              titulo: "PROFECO – Revista del Consumidor: Estudio de Calidad de Detergentes",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            },
            {
              titulo: "Fábrica de Jabón La Corona – Línea Biodegradable",
              url: "https://www.lacorona.com.mx/"
            }
          ]
        },
        {
          puesto: 3,
          marca: "Detergente Foca",
          imagen: "img/detergente-foca.jpg",
          tags: ["organico"],
          alcanceMarca: "Aplica a todas sus presentaciones en polvo biodegradable evaluadas por PROFECO.",
          impactoAmbiental: "Alta biodegradabilidad verificada por laboratorio y eficiencia en lavado con agua fría.",
          tratoTrabajadores: "Fabricado en México bajo estándares laborales auditados y programas de responsabilidad social.",
          dondeConseguir: "Supermercados, Pitico y tiendas de abarrotes en Oaxaca.",
          fuentes: [
            {
              titulo: "PROFECO – Revista del Consumidor: Estudio de Calidad de Detergentes",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            }
          ]
        }
      ]
    },
    {
      nombre: "Lavatrastes",
      imagen: "img/lavatrastes.jpg",
      notaGeneral: "Evaluado por biodegradabilidad de tensoactivos, rendimiento por mililitro (PROFECO) y opciones de recarga a granel.",
      fuenteRespaldo: "PROFECO • ECOCE",
      datoExtra: {
        titulo: "Recarga a granel en Oaxaca y ahorro de agua al lavar trastes",
        texto: "Antes de enjabonar, retira los restos sólidos de comida con una servilleta o espátula hacia la composta orgánica para no contaminar el drenaje. En Oaxaca de Juárez puedes rellenar tu propia botella de lavatrastes biodegradable en tiendas de limpieza a granel ubicadas en colonias y mercados.",
        textoLink: "Consultar estudio de calidad de lavatrastes (PROFECO)",
        url: "https://revistadelconsumidor.profeco.gob.mx/"
      },
      top3: [
        {
          puesto: 1,
          marca: "Limpieza a Granel Biodegradable (Oaxaca)",
          imagen: "img/lavatrastes-granel.jpg",
          tags: ["sin-plastico", "organico", "local"],
          alcanceMarca: "Aplica a expendios locales en Oaxaca que venden lavatrastes biodegradable certificado sin fosfatos rellenando tu propio envase.",
          impactoAmbiental: "Elimina por completo la compra de botellas plásticas nuevas mediante reutilización directa del envase y utiliza tensoactivos biodegradables.",
          tratoTrabajadores: "Impulsa microempresas y comercios locales en Oaxaca de Juárez.",
          dondeConseguir: "Locales de productos de limpieza a granel en el Centro, Reforma, Pueblo Nuevo y mercados de Oaxaca.",
          fuentes: [
            {
              titulo: "SEMARNAT – Guía de Consumo Responsable y Reutilización de Envases",
              url: "https://www.gob.mx/semarnat"
            }
          ]
        },
        {
          puesto: 2,
          marca: "Salvo (Fórmula Concentrada)",
          imagen: "img/lavatrastes-salvo.jpg",
          tags: ["sin-plastico"],
          alcanceMarca: "Aplica a sus presentaciones líquidas concentradas en botella PET 100 % reciclable.",
          impactoAmbiental: "Alto rendimiento por gota verificado por PROFECO (menor consumo de producto y plástico por lavado) y envases PET reciclables.",
          tratoTrabajadores: "Operado bajo estándares internacionales de seguridad laboral y sustentabilidad ambiental.",
          dondeConseguir: "Supermercados, Oxxo, Pitico y tiendas de colonia en Oaxaca.",
          fuentes: [
            {
              titulo: "PROFECO – Revista del Consumidor: Estudio de Calidad de Lavatrastes",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            }
          ]
        },
        {
          puesto: 3,
          marca: "Axion (Línea Biodegradable)",
          imagen: "img/lavatrastes-axion.jpg",
          tags: ["organico"],
          alcanceMarca: "Aplica a sus presentaciones líquidas con tensoactivos biodegradables en botella PET reciclable.",
          impactoAmbiental: "Fórmula con ingredientes activos biodegradables y botellas fabricadas con porcentaje de plástico reciclado.",
          tratoTrabajadores: "Plantas en México auditadas en seguridad ocupacional y programas comunitarios de higiene.",
          dondeConseguir: "Supermercados, Pitico y tiendas de abarrotes en Oaxaca.",
          fuentes: [
            {
              titulo: "PROFECO – Revista del Consumidor: Estudio de Calidad de Lavatrastes",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            }
          ]
        }
      ]
    },
    {
      nombre: "Limpiador Multiusos",
      imagen: "img/multiusos.jpg",
      notaGeneral: "Evaluado por ausencia de cloro corrosivo, biodegradabilidad y disponibilidad de recarga en Oaxaca.",
      fuenteRespaldo: "PROFECO • SEMARNAT",
      datoExtra: {
        titulo: "Alternativas naturales y reciclaje de envases HDPE (#2)",
        texto: "Evita mezclar cloro con limpiadores multiusos o vinagre, ya que libera gases tóxicos y daña los ecosistemas acuáticos. Las botellas rígidas de limpiadores (polietileno de alta densidad HDPE #2) se reciben limpias y sin tapa en centros de acopio en Oaxaca de Juárez.",
        textoLink: "Consultar directorio de reciclaje de envases plásticos (ECOCE)",
        url: "https://www.ecoce.mx/"
      },
      top3: [
        {
          puesto: 1,
          marca: "Pinol (Fórmula Biodegradable)",
          imagen: "img/multiusos-pinol.jpg",
          tags: ["sin-plastico", "organico"],
          alcanceMarca: "Aplica a Pinol El Original, elaborado con aceite de pino natural y botella fabricada con resina 100 % reciclada.",
          impactoAmbiental: "Elaborado con aceite de pino natural biodegradable y envasado en botellas producidas con plástico 100 % reciclado post-consumo en México.",
          tratoTrabajadores: "Producido por Grupo AlEn, empresa mexicana reconocida por su modelo de economía circular y apoyo a recolectores de plástico.",
          dondeConseguir: "Supermercados, Pitico, Oxxo y tiendas de abarrotes en Oaxaca.",
          fuentes: [
            {
              titulo: "Grupo AlEn – Modelo de Economía Circular y Reciclaje",
              url: "https://www.grupoalen.com/"
            },
            {
              titulo: "PROFECO – Revista del Consumidor: Limpiadores Multiusos",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            }
          ]
        },
        {
          puesto: 2,
          marca: "Fabuloso (Botella Reciclada)",
          imagen: "img/multiusos-fabuloso.jpg",
          tags: ["sin-plastico"],
          alcanceMarca: "Aplica a sus presentaciones líquidas en botella fabricada con plástico reciclado y libre de cloro.",
          impactoAmbiental: "Fórmula libre de cloro con envases PET reciclables y reducción de huella hídrica en manufactura.",
          tratoTrabajadores: "Operado bajo estándares auditados de seguridad industrial y cumplimiento laboral en México.",
          dondeConseguir: "Supermercados, tiendas de conveniencia y abarrotes en Oaxaca.",
          fuentes: [
            {
              titulo: "PROFECO – Revista del Consumidor: Limpiadores Multiusos",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            }
          ]
        },
        {
          puesto: 3,
          marca: "Limpiadores a Granel con Aceites Esenciales (Oaxaca)",
          imagen: "img/multiusos-granel.jpg",
          tags: ["sin-plastico", "organico", "local"],
          alcanceMarca: "Aplica a limpiadores biodegradables elaborados localmente en Oaxaca vendidos mediante rellenado de envase.",
          impactoAmbiental: "Cero generación de botellas plásticas nuevas y fórmulas libres de compuestos orgánicos volátiles agresivos.",
          tratoTrabajadores: "Apoya emprendimientos locales y talleres artesanales en Oaxaca de Juárez.",
          dondeConseguir: "Tiendas ecológicas y expendios a granel en Oaxaca de Juárez.",
          fuentes: [
            {
              titulo: "SEMARNAT – Consumo Sustentable en el Hogar",
              url: "https://www.gob.mx/semarnat"
            }
          ]
        }
      ]
    },
    {
      nombre: "Suavizante de Telas",
      imagen: "img/suavizante.jpg",
      notaGeneral: "Evaluado por biodegradabilidad rápida, ausencia de microcápsulas plásticas de fragancia y alternativas naturales.",
      fuenteRespaldo: "PROFECO • SEMARNAT",
      datoExtra: {
        titulo: "Vinagre blanco como suavizante natural y ahorro de agua en lavado",
        texto: "Los suavizantes convencionales dejan una capa cerosa en las fibras que reduce la absorción de toallas y contamina el agua. Agregar media taza de vinagre blanco destilado en el ciclo de enjuague suaviza la ropa, elimina olores, no deja aroma a vinagre al secarse y ahorra dinero y plástico.",
        textoLink: "Consultar estudio de calidad de suavizantes de telas (PROFECO)",
        url: "https://revistadelconsumidor.profeco.gob.mx/"
      },
      top3: [
        {
          puesto: 1,
          marca: "Vinagre Blanco Destilado (Alternativa Natural)",
          imagen: "img/suavizante-vinagre.jpg",
          tags: ["sin-plastico", "organico"],
          alcanceMarca: "Aplica al vinagre blanco de alcohol de caña utilizado como suavizante ecológico en el enjuague.",
          impactoAmbiental: "100 % biodegradable, libre de microplásticos de fragancia sintética, desinfecta naturalmente la lavadora y evita acumulaciones químicas en ríos.",
          tratoTrabajadores: "Producción nacional de caña y fermentación con cadenas formales en México.",
          dondeConseguir: "Tiendas de abarrotes, mercados y supermercados en Oaxaca.",
          fuentes: [
            {
              titulo: "PROFECO – Revista del Consumidor: Usos Ecológicos del Vinagre Blanco",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            }
          ]
        },
        {
          puesto: 2,
          marca: "Ensueño (Línea Biodegradable / Botella Reciclada)",
          imagen: "img/suavizante-ensueno.jpg",
          tags: ["sin-plastico", "organico"],
          alcanceMarca: "Aplica a sus presentaciones biodegradables en botella fabricada con plástico 100 % reciclado por Grupo AlEn.",
          impactoAmbiental: "Fórmula libre de fosfatos con tensoactivos biodegradables y botella elaborada con resina reciclada post-consumo.",
          tratoTrabajadores: "Producido por Grupo AlEn bajo estándares auditados de economía circular y bienestar laboral.",
          dondeConseguir: "Supermercados, Pitico y tiendas de abarrotes en Oaxaca.",
          fuentes: [
            {
              titulo: "Grupo AlEn – Sustentabilidad y Envases Reciclados",
              url: "https://www.grupoalen.com/"
            }
          ]
        },
        {
          puesto: 3,
          marca: "Suavitel (Línea Biodegradable)",
          imagen: "img/suavizante-suavitel.jpg",
          tags: ["organico"],
          alcanceMarca: "Aplica a sus presentaciones etiquetadas con fórmula biodegradable en envase PET reciclable.",
          impactoAmbiental: "Incorpora activos acondicionadores biodegradables y botellas reciclables.",
          tratoTrabajadores: "Plantas en México con estándares formales de seguridad industrial y eficiencia hídrica.",
          dondeConseguir: "Supermercados y tiendas de autoservicio en Oaxaca.",
          fuentes: [
            {
              titulo: "PROFECO – Revista del Consumidor: Estudio de Suavizantes",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            }
          ]
        }
      ]
    },
    {
      nombre: "Blanqueador y Desmanchador",
      imagen: "img/blanqueador.jpg",
      notaGeneral: "Evaluado por uso de oxígeno activo (percarbonato de sodio) libre de hipoclorito de sodio tóxico para ecosistemas acuáticos.",
      fuenteRespaldo: "PROFECO • SEMARNAT",
      datoExtra: {
        titulo: "Por qué sustituir el cloro por oxígeno activo y luz solar",
        texto: "El cloro (hipoclorito de sodio) reacciona con materia orgánica formando compuestos organoclorados tóxicos para peces y suelos. El percarbonato de sodio (oxígeno activo) se descompone únicamente en agua, oxígeno y carbonato de sodio biodegradable; además, tender la ropa blanca al sol en Oaxaca blanquea de forma gratuita.",
        textoLink: "Consultar estudio de blanqueadores y quitamanchas (PROFECO)",
        url: "https://revistadelconsumidor.profeco.gob.mx/"
      },
      top3: [
        {
          puesto: 1,
          marca: "Percarbonato de Sodio a Granel (Oaxaca)",
          imagen: "img/blanqueador-percarbonato.jpg",
          tags: ["sin-plastico", "organico", "local"],
          alcanceMarca: "Aplica al percarbonato de sodio puro vendido a granel en tiendas ecológicas y droguerías.",
          impactoAmbiental: "Blanqueador ecológico 100 % biodegradable libre de cloro y fosfatos; al disolverse libera oxígeno activo sin contaminar el agua.",
          tratoTrabajadores: "Comercializado por comercios locales y tiendas a granel en Oaxaca de Juárez.",
          dondeConseguir: "Tiendas ecológicas en el Centro de Oaxaca y droguerías locales.",
          fuentes: [
            {
              titulo: "SEMARNAT – Alternativas Seguras a Productos Químicos Domésticos",
              url: "https://www.gob.mx/semarnat"
            }
          ]
        },
        {
          puesto: 2,
          marca: "Cloralex (Línea Sin Cloro / Oxígeno Activo)",
          imagen: "img/blanqueador-cloralex.jpg",
          tags: ["sin-plastico"],
          alcanceMarca: "Aplica exclusivamente a su línea quitamanchas sin cloro (oxígeno activo) en botella reciclada.",
          impactoAmbiental: "Libre de hipoclorito de sodio, seguro para ropa de color y envasado en botella de resina reciclada por Grupo AlEn.",
          tratoTrabajadores: "Manufactura mexicana con programas auditados de reciclaje y seguridad laboral.",
          dondeConseguir: "Supermercados y tiendas de autoservicio en Oaxaca.",
          fuentes: [
            {
              titulo: "Grupo AlEn – Línea Sin Cloro y Economía Circular",
              url: "https://www.grupoalen.com/"
            }
          ]
        },
        {
          puesto: 3,
          marca: "Vanish (Oxi Action en Polvo)",
          imagen: "img/blanqueador-vanish.jpg",
          tags: [],
          alcanceMarca: "Aplica a sus presentaciones en polvo con percarbonato de sodio libre de cloro.",
          impactoAmbiental: "Desmanchador basado en oxígeno activo sin cloro corrosivo, prolongando la vida útil de las prendas textiles.",
          tratoTrabajadores: "Operado bajo normativas internacionales de seguridad industrial y cumplimiento ambiental.",
          dondeConseguir: "Supermercados, Pitico y tiendas de colonia en Oaxaca.",
          fuentes: [
            {
              titulo: "PROFECO – Revista del Consumidor: Quitamanchas Textiles",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            }
          ]
        }
      ]
    },
    {
      nombre: "Fibras y Esponjas de Cocina",
      imagen: "img/fibras.jpg",
      notaGeneral: "Evaluadas por materiales vegetales compostables (ixtle, estropajo/luffa) libres de microplásticos de poliuretano.",
      fuenteRespaldo: "CONABIO • SEMARNAT",
      datoExtra: {
        titulo: "Las esponjas sintéticas liberan microplásticos en cada lavada",
        texto: "Las esponjas amarillas con fibra verde están hechas de poliuretano y nylon derivados del petróleo; con el roce sueltan microplásticos que llegan al drenaje y tardan siglos en degradarse. Cambiar a estropajo natural (luffa) o fibra de ixtle de agave en Oaxaca es más higiénico, económico y 100 % compostable.",
        textoLink: "Explorar fibras naturales mexicanas como el ixtle (CONABIO)",
        url: "https://www.gob.mx/conabio"
      },
      top3: [
        {
          puesto: 1,
          marca: "Estropajo Natural (Luffa) de Productores Locales",
          imagen: "img/fibras-estropajo.jpg",
          tags: ["sin-plastico", "organico", "local"],
          alcanceMarca: "Aplica al estropajo vegetal natural cultivado en regiones cálidas de Oaxaca sin blanqueadores químicos.",
          impactoAmbiental: "Fruto vegetal 100 % biodegradable y compostable al final de su vida útil, cero generación de microplásticos y seca rápido evitando bacterias.",
          tratoTrabajadores: "Cultivado y comercializado directamente por productores campesinos en los mercados de Oaxaca.",
          dondeConseguir: "Mercado Benito Juárez, Mercado 20 de Noviembre y Central de Abasto en Oaxaca.",
          fuentes: [
            {
              titulo: "CONABIO – Aprovechamiento Sustentable de Plantas Útiles de México",
              url: "https://www.gob.mx/conabio"
            }
          ]
        },
        {
          puesto: 2,
          marca: "Escobetas y Fibras de Ixtle (Agave Mexicano)",
          imagen: "img/fibras-ixtle.jpg",
          tags: ["sin-plastico", "organico", "local"],
          alcanceMarca: "Aplica a escobetas de cocina elaboradas artesanalmente con fibra natural de ixtle y madera.",
          impactoAmbiental: "Fibra dura natural resistente para ollas y sartenes, completamente biodegradable y libre de resinas plásticas.",
          tratoTrabajadores: "Artesanía tradicional mexicana que sostiene comunidades rurales productoras de fibras naturales.",
          dondeConseguir: "Mercados tradicionales, tlapalerías y tiendas ecológicas en Oaxaca.",
          fuentes: [
            {
              titulo: "SEMARNAT – Productos Forestales No Maderables Sustentables",
              url: "https://www.gob.mx/semarnat"
            }
          ]
        },
        {
          puesto: 3,
          marca: "Scotch-Brite (Línea Ecológica Fibra de Agave / Celulosa)",
          imagen: "img/fibras-scotch.jpg",
          tags: ["organico"],
          alcanceMarca: "Aplica específicamente a su línea ecológica fabricada con fibras naturales de agave y celulosa vegetal (no a sus esponjas sintéticas tradicionales).",
          impactoAmbiental: "Sustituye fibras sintéticas por fibras vegetales de agave y celulosa biodegradable en empaque de cartón reciclable.",
          tratoTrabajadores: "Manufactura auditada bajo estándares internacionales de seguridad ocupacional.",
          dondeConseguir: "Supermercados en Oaxaca (Walmart, Chedraui, Soriana).",
          fuentes: [
            {
              titulo: "SEMARNAT – Consumo Responsable en el Hogar",
              url: "https://www.gob.mx/semarnat"
            }
          ]
        }
      ]
    },
    {
      nombre: "Limpiavidrios y Superficies",
      imagen: "img/limpiavidrios.jpg",
      notaGeneral: "Evaluado por ausencia de amoníaco tóxico, reutilización de atomizadores y fórmulas biodegradables.",
      fuenteRespaldo: "PROFECO • SEMARNAT",
      datoExtra: {
        titulo: "No tires el atomizador: rellénalo en casa o a granel en Oaxaca",
        texto: "El gatillo rociador (atomizador) contiene resortes metálicos y varios tipos de plástico que dificultan su reciclaje. Conserva tu botella con atomizador en buen estado y rellénala con producto a granel en Oaxaca o con una mezcla casera de partes iguales de agua y vinagre blanco.",
        textoLink: "Consultar guía de limpieza ecológica en el hogar (PROFECO)",
        url: "https://revistadelconsumidor.profeco.gob.mx/"
      },
      top3: [
        {
          puesto: 1,
          marca: "Limpiavidrios Biodegradable a Granel (Oaxaca)",
          imagen: "img/limpiavidrios-granel.jpg",
          tags: ["sin-plastico", "organico", "local"],
          alcanceMarca: "Aplica a limpiadores de cristales biodegradables vendidos mediante rellenado de tu propio atomizador en Oaxaca.",
          impactoAmbiental: "Reutiliza indefinidamente el envase y gatillo rociador, evitando residuos plásticos complejos y vapores tóxicos.",
          tratoTrabajadores: "Fomenta comercios locales y microempresas en Oaxaca de Juárez.",
          dondeConseguir: "Expendios de limpieza a granel en colonias y mercados de Oaxaca.",
          fuentes: [
            {
              titulo: "SEMARNAT – Reutilización de Envases y Consumo Responsable",
              url: "https://www.gob.mx/semarnat"
            }
          ]
        },
        {
          puesto: 2,
          marca: "Windex (Línea Sin Amoníaco / Botella Reciclada)",
          imagen: "img/limpiavidrios-windex.jpg",
          tags: ["sin-plastico"],
          alcanceMarca: "Aplica a sus presentaciones libres de amoníaco en botella elaborada con plástico 100 % reciclado.",
          impactoAmbiental: "Fórmula libre de amoníaco irritante y envase fabricado con plástico reciclado post-consumo.",
          tratoTrabajadores: "Operado bajo estándares auditados de seguridad industrial y cumplimiento ambiental.",
          dondeConseguir: "Supermercados en Oaxaca (Walmart, Chedraui, Soriana).",
          fuentes: [
            {
              titulo: "PROFECO – Revista del Consumidor: Limpiadores para Vidrios",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            }
          ]
        },
        {
          puesto: 3,
          marca: "Bicarbonato de Sodio + Vinagre (Fórmula Casera)",
          imagen: "img/limpiavidrios-casero.jpg",
          tags: ["sin-plastico", "organico"],
          alcanceMarca: "Aplica al uso de agua purificada y vinagre blanco en atomizador reutilizado con paño de microfibra o algodón.",
          impactoAmbiental: "Cero compuestos químicos sintéticos en el aire interior del hogar y cero compra de envases nuevos.",
          tratoTrabajadores: "Insumos básicos de producción nacional accesibles en cualquier tienda local.",
          dondeConseguir: "Tiendas de abarrotes y mercados en Oaxaca.",
          fuentes: [
            {
              titulo: "PROFECO – Revista del Consumidor: Limpieza Natural del Hogar",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            }
          ]
        }
      ]
    },
    {
      nombre: "Bolsas para Residuos",
      imagen: "img/bolsas.jpg",
      notaGeneral: "Evaluadas por cumplimiento de la Ley de Residuos Sólidos de Oaxaca (prohibición de plásticos de un solo uso), compostabilidad certificada o plástico 100 % reciclado.",
      fuenteRespaldo: "SEMARNAT • Ley Residuos Oaxaca • NMX-E-273",
      datoExtra: {
        titulo: "Separación de residuos orgánicos e inorgánicos en Oaxaca",
        texto: "Si separas los residuos orgánicos (cáscaras, restos de comida, borra de café) en un bote con tapa sin bolsa plástica y los vacías directamente a la composta o al camión recolector, reduces en más de 60 % la necesidad de comprar bolsas de basura y evitas lixiviados contaminantes.",
        textoLink: "Consultar normativa de plásticos compostables y manejo de residuos (SEMARNAT)",
        url: "https://www.gob.mx/semarnat"
      },
      top3: [
        {
          puesto: 1,
          marca: "Bolsas Compostables Certificadas (Fécula de Maíz)",
          imagen: "img/bolsas-compostables.jpg",
          tags: ["organico", "sin-plastico"],
          alcanceMarca: "Aplica a bolsas elaboradas con biopolímeros de almidón de maíz certificadas bajo la norma mexicana NMX-E-273 (compostables).",
          impactoAmbiental: "Se biodegradan en condiciones de compostaje en menos de 180 días convirtiéndose en abono sin dejar microplásticos persistentes.",
          tratoTrabajadores: "Empresas mexicanas innovadoras en bioplásticos con manufactura formal.",
          dondeConseguir: "Tiendas ecológicas y supermercados en Oaxaca.",
          fuentes: [
            {
              titulo: "SEMARNAT – Normativa Mexicana sobre Plásticos Compostables",
              url: "https://www.gob.mx/semarnat"
            }
          ]
        },
        {
          puesto: 2,
          marca: "Costalitos (Plástico 100 % Reciclado)",
          imagen: "img/bolsas-costalitos.jpg",
          tags: ["sin-plastico"],
          alcanceMarca: "Aplica a sus bolsas fabricadas con polietileno 100 % reciclado post-consumo.",
          impactoAmbiental: "Reincorpora residuos plásticos recuperados en México evitando la extracción de resina virgen derivada del petróleo.",
          tratoTrabajadores: "Manufactura nacional auditada bajo estándares formales de seguridad laboral.",
          dondeConseguir: "Supermercados (Walmart, Chedraui, Soriana) y Pitico en Oaxaca.",
          fuentes: [
            {
              titulo: "ECOCE – Economía Circular de Resinas Plásticas en México",
              url: "https://www.ecoce.mx/"
            }
          ]
        },
        {
          puesto: 3,
          marca: "Great Value (Bolsas 100 % Plástico Reciclado)",
          imagen: "img/bolsas-greatvalue.jpg",
          tags: ["sin-plastico"],
          alcanceMarca: "Aplica específicamente a su línea etiquetada '100 % Plástico Reciclado' (no a bolsas de polietileno virgen).",
          impactoAmbiental: "Aprovecha material plástico recuperado post-consumo con resistencia verificada.",
          tratoTrabajadores: "Proveedores nacionales auditados bajo estándares de cumplimiento laboral.",
          dondeConseguir: "Walmart y Bodega Aurrera en Oaxaca.",
          fuentes: [
            {
              titulo: "Walmart de México y Centroamérica – Informe ESG",
              url: "https://www.walmex.mx/esg/"
            }
          ]
        }
      ]
    },
    {
      nombre: "Desinfectante de Frutas y Verduras",
      imagen: "img/desinfectante.jpg",
      notaGeneral: "Evaluado por ingredientes activos biodegradables (extracto de semillas cítricas o plata coloidal) seguros para el agua y la salud.",
      fuenteRespaldo: "PROFECO • COFEPRIS",
      datoExtra: {
        titulo: "Reutilización del agua de desinfección para riego doméstico",
        texto: "El agua utilizada para desinfectar frutas y verduras con extracto de cítricos o plata coloidal queda limpia de jabones o grasas: úsala para regar tus macetas o el jardín en lugar de tirarla al drenaje. Lleva los goteros vacíos a centros de acopio de plástico.",
        textoLink: "Consultar estudio de calidad de desinfectantes de alimentos (PROFECO)",
        url: "https://revistadelconsumidor.profeco.gob.mx/"
      },
      top3: [
        {
          puesto: 1,
          marca: "Citroklean / Extracto de Semilla de Toronja",
          imagen: "img/desinfectante-citrico.jpg",
          tags: ["organico"],
          alcanceMarca: "Aplica a desinfectantes elaborados con extractos orgánicos de semillas cítricas 100 % biodegradables.",
          impactoAmbiental: "Origen vegetal biodegradable, no requiere enjuague posterior (ahorra agua) y no libera compuestos clorados al drenaje.",
          tratoTrabajadores: "Manufactura mexicana con abastecimiento agrícola nacional.",
          dondeConseguir: "Supermercados y tiendas naturistas en Oaxaca.",
          fuentes: [
            {
              titulo: "PROFECO – Revista del Consumidor: Desinfectantes para Frutas y Verduras",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            }
          ]
        },
        {
          puesto: 2,
          marca: "Microdyn (Plata Coloidal)",
          imagen: "img/desinfectante-microdyn.jpg",
          tags: [],
          alcanceMarca: "Aplica a su presentación líquida concentrada de plata coloidal evaluada por PROFECO.",
          impactoAmbiental: "Alta concentración (solo requiere unas gotas por litro), sin cloro ni olor residual, y envase de larga duración que reduce residuos plásticos.",
          tratoTrabajadores: "Empresa establecida en México con estándares sanitarios y laborales auditados.",
          dondeConseguir: "Supermercados, Pitico, Oxxo y tiendas de abarrotes en Oaxaca.",
          fuentes: [
            {
              titulo: "PROFECO – Revista del Consumidor: Estudio de Desinfectantes",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            }
          ]
        },
        {
          puesto: 3,
          marca: "BacDyn (Plata Coloidal)",
          imagen: "img/desinfectante-bacdyn.jpg",
          tags: [],
          alcanceMarca: "Aplica a sus presentaciones concentradas de plata coloidal verificadas en laboratorio por PROFECO.",
          impactoAmbiental: "Fórmula libre de cloro que no requiere enjuague final, optimizando el consumo de agua potable en cocina.",
          tratoTrabajadores: "Manufactura nacional con protocolos formales de control de calidad.",
          dondeConseguir: "Supermercados y tiendas de autoservicio en Oaxaca.",
          fuentes: [
            {
              titulo: "PROFECO – Revista del Consumidor: Desinfectantes de Alimentos",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            }
          ]
        }
      ]
    }
  ]
};