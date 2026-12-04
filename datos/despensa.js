const categoriaDespensa = {
  id: "despensa",
  nombre: "Alimentos de Despensa Básica",
  descripcion: "Frijol, arroz, aceite, leche, cereales, atún, huevo, pasta integral, avena y yogurt natural evaluados por su impacto ambiental, perfil nutricional y disponibilidad en Oaxaca.",
  productos: [
    {
      nombre: "Frijol",
      imagen: "img/frijol.jpg",
      notaGeneral: "Evaluado mediante certificaciones orgánicas reguladas por SENASICA, auditorías de Empresa B y estudios de calidad de grano de PROFECO.",
      fuenteRespaldo: "PROFECO • SENASICA • B Lab",
      datoExtra: {
        titulo: "Ahorro de gas en casa y compra a granel en Oaxaca",
        texto: "Remojar el frijol de 8 a 12 horas antes de cocerlo reduce hasta en un 50 % el consumo de gas LP y mejora su digestión. En Oaxaca de Juárez también puedes adquirir frijol negro criollo a granel llevando tu propia bolsa o recipiente a los mercados Benito Juárez, 20 de Noviembre y Central de Abasto.",
        textoLink: "Consultar guía de consumo responsable y cocción eficiente (PROFECO)",
        url: "https://revistadelconsumidor.profeco.gob.mx/"
      },
      top3: [
        {
          puesto: 1,
          marca: "Aires de Campo",
          imagen: "img/frijol-aires.jpg",
          tags: ["organico"],
          alcanceMarca: "Aplica al 100 % del catálogo de Aires de Campo, ya que toda la marca comercializa exclusivamente productos orgánicos certificados bajo la Ley de Productos Orgánicos (SENASICA).",
          impactoAmbiental: "Cuenta con el Distintivo Nacional Orgánico regulado por SENASICA bajo la Ley de Productos Orgánicos, lo que certifica cultivos libres de pesticidas sintéticos, fertilizantes químicos y organismos genéticamente modificados, protegiendo la fertilidad del suelo.",
          tratoTrabajadores: "Opera mediante alianzas directas bajo principios de comercio justo con productores certificados en México, generando más de 2,600 empleos en el campo y manteniendo un 67 % de puestos gerenciales ocupados por mujeres.",
          dondeConseguir: "Supermercados en Oaxaca como Soriana y Walmart.",
          fuentes: [
            {
              titulo: "Aires de Campo – Reporte de Impacto y Modelo de Comercio Justo",
              url: "https://airesdecampo.com/"
            },
            {
              titulo: "SENASICA (Gobierno de México) – Lineamientos de Certificación Orgánica",
              url: "https://www.gob.mx/senasica"
            }
          ]
        },
        {
          puesto: 2,
          marca: "Campo Vivo",
          imagen: "img/frijol-campovivo.jpg",
          tags: ["organico"],
          alcanceMarca: "Aplica a toda la marca Campo Vivo, empresa mexicana certificada como Empresa B (B Corp) dedicada íntegramente a alimentos orgánicos sin agroquímicos.",
          impactoAmbiental: "Comercializa granos 100 % orgánicos certificados sin aditivos, conservadores ni agroquímicos sintéticos, bajo estándares auditados de producción responsable.",
          tratoTrabajadores: "Cuenta con la certificación internacional Empresa B (B Corp), la cual audita y verifica de forma independiente su impacto social positivo, gobernanza ética y esquemas de pago justo para pequeños agricultores mexicanos.",
          dondeConseguir: "Supermercados en Oaxaca como Chedraui y Walmart.",
          fuentes: [
            {
              titulo: "B Lab Global – Directorio Oficial de Empresas B Certificadas (Campo Vivo)",
              url: "https://www.bcorporation.net/"
            },
            {
              titulo: "SENASICA – Distintivo Nacional de Productos Orgánicos",
              url: "https://www.gob.mx/senasica"
            }
          ]
        },
        {
          puesto: 3,
          marca: "Verde Valle",
          imagen: "img/frijol-verdevalle.jpg",
          tags: ["sin-plastico"],
          alcanceMarca: "Aplica a toda la línea de frijol en grano crudo de Verde Valle en bolsa reciclable; sus presentaciones listas para comer en pouch laminado multicapa son más difíciles de reciclar.",
          impactoAmbiental: "Evaluado favorablemente por PROFECO en limpieza de grano, aporte proteico y veracidad de etiquetado. Sus bolsas utilizan polietileno 100 % reciclable.",
          tratoTrabajadores: "Empresa mexicana establecida que colabora con agricultores nacionales bajo contratos formales de compra y estándares laborales regulados.",
          dondeConseguir: "Supermercados (Chedraui, Soriana, Walmart), Pitico y tiendas de autoservicio en Oaxaca.",
          fuentes: [
            {
              titulo: "PROFECO – Revista del Consumidor: Estudio de Calidad de Frijol",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            },
            {
              titulo: "Grupo Verde Valle – Informe de Responsabilidad Social",
              url: "https://verdevalle.com/"
            }
          ]
        }
      ]
    },
    {
      nombre: "Arroz",
      imagen: "img/arroz.jpg",
      notaGeneral: "Evaluado por menor procesamiento industrial, origen nacional certificado y estudios de calidad de PROFECO.",
      fuenteRespaldo: "PROFECO • SENASICA • IMPI",
      datoExtra: {
        titulo: "Reutilización del agua de enjuague y origen nacional",
        texto: "El agua del primer lavado del arroz crudo conserva almidón y nutrientes: utilízala fría para regar plantas domésticas o huertos urbanos en lugar de tirarla al drenaje. Priorizar arroz cultivado en México reduce la huella de transporte marítimo desde Asia.",
        textoLink: "Explorar agrobiodiversidad y consumo sustentable (CONABIO)",
        url: "https://www.gob.mx/conabio"
      },
      top3: [
        {
          puesto: 1,
          marca: "Aires de Campo",
          imagen: "img/arroz-aires.jpg",
          tags: ["organico"],
          alcanceMarca: "Aplica a toda la línea de arroces de Aires de Campo (integral y blanco), ya que el 100 % cuenta con certificación Orgánico México libre de agroquímicos sintéticos.",
          impactoAmbiental: "Al ser integral conserva su salvado natural sin requerir procesos químicos de blanqueamiento ni pulido intensivo. Cuenta con certificación Orgánico México (SENASICA) libre de herbicidas sintéticos.",
          tratoTrabajadores: "Garantiza contratos transparentes y pago puntual a pequeños agricultores mexicanos aliados bajo principios verificados de comercio justo.",
          dondeConseguir: "Supermercados en Oaxaca (Chedraui, Soriana, Walmart).",
          fuentes: [
            {
              titulo: "SENASICA – Certificación Orgánico México",
              url: "https://www.gob.mx/senasica"
            },
            {
              titulo: "Aires de Campo – Reporte de Impacto",
              url: "https://airesdecampo.com/"
            }
          ]
        },
        {
          puesto: 2,
          marca: "La Merced",
          imagen: "img/arroz-lamerced.jpg",
          tags: [],
          alcanceMarca: "Aplica específicamente a las presentaciones con el sello oficial 'Denominación de Origen Arroz del Estado de Morelos' en el empaque (no a arroces importados).",
          impactoAmbiental: "Producto 100 % nacional protegido por Denominación de Origen, evitando miles de kilómetros de importación marítima desde Asia y preservando variedades tradicionales mexicanas.",
          tratoTrabajadores: "Fortalece directamente a productores y ejidatarios del estado de Morelos mediante estándares regulados de calidad y origen.",
          dondeConseguir: "Supermercados y tiendas de autoservicio en Oaxaca.",
          fuentes: [
            {
              titulo: "IMPI – Declaratoria de Denominación de Origen Arroz del Estado de Morelos",
              url: "https://www.gob.mx/impi"
            },
            {
              titulo: "PROFECO – Revista del Consumidor: Estudio de Calidad en Arroz",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            }
          ]
        },
        {
          puesto: 3,
          marca: "Verde Valle",
          imagen: "img/arroz-verdevalle.jpg",
          tags: ["sin-plastico"],
          alcanceMarca: "Aplica a sus presentaciones de arroz en grano tradicional (Súper Extra, Integral y Morelos) evaluadas por PROFECO; sus arroces precocidos tienen mayor huella de procesamiento.",
          impactoAmbiental: "Calificado entre las marcas con mayor porcentaje de grano entero y menor impureza por PROFECO, con empaques reciclables y abastecimiento nacional.",
          tratoTrabajadores: "Empresa mexicana con programas de desarrollo para agricultores nacionales y condiciones laborales formales auditadas.",
          dondeConseguir: "Supermercados, Pitico y tiendas de abarrotes en Oaxaca.",
          fuentes: [
            {
              titulo: "PROFECO – Revista del Consumidor: Estudio de Calidad en Arroz",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            }
          ]
        }
      ]
    },
    {
      nombre: "Aceite Comestible",
      imagen: "img/aceite.jpg",
      notaGeneral: "Evaluado por ausencia de aceite de palma deforestador, materiales de envase reciclables y estudios de pureza de PROFECO.",
      fuenteRespaldo: "PROFECO • PROFEPA • NOM-051",
      datoExtra: {
        titulo: "Disposición segura del aceite de cocina usado en Oaxaca",
        texto: "Un solo litro de aceite vertido al drenaje contamina hasta 1,000 litros de agua y obstruye el alcantarillado urbano. Déjalo enfriar, fíltralo en una botella plástica cerrada y entrégalo en jornadas municipales de acopio en Oaxaca de Juárez o úsalo para elaborar jabón casero.",
        textoLink: "Guía de manejo responsable de residuos (SEMARNAT)",
        url: "https://www.gob.mx/semarnat"
      },
      top3: [
        {
          puesto: 1,
          marca: "Inés",
          imagen: "img/aceite-ines.jpg",
          tags: ["sin-plastico"],
          alcanceMarca: "Aplica a toda la línea de aceites vegetales de Inés (Aguacate, Ajonjolí, Coco), ya que todos se envasan en vidrio reciclable sin mezclas con aceite de palma.",
          impactoAmbiental: "Envasado en botella de vidrio 100 % reciclable indefinidamente sin liberar microplásticos; aprovecha aguacates nacionales que no cumplen estándares estéticos de exportación, reduciendo desperdicio agrícola.",
          tratoTrabajadores: "Empresa mexicana con cadenas de suministro auditadas y esquemas de compra directa a huertos productores nacionales.",
          dondeConseguir: "Chedraui, Soriana y Walmart en Oaxaca.",
          fuentes: [
            {
              titulo: "PROFECO – Revista del Consumidor: Estudio de Aceites Vegetales Comestibles",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            },
            {
              titulo: "Inés – Compromiso de Sustentabilidad y Aprovechamiento Agrícola",
              url: "https://ines.com.mx/"
            }
          ]
        },
        {
          puesto: 2,
          marca: "Nutrioli",
          imagen: "img/aceite-nutrioli.jpg",
          tags: ["sin-plastico"],
          alcanceMarca: "Aplica a toda la marca Nutrioli (100 % puro de soya), verificada por PROFECO sin mezclas con otros aceites ni aceite de palma.",
          impactoAmbiental: "Pureza 100 % soya verificada por PROFECO y libre de aceite de palma (principal motor de deforestación tropical). Envasado en botellas PET 100 % reciclables en plantas con certificado de Industria Limpia.",
          tratoTrabajadores: "Cuenta con certificaciones laborales de bienestar organizacional y prestaciones superiores a la ley en México.",
          dondeConseguir: "Tiendas de abarrotes, Pitico, Oxxo y supermercados en Oaxaca.",
          fuentes: [
            {
              titulo: "PROFECO – Revista del Consumidor: Estudio de Aceites Vegetales Comestibles",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            },
            {
              titulo: "PROFEPA – Programa Nacional de Auditoría Ambiental (Industria Limpia)",
              url: "https://www.gob.mx/profepa"
            }
          ]
        },
        {
          puesto: 3,
          marca: "Capullo",
          imagen: "img/aceite-capullo.jpg",
          tags: ["sin-plastico"],
          alcanceMarca: "Aplica a sus presentaciones puras de canola verificadas por PROFECO; revisa la etiqueta para evitar aceites vegetales mixtos genéricos.",
          impactoAmbiental: "Cumple con los estándares de pureza y bajo contenido de grasas saturadas verificados por PROFECO, utilizando envases de resina reciclable.",
          tratoTrabajadores: "Operado bajo normativas internacionales de seguridad industrial y derechos laborales formales.",
          dondeConseguir: "Supermercados y tiendas de conveniencia en Oaxaca.",
          fuentes: [
            {
              titulo: "PROFECO – Revista del Consumidor: Aceites Vegetales",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            }
          ]
        }
      ]
    },
    {
      nombre: "Leche",
      imagen: "img/acopio-carton-tetrapak.jpg",
      notaGeneral: "Evaluada por contenido real de proteína láctea y certificación forestal de envases.",
      fuenteRespaldo: "PROFECO • FSC México • ECOCE",
      datoExtra: {
        titulo: "Separación de envases de cartón multicapa y taparroscas en Oaxaca",
        texto: "Antes de desechar el envase de leche: enjuágalo con poca agua, despliega sus pestañas y aplástalo para reducir volumen. Separa las taparroscas limpias para entregarlas en contenedores de Banco de Tapitas en Oaxaca de Juárez y lleva el cartón limpio a centros de acopio registrados en ECOCE.",
        textoLink: "Ubicar centros de acopio y reciclaje en México (ECOCE)",
        url: "https://www.ecoce.mx/"
      },
      top3: [
        {
          puesto: 1,
          marca: "Santa Clara",
          imagen: "img/leche-santaclara.jpg",
          tags: ["sin-plastico"],
          alcanceMarca: "Aplica a toda su línea de leche pura UHT (Entera, Semidescremada, Deslactosada) en envase de cartón certificado FSC; no aplica a bebidas lácteas saborizadas con azúcares añadidos.",
          impactoAmbiental: "Sus envases cuentan con el sello internacional FSC (Forest Stewardship Council), garantizando que el cartón proviene de bosques gestionados responsablemente; 100 % leche pura verificada por PROFECO.",
          tratoTrabajadores: "Mantiene estándares formales de seguridad laboral y protocolos certificados de bienestar animal en sus ranchos proveedores.",
          dondeConseguir: "Supermercados, Oxxo y tiendas de conveniencia en Oaxaca.",
          fuentes: [
            {
              titulo: "PROFECO – Revista del Consumidor: Estudio de Calidad de Leches",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            },
            {
              titulo: "FSC México – Certificación de Manejo Forestal Responsable",
              url: "https://mx.fsc.org/"
            }
          ]
        },
        {
          puesto: 2,
          marca: "Alpura",
          imagen: "img/leche-alpura.jpg",
          tags: ["organico"],
          alcanceMarca: "Aplica a sus presentaciones de leche pura Alpura Clásica, Deslactosada y Orgánica; la marca también comercializa fórmulas lácteas combinadas con grasa vegetal (Nutri/Frutal) de menor calidad nutricional.",
          impactoAmbiental: "Opera con plantas de tratamiento de aguas residuales, biodigestores para aprovechamiento energético y programas activos de acopio y reciclaje de envases post-consumo.",
          tratoTrabajadores: "Cooperativa de ganaderos mexicanos con contratos colectivos formales, capacitación continua y desarrollo de productores nacionales.",
          dondeConseguir: "Supermercados, Pitico y tiendas de abarrotes en Oaxaca.",
          fuentes: [
            {
              titulo: "PROFECO – Revista del Consumidor: Estudio de Calidad de Leches",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            },
            {
              titulo: "Grupo Alpura – Informe de Sustentabilidad",
              url: "https://www.alpura.com/"
            }
          ]
        },
        {
          puesto: 3,
          marca: "Lala",
          imagen: "img/leche-lala.jpg",
          tags: ["organico"],
          alcanceMarca: "La certificación orgánica libre de hormonas sintéticas aplica exclusivamente a la línea Lala Orgánica (y su calidad de leche pura a Lala 100 / Entera), no a sus productos lácteos combinados.",
          impactoAmbiental: "Su línea orgánica cuenta con certificación libre de hormonas sintéticas y pesticidas en el alimento del ganado, además de envases con certificación FSC.",
          tratoTrabajadores: "Operación formal auditada con programas de seguridad social y apoyo comunitario a través de Fundación Lala.",
          dondeConseguir: "Supermercados y tiendas de autoservicio en Oaxaca.",
          fuentes: [
            {
              titulo: "PROFECO – Revista del Consumidor: Estudio de Calidad de Leches",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            },
            {
              titulo: "SENASICA – Certificación de Productos Orgánicos",
              url: "https://www.gob.mx/senasica"
            }
          ]
        }
      ]
    },
    {
      nombre: "Cereales",
      imagen: "img/acopio-carton-tetrapak.jpg",
      notaGeneral: "Evaluados en hojuelas de maíz clásicas para consumir con leche, priorizando ausencia de sellos de exceso de azúcar (NOM-051), cumplimiento nutricional en laboratorio (PROFECO) y cajas de cartón reciclable.",
      fuenteRespaldo: "PROFECO • NOM-051",
      datoExtra: {
        titulo: "Separación de caja de cartón y bolsa interior",
        texto: "Las cajas exteriores de cereal están hechas de cartón 100 % reciclable: dóblalas planas y mantenlas secas para entregarlas en puntos de acopio de papel y cartón en Oaxaca. La bolsa interior (HDPE #2) puede lavarse y reutilizarse para almacenar granos o semillas en la alacena.",
        textoLink: "Consultar guía de etiquetado nutricional NOM-051 (PROFECO)",
        url: "https://revistadelconsumidor.profeco.gob.mx/"
      },
      top3: [
        {
          puesto: 1,
          marca: "Maizoro",
          imagen: "img/cereales-maizoro.jpg",
          tags: ["sin-plastico"],
          alcanceMarca: "Aplica exclusivamente a sus Hojuelas de Maíz tradicionales sin azúcar añadida; las variantes azucaradas o achocolatadas de la marca sí presentan sellos NOM-051.",
          impactoAmbiental: "Hojuelas de maíz tradicionales libres de sellos de exceso de azúcar añadida (NOM-051) y sin colorantes artificiales, envasadas en caja de cartón reciclable con menor procesamiento que los cereales azucarados.",
          tratoTrabajadores: "Marca mexicana operada bajo los estándares laborales auditados y programas de responsabilidad social agrícola de Grupo Herdez en México.",
          dondeConseguir: "Bodega Aurrera, Chedraui, Soriana, Tiendas Neto, Pitico, Oxxo y en línea.",
          fuentes: [
            {
              titulo: "PROFECO – Revista del Consumidor: Estudio de Calidad de Cereales de Caja",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            },
            {
              titulo: "Grupo Herdez – Informe Anual de Sustentabilidad",
              url: "https://grupoherdez.com.mx/sustentabilidad/"
            }
          ]
        },
        {
          puesto: 2,
          marca: "Kellogg's",
          imagen: "img/cereales-kelloggs.jpg",
          tags: ["sin-plastico"],
          alcanceMarca: "Aplica específicamente a Corn Flakes tradicional (sin azúcar añadida y en caja de cartón reciclado); el resto del catálogo infantil de Kellogg's contiene altos niveles de azúcares añadidos.",
          impactoAmbiental: "Hojuelas de maíz sin azúcares añadidos en su presentación tradicional, envasadas en caja de cartón 100 % reciclado y respaldadas por programas de agricultura sustentable de maíz en México.",
          tratoTrabajadores: "Plantas en México con estándares internacionales auditados de seguridad ocupacional y programas comunitarios de seguridad alimentaria.",
          dondeConseguir: "Walmart, Bodega Aurrera, Chedraui, Soriana, Oxxo y tiendas de abarrotes en Oaxaca.",
          fuentes: [
            {
              titulo: "PROFECO – Revista del Consumidor: Estudio de Calidad de Cereales de Caja",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            },
            {
              titulo: "Kellanova / Kellogg – Reporte de Sustentabilidad y Agricultura Responsable",
              url: "https://www.kellanova.com/sustainability.html"
            }
          ]
        },
        {
          puesto: 3,
          marca: "Great Value",
          imagen: "img/cereales-greatvalue.jpg",
          tags: ["sin-plastico"],
          alcanceMarca: "Aplica únicamente a sus Hojuelas de Maíz clásicas sin azúcar añadida en caja de cartón; no aplica a cereales azucarados de la misma marca propia.",
          impactoAmbiental: "Hojuelas de maíz clásicas libres de exceso de azúcares añadidos (NOM-051), envasadas en caja de cartón reciclable y con menor huella logística gracias a la cadena de distribución directa.",
          tratoTrabajadores: "Proveedores auditados bajo estándares internacionales de cumplimiento social, seguridad laboral y abastecimiento responsable.",
          dondeConseguir: "Bodega Aurrera, Walmart (sucursales Oaxaca) y Sam's Club.",
          fuentes: [
            {
              titulo: "PROFECO – Revista del Consumidor: Estudio de Calidad de Cereales de Caja",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            },
            {
              titulo: "Walmart de México y Centroamérica – Informe ESG",
              url: "https://www.walmex.mx/esg/"
            }
          ]
        }
      ]
    },
    {
      nombre: "Enlatados",
      imagen: "img/acopio-latas-acero.jpg",
      notaGeneral: "Evaluados en atún enlatado mediante pureza verificada por PROFECO (sin soya oculta), certificaciones de pesca sustentable y latas 100 % reciclables.",
      fuenteRespaldo: "PROFECO • Dolphin Safe • MSC",
      datoExtra: {
        titulo: "Acopio seguro de latas de acero en Oaxaca",
        texto: "Las latas de atún son 100 % reciclables infinitas veces sin perder propiedades. Antes de entregarlas en centros de acopio de metales o camiones recolectores en Oaxaca de Juárez, enjuágalas, introduce la tapa metálica al fondo de la lata y presiónala ligeramente para evitar cortes al personal de limpia.",
        textoLink: "Consultar acopio de envases metálicos (ECOCE)",
        url: "https://www.ecoce.mx/"
      },
      top3: [
        {
          puesto: 1,
          marca: "Atún Dolores",
          imagen: "img/enlatados-dolores.jpg",
          tags: ["sin-plastico"],
          alcanceMarca: "Aplica a sus presentaciones clásicas en lata metálica (en agua o aceite) verificadas sin soya por PROFECO; sus ensaladas preparadas o pouches flexibles incluyen otros ingredientes y empaques distintos.",
          impactoAmbiental: "Envasado en latas metálicas con alta tasa de reciclaje real en México y avalado por estándares internacionales de pesca sustentable y protección de fauna marina.",
          tratoTrabajadores: "Genera empleos formales auditados en plantas procesadoras mexicanas (Grupo Pinsa) con prestaciones de ley y protocolos de seguridad marítima.",
          dondeConseguir: "Tiendas de abarrotes, Pitico, Oxxo y supermercados en Oaxaca.",
          fuentes: [
            {
              titulo: "PROFECO – Revista del Consumidor: Estudio de Calidad de Atún Enlatado",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            },
            {
              titulo: "Earth Island Institute – Certificación Internacional Dolphin Safe",
              url: "https://savedolphins.eii.org/"
            }
          ]
        },
        {
          puesto: 2,
          marca: "Atún Tuny",
          imagen: "img/enlatados-tuny.jpg",
          tags: ["sin-plastico"],
          alcanceMarca: "Aplica a sus latas tradicionales de atún sólido y en hojuelas verificadas por PROFECO con pesca sustentable (Dolphin Safe / MSC).",
          impactoAmbiental: "Cuenta con certificaciones de pesca responsable (Dolphin Safe y estándares MSC), alto contenido neto de atún verificado por PROFECO y envase metálico 100 % reciclable.",
          tratoTrabajadores: "Operado por Grupomar en México bajo normativas laborales formales, seguridad industrial y programas de bienestar para pescadores y operarios.",
          dondeConseguir: "Supermercados, Pitico y tiendas de colonia en Oaxaca.",
          fuentes: [
            {
              titulo: "PROFECO – Revista del Consumidor: Estudio de Calidad de Atún Enlatado",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            },
            {
              titulo: "Marine Stewardship Council (MSC) – Estándar de Pesca Sustentable",
              url: "https://www.msc.org/es"
            }
          ]
        },
        {
          puesto: 3,
          marca: "Atún Herdez",
          imagen: "img/enlatados-herdez.jpg",
          tags: ["sin-plastico"],
          alcanceMarca: "Aplica exclusivamente a sus presentaciones clásicas en lata sin soya añadida; verifica la etiqueta frente a presentaciones económicas con proteína de soya.",
          impactoAmbiental: "Cuenta con certificación internacional Dolphin Safe de pesca responsable, sin soya añadida en sus presentaciones clásicas verificadas por PROFECO y envasado en lata metálica 100 % reciclable.",
          tratoTrabajadores: "Operado bajo el modelo de sustentabilidad de Grupo Herdez, con auditorías laborales formales, seguridad industrial y programas de apoyo comunitario en México.",
          dondeConseguir: "Tiendas de abarrotes, Oxxo, Pitico y supermercados en Oaxaca.",
          fuentes: [
            {
              titulo: "PROFECO – Revista del Consumidor: Estudio de Calidad de Atún Enlatado",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            },
            {
              titulo: "Grupo Herdez – Informe Anual de Sustentabilidad",
              url: "https://grupoherdez.com.mx/sustentabilidad/"
            }
          ]
        }
      ]
    },
    {
      nombre: "Huevo",
      imagen: "img/composta-organica.jpg",
      notaGeneral: "Evaluado por sistemas de producción libre de jaula, bienestar animal certificado y frescura verificada en estudios de PROFECO.",
      fuenteRespaldo: "PROFECO • Certified Humane • SENASICA",
      datoExtra: {
        titulo: "Reutilización de cascarones y reciclaje de tapas de cartón en Oaxaca",
        texto: "Los cascarones de huevo limpios, secos y triturados aportan calcio de liberación lenta a las plantas de casa y ayudan a alejar plagas del jardín. Las tapas o conos de cartón moldeado son 100 % compostables o reutilizables; incluso puedes entregarlas limpias a vendedores locales de huevo en los mercados de Oaxaca para que las vuelvan a usar.",
        textoLink: "Consultar estudio de calidad de huevo (PROFECO)",
        url: "https://revistadelconsumidor.profeco.gob.mx/"
      },
      top3: [
        {
          puesto: 1,
          marca: "Aires de Campo (Huevo Orgánico)",
          imagen: "img/huevo-aires.jpg",
          tags: ["organico", "sin-plastico"],
          alcanceMarca: "Aplica a toda la línea de huevo orgánico de Aires de Campo, certificado bajo la Ley de Productos Orgánicos (SENASICA).",
          impactoAmbiental: "Gallinas criadas libremente sin jaulas, alimentadas con granos 100 % orgánicos libres de pesticidas, antibióticos preventivos y hormonas sintéticas, en empaque de cartón reciclado.",
          tratoTrabajadores: "Esquema auditado de comercio justo con granjas familiares mexicanas y certificación de bienestar animal.",
          dondeConseguir: "Supermercados en Oaxaca como Walmart y Soriana.",
          fuentes: [
            {
              titulo: "Aires de Campo – Certificación Orgánica y Bienestar Animal",
              url: "https://airesdecampo.com/"
            },
            {
              titulo: "SENASICA – Distintivo Nacional de Productos Orgánicos",
              url: "https://www.gob.mx/senasica"
            }
          ]
        },
        {
          puesto: 2,
          marca: "El Calvario (Línea Libre Pastoreo)",
          imagen: "img/huevo-calvario.jpg",
          tags: ["sin-plastico"],
          alcanceMarca: "Aplica específicamente a su línea 'Libre Pastoreo' en estuche de cartón reciclable con certificación Certified Humane (no a sus presentaciones convencionales en domo plástico).",
          impactoAmbiental: "Gallinas libres de jaula con acceso a pastoreo y empaque de cartón moldeado 100 % reciclable.",
          tratoTrabajadores: "Empresa avícola mexicana con certificación Certified Humane y condiciones laborales formales auditadas.",
          dondeConseguir: "Supermercados en Oaxaca (Walmart, Chedraui, Soriana).",
          fuentes: [
            {
              titulo: "Certified Humane – Estándares de Bienestar Animal",
              url: "https://certifiedhumane.org/"
            },
            {
              titulo: "PROFECO – Revista del Consumidor: Estudio de Calidad de Huevo",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            }
          ]
        },
        {
          puesto: 3,
          marca: "Bachoco (Línea Libre Pastoreo)",
          imagen: "img/huevo-bachoco.jpg",
          tags: ["sin-plastico"],
          alcanceMarca: "Aplica específicamente a su presentación 'Libre Pastoreo' en estuche de cartón reciclado (no a sus presentaciones convencionales en domo plástico).",
          impactoAmbiental: "Sistema de gallinas libres de jaula con empaque de cartón moldeado reciclable y buena calificación de frescura en pruebas de laboratorio de PROFECO.",
          tratoTrabajadores: "Empresa mexicana con programas auditados de seguridad industrial, capacitación y bienestar laboral.",
          dondeConseguir: "Supermercados (Chedraui, Soriana, Walmart) y tiendas de autoservicio en Oaxaca.",
          fuentes: [
            {
              titulo: "PROFECO – Revista del Consumidor: Estudio de Calidad de Huevo",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            },
            {
              titulo: "Bachoco – Informe de Sustentabilidad y Bienestar Animal",
              url: "https://bachoco.com.mx/"
            }
          ]
        }
      ]
    },
    {
      nombre: "Pasta Integral",
      imagen: "img/pasta.jpg",
      notaGeneral: "Evaluada por contenido real de grano entero, aporte de fibra verificado por PROFECO y menor procesamiento industrial.",
      fuenteRespaldo: "PROFECO • NOM-051",
      datoExtra: {
        titulo: "Ahorro de agua y energía al cocinar pasta",
        texto: "No necesitas llenar una olla gigante de agua: basta con cubrir la pasta por unos centímetros y tapar la olla para que hierva más rápido, ahorrando gas LP. El agua sin sal sobrante de la cocción puede usarse fría para regar plantas, y los empaques plásticos limpios (#5 PP) se entregan en centros de acopio en Oaxaca.",
        textoLink: "Consultar estudio de calidad de pastas para sopa (PROFECO)",
        url: "https://revistadelconsumidor.profeco.gob.mx/"
      },
      top3: [
        {
          puesto: 1,
          marca: "Barilla (Línea Integral)",
          imagen: "img/pasta-barilla.jpg",
          tags: ["sin-plastico"],
          alcanceMarca: "Aplica a su línea de pasta 100 % grano entero en caja de cartón reciclable sin ventana plástica.",
          impactoAmbiental: "Elaborada con sémola de trigo integral sin blanquear, envasada en caja de cartón 100 % reciclable certificada por manejo forestal responsable y libre de sellos NOM-051.",
          tratoTrabajadores: "Abastecimiento agrícola auditado bajo estándares internacionales de agricultura sustentable y seguridad laboral.",
          dondeConseguir: "Supermercados en Oaxaca (Walmart, Chedraui, Soriana).",
          fuentes: [
            {
              titulo: "Barilla – Reporte de Sustentabilidad y Empaques 100 % Reciclables",
              url: "https://www.barillagroup.com/en/sustainability/"
            },
            {
              titulo: "PROFECO – Revista del Consumidor: Estudio de Pastas para Sopa",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            }
          ]
        },
        {
          puesto: 2,
          marca: "La Moderna (Línea Integral)",
          imagen: "img/pasta-lamoderna.jpg",
          tags: [],
          alcanceMarca: "Aplica específicamente a sus presentaciones integrales elaboradas con trigo entero mexicano.",
          impactoAmbiental: "Manufactura nacional con alto aporte de fibra natural y menor huella logística que las pastas importadas de Europa.",
          tratoTrabajadores: "Empresa mexicana establecida con programas de seguridad ocupacional, prestaciones de ley y apoyo a agricultores nacionales.",
          dondeConseguir: "Supermercados, Pitico y tiendas de abarrotes en Oaxaca.",
          fuentes: [
            {
              titulo: "PROFECO – Revista del Consumidor: Estudio de Calidad de Pastas",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            },
            {
              titulo: "Grupo La Moderna – Responsabilidad Social Empresarial",
              url: "https://www.lamoderna.com.mx/"
            }
          ]
        },
        {
          puesto: 3,
          marca: "ItalPasta (Integral)",
          imagen: "img/pasta-italpasta.jpg",
          tags: [],
          alcanceMarca: "Aplica a sus presentaciones integrales verificadas por PROFECO en contenido proteico y fibra.",
          impactoAmbiental: "Procesada en México con trigo de grano entero sin colorantes ni conservadores añadidos.",
          tratoTrabajadores: "Plantas nacionales operadas bajo normativas laborales formales y estándares auditados de inocuidad.",
          dondeConseguir: "Supermercados y tiendas de autoservicio en Oaxaca.",
          fuentes: [
            {
              titulo: "PROFECO – Revista del Consumidor: Estudio de Calidad de Pastas",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            }
          ]
        }
      ]
    },
    {
      nombre: "Avena",
      imagen: "img/avena.jpg",
      notaGeneral: "Evaluada por ser hojuela entera sin azúcares añadidos (libre de sellos NOM-051) y por su bajo impacto hídrico frente a otros cereales.",
      fuenteRespaldo: "PROFECO • NOM-051 • SENASICA",
      datoExtra: {
        titulo: "Por qué la avena es uno de los alimentos más sustentables y compra a granel en Oaxaca",
        texto: "El cultivo de avena requiere mucha menos agua y fertilizantes que otros cereales procesados, y en hojuela entera no necesita cocción prolongada (basta remojarla en agua o leche). En Oaxaca de Juárez puedes comprar hojuelas de avena natural a granel llevando tu propio frasco o bolsa de tela a mercados locales.",
        textoLink: "Consultar estudio de calidad de avena (PROFECO)",
        url: "https://revistadelconsumidor.profeco.gob.mx/"
      },
      top3: [
        {
          puesto: 1,
          marca: "Aires de Campo (Avena Orgánica)",
          imagen: "img/avena-aires.jpg",
          tags: ["organico"],
          alcanceMarca: "Aplica a sus hojuelas de avena integral certificadas bajo el Distintivo Nacional Orgánico.",
          impactoAmbiental: "Cultivada sin herbicidas ni fertilizantes químicos sintéticos, conservando el grano entero con mínima huella de procesamiento industrial.",
          tratoTrabajadores: "Comercio justo auditado con agricultores mexicanos bajo estándares orgánicos regulados.",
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
          puesto: 2,
          marca: "Granvita (Hojuela Entera Tradicional)",
          imagen: "img/avena-granvita.jpg",
          tags: ["sin-plastico"],
          alcanceMarca: "Aplica a su avena en hojuelas naturales sin azúcares añadidos en bote de cartón o bolsa reciclable (no a sus presentaciones instantáneas saborizadas).",
          impactoAmbiental: "Producto 100 % grano entero libre de sellos de exceso de azúcar (NOM-051) y evaluado favorablemente por PROFECO en pureza y aporte de fibra.",
          tratoTrabajadores: "Empresa mexicana líder en procesamiento de avena con condiciones laborales formales y cadenas agrícolas nacionales.",
          dondeConseguir: "Supermercados, Pitico, Oxxo y tiendas de abarrotes en Oaxaca.",
          fuentes: [
            {
              titulo: "PROFECO – Revista del Consumidor: Estudio de Calidad de Avena",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            },
            {
              titulo: "Granvita – Compromiso Nutricional y Sustentabilidad",
              url: "https://granvita.com/"
            }
          ]
        },
        {
          puesto: 3,
          marca: "Quaker (Avena Tradicional)",
          imagen: "img/avena-quaker.jpg",
          tags: ["sin-plastico"],
          alcanceMarca: "Aplica exclusivamente a su presentación tradicional de hojuela entera sin azúcar añadida en bote de cartón reciclable.",
          impactoAmbiental: "Avena de grano entero sin aditivos ni sellos NOM-051, envasada en bote cilíndrico de cartón reciclable.",
          tratoTrabajadores: "Programas auditados de agricultura sustentable y seguridad ocupacional en plantas de México.",
          dondeConseguir: "Supermercados y tiendas de conveniencia en Oaxaca.",
          fuentes: [
            {
              titulo: "PROFECO – Revista del Consumidor: Estudio de Calidad de Avena",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            }
          ]
        }
      ]
    },
    {
      nombre: "Yogurt Natural",
      imagen: "img/acopio-plastico-pp5.jpg",
      notaGeneral: "Evaluado en presentaciones naturales sin azúcares añadidos ni edulcorantes, verificando cultivos lácticos vivos en pruebas de PROFECO.",
      fuenteRespaldo: "PROFECO • NOM-051 • ECOCE",
      datoExtra: {
        titulo: "Reutilización de botes rígidos de yogurt y reciclaje de polipropileno (#5)",
        texto: "Los botes de 1 litro de yogurt están hechos de polipropileno rígido (PP #5), un plástico resistente ideal para reutilizarse como recipientes para guardar comida, congelar salsas o como macetas de germinación. Cuando terminen su vida útil, lávalos y entrégalos secos en centros de acopio de plásticos en Oaxaca.",
        textoLink: "Consultar estudio de calidad de yogurt (PROFECO)",
        url: "https://revistadelconsumidor.profeco.gob.mx/"
      },
      top3: [
        {
          puesto: 1,
          marca: "Bové (Yoghurt Natural Orgánico sin Azúcar)",
          imagen: "img/yogurt-bove.jpg",
          tags: ["organico"],
          alcanceMarca: "Aplica específicamente a Bové Yoghurt Natural sin azúcar orgánico (verificado por PROFECO sin sellos NOM-051 ni edulcorantes).",
          impactoAmbiental: "Elaborado con leche 100 % orgánica certificada libre de hormonas sintéticas, agroquímicos y almidones añadidos.",
          tratoTrabajadores: "Producción orgánica mexicana auditada bajo estándares de bienestar animal y comercio responsable.",
          dondeConseguir: "Supermercados en Oaxaca como Walmart y Chedraui.",
          fuentes: [
            {
              titulo: "PROFECO – Revista del Consumidor: Estudio de Calidad de Yogurt",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            },
            {
              titulo: "SENASICA – Certificación Orgánico México",
              url: "https://www.gob.mx/senasica"
            }
          ]
        },
        {
          puesto: 2,
          marca: "Santa Clara (Yogurt Natural sin Azúcar)",
          imagen: "img/yogurt-santaclara.jpg",
          tags: [],
          alcanceMarca: "Aplica específicamente a su Yogurt Natural sin azúcar añadida (libre de sellos NOM-051 y de almidones modificados).",
          impactoAmbiental: "Elaborado con leche 100 % pura y cultivos lácticos reales sin espesantes artificiales ni colorantes sintéticos, en envase rígido reciclable.",
          tratoTrabajadores: "Estándares formales de seguridad laboral y protocolos certificados de bienestar animal en sus ranchos proveedores.",
          dondeConseguir: "Supermercados y tiendas de conveniencia en Oaxaca.",
          fuentes: [
            {
              titulo: "PROFECO – Revista del Consumidor: Estudio de Calidad de Yogurt",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            }
          ]
        },
        {
          puesto: 3,
          marca: "Alpura (Yoghurt Natural sin Azúcar)",
          imagen: "img/yogurt-alpura.jpg",
          tags: [],
          alcanceMarca: "Aplica específicamente a Alpura Yoghurt Natural sin azúcar añadida de 900 g verificado por PROFECO (no a sus presentaciones saborizadas).",
          impactoAmbiental: "Producido en plantas mexicanas con tratamiento de aguas residuales y aprovechamiento de biogás, en bote reutilizable de polipropileno (#5).",
          tratoTrabajadores: "Cooperativa de ganaderos mexicanos con contratos colectivos formales y desarrollo de productores nacionales.",
          dondeConseguir: "Supermercados, Pitico y tiendas de abarrotes en Oaxaca.",
          fuentes: [
            {
              titulo: "PROFECO – Revista del Consumidor: Estudio de Calidad de Yogurt",
              url: "https://revistadelconsumidor.profeco.gob.mx/"
            },
            {
              titulo: "Grupo Alpura – Informe de Sustentabilidad",
              url: "https://www.alpura.com/"
            }
          ]
        }
      ]
    }
  ]
};