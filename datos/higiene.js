const categoriaHigiene = {
  id: "higiene",
  nombre: "Higiene y Cuidado Personal",
  descripcion: "Jabones, champús y productos diarios evaluados por biodegradabilidad, ingredientes seguros y empaques responsables.",
  productos: [
    {
      nombre: "Jabón Corporal",
      imagen: "img/jabon.jpg",
      notaGeneral: "Evaluado por biodegradabilidad de fórmulas, envoltura de papel/cartón sin plástico y calidad comprobada por PROFECO.",
      fuenteRespaldo: "PROFECO • SEMARNAT",
      top3: [
        {
          puesto: 1,
          marca: "Jabón Zote / Tepeyac (Fábrica La Corona)",
          imagen: "img/jabon.jpg",
          tags: ["sin-plastico", "organico"],
          impactoAmbiental: "Elaborado a base de aceites naturales saponificados 100 % biodegradables, libre de microplásticos y envoltura de celofán/papel mínima sin botellas plásticas.",
          tratoTrabajadores: "Fábrica de Jabón La Corona es reconocida en México por sus prestaciones superiores a la ley, reparto de utilidades y estabilidad laboral.",
          dondeConseguir: "Tiendas de abarrotes, Pitico y supermercados en Oaxaca.",
          fuentes: [
            "PROFECO – Revista del Consumidor: Estudio de Calidad de Jabones",
            "Fábrica de Jabón La Corona – Informe de Sustentabilidad"
          ]
        },
        {
          puesto: 2,
          marca: "Grisi (Jabones Naturales en Caja de Cartón)",
          imagen: "img/jabon.jpg",
          tags: ["sin-plastico", "organico"],
          impactoAmbiental: "Fórmulas biodegradables con extractos naturales en empaque de cartón 100 % reciclable, evitando envases plásticos de geles de ducha.",
          tratoTrabajadores: "Empresa mexicana establecida con estándares formales de seguridad laboral y certificación de buenas prácticas de manufactura.",
          dondeConseguir: "Farmacias, Pitico y supermercados en Oaxaca.",
          fuentes: [
            "PROFECO – Estudio de Calidad de Jabones de Tocador"
          ]
        },
        {
          puesto: 3,
          marca: "Palmolive Naturals (Barra en Empaque de Papel)",
          imagen: "img/jabon.jpg",
          tags: ["sin-plastico"],
          impactoAmbiental: "Ingredientes limpiadores de origen natural 98 % biodegradables y envoltura de papel reciclable.",
          tratoTrabajadores: "Certificaciones internacionales de derechos laborales y programas de ahorro de agua en sus plantas mexicanas.",
          dondeConseguir: "Tiendas de colonia y supermercados en Oaxaca.",
          fuentes: [
            "PROFECO – Estudio de Jabones de Tocador",
            "Colgate-Palmolive – Reporte de Sustentabilidad"
          ]
        }
      ]
    },
    {
      nombre: "Champú",
      imagen: "img/champu.jpg",
      notaGeneral: "Evaluado por ausencia de parabenos contaminantes, envases con plástico reciclado y rendimiento.",
      fuenteRespaldo: "PROFECO • Cruelty Free International",
      top3: [
        {
          puesto: 1,
          marca: "Garnier Fructis (Botella 100 % Plástico Reciclado)",
          imagen: "img/champu.jpg",
          tags: ["sin-plastico", "organico"],
          impactoAmbiental: "Fórmulas veganas hasta 98 % biodegradables, certificación Leaping Bunny libre de crueldad animal y botellas fabricadas al 100 % con plástico reciclado.",
          tratoTrabajadores: "Estándares auditados de comercio justo en la obtención de ingredientes vegetales y seguridad laboral.",
          dondeConseguir: "Supermercados (Chedraui, Soriana, Walmart) y farmacias en Oaxaca.",
          fuentes: [
            "Cruelty Free International – Certificación Leaping Bunny",
            "PROFECO – Estudio de Calidad de Champús"
          ]
        },
        {
          puesto: 2,
          marca: "Caprice Naturals (Botella Reciclada)",
          imagen: "img/champu.jpg",
          tags: ["sin-plastico"],
          impactoAmbiental: "Fabricado en México utilizando botellas con resina reciclada post-consumo y fórmulas con extractos naturales.",
          tratoTrabajadores: "Plantas mexicanas con certificación de Industria Limpia y condiciones laborales formales.",
          dondeConseguir: "Tiendas de abarrotes, Pitico y supermercados en Oaxaca.",
          fuentes: [
            "PROFECO – Estudio de Calidad de Champús",
            "PROFEPA – Industria Limpia"
          ]
        },
        {
          puesto: 3,
          marca: "Herbal Essences bio:renew (Certificación PETA)",
          imagen: "img/champu.jpg",
          tags: ["organico"],
          impactoAmbiental: "Ingredientes botánicos avalados por el Real Jardín Botánico de Kew, libre de parabenos y certificado libre de pruebas en animales.",
          tratoTrabajadores: "Auditorías globales de derechos humanos en su cadena de suministro.",
          dondeConseguir: "Supermercados y farmacias en Oaxaca.",
          fuentes: [
            "PETA – Certificación Cruelty-Free",
            "PROFECO – Estudio de Champús"
          ]
        }
      ]
    },
    {
      nombre: "Pasta Dental",
      imagen: "img/pasta.jpg",
      notaGeneral: "Evaluada por tubos reciclables (HDPE #2), seguridad clínica y cumplimiento de normas sanitarias.",
      fuenteRespaldo: "PROFECO • NOM-141",
      top3: [
        {
          puesto: 1,
          marca: "Colgate (Tubo 100 % Reciclable HDPE #2)",
          imagen: "img/pasta.jpg",
          tags: ["sin-plastico"],
          impactoAmbiental: "Pionera en sustituir los tubos laminados con aluminio (imposibles de reciclar) por tubos de polietileno de alta densidad (#2) 100 % reciclables.",
          tratoTrabajadores: "Plantas en México con certificaciones internacionales de seguridad ocupacional y equidad laboral.",
          dondeConseguir: "Tiendas de abarrotes, farmacias y supermercados en Oaxaca.",
          fuentes: [
            "PROFECO – Estudio de Calidad de Pastas Dentales",
            "Colgate-Palmolive – Innovación en tubos reciclables"
          ]
        },
        {
          puesto: 2,
          marca: "Crest (Línea Completa / Protección)",
          imagen: "img/pasta.jpg",
          tags: ["sin-plastico"],
          impactoAmbiental: "Transición a tubos reciclables y manufactura en plantas con cero residuos enviados a rellenos sanitarios.",
          tratoTrabajadores: "Estándares formales de bienestar laboral y prestaciones de ley en México.",
          dondeConseguir: "Supermercados y farmacias en Oaxaca.",
          fuentes: [
            "PROFECO – Estudio de Pastas Dentales"
          ]
        },
        {
          puesto: 3,
          marca: "Sensodyne (Empaque de Cartón Reciclado)",
          imagen: "img/pasta.jpg",
          tags: ["sin-plastico"],
          impactoAmbiental: "Cajas exteriores fabricadas con cartón reciclado y certificación forestal responsable, con alta eficacia clínica comprobada.",
          tratoTrabajadores: "Políticas globales auditadas de salud, seguridad y derechos laborales.",
          dondeConseguir: "Farmacias y supermercados en Oaxaca.",
          fuentes: [
            "PROFECO – Estudio de Calidad de Pastas Dentales"
          ]
        }
      ]
    }
  ]
};