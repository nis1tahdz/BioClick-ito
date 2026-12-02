const categoriaHigiene = {
  id: "higiene",
  nombre: "Higiene y Cuidado Personal",
  descripcion: "Jabón corporal, shampoo, cepillo dental, papel higiénico, desodorante, cuidado menstrual, pasta dental, rastrillo de afeitar, crema corporal y protector solar evaluados en Oaxaca.",
  productos: [
    {
      nombre: "Jabón Corporal",
      imagen: "img/jabon-corporal.jpg",
      notaGeneral: "Evaluado por formato sólido sin botella plástica, ingredientes biodegradables libres de microplásticos y calidad verificada por PROFECO.",
      fuenteRespaldo: "PROFECO • SEMARNAT",
      datoExtra: {
        titulo: "Ventaja del jabón en barra frente al gel de ducha líquido",
        texto: "Una barra de jabón sólido evita el uso de botellas plásticas de polietileno y tiene menor huella de carbono por transporte al no trasladar agua. Colócalo sobre una jabonera con drenaje para evitar que se deshaga rápido y aprovecha hasta el último trozo.",
        textoLink: "Consultar estudio de calidad de jabones de tocador (PROFECO)",
        url: "https://revistadelconsumidor.profeco.gob.mx/"
      },
      top3: [
        {
          puesto: 1,
          marca: "Jabón Rosa Venus (Envoltura de Papel)",
          imagen: "img/jabon-rosavenus.jpg",
          tags: ["sin-plastico", "organico"],
          alcanceMarca: "Aplica a toda la línea de jabón en barra Rosa Venus con envoltura individual de papel.",
          impactoAmbiental: "Jabón sólido biodegradable libre de microplásticos y envuelto en papel reciclable sin botellas plásticas; evaluado favorablemente por PROFECO en alcalinidad y limpieza.",
          tratoTrabajadores: "Fabricado en México por Fábrica de Jabón La Corona bajo estándares laborales formales y empleo estable.",
          dondeConseguir: "Tiendas de abarrotes, mercados, Pitico y supermercados en Oaxaca.",
          fuentes: [
            {
              titulo: "PROFECO – Revista del Consumidor: Estudio de Calidad de Jabones de Tocador",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            },
            {
              titulo: "Fábrica de Jabón La Corona – Responsabilidad Ambiental",
              url: "https://www.lacorona.com.mx/"
            }
          ]
        },
        {
          puesto: 2,
          marca: "Jabón Artesanal Oaxaqueño (Avena / Miel / Herbal)",
          imagen: "img/jabon-artesanal.jpg",
          tags: ["sin-plastico", "organico", "local"],
          alcanceMarca: "Aplica a jabones saponificados en frío elaborados por colectivos locales en Oaxaca sin aceite de palma ni envoltura plástica.",
          impactoAmbiental: "Elaborado con aceites vegetales naturales y herbolaria oaxaqueña, 100 % biodegradable y vendido sin empaque o con banda de papel reciclado.",
          tratoTrabajadores: "Impulsa directamente a artesanos y cooperativas de mujeres productoras en los Valles Centrales de Oaxaca.",
          dondeConseguir: "Tianguis Orgánico El Pochote, mercados locales y tiendas ecológicas en Oaxaca de Juárez.",
          fuentes: [
            {
              titulo: "CONABIO – Uso Sustentable de la Biodiversidad en Oaxaca",
              url: "https://www.gob.mx/conabio"
            }
          ]
        },
        {
          puesto: 3,
          marca: "Dove (Barra Original)",
          imagen: "img/jabon-dove.jpg",
          tags: ["sin-plastico"],
          alcanceMarca: "Aplica específicamente a su presentación en barra sólida en caja de cartón reciclable (no a sus geles de ducha en botella plástica).",
          impactoAmbiental: "Envasado en caja de cartón certificado sin plástico exterior y formulado con agentes limpiadores suaves libres de microesferas plásticas.",
          tratoTrabajadores: "Operado bajo políticas internacionales auditadas de cadenas de suministro responsables.",
          dondeConseguir: "Supermercados, farmacias, Oxxo y tiendas de autoservicio en Oaxaca.",
          fuentes: [
            {
              titulo: "PROFECO – Revista del Consumidor: Estudio de Jabones de Tocador",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            }
          ]
        }
      ]
    },
    {
      nombre: "Shampoo",
      imagen: "img/shampoo.jpg",
      notaGeneral: "Evaluado por formato sólido cero residuos o fórmulas con alto porcentaje de ingredientes biodegradables y botellas recicladas.",
      fuenteRespaldo: "PROFECO • ECOCE",
      datoExtra: {
        titulo: "Shampoo sólido vs. reciclaje de botellas HDPE en Oaxaca",
        texto: "Una pastilla de shampoo sólido equivale a entre 2 y 3 botellas plásticas de 350 ml y elimina por completo el envase. Si usas shampoo líquido, enjuaga bien la botella vacía y entrégala en centros de acopio de plásticos rígidos (HDPE #2) en Oaxaca de Juárez.",
        textoLink: "Consultar puntos de acopio de envases plásticos (ECOCE)",
        url: "https://www.ecoce.mx/"
      },
      top3: [
        {
          puesto: 1,
          marca: "Shampoo Sólido Artesanal (Oaxaca)",
          imagen: "img/shampoo-solido.jpg",
          tags: ["sin-plastico", "organico", "local"],
          alcanceMarca: "Aplica a barras de shampoo sólido elaboradas con tensoactivos derivados del coco (SCI) sin sulfatos agresivos ni empaque plástico.",
          impactoAmbiental: "Cero residuos plásticos, fórmula 100 % biodegradable y huella mínima de transporte por ser sólido y producido localmente en Oaxaca.",
          tratoTrabajadores: "Fomenta emprendimientos sustentables y producción artesanal local en Oaxaca de Juárez.",
          dondeConseguir: "Tianguis Orgánico El Pochote y tiendas ecológicas en el Centro de Oaxaca.",
          fuentes: [
            {
              titulo: "SEMARNAT – Guía de Reducción de Plásticos de un Solo Uso",
              url: "https://www.gob.mx/semarnat"
            }
          ]
        },
        {
          puesto: 2,
          marca: "Garnier Fructis Hair Food",
          imagen: "img/shampoo-garnier.jpg",
          tags: ["organico"],
          alcanceMarca: "Aplica exclusivamente a la línea Garnier Fructis Hair Food (Aloe, Banana, Coco), con 98 % de ingredientes de origen natural y botella reciclable.",
          impactoAmbiental: "Fórmula vegana biodegradable sin siliconas ni parabenos y envasada en botella fabricada con plástico reciclado.",
          tratoTrabajadores: "Programa global auditado de abastecimiento solidario de materias primas vegetales.",
          dondeConseguir: "Supermercados (Walmart, Chedraui, Soriana) y farmacias en Oaxaca.",
          fuentes: [
            {
              titulo: "Garnier – Compromiso Green Beauty y Biodegradabilidad",
              url: "https://www.garnier.com.mx/"
            }
          ]
        },
        {
          puesto: 3,
          marca: "Herbal Essences (Línea Bio:Renew)",
          imagen: "img/shampoo-herbal.jpg",
          tags: ["organico"],
          alcanceMarca: "Aplica a sus presentaciones certificadas sin parabenos ni colorantes en botella PET reciclable.",
          impactoAmbiental: "Ingredientes botánicos verificados, libre de microplásticos y envases reciclables.",
          tratoTrabajadores: "Manufactura con estándares formales de seguridad industrial y cumplimiento ambiental.",
          dondeConseguir: "Supermercados y farmacias en Oaxaca.",
          fuentes: [
            {
              titulo: "PROFECO – Revista del Consumidor: Cuidado Capilar",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            }
          ]
        }
      ]
    },
    {
      nombre: "Cepillo Dental",
      imagen: "img/cepillo.jpg",
      notaGeneral: "Evaluado por mangos compostables de bambú o plástico reciclado y empaques de cartón libre de blíster plástico.",
      fuenteRespaldo: "SEMARNAT • FSC México",
      datoExtra: {
        titulo: "Qué hacer con tu cepillo dental al terminar su vida útil",
        texto: "Los cepillos dentales deben cambiarse cada 3 meses. Antes de desechar un cepillo de bambú, retira las cerdas de nylon con unas pinzas (van a residuos no reciclables) y coloca el mango de madera en la composta o úsalo como etiqueta para plantas en tu hogar en Oaxaca. Los cepillos viejos también sirven para limpiar zonas difíciles.",
        textoLink: "Consultar manejo de residuos sólidos urbanos (SEMARNAT)",
        url: "https://www.gob.mx/semarnat"
      },
      top3: [
        {
          puesto: 1,
          marca: "Cepillos de Bambú Biodegradables (Local / Granel)",
          imagen: "img/cepillo-bambu.jpg",
          tags: ["sin-plastico", "organico", "local"],
          alcanceMarca: "Aplica a cepillos con mango 100 % de bambú Moso sin barnices sintéticos y empacados en caja de cartón reciclable.",
          impactoAmbiental: "Sustituye el polipropileno virgen por bambú de rápido crecimiento con mango compostable y caja de cartón sin plástico.",
          tratoTrabajadores: "Distribuidos por tiendas ecológicas locales y comercios responsables en Oaxaca.",
          dondeConseguir: "Tiendas ecológicas en el Centro de Oaxaca y Tianguis El Pochote.",
          fuentes: [
            {
              titulo: "SEMARNAT – Alternativas Sustentables a Plásticos Desechables",
              url: "https://www.gob.mx/semarnat"
            }
          ]
        },
        {
          puesto: 2,
          marca: "Colgate Bamboo",
          imagen: "img/cepillo-colgate.jpg",
          tags: ["sin-plastico", "organico"],
          alcanceMarca: "Aplica específicamente al modelo Colgate Bamboo (mango de bambú certificado FSC y caja de cartón reciclable).",
          impactoAmbiental: "Mango de bambú 100 % biodegradable proveniente de bosques certificados FSC y empaque de cartón libre de blíster plástico.",
          tratoTrabajadores: "Cumple auditorías internacionales de manejo forestal responsable y seguridad laboral.",
          dondeConseguir: "Supermercados (Walmart, Chedraui, Soriana) y farmacias en Oaxaca.",
          fuentes: [
            {
              titulo: "FSC México – Certificación de Manejo Forestal Responsable",
              url: "https://mx.fsc.org/"
            }
          ]
        },
        {
          puesto: 3,
          marca: "Oral-B Clic / Bambú",
          imagen: "img/cepillo-oralb.jpg",
          tags: ["sin-plastico"],
          alcanceMarca: "Aplica a su línea con mango de bambú o cabezales reemplazables en empaque de cartón.",
          impactoAmbiental: "Reduce hasta un 80 % el residuo plástico al reutilizar el mango o emplear materiales biodegradables.",
          tratoTrabajadores: "Operado bajo normativas formales de manufactura y responsabilidad ambiental.",
          dondeConseguir: "Supermercados y farmacias en Oaxaca.",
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
      nombre: "Papel Higiénico",
      imagen: "img/papel.jpg",
      notaGeneral: "Evaluado por fibras 100 % recicladas o certificación forestal FSC y resistencia comprobada por PROFECO.",
      fuenteRespaldo: "PROFECO • FSC México",
      datoExtra: {
        titulo: "Separación de tubos de cartón y envolturas plásticas",
        texto: "Los tubos interiores de cartón del papel higiénico son 100 % reciclables o compostables: aplástalos y guárdalos secos para entregarlos en puntos de acopio de papel y cartón en Oaxaca de Juárez. Elegir papel hecho con fibra reciclada evita la tala de bosques vírgenes.",
        textoLink: "Consultar estudio de calidad de papel higiénico (PROFECO)",
        url: "https://revistadelconsumidor.profeco.gob.mx/"
      },
      top3: [
        {
          puesto: 1,
          marca: "Suavel (Certificación FSC)",
          imagen: "img/papel-suavel.jpg",
          tags: ["sin-plastico"],
          alcanceMarca: "Aplica a sus presentaciones que portan el sello oficial FSC en el empaque.",
          impactoAmbiental: "Cuenta con certificación Forest Stewardship Council (FSC) que garantiza pulpa proveniente de bosques gestionados de forma sustentable y buena calificación en pruebas de resistencia de PROFECO.",
          tratoTrabajadores: "Plantas en México con estándares auditados de seguridad industrial y manejo forestal responsable.",
          dondeConseguir: "Supermercados, Pitico, Oxxo y tiendas de abarrotes en Oaxaca.",
          fuentes: [
            {
              titulo: "PROFECO – Revista del Consumidor: Estudio de Calidad de Papel Higiénico",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            },
            {
              titulo: "FSC México – Manejo Forestal Responsable",
              url: "https://mx.fsc.org/"
            }
          ]
        },
        {
          puesto: 2,
          marca: "Pétalo (Línea Eco / FSC)",
          imagen: "img/papel-petalo.jpg",
          tags: ["sin-plastico"],
          alcanceMarca: "Aplica a sus presentaciones con sello FSC y uso de fibras recicladas.",
          impactoAmbiental: "Incorpora fibras recicladas y celulosa certificada con programas de ahorro de agua en su fabricación en México.",
          tratoTrabajadores: "Operado bajo estándares laborales formales y auditorías de seguridad ocupacional.",
          dondeConseguir: "Supermercados y tiendas de autoservicio en Oaxaca.",
          fuentes: [
            {
              titulo: "PROFECO – Revista del Consumidor: Estudio de Calidad de Papel Higiénico",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            }
          ]
        },
        {
          puesto: 3,
          marca: "Regio (Just 1 / Eco)",
          imagen: "img/papel-regio.jpg",
          tags: ["sin-plastico"],
          alcanceMarca: "Aplica a sus presentaciones con certificación FSC y mayor rendimiento por rollo.",
          impactoAmbiental: "Mayor rendimiento por hoja verificado por PROFECO (menor consumo total de papel) y abastecimiento forestal certificado.",
          tratoTrabajadores: "Empresa con protocolos formales de bienestar laboral y sustentabilidad ambiental.",
          dondeConseguir: "Supermercados, Pitico y tiendas de colonia en Oaxaca.",
          fuentes: [
            {
              titulo: "PROFECO – Revista del Consumidor: Estudio de Calidad de Papel Higiénico",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            }
          ]
        }
      ]
    },
    {
      nombre: "Desodorante",
      imagen: "img/desodorante.jpg",
      notaGeneral: "Evaluado por ausencia de gases propelentes en aerosol, envases de vidrio reciclable o formato sólido natural.",
      fuenteRespaldo: "PROFECO • SEMARNAT",
      datoExtra: {
        titulo: "Por qué evitar desodorantes en aerosol y reciclar vidrio en Oaxaca",
        texto: "Los aerosoles contienen gases propelentes (compuestos orgánicos volátiles) que contribuyen a la contaminación atmosférica y sus latas presurizadas son difíciles de reciclar. Optar por piedra de alumbre o roll-on en envase de vidrio permite reciclar el frasco limpio en centros de acopio de vidrio en Oaxaca.",
        textoLink: "Guía de calidad del aire y compuestos volátiles (SEMARNAT)",
        url: "https://www.gob.mx/semarnat"
      },
      top3: [
        {
          puesto: 1,
          marca: "Piedra de Alumbre Natural (Oaxaca)",
          imagen: "img/desodorante-alumbre.jpg",
          tags: ["sin-plastico", "organico", "local"],
          alcanceMarca: "Aplica a piedra de alumbre de potasio 100 % natural sin aluminio clorhidrato sintético ni envase plástico.",
          impactoAmbiental: "Mineral natural de larga duración (puede durar más de un año), cero emisiones de aerosol y sin residuos plásticos.",
          tratoTrabajadores: "Comercializada por tiendas ecológicas y mercados locales en Oaxaca de Juárez.",
          dondeConseguir: "Tianguis Orgánico El Pochote, tiendas naturistas y locales ecológicos en Oaxaca.",
          fuentes: [
            {
              titulo: "SEMARNAT – Consumo Sustentable y Reducción de Residuos",
              url: "https://www.gob.mx/semarnat"
            }
          ]
        },
        {
          puesto: 2,
          marca: "Nivea (Roll-On Envase de Vidrio)",
          imagen: "img/desodorante-nivea.jpg",
          tags: ["sin-plastico"],
          alcanceMarca: "Aplica exclusivamente a sus presentaciones Roll-On en botella de vidrio reciclable (no a sus presentaciones en aerosol).",
          impactoAmbiental: "Envase de vidrio 100 % reciclable sin gases propelentes atmosféricos.",
          tratoTrabajadores: "Manufactura con estándares auditados de seguridad industrial y cumplimiento ambiental.",
          dondeConseguir: "Supermercados, farmacias, Oxxo y Pitico en Oaxaca.",
          fuentes: [
            {
              titulo: "PROFECO – Revista del Consumidor: Estudio de Desodorantes",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            }
          ]
        },
        {
          puesto: 3,
          marca: "Desodorante Sólido en Cartón (Artesanal Oaxaca)",
          imagen: "img/desodorante-solido.jpg",
          tags: ["sin-plastico", "organico", "local"],
          alcanceMarca: "Aplica a desodorantes naturales en barra elaborados con manteca de karité, bicarbonato y aceites esenciales en tubo de cartón.",
          impactoAmbiental: "Envase 100 % compostable de cartón y fórmula biodegradable libre de derivados petroquímicos.",
          tratoTrabajadores: "Elaborado por emprendimientos locales en Oaxaca de Juárez bajo esquemas de economía solidaria.",
          dondeConseguir: "Tiendas ecológicas y ferias de productores locales en Oaxaca.",
          fuentes: [
            {
              titulo: "SEMARNAT – Guía de Productos Libres de Plástico",
              url: "https://www.gob.mx/semarnat"
            }
          ]
        }
      ]
    },
    {
      nombre: "Cuidado Menstrual",
      imagen: "img/menstrual.jpg",
      notaGeneral: "Evaluado por reutilización de larga vida útil, ausencia de fragancias sintéticas y reducción de residuos sanitarios.",
      fuenteRespaldo: "PROFECO • SEMARNAT",
      datoExtra: {
        titulo: "Reducción de residuos sanitarios y opciones reutilizables en Oaxaca",
        texto: "Una sola persona puede generar más de 100 kg de residuos plásticos no reciclables con toallas desechables convencionales a lo largo de su vida. La copa menstrual de silicón grado médico o las toallas de tela lavables duran años y reducen drásticamente los desechos en los rellenos sanitarios de Oaxaca.",
        textoLink: "Consultar estudio de calidad de productos de gestión menstrual (PROFECO)",
        url: "https://revistadelconsumidor.profeco.gob.mx/"
      },
      top3: [
        {
          puesto: 1,
          marca: "Copa Menstrual de Silicón Grado Médico",
          imagen: "img/menstrual-copa.jpg",
          tags: ["sin-plastico", "organico"],
          alcanceMarca: "Aplica a copas menstruales certificadas de silicón 100 % grado médico libre de látex y BPA.",
          impactoAmbiental: "Reutilizable hasta por 5 a 10 años, evitando cientos de empaques plásticos y residuos sanitarios no reciclables cada año.",
          tratoTrabajadores: "Comercializada en farmacias y colectivos de salud menstrual con estándares sanitarios certificados.",
          dondeConseguir: "Farmacias establecidas, tiendas ecológicas y colectivos en Oaxaca de Juárez.",
          fuentes: [
            {
              titulo: "PROFECO – Revista del Consumidor: Productos de Gestión Menstrual",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            }
          ]
        },
        {
          puesto: 2,
          marca: "Toallas Femeninas de Tela Lavables (Oaxaca)",
          imagen: "img/menstrual-tela.jpg",
          tags: ["sin-plastico", "organico", "local"],
          alcanceMarca: "Aplica a toallas reutilizables confeccionadas con algodón orgánico o telas transpirables lavables.",
          impactoAmbiental: "Reutilizables por varios años, libres de blanqueadores con cloro y fragancias sintéticas.",
          tratoTrabajadores: "Confeccionadas por costureras y colectivos de mujeres emprendedoras en Oaxaca.",
          dondeConseguir: "Tianguis Orgánico El Pochote y tiendas ecológicas en Oaxaca de Juárez.",
          fuentes: [
            {
              titulo: "SEMARNAT – Consumo Sustentable y Reducción de Residuos",
              url: "https://www.gob.mx/semarnat"
            }
          ]
        },
        {
          puesto: 3,
          marca: "Saba (Línea V-Natural)",
          imagen: "img/menstrual-saba.jpg",
          tags: ["organico"],
          alcanceMarca: "Aplica específicamente a la línea Saba V-Natural (libre de fragancias y colorantes).",
          impactoAmbiental: "Elaborada con ingredientes de origen natural sin fragancias artificiales y en empaque con plástico reciclado.",
          tratoTrabajadores: "Manufactura con estándares auditados de seguridad industrial y cumplimiento laboral en México.",
          dondeConseguir: "Supermercados, farmacias, Oxxo y tiendas de abarrotes en Oaxaca.",
          fuentes: [
            {
              titulo: "PROFECO – Revista del Consumidor: Estudio de Calidad de Toallas Sanitarias",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            }
          ]
        }
      ]
    },
    {
      nombre: "Pasta Dental",
      imagen: "img/pasta-dental.jpg",
      notaGeneral: "Evaluada por ausencia de microesferas plásticas exfoliantes, tubos reciclables o tabletas sólidas en frasco de vidrio.",
      fuenteRespaldo: "PROFECO • SEMARNAT",
      datoExtra: {
        titulo: "Cierra la llave al cepillarte y elige tubos reciclables (HDPE)",
        texto: "Cerrar la llave mientras te cepillas los dientes ahorra hasta 12 litros de agua por lavado. Además, muchas pastas convencionales usan tubos laminados con aluminio imposibles de reciclar; prioriza tabletas dentales en frasco de vidrio o tubos certificados como reciclables.",
        textoLink: "Consultar estudio de calidad de pastas dentales (PROFECO)",
        url: "https://revistadelconsumidor.profeco.gob.mx/"
      },
      top3: [
        {
          puesto: 1,
          marca: "Tabletas Dentales en Frasco de Vidrio (Local / Granel)",
          imagen: "img/pasta-tabletas.jpg",
          tags: ["sin-plastico", "organico", "local"],
          alcanceMarca: "Aplica a pastillas dentífricas sólidas sin fluoruro sintético agresivo ni SLS, vendidas en frasco rellenable de vidrio.",
          impactoAmbiental: "Elimina por completo los tubos plásticos laminados no reciclables y permite rellenar el mismo frasco en tiendas ecológicas.",
          tratoTrabajadores: "Distribuidas por comercios locales responsables en Oaxaca de Juárez.",
          dondeConseguir: "Tiendas ecológicas en el Centro de Oaxaca y Tianguis El Pochote.",
          fuentes: [
            {
              titulo: "SEMARNAT – Guía de Consumo Cero Residuos",
              url: "https://www.gob.mx/semarnat"
            }
          ]
        },
        {
          puesto: 2,
          marca: "Colgate (Tubo Reciclable / Línea Natural)",
          imagen: "img/pasta-colgate.jpg",
          tags: ["sin-plastico"],
          alcanceMarca: "Aplica a sus presentaciones que indican 'Tubo Reciclable' (HDPE #2) y caja de cartón certificada.",
          impactoAmbiental: "Sustituye el laminado de aluminio por polietileno de alta densidad (HDPE) compatible con las cadenas de reciclaje.",
          tratoTrabajadores: "Operado bajo estándares auditados de seguridad industrial y cumplimiento ambiental.",
          dondeConseguir: "Supermercados, farmacias, Oxxo y tiendas de abarrotes en Oaxaca.",
          fuentes: [
            {
              titulo: "PROFECO – Revista del Consumidor: Estudio de Calidad de Pastas Dentales",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            }
          ]
        },
        {
          puesto: 3,
          marca: "Crest / Oral-B (Fórmula Clásica)",
          imagen: "img/pasta-oralb.jpg",
          tags: [],
          alcanceMarca: "Aplica a sus presentaciones básicas libres de microperlas plásticas blanqueadoras.",
          impactoAmbiental: "Cumple con estándares verificados de fluoruro y limpieza en laboratorio sin microesferas plásticas contaminantes.",
          tratoTrabajadores: "Manufactura formal con programas de eficiencia energética e hídrica.",
          dondeConseguir: "Supermercados, farmacias y tiendas de colonia en Oaxaca.",
          fuentes: [
            {
              titulo: "PROFECO – Revista del Consumidor: Pastas Dentales",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            }
          ]
        }
      ]
    },
    {
      nombre: "Rastrillo de Afeitar",
      imagen: "img/rastrillo.jpg",
      notaGeneral: "Evaluado por durabilidad metálica reutilizable frente a rastrillos desechables de plástico de un solo uso.",
      fuenteRespaldo: "PROFECO • SEMARNAT",
      datoExtra: {
        titulo: "Por qué abandonar los rastrillos desechables de plástico",
        texto: "Cada año se desechan millones de rastrillos plásticos desechables que no pueden reciclarse porque mezclan plástico duro, goma y navajas de acero incrustadas. Un rastrillo metálico clásico (de doble filo) dura toda la vida y solo requiere cambiar la navaja de acero 100 % reciclable.",
        textoLink: "Consultar estudio de calidad de rastrillos (PROFECO)",
        url: "https://revistadelconsumidor.profeco.gob.mx/"
      },
      top3: [
        {
          puesto: 1,
          marca: "Rastrillo Metálico Reutilizable (Doble Filo)",
          imagen: "img/rastrillo-metalico.jpg",
          tags: ["sin-plastico"],
          alcanceMarca: "Aplica a rastrillos de acero inoxidable o latón cromado con navajas intercambiables de acero.",
          impactoAmbiental: "Cero residuos plásticos, vida útil de décadas y navajas de acero puro fácilmente reciclables.",
          tratoTrabajadores: "Comercializado en barberías tradicionales, ferreterías y tiendas ecológicas en Oaxaca.",
          dondeConseguir: "Tiendas ecológicas en el Centro de Oaxaca, barberías y ferreterías.",
          fuentes: [
            {
              titulo: "SEMARNAT – Reducción de Plásticos Desechables",
              url: "https://www.gob.mx/semarnat"
            }
          ]
        },
        {
          puesto: 2,
          marca: "Gillette (Mango Reutilizable con Repuestos)",
          imagen: "img/rastrillo-gillette.jpg",
          tags: [],
          alcanceMarca: "Aplica a sus sistemas de mango metálico/durable reutilizable (Mach3 / Fusion) en empaque de cartón (no a rastrillos desechables).",
          impactoAmbiental: "Conserva el mango durante años reduciendo el consumo de plástico frente a los paquetes desechables.",
          tratoTrabajadores: "Operado bajo estándares auditados de seguridad industrial y cumplimiento ambiental.",
          dondeConseguir: "Supermercados, farmacias y tiendas de autoservicio en Oaxaca.",
          fuentes: [
            {
              titulo: "PROFECO – Revista del Consumidor: Estudio de Rastrillos",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            }
          ]
        },
        {
          puesto: 3,
          marca: "Schick (Línea Xtreme Bamboo / Mango Reciclado)",
          imagen: "img/rastrillo-schick.jpg",
          tags: ["sin-plastico"],
          alcanceMarca: "Aplica específicamente a su presentación con mango de bambú biodegradable y empaque de cartón reciclable.",
          impactoAmbiental: "Reduce el plástico virgen incorporando mango de bambú natural y caja de cartón sin blíster.",
          tratoTrabajadores: "Manufactura con protocolos formales de calidad y manejo forestal responsable.",
          dondeConseguir: "Supermercados y farmacias en Oaxaca.",
          fuentes: [
            {
              titulo: "PROFECO – Revista del Consumidor: Estudio de Rastrillos",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            }
          ]
        }
      ]
    },
    {
      nombre: "Crema Corporal",
      imagen: "img/crema.jpg",
      notaGeneral: "Evaluada por ausencia de petrolatos y siliconas no biodegradables, ingredientes vegetales y envases reciclables o rellenables.",
      fuenteRespaldo: "PROFECO • ECOCE",
      datoExtra: {
        titulo: "Aceites vegetales puros de Oaxaca y reciclaje de envases",
        texto: "Muchas cremas comerciales contienen vaselina (petrolato) y dimeticona derivados del petróleo. Como alternativa natural en Oaxaca puedes usar aceite de coco, ajonjolí o karité puro en frasco de vidrio; si compras crema comercial, corta el bote al final para aprovechar el 15 % de producto que queda adentro y recicla el plástico limpio.",
        textoLink: "Consultar estudio de calidad de cremas corporales (PROFECO)",
        url: "https://revistadelconsumidor.profeco.gob.mx/"
      },
      top3: [
        {
          puesto: 1,
          marca: "Bálsamos y Cremas Sólidas Artesanales (Oaxaca)",
          imagen: "img/crema-oaxaca.jpg",
          tags: ["sin-plastico", "organico", "local"],
          alcanceMarca: "Aplica a cremas corporales elaboradas con cera de abeja, manteca de cacao y aceites vegetales en lata reutilizable o frasco de vidrio.",
          impactoAmbiental: "100 % biodegradable, libre de derivados petroquímicos y comercializada en envases retornables o reutilizables en Oaxaca.",
          tratoTrabajadores: "Apoya directamente a productores artesanales y recolectores de cera en Oaxaca.",
          dondeConseguir: "Tianguis Orgánico El Pochote y tiendas ecológicas en Oaxaca de Juárez.",
          fuentes: [
            {
              titulo: "CONABIO – Recursos Naturales Sustentables de Oaxaca",
              url: "https://www.gob.mx/conabio"
            }
          ]
        },
        {
          puesto: 2,
          marca: "Lubriderm (Botella Reciclable)",
          imagen: "img/crema-lubriderm.jpg",
          tags: [],
          alcanceMarca: "Aplica a sus presentaciones sin fragancia en botella HDPE (#2) reciclable evaluadas favorablemente por PROFECO.",
          impactoAmbiental: "Alta eficacia hidratante verificada por PROFECO (requiere menor cantidad por aplicación) en envase HDPE reciclable.",
          tratoTrabajadores: "Estándares formales de seguridad laboral y control de calidad farmacéutico.",
          dondeConseguir: "Supermercados, farmacias y tiendas de autoservicio en Oaxaca.",
          fuentes: [
            {
              titulo: "PROFECO – Revista del Consumidor: Estudio de Calidad de Cremas Corporales",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            }
          ]
        },
        {
          puesto: 3,
          marca: "Nivea (Lata Metálica Azul / Naturally Good)",
          imagen: "img/crema-nivea.jpg",
          tags: ["sin-plastico"],
          alcanceMarca: "Aplica a su clásica lata metálica de aluminio 100 % reciclable o la línea Naturally Good con 98 % ingredientes naturales.",
          impactoAmbiental: "Envase de aluminio infinitamente reciclable y reutilizable para guardar objetos pequeños.",
          tratoTrabajadores: "Manufactura auditada bajo estándares internacionales de sustentabilidad.",
          dondeConseguir: "Supermercados, farmacias, Oxxo y Pitico en Oaxaca.",
          fuentes: [
            {
              titulo: "PROFECO – Revista del Consumidor: Estudio de Calidad de Cremas Corporales",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            }
          ]
        }
      ]
    },
    {
      nombre: "Protector Solar",
      imagen: "img/protector-solar.jpg",
      notaGeneral: "Evaluado por filtros minerales biodegradables (óxido de zinc / dióxido de titanio) libres de oxibenzona tóxica para arrecifes y ríos.",
      fuenteRespaldo: "PROFECO • SEMARNAT",
      datoExtra: {
        titulo: "Protector solar seguro para las playas y ríos de Oaxaca",
        texto: "Los filtros químicos como la oxibenzona y el octinoxato dañan los arrecifes de coral y la fauna acuática en destinos de la costa oaxaqueña como Huatulco, Zipolite y Puerto Escondido. Elige protectores minerales ('Reef Safe') con óxido de zinc no-nano para proteger tu piel y los ecosistemas marinos.",
        textoLink: "Consultar estudio de calidad de protectores solares (PROFECO)",
        url: "https://revistadelconsumidor.profeco.gob.mx/"
      },
      top3: [
        {
          puesto: 1,
          marca: "Protector Solar Mineral Artesanal (Óxido de Zinc)",
          imagen: "img/protector-mineral.jpg",
          tags: ["sin-plastico", "organico", "local"],
          alcanceMarca: "Aplica a protectores solares físicos elaborados con óxido de zinc no-nano y ceras naturales en lata metálica o frasco.",
          impactoAmbiental: "100 % biodegradable y seguro para arrecifes y ríos de Oaxaca, sin oxibenzona ni microplásticos.",
          tratoTrabajadores: "Elaborado por emprendimientos ecológicos locales en Oaxaca.",
          dondeConseguir: "Tiendas ecológicas en Oaxaca de Juárez y zonas costeras de Oaxaca.",
          fuentes: [
            {
              titulo: "SEMARNAT – Protección de Arrecifes y Ecosistemas Costeros",
              url: "https://www.gob.mx/semarnat"
            }
          ]
        },
        {
          puesto: 2,
          marca: "Avene / La Roche-Posay (Línea Mineral / Eco-Tested)",
          imagen: "img/protector-avene.jpg",
          tags: [],
          alcanceMarca: "Aplica a sus presentaciones dermatológicas con filtros minerales y fórmulas evaluadas en biodegradabilidad marina.",
          impactoAmbiental: "Fórmulas diseñadas para minimizar el impacto en ecosistemas acuáticos y alta eficacia fotoprotectora comprobada.",
          tratoTrabajadores: "Laboratorios dermatológicos con estándares auditados de responsabilidad ambiental.",
          dondeConseguir: "Farmacias dermatológicas y supermercados en Oaxaca.",
          fuentes: [
            {
              titulo: "PROFECO – Revista del Consumidor: Estudio de Protectores Solares",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            }
          ]
        },
        {
          puesto: 3,
          marca: "Hawaiian Tropic (Línea Mineral / Reef Friendly)",
          imagen: "img/protector-hawaiian.jpg",
          tags: [],
          alcanceMarca: "Aplica específicamente a su presentación 'Mineral' libre de oxibenzona y octinoxato.",
          impactoAmbiental: "Utiliza óxido de zinc mineral sin filtros químicos prohibidos en reservas marinas y envasado en botella con porcentaje reciclado.",
          tratoTrabajadores: "Operado bajo estándares formales de seguridad industrial y calidad.",
          dondeConseguir: "Supermercados y farmacias en Oaxaca.",
          fuentes: [
            {
              titulo: "PROFECO – Revista del Consumidor: Protectores Solares",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            }
          ]
        }
      ]
    }
  ]
};