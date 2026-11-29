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
          marca: "Jabón Rosa Venus / Tepeyac (Fábrica La Corona)",
          imagen: "img/jabon-corona.jpg",
          tags: ["sin-plastico", "organico"],
          impactoAmbiental: "Jabón de tocador elaborado a base de aceites naturales saponificados 100 % biodegradables, libre de microplásticos y con empaque mínimo sin botellas plásticas desechables.",
          tratoTrabajadores: "Fábrica de Jabón La Corona es reconocida en México por sus prestaciones superiores a la ley, reparto de utilidades y estabilidad laboral.",
          dondeConseguir: "Tiendas de abarrotes, Pitico y supermercados en Oaxaca.",
          fuentes: [
            "PROFECO – Revista del Consumidor: Estudio de Calidad de Jabones de Tocador",
            "Fábrica de Jabón La Corona – Informe de Sustentabilidad"
          ]
        },
        {
          puesto: 2,
          marca: "Grisi",
          imagen: "img/jabon-grisi.jpg",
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
          marca: "Palmolive Naturals",
          imagen: "img/jabon-palmolive.jpg",
          tags: ["sin-plastico"],
          impactoAmbiental: "Ingredientes limpiadores de origen natural 98 % biodegradables y envoltura de papel reciclable.",
          tratoTrabajadores: "Certificaciones internacionales de derechos laborales y programas de ahorro de agua en sus plantas mexicanas.",
          dondeConseguir: "Tiendas de colonia y supermercados en Oaxaca.",
          fuentes: [
            "PROFECO – Estudio de Calidad de Jabones de Tocador",
            "Colgate-Palmolive – Reporte de Sustentabilidad"
          ]
        }
      ]
    },
    {
      nombre: "Champú",
      imagen: "img/champu.jpg",
      notaGeneral: "Evaluado en líneas específicas sin parabenos ni microplásticos, con fórmulas biodegradables, certificación libre de crueldad animal y envases con plástico reciclado.",
      fuenteRespaldo: "PROFECO • Cruelty Free International",
      top3: [
        {
          puesto: 1,
          marca: "Garnier Fructis (Línea Hair Food / Aloe Hydra Bomb)",
          imagen: "img/champu-garnier.jpg",
          tags: ["sin-plastico", "organico"],
          impactoAmbiental: "Fórmulas veganas hasta 98 % biodegradables sin siliconas ni parabenos, certificación Leaping Bunny libre de crueldad animal y botellas fabricadas al 100 % con plástico reciclado.",
          tratoTrabajadores: "Estándares auditados de comercio justo en la obtención de ingredientes vegetales y seguridad laboral.",
          dondeConseguir: "Walmart, Bodega Aurrera, Chedraui, Soriana, Farmacias Guadalajara, Farmacias del Ahorro y en línea (Amazon México y Mercado Libre).",
          fuentes: [
            "Cruelty Free International – Certificación Leaping Bunny",
            "PROFECO – Estudio de Calidad de Champús"
          ]
        },
        {
          puesto: 2,
          marca: "Caprice Naturals (Aloe Vera / Manzanilla)",
          imagen: "img/champu-caprice.jpg",
          tags: ["sin-plastico"],
          impactoAmbiental: "Fabricado en México utilizando botellas con resina reciclada post-consumo y fórmulas biodegradables con extractos naturales accesibles.",
          tratoTrabajadores: "Plantas mexicanas con certificación de Industria Limpia y condiciones laborales formales.",
          dondeConseguir: "Tiendas de abarrotes, Pitico, Bodega Aurrera, Chedraui, Soriana, Tiendas Neto y Oxxo en Oaxaca.",
          fuentes: [
            "PROFECO – Estudio de Calidad de Champús",
            "PROFEPA – Industria Limpia"
          ]
        },
        {
          puesto: 3,
          marca: "Herbal Essences (Línea bio:renew Sin Parabenos)",
          imagen: "img/champu-herbal.jpg",
          tags: ["organico"],
          impactoAmbiental: "Ingredientes botánicos avalados por el Real Jardín Botánico de Kew, libre de parabenos y colorantes, con certificación libre de pruebas en animales.",
          tratoTrabajadores: "Auditorías globales de derechos humanos y trazabilidad agrícola en su cadena de suministro.",
          dondeConseguir: "Walmart, Chedraui, Soriana, Sam's Club, Farmacias del Ahorro y en línea (Amazon México y Walmart en línea).",
          fuentes: [
            "PETA – Certificación Cruelty-Free",
            "PROFECO – Estudio de Calidad de Champús"
          ]
        }
      ]
    },
    {
      nombre: "Pasta Dental",
      imagen: "img/pasta.jpg",
      notaGeneral: "Evaluada en fórmulas clínicas tradicionales seguras (sin compuestos abrasivos o irritantes retirados), tubos reciclables (HDPE #2) y cumplimiento de la NOM-141.",
      fuenteRespaldo: "PROFECO • NOM-141",
      top3: [
        {
          puesto: 1,
          marca: "Colgate (Triple Acción / Máxima Protección Anticaries)",
          imagen: "img/pasta-colgate.jpg",
          tags: ["sin-plastico"],
          impactoAmbiental: "Fórmula clásica segura evaluada por PROFECO (libre de los compuestos irritantes de variantes experimentales) y pionera en sustituir tubos laminados con aluminio por tubos HDPE #2 100 % reciclables.",
          tratoTrabajadores: "Plantas en México con certificaciones internacionales de seguridad ocupacional y equidad laboral.",
          dondeConseguir: "Tiendas de abarrotes, Pitico, Oxxo, Farmacias Guadalajara, Bodega Aurrera, Chedraui y Soriana en Oaxaca.",
          fuentes: [
            "PROFECO – Estudio de Calidad de Pastas Dentales",
            "NOM-141-SSA1/SCFI – Etiquetado para productos cosméticos y de higiene"
          ]
        },
        {
          puesto: 2,
          marca: "Crest (Complete / Anticaries con Flúor)",
          imagen: "img/pasta-crest.jpg",
          tags: ["sin-plastico"],
          impactoAmbiental: "Fórmula estándar de limpieza diaria sin abrasivos agresivos para el esmalte, con transición a tubos reciclables y manufactura en plantas con cero residuos a rellenos sanitarios.",
          tratoTrabajadores: "Estándares formales de bienestar laboral y prestaciones de ley auditadas en México.",
          dondeConseguir: "Bodega Aurrera, Walmart, Chedraui, Soriana, Farmacias del Ahorro y en línea (Mercado Libre y Amazon México).",
          fuentes: [
            "PROFECO – Estudio de Calidad de Pastas Dentales",
            "NOM-141-SSA1/SCFI – Seguridad sanitaria"
          ]
        },
        {
          puesto: 3,
          marca: "Sensodyne)",
          imagen: "img/pasta-sensodyne.jpg",
          tags: ["sin-plastico"],
          impactoAmbiental: "Fórmula clínica de baja abrasividad recomendada para sensibilidad dental, con cajas exteriores de cartón reciclado certificado (FSC) y cumplimiento estricto de normas sanitarias.",
          tratoTrabajadores: "Políticas globales auditadas de salud, seguridad ocupacional y derechos laborales en su cadena de producción.",
          dondeConseguir: "Farmacias del Ahorro, Farmacias Guadalajara, Walmart, Chedraui, Soriana y en línea (Amazon México y Mercado Libre).",
          fuentes: [
            "PROFECO – Estudio de Calidad de Pastas Dentales",
            "NOM-141-SSA1/SCFI – Etiquetado y seguridad sanitaria"
          ]
        }
      ]
    }
  ]
};