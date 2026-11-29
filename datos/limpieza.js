const categoriaLimpieza = {
  id: "limpieza",
  nombre: "Limpieza del Hogar",
  descripcion: "Detergentes, jabón para trastes y limpiadores evaluados por biodegradabilidad, ausencia de fosfatos y protección al agua.",
  productos: [
    {
      nombre: "Detergente Ropa",
      imagen: "img/detergente.jpg",
      notaGeneral: "Evaluado según los estudios de biodegradabilidad de PROFECO y ausencia de fosfatos que contaminan ríos.",
      fuenteRespaldo: "PROFECO (Estudio de Detergentes) • NMX-K-626",
      top3: [
        {
          puesto: 1,
          marca: "Blanca Nieves / Foca (Fábrica La Corona)",
          imagen: "img/detergente.jpg",
          tags: ["organico"],
          impactoAmbiental: "Calificados por PROFECO entre los detergentes más biodegradables y económicos de México; libres de fosfatos que eutrofizan ríos y lagunas.",
          tratoTrabajadores: "Fábrica de Jabón La Corona es referente nacional en estabilidad laboral, reparto de utilidades y salarios dignos.",
          dondeConseguir: "Tiendas de abarrotes, Pitico y supermercados en Oaxaca.",
          fuentes: [
            "PROFECO – Revista del Consumidor: Estudio de Calidad de Detergentes",
            "NMX-K-626 – Biodegradabilidad de detergentes"
          ]
        },
        {
          puesto: 2,
          marca: "Roma (Detergente Biodegradable)",
          imagen: "img/detergente.jpg",
          tags: ["organico"],
          impactoAmbiental: "Fórmula multiusos 100 % biodegradable libre de fosfatos que evita tener múltiples envases químicos distintos en casa.",
          tratoTrabajadores: "Producido en México bajo condiciones laborales formales y estándares de seguridad industrial.",
          dondeConseguir: "Cualquier tienda de barrio, Pitico y supermercados en Oaxaca.",
          fuentes: [
            "PROFECO – Estudio de Calidad de Detergentes en Polvo"
          ]
        },
        {
          puesto: 3,
          marca: "Persil (Fórmula Biodegradable)",
          imagen: "img/detergente.jpg",
          tags: ["organico", "sin-plastico"],
          impactoAmbiental: "Agentes activos biodegradables eficaces en agua fría (ahorrando energía) y envases con hasta 50 % de plástico reciclado.",
          tratoTrabajadores: "Auditorías internacionales de derechos laborales y seguridad en planta.",
          dondeConseguir: "Supermercados en Oaxaca.",
          fuentes: [
            "Henkel México – Reporte de Sustentabilidad",
            "PROFECO – Estudio de Detergentes"
          ]
        }
      ]
    },
    {
      nombre: "Jabón para Trastes",
      imagen: "img/trastes.jpg",
      notaGeneral: "Evaluado por rendimiento por mililitro, biodegradabilidad y plástico reciclado en sus botellas.",
      fuenteRespaldo: "PROFECO (Estudio de Lavatrastes)",
      top3: [
        {
          puesto: 1,
          marca: "Salvo (Líquido Concentrado)",
          imagen: "img/trastes.jpg",
          tags: ["organico", "sin-plastico"],
          impactoAmbiental: "Alto rendimiento comprobado por PROFECO (requiere menor cantidad por lavado), agentes limpiadores biodegradables y botellas fabricadas con plástico reciclado.",
          tratoTrabajadores: "Manufactura auditada bajo normas oficiales mexicanas de seguridad e higiene laboral.",
          dondeConseguir: "Tiendas de abarrotes, Pitico y supermercados en Oaxaca.",
          fuentes: [
            "PROFECO – Revista del Consumidor: Estudio de Lavatrastes"
          ]
        },
        {
          puesto: 2,
          marca: "Axion (Fórmula Biodegradable)",
          imagen: "img/trastes.jpg",
          tags: ["organico", "sin-plastico"],
          impactoAmbiental: "Tensioactivos biodegradables certificados y botellas PET 100 % reciclables.",
          tratoTrabajadores: "Estándares formales de seguridad ocupacional y programas ambientales en plantas mexicanas.",
          dondeConseguir: "Tiendas de colonia y supermercados en Oaxaca.",
          fuentes: [
            "PROFECO – Estudio de Calidad de Lavatrastes"
          ]
        },
        {
          puesto: 3,
          marca: "Brillante / Lavatrastes La Corona",
          imagen: "img/trastes.jpg",
          tags: ["organico"],
          impactoAmbiental: "Fórmula libre de fosfatos con alta biodegradabilidad y bajo costo ambiental de producción nacional.",
          tratoTrabajadores: "Respaldado por las prestaciones laborales superiores a la ley de Fábrica de Jabón La Corona.",
          dondeConseguir: "Tiendas de abarrotes y supermercados en Oaxaca.",
          fuentes: [
            "PROFECO – Estudio de Lavatrastes"
          ]
        }
      ]
    },
    {
      nombre: "Limpiadores Multiusos",
      imagen: "img/limpiadores.jpg",
      notaGeneral: "Evaluados por fórmulas libres de cloro corrosivo, envases reciclados y seguridad en espacios cerrados.",
      fuenteRespaldo: "PROFECO • SEMARNAT",
      top3: [
        {
          puesto: 1,
          marca: "Pinol (El Original con Aceite de Pino)",
          imagen: "img/limpiadores.jpg",
          tags: ["organico", "sin-plastico"],
          impactoAmbiental: "Elaborado con aceite de pino natural biodegradable, libre de cloro y envasado en botellas fabricadas al 100 % con plástico reciclado por Industrias AlEn.",
          tratoTrabajadores: "Industrias AlEn opera una de las redes formales de acopio y reciclaje de plástico más grandes de México con programas de inclusión laboral.",
          dondeConseguir: "Tiendas de abarrotes, Pitico, Oxxo y supermercados en Oaxaca.",
          fuentes: [
            "Industrias AlEn – Informe de Sustentabilidad y Reciclaje",
            "PROFECO – Estudio de Limpiadores Multiusos"
          ]
        },
        {
          puesto: 2,
          marca: "Fabuloso (Fórmula Biodegradable)",
          imagen: "img/limpiadores.jpg",
          tags: ["organico", "sin-plastico"],
          impactoAmbiental: "Tensioactivos biodegradables y botellas elaboradas con resina reciclada post-consumo.",
          tratoTrabajadores: "Operación auditada bajo normativas laborales mexicanas e internacionales.",
          dondeConseguir: "Tiendas de colonia y supermercados en Oaxaca.",
          fuentes: [
            "PROFECO – Estudio de Limpiadores Multiusos"
          ]
        },
        {
          puesto: 3,
          marca: "Cloralex (Línea Rendidor / Botella Reciclada)",
          imagen: "img/limpiadores.jpg",
          tags: ["sin-plastico"],
          impactoAmbiental: "Sus botellas utilizan resina reciclada recuperada en México y su fórmula concentrada reduce el volumen de envases transportados.",
          tratoTrabajadores: "Respaldado por los programas de responsabilidad social y acopio formal de Industrias AlEn.",
          dondeConseguir: "Supermercados y tiendas de barrio en Oaxaca.",
          fuentes: [
            "Industrias AlEn – Reporte de Economía Circular"
          ]
        }
      ]
    }
  ]
};