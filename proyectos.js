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
    "portada": "assets/gab-001/foto-2.webp",
    "fotos": [
      "assets/gab-001/foto-1.webp"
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
    "titulo": {
      "es": "Carcasa para Arduino Uno",
      "en": "Arduino Uno enclosure"
    },
    "etiqueta": {
      "es": "Impresión 3D",
      "en": "3D printing"
    },
    "resumen": {
      "es": "Tres piezas impresas que se arman sin tornillos: base, tapa con bisagra y clip. Con la carcasa cerrada, los conectores y los pines siguen a mano.",
      "en": "Three printed parts that go together without screws: base, hinged lid and clip. With the enclosure closed, connectors and pins stay within reach."
    },
    "portada": "assets/carcasa-arduino-uno/foto-3.webp",
    "fotos": [
      "assets/carcasa-arduino-uno/foto-5.webp",
      "assets/carcasa-arduino-uno/foto-1.webp",
      "assets/carcasa-arduino-uno/foto-2.webp",
      "assets/carcasa-arduino-uno/foto-4.webp",
      "assets/carcasa-arduino-uno/foto-3.webp"
    ],
    "video": "",
    "modelo": "assets/carcasa-arduino-uno/carcasa-arduino-uno.glb",
    "cerca": 0.86,
    "makerworld": "https://makerworld.com/en/models/3995208-arduino-uno-r3-case-snap-fit-hinged-lid",
    "ficha": [
      {
        "nombre": {
          "es": "Proceso",
          "en": "Process"
        },
        "valor": {
          "es": "Impresión 3D",
          "en": "3D printing"
        }
      },
      {
        "nombre": {
          "es": "Piezas",
          "en": "Parts"
        },
        "valor": {
          "es": "3: base, tapa y clip",
          "en": "3: base, lid and clip"
        }
      },
      {
        "nombre": {
          "es": "Medidas cerrada",
          "en": "Closed size"
        },
        "valor": {
          "es": "73 × 76 × 19 mm",
          "en": "73 × 76 × 19 mm"
        }
      },
      {
        "nombre": {
          "es": "Placa",
          "en": "Board"
        },
        "valor": {
          "es": "Arduino Uno R3",
          "en": "Arduino Uno R3"
        }
      }
    ],
    "planos": [],
    "planosPronto": {
      "es": "",
      "en": ""
    },
    "decisiones": [
      {
        "titulo": {
          "es": "Sin tornillos",
          "en": "No screws"
        },
        "texto": {
          "es": "La tapa gira sobre una bisagra y se traba con un clip. Se abre y se cierra sin herramientas.",
          "en": "The lid turns on a hinge and locks with a clip. It opens and closes without tools."
        }
      },
      {
        "titulo": {
          "es": "Pines a la vista",
          "en": "Pins within reach"
        },
        "texto": {
          "es": "Dos ranuras largas en la tapa dejan libres las dos filas de pines, y una ventana da acceso al conector ICSP.",
          "en": "Two long slots in the lid leave both rows of pins open, and a window gives access to the ICSP connector."
        }
      },
      {
        "titulo": {
          "es": "Conectores accesibles",
          "en": "Open connectors"
        },
        "texto": {
          "es": "El USB y la alimentación salen por el frente, así que la placa se usa sin sacarla de la carcasa.",
          "en": "USB and power come out at the front, so the board can be used without taking it out."
        }
      },
      {
        "titulo": {
          "es": "Base ventilada",
          "en": "Vented base"
        },
        "texto": {
          "es": "Las ranuras del piso dejan pasar el aire por debajo de la placa.",
          "en": "Slots in the floor let air pass under the board."
        }
      }
    ],
    "descargas": [],
    "piezas": [
      {
        "key": "base",
        "nombre": {
          "es": "Base",
          "en": "Base"
        },
        "color": "#4A4E4F",
        "malla": [
          "base"
        ]
      },
      {
        "key": "tapa",
        "nombre": {
          "es": "Tapa",
          "en": "Lid"
        },
        "color": "#A8A69D",
        "malla": [
          "tapa"
        ]
      },
      {
        "key": "clip",
        "nombre": {
          "es": "Clip",
          "en": "Clip"
        },
        "color": "#E8781E",
        "malla": [
          "clip"
        ]
      },
      {
        "key": "placa",
        "nombre": {
          "es": "Placa",
          "en": "Board"
        },
        "color": "",
        "malla": [
          "placa"
        ]
      }
    ],
    "replica": {
      "activo": true,
      "titulo": {
        "es": "Carcasa para Arduino Uno R3",
        "en": "Arduino Uno R3 enclosure"
      },
      "resumen": {
        "es": "Protege la placa y deja los conectores y los pines a mano. Se arma sin tornillos y se abre sin herramientas.",
        "en": "It protects the board and keeps connectors and pins within reach. No screws to assemble it, no tools to open it."
      },
      "portada": "assets/carcasa-arduino-uno/foto-3.webp",
      "datos": [
        {
          "valor": {
            "es": "≈ 1 h",
            "en": "≈ 1 h"
          },
          "nombre": {
            "es": "Impresión",
            "en": "Print time"
          }
        },
        {
          "valor": {
            "es": "< 20 g",
            "en": "< 20 g"
          },
          "nombre": {
            "es": "Filamento",
            "en": "Filament"
          }
        },
        {
          "valor": {
            "es": "3",
            "en": "3"
          },
          "nombre": {
            "es": "Piezas",
            "en": "Parts"
          }
        },
        {
          "valor": {
            "es": "3",
            "en": "3"
          },
          "nombre": {
            "es": "Pasos de armado",
            "en": "Assembly steps"
          }
        }
      ],
      "video": "assets/carcasa-arduino-uno/armado.mp4",
      "videoPortada": "assets/carcasa-arduino-uno/armado.webp",
      "pasos": [
        {
          "titulo": {
            "es": "Apoyar la placa",
            "en": "Set the board in"
          },
          "texto": {
            "es": "Va dentro de la base, con el USB y la alimentación hacia las aberturas.",
            "en": "It sits inside the base, with USB and power facing the openings."
          }
        },
        {
          "titulo": {
            "es": "Enganchar y cerrar la tapa",
            "en": "Hook and close the lid"
          },
          "texto": {
            "es": "Entra por la bisagra y baja hasta apoyar en la base.",
            "en": "It goes in at the hinge and folds down onto the base."
          }
        },
        {
          "titulo": {
            "es": "Poner el clip",
            "en": "Add the clip"
          },
          "texto": {
            "es": "Se engancha en la tapa y traba contra la base. Para abrir la carcasa, se suelta.",
            "en": "It hooks onto the lid and locks against the base. Release it to open the enclosure."
          }
        }
      ],
      "fotos": [
        {
          "titulo": {
            "es": "Las piezas",
            "en": "The parts"
          },
          "img": "assets/carcasa-arduino-uno/foto-5.webp"
        },
        {
          "titulo": {
            "es": "Placa en la base",
            "en": "Board in the base"
          },
          "img": "assets/carcasa-arduino-uno/foto-1.webp"
        },
        {
          "titulo": {
            "es": "Tapa en la bisagra",
            "en": "Lid on the hinge"
          },
          "img": "assets/carcasa-arduino-uno/foto-2.webp"
        },
        {
          "titulo": {
            "es": "Tapa cerrada",
            "en": "Lid closed"
          },
          "img": "assets/carcasa-arduino-uno/foto-4.webp"
        },
        {
          "titulo": {
            "es": "Con el clip puesto",
            "en": "With the clip on"
          },
          "img": "assets/carcasa-arduino-uno/foto-3.webp"
        },
        {
          "titulo": {
            "es": "Impresa en PLA",
            "en": "Printed in PLA"
          },
          "img": "assets/carcasa-arduino-uno/impresa-1.webp"
        },
        {
          "titulo": {
            "es": "Impresa, abierta",
            "en": "Printed, open"
          },
          "img": "assets/carcasa-arduino-uno/impresa-2.webp"
        }
      ],
      "archivos": [
        {
          "nombre": {
            "es": "Base",
            "en": "Base"
          },
          "formato": "STL"
        },
        {
          "nombre": {
            "es": "Tapa",
            "en": "Lid"
          },
          "formato": "STL"
        },
        {
          "nombre": {
            "es": "Clip",
            "en": "Clip"
          },
          "formato": "STL"
        }
      ],
      "licencia": {
        "es": "Se puede imprimir para uso propio y también para vender.",
        "en": "You can print it for yourself and sell it too."
      },
      "ajustes": [
        {
          "nombre": {
            "es": "Material",
            "en": "Material"
          },
          "valor": {
            "es": "PLA",
            "en": "PLA"
          }
        },
        {
          "nombre": {
            "es": "Altura de capa",
            "en": "Layer height"
          },
          "valor": {
            "es": "0,2 mm",
            "en": "0.2 mm"
          }
        },
        {
          "nombre": {
            "es": "Relleno",
            "en": "Infill"
          },
          "valor": {
            "es": "20 %",
            "en": "20%"
          }
        },
        {
          "nombre": {
            "es": "Soportes",
            "en": "Supports"
          },
          "valor": {
            "es": "No hacen falta",
            "en": "Not needed"
          }
        },
        {
          "nombre": {
            "es": "Impresa en",
            "en": "Printed on"
          },
          "valor": {
            "es": "Artillery X4 Pro",
            "en": "Artillery X4 Pro"
          }
        }
      ],
      "tarjeta": "assets/carcasa-arduino-uno/impresa-1.webp"
    }
  }
];
