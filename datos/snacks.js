const categoriaSnacks = {
  id: "snacks",
  nombre: "Snacks, Bebidas y Comida Rápida",
  descripcion: "Café, botanas y bebidas evaluados según etiquetado nutricional NOM-051, comercio justo y materiales de empaque.",
  productos: [
    {
      nombre: "Café",
      imagen: "img/cafe.jpg",
      notaGeneral: "Oaxaca es referente nacional en cafeticultura de sombra; se priorizan cooperativas campesinas y marcas tostadoras 100 % oaxaqueñas.",
      fuenteRespaldo: "PROFECO • Certificación Comercio Justo • Origen Oaxaca",
      top3: [
        {
          puesto: 1,
          marca: "Cooperativa Michiza",
          imagen: "img/cafe-michiza.jpg",
          tags: ["local", "organico"],
          impactoAmbiental: "Cooperativa 100 % oaxaqueña con certificación orgánica internacional y cultivo bajo sombra que preserva el bosque mesófilo de montaña en distintas regiones de Oaxaca.",
          tratoTrabajadores: "Organización integrada por familias indígenas cafetaleras de Oaxaca bajo esquemas auditados de Comercio Justo (Fairtrade) sin intermediarios.",
          dondeConseguir: "Expendio de la cooperativa en Oaxaca de Juárez (Col. Reforma / Centro), mercados orgánicos locales (El Pochote) y tiendas naturistas.",
          fuentes: [
            "Fairtrade International – Registro de Cooperativa Michiza Oaxaca",
            "PROFECO – Estudio de Calidad de Café Tostado y Molido"
          ]
        },
        {
          puesto: 2,
          marca: "Café Blasón",
          imagen: "img/cafe-blason.jpg",
          tags: ["local"],
          impactoAmbiental: "Marca fundada y tostada en Oaxaca de Juárez que fomenta el cultivo de sombra en regiones cafetaleras del estado y cumple con los estándares de calidad de PROFECO.",
          tratoTrabajadores: "Genera empleos formales directos en su planta tostadora y cafeterías en Oaxaca, además de programas de apoyo técnico con cafeticultores locales.",
          dondeConseguir: "Cafeterías Blasón en Oaxaca, Chedraui, Soriana, Walmart, Bodega Aurrera y en línea (Amazon México y Mercado Libre).",
          fuentes: [
            "PROFECO – Revista del Consumidor: Estudio de Calidad de Café",
            "Café Blasón – Origen y Tostado en Oaxaca"
          ]
        },
        {
          puesto: 3,
          marca: "Café Oro de Oaxaca",
          imagen: "img/cafe-orodeoaxaca.jpg",
          tags: ["local", "organico"],
          impactoAmbiental: "Café de altura 100 % oaxaqueño cultivado bajo sombra en la región de Pluma Hidalgo y Sierra Sur, tostado y molido directamente en Oaxaca de Juárez con empaque mínimo.",
          tratoTrabajadores: "Empresa familiar oaxaqueña establecida que compra grano directamente a productores de la región y genera empleo local en la capital.",
          dondeConseguir: "Expendios oficiales Café Oro de Oaxaca (Centro Histórico y sucursales), Mercado Benito Juárez y tiendas de productos oaxaqueños.",
          fuentes: [
            "PROFECO – Estudio de Calidad de Café Tostado y Molido",
            "Denominación de Origen Café Pluma Hidalgo Oaxaca"
          ]
        }
      ]
    },
    {
      nombre: "Cacahuates y Semillas",
      imagen: "img/semillas.jpg",
      notaGeneral: "Evaluados en cacahuates naturales, almendras y semillas como alternativa de proteína vegetal sin sellos de exceso de sodio o azúcares añadidos (NOM-051), priorizando venta a granel.",
      fuenteRespaldo: "PROFECO • NOM-051 • SEMARNAT",
      top3: [
        {
          puesto: 1,
          marca: "El Sazón",
          imagen: "img/semillas-elsazon.jpg",
          tags: ["local", "sin-plastico", "organico"],
          impactoAmbiental: "Empresa oaxaqueña de venta a granel que permite comprar cacahuates, pepitas y semillas llevando recipiente propio, eliminando empaques plásticos metalizados de un solo uso y reduciendo la huella de transporte.",
          tratoTrabajadores: "Comercio establecido en Oaxaca que genera empleo local directo y fortalece la cadena de suministro con productores y tostadores regionales.",
          dondeConseguir: "Sucursales de El Sazón en Oaxaca de Juárez (zona Central de Abasto, Centro y expendios locales).",
          fuentes: [
            "SEMARNAT – Guía de reducción de plásticos de un solo uso mediante compra a granel",
            "PROFECO – Estudio de Calidad de Cacahuates y Botanas"
          ]
        },
        {
          puesto: 2,
          marca: "Cacahuates Mafer",
          imagen: "img/semillas-mafer.jpg",
          tags: [],
          impactoAmbiental: "Fuente de proteína vegetal con menor huella hídrica que botanas de origen animal y proceso mínimo de transformación en sus variantes naturales tostadas.",
          tratoTrabajadores: "Estándares corporativos auditados de seguridad ocupacional y abastecimiento responsable en México.",
          dondeConseguir: "Oxxo, Pitico, tiendas de abarrotes, Bodega Aurrera, Chedraui, Soriana y Walmart en Oaxaca.",
          fuentes: [
            "PROFECO – Estudio de Calidad de Cacahuates y Botanas",
            "NOM-051-SCFI/SSA1 – Etiquetado frontal nutricional"
          ]
        },
        {
          puesto: 3,
          marca: "Granvita",
          imagen: "img/semillas-granvita.jpg",
          tags: ["organico"],
          impactoAmbiental: "Empresa mexicana independiente que ofrece mezclas de almendras, nueces y semillas sin azúcares añadidos ni grasas trans (NOM-051), con ingredientes íntegros de origen vegetal.",
          tratoTrabajadores: "Empresa mexicana establecida en Jalisco con certificación de buenas prácticas laborales y alianzas directas con proveedores agrícolas nacionales.",
          dondeConseguir: "Walmart, Sam's Club, Chedraui, Soriana, tiendas naturistas en Oaxaca y en línea (Amazon México y Mercado Libre).",
          fuentes: [
            "PROFECO – Guía nutricional de frutos secos y semillas",
            "NOM-051-SCFI/SSA1 – Etiquetado frontal de alimentos"
          ]
        }
      ]
    },
    {
      nombre: "Agua Embotellada",
      imagen: "img/agua.jpg",
      notaGeneral: "Evaluada en botellas individuales de agua purificada natural, priorizando envases fabricados con plástico 100 % reciclado (rPET), aligeramiento de material y cumplimiento sanitario PROFECO.",
      fuenteRespaldo: "PROFECO • ECOCE",
      top3: [
        {
          puesto: 1,
          marca: "Ciel",
          imagen: "img/agua-ciel.jpg",
          tags: ["sin-plastico"],
          impactoAmbiental: "Botella individual fabricada al 100 % con resina reciclada botella-a-botella, evitando el uso de petróleo virgen e impulsando el acopio en plantas mexicanas como PetStar.",
          tratoTrabajadores: "Cadenas formales de acopio auditadas contra trabajo infantil y plantas embotelladoras en México con prestaciones de ley.",
          dondeConseguir: "Tiendas de abarrotes, Oxxo, Pitico, Bodega Aurrera, Chedraui y Soriana en Oaxaca.",
          fuentes: [
            "PetStar / ECOCE – Informe de economía circular rPET",
            "PROFECO – Estudio de Calidad de Agua Embotellada"
          ]
        },
        {
          puesto: 2,
          marca: "Bonafont",
          imagen: "img/agua-bonafont.jpg",
          tags: ["sin-plastico"],
          impactoAmbiental: "Línea de botellas fabricadas 100 % a partir de otras botellas recicladas y programas activos de recolección y reciclaje en México.",
          tratoTrabajadores: "Operación en México con estándares formales de seguridad ocupacional, equidad laboral y auditorías en cadena de suministro.",
          dondeConseguir: "Oxxo, tiendas de abarrotes, Walmart, Bodega Aurrera, Chedraui y Soriana en Oaxaca.",
          fuentes: [
            "ECOCE – Informe anual de acopio y reciclaje de PET",
            "PROFECO – Estudio de Calidad de Agua Embotellada"
          ]
        },
        {
          puesto: 3,
          marca: "Epura",
          imagen: "img/agua-epura.jpg",
          tags: [],
          impactoAmbiental: "Envase individual aligerado con menor gramaje de plástico PET por botella y cumplimiento estricto de parámetros fisicoquímicos y microbiológicos en PROFECO.",
          tratoTrabajadores: "Plantas embotelladoras con contratos colectivos formales, seguridad industrial y estándares laborales auditados.",
          dondeConseguir: "Oxxo, tiendas de abarrotes, Walmart, Bodega Aurrera, Chedraui y Soriana en Oaxaca.",
          fuentes: [
            "PROFECO – Estudio de Calidad de Agua Embotellada",
            "ECOCE – Acopio de envases PET en México"
          ]
        }
      ]
    },
    {
      nombre: "Jugos y Néctares",
      imagen: "img/jugos.jpg",
      notaGeneral: "Evaluados por contenido real de fruta (PROFECO), envases de cartón reciclable o aluminio y comercio justo con productores agrícolas.",
      fuenteRespaldo: "PROFECO • NOM-051 • FSC",
      top3: [
        {
          puesto: 1,
          marca: "Boing! (Cooperativa Pascual)",
          imagen: "img/jugos-boing.jpg",
          tags: ["local", "sin-plastico"],
          impactoAmbiental: "Elaborado con pulpa de fruta natural mexicana en envase de cartón Tetra Pak reciclable y programas de reducción de huella hídrica en sus plantas.",
          tratoTrabajadores: "Cooperativa 100 % mexicana propiedad de sus trabajadores, referente histórico de democracia laboral, reparto equitativo y compra directa a fruticultores nacionales.",
          dondeConseguir: "Tiendas de abarrotes, Pitico, Bodega Aurrera, Chedraui, Soriana y cafeterías escolares en Oaxaca.",
          fuentes: [
            "Sociedad Cooperativa Trabajadores de Pascual – Informe Social",
            "PROFECO – Estudio de Calidad de Jugos y Néctares"
          ]
        },
        {
          puesto: 2,
          marca: "Jugos del Valle",
          imagen: "img/jugos-delvalle.jpg",
          tags: ["sin-plastico"],
          impactoAmbiental: "Envases fabricados con cartón certificado FSC proveniente de bosques sustentables y programas activos de reciclaje post-consumo.",
          tratoTrabajadores: "Compra directa a productores frutícolas mexicanos con programas de desarrollo agrícola sostenible.",
          dondeConseguir: "Tiendas de barrio, Oxxo, Pitico, Walmart, Chedraui y Soriana en Oaxaca.",
          fuentes: [
            "FSC México – Certificación de envases de cartón",
            "PROFECO – Estudio de Calidad de Jugos y Néctares"
          ]
        },
        {
          puesto: 3,
          marca: "Jumex",
          imagen: "img/jugos-jumex.jpg",
          tags: ["sin-plastico"],
          impactoAmbiental: "Empresa mexicana que utiliza latas de aluminio 100 % reciclables de forma infinita, evitando botellas plásticas desechables.",
          tratoTrabajadores: "Empresa mexicana establecida con estándares formales de seguridad ocupacional y apoyo a productores agrícolas locales.",
          dondeConseguir: "Tiendas de abarrotes, Oxxo, Bodega Aurrera, Chedraui, Soriana y en línea (Mercado Libre y Amazon México).",
          fuentes: [
            "PROFECO – Estudio de Calidad de Jugos y Néctares",
            "ECOCE – Tasa de reciclaje de aluminio en México"
          ]
        }
      ]
    },
    {
      nombre: "Yogur Bebible",
      imagen: "img/yogur.jpg",
      notaGeneral: "Evaluado en yogur bebible natural y reducido en azúcar según aporte real de proteína láctea (PROFECO), sellos NOM-051 y envases reciclables.",
      fuenteRespaldo: "PROFECO • NOM-051",
      top3: [
        {
          puesto: 1,
          marca: "Alpura",
          imagen: "img/yogur-alpura.jpg",
          tags: [],
          impactoAmbiental: "Elaborado con leche 100 % mexicana en envases reciclables HDPE #2 y plantas con programas auditados de tratamiento y reutilización de agua.",
          tratoTrabajadores: "Cooperativa de ganaderos mexicanos con condiciones laborales formales y estándares auditados de bienestar animal y seguridad.",
          dondeConseguir: "Tiendas de abarrotes, Oxxo, Pitico, Bodega Aurrera, Chedraui, Soriana y Walmart en Oaxaca.",
          fuentes: [
            "PROFECO – Revista del Consumidor: Estudio de Calidad de Yogur Bebible",
            "NOM-051-SCFI/SSA1 – Etiquetado frontal nutricional"
          ]
        },
        {
          puesto: 2,
          marca: "Lala",
          imagen: "img/yogur-lala.jpg",
          tags: [],
          impactoAmbiental: "Cumple con el contenido de proteína láctea y bacterias benéficas sin exceso de azúcares añadidos (NOM-051), en envase plástico reciclable.",
          tratoTrabajadores: "Operación formal regulada en México con prestaciones de ley y programas de capacitación a productores lecheros.",
          dondeConseguir: "Tiendas de barrio, Oxxo, Bodega Aurrera, Chedraui, Soriana y Walmart en Oaxaca.",
          fuentes: [
            "PROFECO – Estudio de Calidad de Yogur Bebible",
            "NOM-051-SCFI/SSA1 – Etiquetado frontal nutricional"
          ]
        },
        {
          puesto: 3,
          marca: "Yoplait",
          imagen: "img/yogur-yoplait.jpg",
          tags: [],
          impactoAmbiental: "Opciones con menor contenido de azúcares añadidos, abastecimiento nacional de leche y plantas con certificación de gestión ambiental.",
          tratoTrabajadores: "Estándares formales de seguridad laboral y desarrollo de proveedores ganaderos en México.",
          dondeConseguir: "Walmart, Chedraui, Soriana, Bodega Aurrera y Oxxo en Oaxaca.",
          fuentes: [
            "PROFECO – Estudio de Calidad de Yogur Bebible",
            "NOM-051-SCFI/SSA1 – Etiquetado nutricional"
          ]
        }
      ]
    },
    {
      nombre: "Leches Saborizadas",
      imagen: "img/leches.jpg",
      notaGeneral: "Evaluadas por contenido real de leche pura de vaca sin grasa vegetal (PROFECO), menor cantidad de azúcares añadidos y envases de cartón reciclable.",
      fuenteRespaldo: "PROFECO • NOM-051",
      top3: [
        {
          puesto: 1,
          marca: "Santa Clara",
          imagen: "img/leches-santaclara.jpg",
          tags: ["sin-plastico"],
          impactoAmbiental: "Elaborada con leche 100 % pura de vaca sin grasas vegetales sustitutas, con menor aporte de azúcares en su categoría según PROFECO y envase de cartón reciclable.",
          tratoTrabajadores: "Estándares formales de bienestar laboral, seguridad industrial y programas de sustentabilidad ganadera en México.",
          dondeConseguir: "Tiendas de abarrotes, Oxxo, Walmart, Chedraui, Soriana y Sam's Club en Oaxaca.",
          fuentes: [
            "PROFECO – Revista del Consumidor: Estudio de Calidad de Leches Saborizadas",
            "NOM-051-SCFI/SSA1 – Etiquetado frontal nutricional"
          ]
        },
        {
          puesto: 2,
          marca: "Alpura",
          imagen: "img/leches-alpura.jpg",
          tags: ["sin-plastico"],
          impactoAmbiental: "Verificada por PROFECO por contener 100 % leche de vaca con proteína y calcio reales, envasada en cartón reciclable certificado.",
          tratoTrabajadores: "Cooperativa ganadera 100 % mexicana con condiciones laborales formales y apoyo directo a productores nacionales.",
          dondeConseguir: "Tiendas de colonia, Pitico, Bodega Aurrera, Chedraui, Soriana y Walmart en Oaxaca.",
          fuentes: [
            "PROFECO – Estudio de Calidad de Leches Saborizadas",
            "NOM-051-SCFI/SSA1 – Etiquetado nutricional"
          ]
        },
        {
          puesto: 3,
          marca: "Lala(Yomi)",
          imagen: "img/leches-lala.jpg",
          tags: ["sin-plastico"],
          impactoAmbiental: "Cumple con los parámetros sanitarios y de aporte proteico de leche entera en PROFECO, con envase de cartón Tetra Pak reciclable.",
          tratoTrabajadores: "Empresa mexicana con contratos formales, seguridad ocupacional y programas de eficiencia hídrica en sus plantas.",
          dondeConseguir: "Tiendas de barrio, Oxxo, Bodega Aurrera, Chedraui, Soriana y Walmart en Oaxaca.",
          fuentes: [
            "PROFECO – Estudio de Calidad de Leches Saborizadas",
            "NOM-051-SCFI/SSA1 – Etiquetado nutricional"
          ]
        }
    ]
}
  ]
}