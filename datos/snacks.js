const categoriaSnacks = {
  id: "snacks",
  nombre: "Snacks, Bebidas y Comida Rápida",
  descripcion: "Café, botanas y bebidas evaluados según etiquetado nutricional NOM-051, comercio justo y materiales de empaque.",
  productos: [
    {
      nombre: "Café",
      imagen: "img/cafe.jpg",
      notaGeneral: "Oaxaca es referente nacional en cafeticultura de sombra; se priorizan cooperativas establecidas y marcas tostadoras oaxaqueñas.",
      fuenteRespaldo: "PROFECO • INMECAFE • Certificación Comercio Justo",
      top3: [
        {
          puesto: 1,
          marca: "Cooperativa Michiza (Café Orgánico de Oaxaca)",
          imagen: "img/cafe.jpg",
          tags: ["local", "organico"],
          impactoAmbiental: "Cooperativa oaxaqueña establecida con certificación orgánica internacional y cultivo bajo sombra que preserva el bosque mesófilo de montaña en la Sierra de Oaxaca.",
          tratoTrabajadores: "Organización integrada por familias indígenas cafetaleras de Oaxaca bajo esquemas auditados de Comercio Justo (Fairtrade) sin intermediarios.",
          dondeConseguir: "Puntos de venta de la cooperativa en Oaxaca de Juárez y tiendas especializadas.",
          fuentes: [
            "Fairtrade International – Registro de Cooperativa Michiza Oaxaca",
            "PROFECO – Estudio de Calidad de Café Tostado y Molido"
          ]
        },
        {
          puesto: 2,
          marca: "Café Blasón (Planta Tostadora Oaxaca)",
          imagen: "img/cafe.jpg",
          tags: ["local"],
          impactoAmbiental: "Marca orgullosamente oaxaqueña con planta tostadora en Oaxaca de Juárez que fomenta el cultivo de sombra en regiones cafetaleras del estado y cumple estándares de calidad PROFECO.",
          tratoTrabajadores: "Genera empleos formales directos en Oaxaca y mantiene programas de apoyo técnico con productores cafetaleros locales.",
          dondeConseguir: "Supermercados (Chedraui, Soriana, Walmart), cafeterías Blasón y tiendas en Oaxaca.",
          fuentes: [
            "PROFECO – Revista del Consumidor: Estudio de Calidad de Café",
            "Café Blasón – Programa de Sustentabilidad y Origen Oaxaca"
          ]
        },
        {
          puesto: 3,
          marca: "Café Punta del Cielo (Línea Orgánica)",
          imagen: "img/cafe.jpg",
          tags: ["organico", "sin-plastico"],
          impactoAmbiental: "Utiliza latas metálicas herméticas reutilizables y 100 % reciclables, además de ofrecer variedades orgánicas certificadas de altura.",
          tratoTrabajadores: "Compra directa a productores mexicanos con estándares formales de calidad y trazabilidad.",
          dondeConseguir: "Supermercados y tiendas de autoservicio en Oaxaca.",
          fuentes: [
            "PROFECO – Estudio de Calidad de Café"
          ]
        }
      ]
    },
    {
      nombre: "Botanas",
      imagen: "img/botanas.jpg",
      notaGeneral: "Evaluadas por reducción de sellos de advertencia NOM-051, ingredientes naturales y trazabilidad.",
      fuenteRespaldo: "PROFECO • NOM-051",
      top3: [
        {
          puesto: 1,
          marca: "Susalia (Totopos y Churritos Horneados)",
          imagen: "img/botanas.jpg",
          tags: ["organico"],
          impactoAmbiental: "Elaborados con maíz nixtamalizado no transgénico y nopal deshidratado, horneados sin grasas trans y libres de sellos de exceso de calorías o grasas saturadas.",
          tratoTrabajadores: "Empresa mexicana establecida con estándares formales de seguridad laboral y abastecimiento nacional.",
          dondeConseguir: "Supermercados (Chedraui, Soriana, Walmart) y tiendas naturistas en Oaxaca.",
          fuentes: [
            "NOM-051 – Etiquetado frontal de alimentos",
            "PROFECO – Guía de botanas horneadas"
          ]
        },
        {
          puesto: 2,
          marca: "Sabritas (Línea Horneadas / Sin Sal Añadida)",
          imagen: "img/botanas.jpg",
          tags: [],
          impactoAmbiental: "Cuenta con programas auditados de agricultura sustentable de papa en México, reducción de consumo de agua en plantas y metas de empaques reciclables.",
          tratoTrabajadores: "Operación formal regulada con contratos colectivos, seguridad industrial y programas de apoyo al campo mexicano.",
          dondeConseguir: "Tiendas de abarrotes, Oxxo, Pitico y supermercados en Oaxaca.",
          fuentes: [
            "PepsiCo México – Informe de Sustentabilidad Agrícola",
            "NOM-051 – Etiquetado nutricional"
          ]
        },
        {
          puesto: 3,
          marca: "Cacahuates Mafer (Naturales / Sin Aceite Añadido)",
          imagen: "img/botanas.jpg",
          tags: [],
          impactoAmbiental: "Fuente de proteína vegetal con menor huella hídrica que botanas de origen animal y proceso mínimo de transformación.",
          tratoTrabajadores: "Estándares corporativos auditados en toda su cadena de suministro nacional.",
          dondeConseguir: "Tiendas de conveniencia y supermercados en Oaxaca.",
          fuentes: [
            "PROFECO – Estudio de Calidad de Cacahuates y Botanas"
          ]
        }
      ]
    },
    {
      nombre: "Bebidas",
      imagen: "img/bebidas.jpg",
      notaGeneral: "Priorizamos envases retornables o de aluminio 100 % reciclables y bebidas sin exceso de azúcares.",
      fuenteRespaldo: "PROFECO • ECOCE",
      top3: [
        {
          puesto: 1,
          marca: "Agua Mineral Tehuacán Brillante / Peñafiel en Vidrio Retornable",
          imagen: "img/bebidas.jpg",
          tags: ["sin-plastico"],
          impactoAmbiental: "Las botellas de vidrio retornable pueden reutilizarse decenas de veces antes de fundirse para reciclaje, evitando por completo residuos plásticos desechables.",
          tratoTrabajadores: "Plantas embotelladoras mexicanas con contratos laborales formales y estándares auditados de seguridad.",
          dondeConseguir: "Tiendas de abarrotes, restaurantes y supermercados en Oaxaca.",
          fuentes: [
            "ECOCE – Informe de reciclaje y retornabilidad en México",
            "PROFECO – Estudio de Aguas Minerales"
          ]
        },
        {
          puesto: 2,
          marca: "Ciel (Botella 100 % de plástico reciclado rPET)",
          imagen: "img/bebidas.jpg",
          tags: ["sin-plastico"],
          impactoAmbiental: "Fabricada al 100 % con resina reciclada botella-a-botella, reduciendo la extracción de petróleo virgen y fomentando el acopio en plantas mexicanas como PetStar.",
          tratoTrabajadores: "Cuenta con cadenas formales de acopio auditadas contra trabajo infantil y con prestaciones de ley.",
          dondeConseguir: "Cualquier tienda, Oxxo y supermercado en Oaxaca.",
          fuentes: [
            "PetStar / ECOCE – Informe de economía circular rPET",
            "PROFECO – Estudio de Calidad de Agua Embotellada"
          ]
        },
        {
          puesto: 3,
          marca: "Jugos del Valle (Envase Tetra Pak con sello FSC)",
          imagen: "img/bebidas.jpg",
          tags: ["sin-plastico"],
          impactoAmbiental: "Envases fabricados con cartón certificado FSC proveniente de bosques sustentables y programas activos de reciclaje post-consumo.",
          tratoTrabajadores: "Compra directa a productores frutícolas mexicanos con programas de desarrollo agrícola.",
          dondeConseguir: "Tiendas de barrio, Pitico y supermercados en Oaxaca.",
          fuentes: [
            "FSC México – Certificación de envases",
            "PROFECO – Estudio de Calidad de Jugos y Néctares"
          ]
        }
      ]
    }
  ]
};