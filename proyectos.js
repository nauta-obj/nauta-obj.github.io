// PROYECTOS DE LA WEB. La forma fácil de editarlos es abrir editar.html (ver README.md).
// El primero de la lista es el que aparece primero.
window.PROYECTOS = [
  {
    "id": "gab-001",
    "code": "GAB-001",
    "oculto": false,
    "titulo": {
      "es": "Gabinete electrónico de chapa",
      "en": "Sheet metal electronics enclosure"
    },
    "etiqueta": {
      "es": "Chapa metálica",
      "en": "Sheet metal"
    },
    "resumen": {
      "es": "Cuatro piezas de chapa de 1,5 mm que se cortan con láser, se pliegan y se arman con tornillos M4. Con planos, desplegados y modelo 3D listos para el taller.",
      "en": "Four 1.5 mm sheet parts, laser cut, bent and assembled with M4 screws. Drawings, flat patterns and 3D model included, ready for the shop."
    },
    "portada": "assets/gab-001/foto-1.webp",
    "fotos": [
      "assets/gab-001/foto-2.webp"
    ],
    "video": "assets/gab-001/despiece.mp4",
    "videoPortada": "assets/gab-001/despiece.webp",
    "modelo": "assets/gab-001/gab-001.glb",
    "makerworld": "",
    "ficha": [
      {
        "nombre": {
          "es": "Material",
          "en": "Material"
        },
        "valor": {
          "es": "Acero laminado en frío 1,5 mm",
          "en": "Cold-rolled steel 1.5 mm"
        }
      },
      {
        "nombre": {
          "es": "Proceso",
          "en": "Process"
        },
        "valor": {
          "es": "Corte láser y plegado CNC",
          "en": "Laser cutting and CNC bending"
        }
      },
      {
        "nombre": {
          "es": "Norma",
          "en": "Standard"
        },
        "valor": {
          "es": "ISO, primer ángulo",
          "en": "ISO, first angle"
        }
      },
      {
        "nombre": {
          "es": "Entregables",
          "en": "Deliverables"
        },
        "valor": {
          "es": "PDF (5) · DXF · STEP · 3D",
          "en": "PDF (5) · DXF · STEP · 3D"
        }
      }
    ],
    "planos": [
      {
        "titulo": {
          "es": "Vistas generales",
          "en": "General views"
        },
        "img": "assets/gab-001/plano-01.webp"
      },
      {
        "titulo": {
          "es": "Despiece y lista de materiales",
          "en": "Exploded view and parts list"
        },
        "img": "assets/gab-001/plano-02.webp"
      },
      {
        "titulo": {
          "es": "Base desplegada y plegada",
          "en": "Base, flat and folded"
        },
        "img": "assets/gab-001/plano-03.webp"
      },
      {
        "titulo": {
          "es": "Tapa superior",
          "en": "Top cover"
        },
        "img": "assets/gab-001/plano-04.webp"
      },
      {
        "titulo": {
          "es": "Panel lateral con ranuras",
          "en": "Side panel with vents"
        },
        "img": "assets/gab-001/plano-05.webp"
      }
    ],
    "decisiones": [
      {
        "titulo": {
          "es": "Material y espesor",
          "en": "Material and thickness"
        },
        "texto": {
          "es": "Chapa de 1,5 mm: rígida, liviana y fácil de conseguir en cualquier taller de corte láser.",
          "en": "1.5 mm sheet: stiff, light and easy to source at any laser-cutting shop."
        }
      },
      {
        "titulo": {
          "es": "Cuatro piezas",
          "en": "Four parts"
        },
        "texto": {
          "es": "Separar base, tapa y laterales simplifica el plegado y evita choques con el punzón.",
          "en": "Splitting base, lid and sides simplifies bending and avoids punch collisions."
        }
      },
      {
        "titulo": {
          "es": "Un solo tornillo",
          "en": "One screw size"
        },
        "texto": {
          "es": "Todo se arma con M4×8. Se monta más rápido y se abre fácil para llegar a la electrónica.",
          "en": "Everything uses M4×8 screws. Faster to assemble and easy to open to reach the electronics."
        }
      },
      {
        "titulo": {
          "es": "Listo para el láser",
          "en": "Laser ready"
        },
        "texto": {
          "es": "Desplegados DXF sin líneas duplicadas y radios de plegado que admite el herramental estándar.",
          "en": "DXF flat patterns with no duplicate lines and bend radii that suit standard tooling."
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
          "es": "Modelo 3D del ensamble",
          "en": "3D assembly model"
        },
        "formato": "STEP",
        "archivo": "assets/gab-001/GAB-001_ensamble.STEP"
      }
    ],
    "piezas": [
      {
        "key": "base",
        "nombre": {
          "es": "Base",
          "en": "Base"
        },
        "color": "#7C8882",
        "malla": [
          "bottom"
        ]
      },
      {
        "key": "cover",
        "nombre": {
          "es": "Tapa",
          "en": "Lid"
        },
        "color": "#B4BDB6",
        "malla": [
          "top"
        ]
      },
      {
        "key": "sides",
        "nombre": {
          "es": "Laterales",
          "en": "Sides"
        },
        "color": "#7FA39B",
        "malla": [
          "side"
        ]
      },
      {
        "key": "fasteners",
        "nombre": {
          "es": "Tornillos",
          "en": "Screws"
        },
        "color": "#B7D89A",
        "malla": [
          "screw",
          "gb-"
        ]
      }
    ]
  },
  {
    "id": "carcasa-arduino-uno",
    "oculto": false,
    "proximamente": true,
    "titulo": {
      "es": "Carcasa para Arduino Uno",
      "en": "Arduino Uno enclosure"
    },
    "etiqueta": {
      "es": "Impresión 3D",
      "en": "3D printing"
    },
    "resumen": {
      "es": "Carcasa imprimible, con plano de ensamble y archivos para descargar.",
      "en": "Printable enclosure, with an assembly drawing and files to download."
    },
    "portada": "",
    "fotos": [],
    "video": "",
    "modelo": "",
    "makerworld": "",
    "trabajos": true,
    "replica": true,
    "ficha": [],
    "pasos": [],
    "planos": [],
    "decisiones": [],
    "descargas": [],
    "piezas": []
  }
];
