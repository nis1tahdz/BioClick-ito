const categoriaDespensa = {
  id: "despensa",
  nombre: "Alimentos de Despensa Básica",
  descripcion: "Arroz, frijol, aceite, leche, cereales y atún evaluados por su impacto ambiental, perfil nutricional y disponibilidad en Oaxaca.",
  productos: [
    {
      nombre: "Frijol",
      imagen: "img/frijol.jpg",
      notaGeneral: "Evaluado mediante certificaciones orgánicas reguladas por SENASICA, auditorías de Empresa B y estudios de calidad de grano de PROFECO.",
      fuenteRespaldo: "PROFECO • SENASICA • B Lab",
      top3: [
        {
          puesto: 1,
          marca: "Aires de Campo",
          imagen: "img/frijol-aires.jpg",
          tags: ["organico"],
          impactoAmbiental: "Cuenta con el Distintivo Nacional Orgánico regulado por SENASICA bajo la Ley de Productos Orgánicos, lo que certifica cultivos libres de pesticidas sintéticos, fertilizantes químicos y organismos genéticamente modificados, protegiendo la fertilidad del suelo. Más del 55 % de su catálogo utiliza empaques reciclables.",
          tratoTrabajadores: "Opera mediante alianzas directas bajo principios de comercio justo con productores certificados en México, generando más de 2,600 empleos en el campo y manteniendo un 67 % de puestos gerenciales ocupados por mujeres.",
          dondeConseguir: "Supermercados en Oaxaca como Soriana y Walmart.",
          fuentes: [
            "Aires de Campo – Reporte de impacto y modelo de comercio justo",
            "SENASICA (Gobierno de México) – Lineamientos de Certificación Orgánica"
          ]
        },
        {
          puesto: 2,
          marca: "Campo Vivo",
          imagen: "img/frijol-campovivo.jpg",
          tags: ["organico"],
          impactoAmbiental: "Comercializa granos 100 % orgánicos certificados sin aditivos, conservadores ni agroquímicos sintéticos, bajo estándares auditados de producción responsable.",
          tratoTrabajadores: "Cuenta con la certificación internacional Empresa B (B Corp), la cual audita y verifica de forma independiente su impacto social positivo, gobernanza ética y esquemas de pago justo para pequeños agricultores mexicanos.",
          dondeConseguir: "Supermercados en Oaxaca como Chedraui y Walmart.",
          fuentes: [
            "Cultura Orgánica – Certificación Empresa B de Campo Vivo",
            "Directorio Socioambiental Bekaab – Perfil de sustentabilidad Campo Vivo"
          ]
        },
        {
          puesto: 3,
          marca: "Verde Valle",
          imagen: "img/frijol-verdevalle.jpg",
          tags: ["sin-plastico"],
          impactoAmbiental: "Evaluado favorablemente por PROFECO en limpieza de grano, aporte proteico y veracidad de etiquetado. Sus bolsas utilizan polietileno 100 % reciclable y trabajan en optimización de cadenas de suministro nacional.",
          tratoTrabajadores: "Empresa mexicana establecida que colabora con agricultores nacionales bajo contratos formales de compra y estándares laborales regulados.",
          dondeConseguir: "Supermercados (Chedraui, Soriana, Walmart), Pitico y tiendas de autoservicio en Oaxaca.",
          fuentes: [
            "PROFECO – Revista del Consumidor: Estudio de Calidad de Frijol",
            "Grupo Verde Valle – Informe de Responsabilidad Social"
          ]
        }
      ]
    },
    {
      nombre: "Arroz",
      imagen: "img/arroz.jpg",
      notaGeneral: "Evaluado por menor procesamiento industrial, origen nacional certificado y estudios de calidad de PROFECO.",
      fuenteRespaldo: "PROFECO • SENASICA • IMPI",
      top3: [
        {
          puesto: 1,
          marca: "Aires de Campo",
          imagen: "img/arroz-aires.jpg",
          tags: ["organico"],
          impactoAmbiental: "Al ser integral conserva su salvado natural sin requerir procesos químicos de blanqueamiento ni pulido intensivo. Cuenta con certificación Orgánico México (SENASICA) libre de herbicidas sintéticos.",
          tratoTrabajadores: "Garantiza contratos transparentes y pago puntual a pequeños agricultores mexicanos aliados bajo principios verificados de comercio justo.",
          dondeConseguir: "Supermercados en Oaxaca (Chedraui, Soriana, Walmart).",
          fuentes: [
            "SENASICA – Certificación Orgánico México",
            "Aires de Campo – Reporte de impacto"
          ]
        },
        {
          puesto: 2,
          marca: "La Merced",
          imagen: "img/arroz-lamerced.jpg",
          tags: [],
          impactoAmbiental: "Producto 100 % nacional protegido por Denominación de Origen, evitando miles de kilómetros de importación marítima desde Asia y preservando variedades tradicionales mexicanas.",
          tratoTrabajadores: "Fortalece directamente a productores y ejidatarios del estado de Morelos mediante estándares regulados de calidad y origen.",
          dondeConseguir: "Supermercados y tiendas de autoservicio en Oaxaca.",
          fuentes: [
            "IMPI – Declaratoria de Denominación de Origen Arroz del Estado de Morelos",
            "PROFECO – Revista del Consumidor: Estudio de Calidad en Arroz"
          ]
        },
        {
          puesto: 3,
          marca: "Verde Valle",
          imagen: "img/arroz-verdevalle.jpg",
          tags: ["sin-plastico"],
          impactoAmbiental: "Calificado entre las marcas con mayor porcentaje de grano entero y menor impureza por PROFECO, con empaques reciclables y abastecimiento nacional.",
          tratoTrabajadores: "Empresa mexicana con programas de desarrollo para agricultores nacionales y condiciones laborales formales auditadas.",
          dondeConseguir: "Supermercados, Pitico y tiendas de abarrotes en Oaxaca.",
          fuentes: [
            "PROFECO – Revista del Consumidor: Estudio de Calidad en Arroz"
          ]
        }
      ]
    },
    {
      nombre: "Aceite Comestible",
      imagen: "img/aceite.jpg",
      notaGeneral: "Evaluado por ausencia de aceite de palma deforestador, materiales de envase reciclables y estudios de pureza de PROFECO.",
      fuenteRespaldo: "PROFECO • PROFEPA • NOM-051",
      top3: [
        {
          puesto: 1,
          marca: "Inés",
          imagen: "img/aceite-ines.jpg",
          tags: ["sin-plastico"],
          impactoAmbiental: "Envasado en botella de vidrio 100 % reciclable indefinidamente sin liberar microplásticos; aprovecha aguacates nacionales que no cumplen estándares estéticos de exportación, reduciendo desperdicio agrícola.",
          tratoTrabajadores: "Empresa mexicana con cadenas de suministro auditadas y esquemas de compra directa a huertos productores nacionales.",
          dondeConseguir: "Chedraui, Soriana y Walmart en Oaxaca.",
          fuentes: [
            "PROFECO – Estudio de Aceites Vegetales Comestibles",
            "NOM-051-SCFI/SSA1 – Etiquetado de alimentos"
          ]
        },
        {
          puesto: 2,
          marca: "Nutrioli",
          imagen: "img/aceite-nutrioli.jpg",
          tags: ["sin-plastico"],
          impactoAmbiental: "Pureza 100 % soya verificada por PROFECO y libre de aceite de palma (principal motor de deforestación tropical). Envasado en botellas PET 100 % reciclables en plantas de Ragasa con certificado de Industria Limpia; se recomienda evitar sobrecalentarlo o reutilizarlo para prevenir oxidación.",
          tratoTrabajadores: "Cuenta con certificaciones laborales de bienestar organizacional y prestaciones superiores a la ley en México.",
          dondeConseguir: "Tiendas de abarrotes, Pitico, Oxxo y supermercados en Oaxaca.",
          fuentes: [
            "PROFECO – Estudio de Aceites Vegetales Comestibles",
            "PROFEPA – Certificado de Industria Limpia (Ragasa)"
          ]
        },
        {
          puesto: 3,
          marca: "Capullo",
          imagen: "img/aceite-capullo.jpg",
          tags: ["sin-plastico"],
          impactoAmbiental: "Cumple con los estándares de pureza y bajo contenido de grasas saturadas verificados por PROFECO, utilizando envases de resina reciclable.",
          tratoTrabajadores: "Operado bajo normativas internacionales de seguridad industrial y derechos laborales formales.",
          dondeConseguir: "Supermercados y tiendas de conveniencia en Oaxaca.",
          fuentes: [
            "PROFECO – Revista del Consumidor: Aceites Vegetales"
          ]
        }
      ]
    },
    {
      nombre: "Leche",
      imagen: "img/leche.jpg",
      notaGeneral: "Evaluada por contenido real de proteína láctea y certificación forestal de envases.",
      fuenteRespaldo: "PROFECO • FSC México",
      top3: [
        {
          puesto: 1,
          marca: "Santa Clara",
          imagen: "img/leche-santaclara.jpg",
          tags: ["sin-plastico"],
          impactoAmbiental: "Sus envases cuentan con el sello internacional FSC (Forest Stewardship Council), garantizando que el cartón proviene de bosques gestionados responsablemente; 100 % leche pura verificada por PROFECO.",
          tratoTrabajadores: "Mantiene estándares formales de seguridad laboral y protocolos certificados de bienestar animal en sus ranchos proveedores.",
          dondeConseguir: "Supermercados, Oxxo y tiendas de conveniencia en Oaxaca.",
          fuentes: [
            "PROFECO – Estudio de Calidad de Leches",
            "FSC México – Certificación de Manejo Forestal Responsable"
          ]
        },
        {
          puesto: 2,
          marca: "Alpura",
          imagen: "img/leche-alpura.jpg",
          tags: ["organico"],
          impactoAmbiental: "Opera con plantas de tratamiento de aguas residuales, biodigestores para aprovechamiento energético y programas activos de acopio y reciclaje de envases post-consumo.",
          tratoTrabajadores: "Cooperativa de ganaderos mexicanos con contratos colectivos formales, capacitación continua y desarrollo de productores nacionales.",
          dondeConseguir: "Supermercados, Pitico y tiendas de abarrotes en Oaxaca.",
          fuentes: [
            "PROFECO – Estudio de Calidad de Leches",
            "Grupo Alpura – Informe de Sustentabilidad"
          ]
        },
        {
          puesto: 3,
          marca: "Lala",
          imagen: "img/leche-lala.jpg",
          tags: ["organico"],
          impactoAmbiental: "Su línea orgánica cuenta con certificación libre de hormonas sintéticas y pesticidas en el alimento del ganado, además de envases con certificación FSC.",
          tratoTrabajadores: "Operación formal auditada con programas de seguridad social y apoyo comunitario a través de Fundación Lala.",
          dondeConseguir: "Supermercados y tiendas de autoservicio en Oaxaca.",
          fuentes: [
            "PROFECO – Estudio de Calidad de Leches",
            "SENASICA – Certificación de Productos Orgánicos"
          ]
        }
      ]
    },
    {
      nombre: "Cereales",
      imagen: "img/cereales.jpg",
      notaGeneral: "Evaluados en hojuelas de maíz clásicas para consumir con leche, priorizando ausencia de sellos de exceso de azúcar (NOM-051), cumplimiento nutricional en laboratorio (PROFECO) y cajas de cartón reciclable.",
      fuenteRespaldo: "PROFECO • NOM-051",
      top3: [
        {
          puesto: 1,
          marca: "Maizoro",
          imagen: "img/cereales-maizoro.jpg",
          tags: ["sin-plastico"],
          impactoAmbiental: "Hojuelas de maíz tradicionales libres de sellos de exceso de azúcar añadida (NOM-051) y sin colorantes artificiales, envasadas en caja de cartón reciclable con menor procesamiento que los cereales azucarados.",
          tratoTrabajadores: "Marca mexicana operada bajo los estándares laborales auditados y programas de responsabilidad social agrícola de Grupo Herdez en México.",
          dondeConseguir: "Bodega Aurrera, Chedraui, Soriana, Tiendas Neto, Pitico, Oxxo y en línea (Mercado Libre, Aurrera en línea y Soriana.com).",
          fuentes: [
            "PROFECO – Revista del Consumidor: Estudio de Calidad de Cereales de Caja",
            "NOM-051-SCFI/SSA1 – Etiquetado frontal nutricional"
          ]
        },
        {
          puesto: 2,
          marca: "Kellogg's",
          imagen: "img/cereales-kelloggs.jpg",
          tags: ["sin-plastico"],
          impactoAmbiental: "Hojuelas de maíz sin azúcares añadidos en su presentación tradicional, envasadas en caja de cartón 100 % reciclado y respaldadas por programas de agricultura sustentable de maíz en México.",
          tratoTrabajadores: "Plantas en México con estándares internacionales auditados de seguridad ocupacional y programas comunitarios de seguridad alimentaria.",
          dondeConseguir: "Walmart, Bodega Aurrera, Chedraui, Soriana, Oxxo, tiendas de abarrotes y en línea (Amazon México, Mercado Libre y Walmart en línea).",
          fuentes: [
            "PROFECO – Revista del Consumidor: Estudio de Calidad de Cereales de Caja",
            "Kellogg México – Informe de Sustentabilidad"
          ]
        },
        {
          puesto: 3,
          marca: "Great Value",
          imagen: "img/cereales-greatvalue.jpg",
          tags: ["sin-plastico"],
          impactoAmbiental: "Hojuelas de maíz clásicas libres de exceso de azúcares añadidos (NOM-051), envasadas en caja de cartón reciclable y con menor huella logística gracias a la cadena de distribución directa de grupo autoservicio.",
          tratoTrabajadores: "Proveedores auditados bajo estándares internacionales de cumplimiento social, seguridad laboral y abastecimiento responsable.",
          dondeConseguir: "Bodega Aurrera, Walmart (sucursales Oaxaca), Sam's Club y en línea (Walmart.com.mx, BodegaAurrera.com.mx y Mercado Libre).",
          fuentes: [
            "PROFECO – Estudio de Calidad de Cereales de Caja",
            "NOM-051-SCFI/SSA1 – Etiquetado frontal nutricional"
          ]
        }
      ]
    },
    {
      nombre: "Enlatados",
      imagen: "img/enlatados.jpg",
      notaGeneral: "Evaluados en atún enlatado mediante pureza verificada por PROFECO (sin soya oculta), certificaciones de pesca sustentable y latas 100 % reciclables.",
      fuenteRespaldo: "PROFECO • Dolphin Safe • MSC",
      top3: [
        {
          puesto: 1,
          marca: "Atún Dolores",
          imagen: "img/enlatados-dolores.jpg",
          tags: ["sin-plastico"],
          impactoAmbiental: "Envasado en latas metálicas con alta tasa de reciclaje real en México y avalado por estándares internacionales de pesca sustentable y protección de fauna marina.",
          tratoTrabajadores: "Genera empleos formales auditados en plantas procesadoras mexicanas (Grupo Pinsa) con prestaciones de ley y protocolos de seguridad marítima.",
          dondeConseguir: "Tiendas de abarrotes, Pitico, Oxxo y supermercados en Oaxaca.",
          fuentes: [
            "PROFECO – Estudio de Calidad de Atún Enlatado",
            "Certificación Internacional Dolphin Safe"
          ]
        },
        {
          puesto: 2,
          marca: "Atún Tuny",
          imagen: "img/enlatados-tuny.jpg",
          tags: ["sin-plastico"],
          impactoAmbiental: "Cuenta con certificaciones de pesca responsable (Dolphin Safe y estándares MSC), alto contenido neto de atún verificado por PROFECO y envase metálico 100 % reciclable.",
          tratoTrabajadores: "Operado por Grupomar en México bajo normativas laborales formales, seguridad industrial y programas de bienestar para pescadores y operarios.",
          dondeConseguir: "Supermercados, Pitico y tiendas de colonia en Oaxaca.",
          fuentes: [
            "PROFECO – Estudio de Calidad de Atún Enlatado",
            "Grupomar – Informe de Pesca Sustentable"
          ]
        },
        {
          puesto: 3,
          marca: "Atún Herdez ",
          imagen: "img/enlatados-herdez.jpg",
          tags: ["sin-plastico"],
          impactoAmbiental: "Cuenta con certificación internacional Dolphin Safe de pesca responsable, sin soya añadida en sus presentaciones clásicas verificadas por PROFECO y envasado en lata metálica 100 % reciclable.",
          tratoTrabajadores: "Operado bajo el modelo de sustentabilidad de Grupo Herdez, con auditorías laborales formales, seguridad industrial y programas de apoyo comunitario en México.",
          dondeConseguir: "Tiendas de abarrotes, Oxxo, Pitico y supermercados en Oaxaca.",
          fuentes: [
            "PROFECO – Estudio de Calidad de Atún Enlatado",
            "Grupo Herdez – Informe Anual de Sustentabilidad"
          ]
        }
      ]
    }
  ]
};