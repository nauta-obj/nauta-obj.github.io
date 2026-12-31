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
    "makerworld": "",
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
      "es": "Planos generales",
      "en": "General drawings"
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
      "resumen": {
        "es": "Una carcasa para proteger tu Arduino Uno y seguir usándolo. Son tres piezas, se imprimen por separado y se arman sin tornillos.",
        "en": "An enclosure to protect your Arduino Uno while you keep using it. Three parts, printed separately and assembled without screws."
      },
      "video": "assets/carcasa-arduino-uno/armado.mp4",
      "videoPortada": "assets/carcasa-arduino-uno/armado.webp",
      "usos": [
        {
          "titulo": {
            "es": "Proteger la placa",
            "en": "Protect the board"
          },
          "texto": {
            "es": "Cubre los componentes y las soldaduras de golpes y de contactos con otras cosas de la mesa.",
            "en": "It covers the components and solder joints from knocks and from touching other things on the bench."
          }
        },
        {
          "titulo": {
            "es": "Seguir probando",
            "en": "Keep prototyping"
          },
          "texto": {
            "es": "Conectás los cables a los pines con la tapa cerrada, por las ranuras de arriba.",
            "en": "Plug wires into the pins with the lid closed, through the slots on top."
          }
        },
        {
          "titulo": {
            "es": "Dejarlo instalado",
            "en": "Leave it in place"
          },
          "texto": {
            "es": "El USB y la alimentación quedan al frente, listos para enchufar.",
            "en": "USB and power stay at the front, ready to plug in."
          }
        }
      ],
      "instrucciones": [
        {
          "titulo": {
            "es": "Imprimí las tres piezas",
            "en": "Print the three parts"
          },
          "texto": {
            "es": "Base, tapa y clip, cada una por separado.",
            "en": "Base, lid and clip, each one on its own."
          }
        },
        {
          "titulo": {
            "es": "Armala con tu placa",
            "en": "Assemble it with your board"
          },
          "texto": {
            "es": "Apoyá la placa, enganchá la tapa, cerrala y poné el clip. Las fotos muestran el orden.",
            "en": "Set the board in, hook the lid, close it and add the clip. The photos show the order."
          }
        },
        {
          "titulo": {
            "es": "Conectala y usala",
            "en": "Plug it in and use it"
          },
          "texto": {
            "es": "USB y alimentación por el frente, cables por las ranuras. Para abrirla, sacá el clip.",
            "en": "USB and power at the front, wires through the slots. To open it, take the clip off."
          }
        }
      ],
      "pasos": [
        {
          "titulo": {
            "es": "Base, placa, tapa y clip",
            "en": "Base, board, lid and clip"
          },
          "img": "assets/carcasa-arduino-uno/foto-5.webp"
        },
        {
          "titulo": {
            "es": "Apoyá la placa en la base",
            "en": "Set the board in the base"
          },
          "img": "assets/carcasa-arduino-uno/foto-1.webp"
        },
        {
          "titulo": {
            "es": "Enganchá la tapa en la bisagra",
            "en": "Hook the lid onto the hinge"
          },
          "img": "assets/carcasa-arduino-uno/foto-2.webp"
        },
        {
          "titulo": {
            "es": "Cerrá la tapa",
            "en": "Close the lid"
          },
          "img": "assets/carcasa-arduino-uno/foto-4.webp"
        },
        {
          "titulo": {
            "es": "Poné el clip para trabarla",
            "en": "Add the clip to lock it"
          },
          "img": "assets/carcasa-arduino-uno/foto-3.webp"
        }
      ],
      "planos": [],
      "planosPronto": {
        "es": "Plano de ensamble",
        "en": "Assembly drawing"
      }
    }
  }
];
