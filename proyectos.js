// Para sumar un proyecto: copiá un bloque { ... } entero, cambiá textos y rutas.
window.PROYECTOS = [
  {
    "id": "gab-001",
    "code": "GAB-001",
    "portada": "assets/gab-001/foto-1.png",
    "video": "assets/gab-001/despiece.mp4",
    "modelo": "assets/gab-001/gab-001.glb",
    "tarjeta": {
      "es": "Gabinete Electrónico GAB‑001",
      "en": "Electronic Enclosure GAB‑001"
    },
    "etiqueta": {
      "es": "CHAPA METÁLICA · CAD",
      "en": "SHEET METAL · CAD"
    },
    "titulo": {
      "es": "Gabinete electrónico de chapa metálica",
      "en": "Sheet metal electronics enclosure"
    },
    "resumen": {
      "es": "Envolvente modular en chapa metálica de 4 piezas principales diseñada para corte láser y plegado CNC estándar. Incluye modelo 3D paramétrico, despiece interactivo y documentación técnica ISO de 5 láminas.",
      "en": "Modular 4-part sheet metal enclosure designed for laser cutting and standard CNC bending. Includes parametric 3D model, interactive exploded view, and 5-sheet ISO technical documentation."
    },
    "ficha": [
      {
        "es": "Acero laminado en frío 1,5 mm",
        "en": "Cold-rolled steel 1.5 mm"
      },
      {
        "es": "Corte láser + Plegado CNC",
        "en": "Laser cut + CNC bend"
      },
      {
        "es": "ISO, primer ángulo",
        "en": "ISO, first angle"
      },
      {
        "es": "PDF (5) · DXF · STEP · 3D",
        "en": "PDF (5) · DXF · STEP · 3D"
      }
    ],
    "piezas": [
      {
        "key": "base",
        "nombre": "GAB-001-03 · Base",
        "color": "#53605A",
        "malla": [
          "bottom"
        ],
        "nota": {
          "es": "GAB-001-03 · Base en U con pestañas de fijación y perforaciones de fijación.",
          "en": "GAB-001-03 · U-bent base with mounting flanges and fixing holes."
        }
      },
      {
        "key": "cover",
        "nombre": "GAB-001-04 · Tapa",
        "color": "#7A8A82",
        "malla": [
          "top"
        ],
        "nota": {
          "es": "GAB-001-04 · Tapa superior con faldones perimetrales y acceso rápido.",
          "en": "GAB-001-04 · Top lid with perimeter return flanges for quick service."
        }
      },
      {
        "key": "sides",
        "nombre": "GAB-001-05 · Laterales (x2)",
        "color": "#20C7BA",
        "malla": [
          "side"
        ],
        "nota": {
          "es": "GAB-001-05 · Paneles laterales simétricos con ranuras de ventilación.",
          "en": "GAB-001-05 · Symmetrical side panels with cooling louver slots."
        }
      },
      {
        "key": "fasteners",
        "nombre": "Tornillos M4×8 (x22)",
        "color": "#9CF552",
        "malla": [
          "screw",
          "gb-"
        ],
        "nota": {
          "es": "22 tornillos ISO 7045 M4×8.",
          "en": "22 ISO 7045 M4×8 screws."
        }
      }
    ],
    "planos": [
      {
        "id": "01",
        "code": "GAB-001-01",
        "es": "Carátula y especificaciones",
        "en": "Cover & specifications",
        "view": "cover",
        "img": "assets/gab-001/plano-01.jpg"
      },
      {
        "id": "02",
        "code": "GAB-001-02",
        "es": "Vista explosionada + BOM",
        "en": "Exploded view + BOM",
        "view": "bom",
        "img": "assets/gab-001/plano-02.jpg"
      },
      {
        "id": "03",
        "code": "GAB-001-03",
        "es": "Base desplegada y plegada",
        "en": "Base flat & folded",
        "view": "base",
        "img": "assets/gab-001/plano-03.jpg"
      },
      {
        "id": "04",
        "code": "GAB-001-04",
        "es": "Tapa superior",
        "en": "Top cover",
        "view": "top",
        "img": "assets/gab-001/plano-04.jpg"
      },
      {
        "id": "05",
        "code": "GAB-001-05",
        "es": "Panel lateral con ranuras",
        "en": "Side panel with vents",
        "view": "side",
        "img": "assets/gab-001/plano-05.jpg"
      }
    ],
    "decisiones": [
      {
        "titulo": {
          "es": "Material y espesor",
          "en": "Material & thickness"
        },
        "texto": {
          "es": "Chapa de 1.5 mm definida para equilibrar rigidez estructural, peso contenido y disponibilidad estándar en cualquier taller de corte láser.",
          "en": "1.5 mm sheet chosen to balance structural rigidity, reasonable weight, and standard availability at any laser-cutting shop."
        }
      },
      {
        "titulo": {
          "es": "Despiece en 4 piezas",
          "en": "4-part bendable layout"
        },
        "texto": {
          "es": "Separar base en U, tapa superior y laterales simétricos simplifica el plegado CNC y evita colisiones de punzón en la plegadora.",
          "en": "Splitting the U-base, top lid, and symmetrical sides simplifies CNC bending and avoids punch collisions on the press brake."
        }
      },
      {
        "titulo": {
          "es": "Fijaciones M4",
          "en": "M4 fasteners"
        },
        "texto": {
          "es": "Tornillería unificada y perforaciones simétricas para acelerar el montaje y facilitar el mantenimiento de la electrónica interna.",
          "en": "Unified hardware and symmetrical holes speed up assembly and make internal electronics maintenance easier."
        }
      },
      {
        "titulo": {
          "es": "Corte láser y planos",
          "en": "Laser cut & drawings"
        },
        "texto": {
          "es": "Pestañas y radios interiores consistentes con herramental estándar, documentación ISO en primer ángulo y DXF desplegados sin líneas duplicadas.",
          "en": "Consistent flanges and bend radii for standard tooling, first-angle ISO drawings, and flat DXFs with no duplicate lines."
        }
      }
    ],
    "descargas": [
      {
        "nombre": {
          "es": "Plano técnico ISO",
          "en": "ISO technical drawing"
        },
        "formato": "PDF",
        "archivo": "assets/gab-001/GAB-001-planos.PDF"
      },
      {
        "nombre": {
          "es": "Desplegados para corte láser",
          "en": "Laser-cut flat patterns"
        },
        "formato": "DXF",
        "archivo": "assets/gab-001/GAB-001-desplegados.zip"
      },
      {
        "nombre": {
          "es": "Ensamble 3D neutro",
          "en": "Neutral 3D assembly"
        },
        "formato": "STEP",
        "archivo": "assets/gab-001/GAB-001_ensamble.STEP"
      }
    ],
    "cta": {
      "es": "¿Necesitás un gabinete, plano o desarrollo CAD similar?",
      "en": "Need a similar enclosure, drawing, or CAD development?"
    },
    "ctaSub": {
      "es": "Escribime referenciando GAB-001 y contame sobre tu pieza.",
      "en": "Message me referencing GAB-001 and tell me about your part."
    }
  }
];
