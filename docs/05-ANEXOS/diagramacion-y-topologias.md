---
title: "DIAGRAMACIÓN Y TOPOLOGÍAS"
description: "Biblioteca centralizada de topologías, equipos, servicios, procesos y diagramas funcionales de Networking-Lab."
---

# DIAGRAMACIÓN Y TOPOLOGÍAS

Esta sección reúne los diagramas del proyecto. Es la biblioteca visual central de NETWORKING LAB. Cada ficha identifica su procedencia, propósito, componentes y función técnica; cada representación se incorpora como un recurso SVG independiente, con variantes para los temas claro y oscuro.

## Convenciones cromáticas de lectura

| Categoría | Representa |
|---|---|
| <span class="sx-dot d-infra"></span> 01 · Infraestructura de red | Router, switch, bridge, núcleo, distribución, acceso, gateway |
| <span class="sx-dot d-zone"></span> 02 · Segmentación y zonas | LAN, VLAN, subredes, DMZ, segmentos |
| <span class="sx-dot d-system"></span> 03 · Sistemas y servidores | Servidor web, servidor de aplicaciones, servidor DNS (la máquina) |
| <span class="sx-dot d-user"></span> 04 · Usuarios y terminales | Clientes, PC, usuarios remotos, hosts de ventas o administración |
| <span class="sx-dot d-service"></span> 05 · Servicios y aplicaciones | DNS, DHCP, NTP, web, aplicaciones |
| <span class="sx-dot d-security"></span> 06 · Seguridad | Firewall, VPN Gateway, ZTNA, proveedor de identidad, tráfico cifrado |
| <span class="sx-dot d-transport"></span> 07 · Transporte y proveedor | PE, P, CE, WAN, ISP, GRE, túneles, TCP/UDP |
| <span class="sx-dot d-process"></span> 08 · Procesamiento y operaciones | NAT, cadenas de filtrado, rutas, encapsulación, push/swap/pop y **decisiones (rombos)** |
| <span class="sx-dot d-data"></span> 09 · Datos y estructuras | Bases de datos, cabeceras, tramas, paquetes, tablas |
| <span class="sx-dot d-monitor"></span> 10 · Monitoreo y diagnóstico | NOC, SIEM, registros, síntomas, causas halladas, fallos |
| <span class="sx-dot d-cloud"></span> 11 · Nube e infraestructura virtual | VPC, AWS, EC2, RDS, puerta de enlace de Internet |
| <span class="sx-dot d-external"></span> 12 · Elementos externos y referencia | Internet, red externa |

---

## Diagrama 01. Topología { #diagrama-01 }

**Documento de origen:** [`02-LABORATORIOS/lab-01`](../02-LABORATORIOS/lab-01/index.md)

**Función:** Equipos e infraestructura · Topologías y arquitectura

**Descripción:** Presenta la disposición lógica del escenario, los equipos o segmentos que lo componen y las conexiones que permiten la comunicación. Las etiquetas de los enlaces y las direcciones identifican las relaciones relevantes para reproducir la práctica.

**Elementos que deben identificarse:** equipos o participantes, servicios involucrados, operaciones o mensajes y relaciones de comunicación que aparecen rotulados en la figura. La clasificación cromática se aplica por función y se complementa con las etiquetas del propio diagrama.

![Diagrama 01. Topología](../assets/diagramas/dg-01-claro.svg#only-light)
![Diagrama 01. Topología](../assets/diagramas/dg-01-oscuro.svg#only-dark)

---

## Diagrama 02. Conexión lógica del escenario { #diagrama-02 }

**Documento de origen:** [`02-LABORATORIOS/lab-01`](../02-LABORATORIOS/lab-01/index.md)

**Función:** Equipos e infraestructura

**Descripción:** Resume la relación funcional entre los componentes representados. Identifica los equipos, servicios, procesos y conexiones que participan en el escenario, conservando las etiquetas técnicas del diagrama original.

**Elementos que deben identificarse:** equipos o participantes, servicios involucrados, operaciones o mensajes y relaciones de comunicación que aparecen rotulados en la figura. La clasificación cromática se aplica por función y se complementa con las etiquetas del propio diagrama.

![Diagrama 02. Conexión lógica del escenario](../assets/diagramas/dg-02-claro.svg#only-light)
![Diagrama 02. Conexión lógica del escenario](../assets/diagramas/dg-02-oscuro.svg#only-dark)

---

## Diagrama 03. Esquema de encapsulación con campos { #diagrama-03 }

**Documento de origen:** [`02-LABORATORIOS/lab-01`](../02-LABORATORIOS/lab-01/index.md)

**Función:** Equipos e infraestructura · Procesos y protocolos

**Descripción:** Descompone las funciones o capas que intervienen en el tratamiento de los datos. La anidación y el orden de los elementos muestran cómo se relacionan las cabeceras, unidades de información y operaciones.

**Elementos que deben identificarse:** equipos o participantes, servicios involucrados, operaciones o mensajes y relaciones de comunicación que aparecen rotulados en la figura. La clasificación cromática se aplica por función y se complementa con las etiquetas del propio diagrama.

![Diagrama 03. Esquema de encapsulación con campos](../assets/diagramas/dg-03-claro.svg#only-light)
![Diagrama 03. Esquema de encapsulación con campos](../assets/diagramas/dg-03-oscuro.svg#only-dark)

---

## Diagrama 04. Topología { #diagrama-04 }

**Documento de origen:** [`02-LABORATORIOS/lab-02`](../02-LABORATORIOS/lab-02/index.md)

**Función:** Equipos e infraestructura · Topologías y arquitectura

**Descripción:** Presenta la disposición lógica del escenario, los equipos o segmentos que lo componen y las conexiones que permiten la comunicación. Las etiquetas de los enlaces y las direcciones identifican las relaciones relevantes para reproducir la práctica.

**Elementos que deben identificarse:** equipos o participantes, servicios involucrados, operaciones o mensajes y relaciones de comunicación que aparecen rotulados en la figura. La clasificación cromática se aplica por función y se complementa con las etiquetas del propio diagrama.

![Diagrama 04. Topología](../assets/diagramas/dg-04-claro.svg#only-light)
![Diagrama 04. Topología](../assets/diagramas/dg-04-oscuro.svg#only-dark)

---

## Diagrama 05. Topología { #diagrama-05 }

**Documento de origen:** [`02-LABORATORIOS/lab-03`](../02-LABORATORIOS/lab-03/index.md)

**Función:** Equipos e infraestructura · Topologías y arquitectura

**Descripción:** Presenta la disposición lógica del escenario, los equipos o segmentos que lo componen y las conexiones que permiten la comunicación. Las etiquetas de los enlaces y las direcciones identifican las relaciones relevantes para reproducir la práctica.

**Elementos que deben identificarse:** equipos o participantes, servicios involucrados, operaciones o mensajes y relaciones de comunicación que aparecen rotulados en la figura. La clasificación cromática se aplica por función y se complementa con las etiquetas del propio diagrama.

![Diagrama 05. Topología](../assets/diagramas/dg-05-claro.svg#only-light)
![Diagrama 05. Topología](../assets/diagramas/dg-05-oscuro.svg#only-dark)

---

## Diagrama 06. Topología { #diagrama-06 }

**Documento de origen:** [`02-LABORATORIOS/lab-04`](../02-LABORATORIOS/lab-04/index.md)

**Función:** Equipos e infraestructura · Topologías y arquitectura

**Descripción:** Presenta la disposición lógica del escenario, los equipos o segmentos que lo componen y las conexiones que permiten la comunicación. Las etiquetas de los enlaces y las direcciones identifican las relaciones relevantes para reproducir la práctica.

**Elementos que deben identificarse:** equipos o participantes, servicios involucrados, operaciones o mensajes y relaciones de comunicación que aparecen rotulados en la figura. La clasificación cromática se aplica por función y se complementa con las etiquetas del propio diagrama.

![Diagrama 06. Topología](../assets/diagramas/dg-06-claro.svg#only-light)
![Diagrama 06. Topología](../assets/diagramas/dg-06-oscuro.svg#only-dark)

---

## Diagrama 07. Topología { #diagrama-07 }

**Documento de origen:** [`02-LABORATORIOS/lab-05`](../02-LABORATORIOS/lab-05/index.md)

**Función:** Equipos e infraestructura · Topologías y arquitectura

**Descripción:** Presenta la disposición lógica del escenario, los equipos o segmentos que lo componen y las conexiones que permiten la comunicación. Las etiquetas de los enlaces y las direcciones identifican las relaciones relevantes para reproducir la práctica.

**Elementos que deben identificarse:** equipos o participantes, servicios involucrados, operaciones o mensajes y relaciones de comunicación que aparecen rotulados en la figura. La clasificación cromática se aplica por función y se complementa con las etiquetas del propio diagrama.

![Diagrama 07. Topología](../assets/diagramas/dg-07-claro.svg#only-light)
![Diagrama 07. Topología](../assets/diagramas/dg-07-oscuro.svg#only-dark)

---

## Diagrama 08. Subred frente a VLAN { #diagrama-08 }

**Documento de origen:** [`02-LABORATORIOS/lab-05`](../02-LABORATORIOS/lab-05/index.md)

**Función:** Equipos e infraestructura · Topologías y arquitectura

**Descripción:** Resume la relación funcional entre los componentes representados. Identifica los equipos, servicios, procesos y conexiones que participan en el escenario, conservando las etiquetas técnicas del diagrama original.

**Elementos que deben identificarse:** equipos o participantes, servicios involucrados, operaciones o mensajes y relaciones de comunicación que aparecen rotulados en la figura. La clasificación cromática se aplica por función y se complementa con las etiquetas del propio diagrama.

![Diagrama 08. Subred frente a VLAN](../assets/diagramas/dg-08-claro.svg#only-light)
![Diagrama 08. Subred frente a VLAN](../assets/diagramas/dg-08-oscuro.svg#only-dark)

---

## Diagrama 09. Topología { #diagrama-09 }

**Documento de origen:** [`02-LABORATORIOS/lab-06`](../02-LABORATORIOS/lab-06/index.md)

**Función:** Equipos e infraestructura · Topologías y arquitectura

**Descripción:** Presenta la disposición lógica del escenario, los equipos o segmentos que lo componen y las conexiones que permiten la comunicación. Las etiquetas de los enlaces y las direcciones identifican las relaciones relevantes para reproducir la práctica.

**Elementos que deben identificarse:** equipos o participantes, servicios involucrados, operaciones o mensajes y relaciones de comunicación que aparecen rotulados en la figura. La clasificación cromática se aplica por función y se complementa con las etiquetas del propio diagrama.

![Diagrama 09. Topología](../assets/diagramas/dg-09-claro.svg#only-light)
![Diagrama 09. Topología](../assets/diagramas/dg-09-oscuro.svg#only-dark)

---

## Diagrama 10. Cómo se elige la ruta: *longest prefix match* { #diagrama-10 }

**Documento de origen:** [`02-LABORATORIOS/lab-06`](../02-LABORATORIOS/lab-06/index.md)

**Función:** Procesos y protocolos · Decisiones y flujos

**Descripción:** Explica la lógica de selección o diagnóstico mediante condiciones, caminos alternativos y resultados. Los rombos identifican decisiones; las flechas muestran las ramas y su consecuencia.

**Elementos que deben identificarse:** equipos o participantes, servicios involucrados, operaciones o mensajes y relaciones de comunicación que aparecen rotulados en la figura. La clasificación cromática se aplica por función y se complementa con las etiquetas del propio diagrama.

![Diagrama 10. Cómo se elige la ruta: longest prefix match](../assets/diagramas/dg-10-claro.svg#only-light)
![Diagrama 10. Cómo se elige la ruta: longest prefix match](../assets/diagramas/dg-10-oscuro.svg#only-dark)

---

## Diagrama 11. Recorrido de un paquete entre sucursales { #diagrama-11 }

**Documento de origen:** [`02-LABORATORIOS/lab-06`](../02-LABORATORIOS/lab-06/index.md)

**Función:** Equipos e infraestructura · Procesos y protocolos · Topologías y arquitectura

**Descripción:** Describe el intercambio ordenado entre participantes. Las flechas indican quién inicia cada mensaje, quién lo recibe y cómo progresa el protocolo o la operación hasta completar el intercambio.

**Elementos que deben identificarse:** equipos o participantes, servicios involucrados, operaciones o mensajes y relaciones de comunicación que aparecen rotulados en la figura. La clasificación cromática se aplica por función y se complementa con las etiquetas del propio diagrama.

![Diagrama 11. Recorrido de un paquete entre sucursales](../assets/diagramas/dg-11-claro.svg#only-light)
![Diagrama 11. Recorrido de un paquete entre sucursales](../assets/diagramas/dg-11-oscuro.svg#only-dark)

---

## Diagrama 12. La ruta de métrica 50 desaparece y entra la de métrica 100 (por R2) { #diagrama-12 }

**Documento de origen:** [`02-LABORATORIOS/lab-06`](../02-LABORATORIOS/lab-06/index.md)

**Función:** Equipos e infraestructura · Procesos y protocolos · Decisiones y flujos

**Descripción:** Explica la lógica de selección o diagnóstico mediante condiciones, caminos alternativos y resultados. Los rombos identifican decisiones; las flechas muestran las ramas y su consecuencia.

**Elementos que deben identificarse:** equipos o participantes, servicios involucrados, operaciones o mensajes y relaciones de comunicación que aparecen rotulados en la figura. La clasificación cromática se aplica por función y se complementa con las etiquetas del propio diagrama.

![Diagrama 12. La ruta de métrica 50 desaparece y entra la de métrica 100 (por R2)](../assets/diagramas/dg-12-claro.svg#only-light)
![Diagrama 12. La ruta de métrica 50 desaparece y entra la de métrica 100 (por R2)](../assets/diagramas/dg-12-oscuro.svg#only-dark)

---

## Diagrama 13. Topología { #diagrama-13 }

**Documento de origen:** [`02-LABORATORIOS/lab-07`](../02-LABORATORIOS/lab-07/index.md)

**Función:** Equipos e infraestructura · Servicios y software · Procesos y protocolos · Topologías y arquitectura

**Descripción:** Presenta la disposición lógica del escenario, los equipos o segmentos que lo componen y las conexiones que permiten la comunicación. Las etiquetas de los enlaces y las direcciones identifican las relaciones relevantes para reproducir la práctica.

**Elementos que deben identificarse:** equipos o participantes, servicios involucrados, operaciones o mensajes y relaciones de comunicación que aparecen rotulados en la figura. La clasificación cromática se aplica por función y se complementa con las etiquetas del propio diagrama.

![Diagrama 13. Topología](../assets/diagramas/dg-13-claro.svg#only-light)
![Diagrama 13. Topología](../assets/diagramas/dg-13-oscuro.svg#only-dark)

---

## Diagrama 14. Cómo se relacionan los cuatro servicios { #diagrama-14 }

**Documento de origen:** [`02-LABORATORIOS/lab-07`](../02-LABORATORIOS/lab-07/index.md)

**Función:** Equipos e infraestructura · Servicios y software · Procesos y protocolos · Decisiones y flujos

**Descripción:** Representa las etapas y dependencias del mecanismo técnico. Sigue las conexiones para identificar entradas, operaciones intermedias, protocolos implicados y resultado.

**Elementos que deben identificarse:** equipos o participantes, servicios involucrados, operaciones o mensajes y relaciones de comunicación que aparecen rotulados en la figura. La clasificación cromática se aplica por función y se complementa con las etiquetas del propio diagrama.

![Diagrama 14. Cómo se relacionan los cuatro servicios](../assets/diagramas/dg-14-claro.svg#only-light)
![Diagrama 14. Cómo se relacionan los cuatro servicios](../assets/diagramas/dg-14-oscuro.svg#only-dark)

---

## Diagrama 15. Resolución DNS { #diagrama-15 }

**Documento de origen:** [`02-LABORATORIOS/lab-07`](../02-LABORATORIOS/lab-07/index.md)

**Función:** Equipos e infraestructura · Servicios y software

**Descripción:** Describe el intercambio ordenado entre participantes. Las flechas indican quién inicia cada mensaje, quién lo recibe y cómo progresa el protocolo o la operación hasta completar el intercambio.

**Elementos que deben identificarse:** equipos o participantes, servicios involucrados, operaciones o mensajes y relaciones de comunicación que aparecen rotulados en la figura. La clasificación cromática se aplica por función y se complementa con las etiquetas del propio diagrama.

![Diagrama 15. Resolución DNS](../assets/diagramas/dg-15-claro.svg#only-light)
![Diagrama 15. Resolución DNS](../assets/diagramas/dg-15-oscuro.svg#only-dark)

---

## Diagrama 16. Proceso DHCP (DORA) { #diagrama-16 }

**Documento de origen:** [`02-LABORATORIOS/lab-07`](../02-LABORATORIOS/lab-07/index.md)

**Función:** Equipos e infraestructura · Servicios y software · Procesos y protocolos

**Descripción:** Describe el intercambio ordenado entre participantes. Las flechas indican quién inicia cada mensaje, quién lo recibe y cómo progresa el protocolo o la operación hasta completar el intercambio.

**Elementos que deben identificarse:** equipos o participantes, servicios involucrados, operaciones o mensajes y relaciones de comunicación que aparecen rotulados en la figura. La clasificación cromática se aplica por función y se complementa con las etiquetas del propio diagrama.

![Diagrama 16. Proceso DHCP (DORA)](../assets/diagramas/dg-16-claro.svg#only-light)
![Diagrama 16. Proceso DHCP (DORA)](../assets/diagramas/dg-16-oscuro.svg#only-dark)

---

## Diagrama 17. Establecimiento y cierre de una conexión TCP { #diagrama-17 }

**Documento de origen:** [`02-LABORATORIOS/lab-07`](../02-LABORATORIOS/lab-07/index.md)

**Función:** Equipos e infraestructura · Servicios y software · Procesos y protocolos

**Descripción:** Describe el intercambio ordenado entre participantes. Las flechas indican quién inicia cada mensaje, quién lo recibe y cómo progresa el protocolo o la operación hasta completar el intercambio.

**Elementos que deben identificarse:** equipos o participantes, servicios involucrados, operaciones o mensajes y relaciones de comunicación que aparecen rotulados en la figura. La clasificación cromática se aplica por función y se complementa con las etiquetas del propio diagrama.

![Diagrama 17. Establecimiento y cierre de una conexión TCP](../assets/diagramas/dg-17-claro.svg#only-light)
![Diagrama 17. Establecimiento y cierre de una conexión TCP](../assets/diagramas/dg-17-oscuro.svg#only-dark)

---

## Diagrama 18. Topología { #diagrama-18 }

**Documento de origen:** [`02-LABORATORIOS/lab-08`](../02-LABORATORIOS/lab-08/index.md)

**Función:** Equipos e infraestructura · Servicios y software · Procesos y protocolos · Topologías y arquitectura

**Descripción:** Presenta la disposición lógica del escenario, los equipos o segmentos que lo componen y las conexiones que permiten la comunicación. Las etiquetas de los enlaces y las direcciones identifican las relaciones relevantes para reproducir la práctica.

**Elementos que deben identificarse:** equipos o participantes, servicios involucrados, operaciones o mensajes y relaciones de comunicación que aparecen rotulados en la figura. La clasificación cromática se aplica por función y se complementa con las etiquetas del propio diagrama.

![Diagrama 18. Topología](../assets/diagramas/dg-18-claro.svg#only-light)
![Diagrama 18. Topología](../assets/diagramas/dg-18-oscuro.svg#only-dark)

---

## Diagrama 19. Recorrido de un paquete por el firewall { #diagrama-19 }

**Documento de origen:** [`02-LABORATORIOS/lab-08`](../02-LABORATORIOS/lab-08/index.md)

**Función:** Equipos e infraestructura · Procesos y protocolos · Decisiones y flujos

**Descripción:** Describe el intercambio ordenado entre participantes. Las flechas indican quién inicia cada mensaje, quién lo recibe y cómo progresa el protocolo o la operación hasta completar el intercambio.

**Elementos que deben identificarse:** equipos o participantes, servicios involucrados, operaciones o mensajes y relaciones de comunicación que aparecen rotulados en la figura. La clasificación cromática se aplica por función y se complementa con las etiquetas del propio diagrama.

![Diagrama 19. Recorrido de un paquete por el firewall](../assets/diagramas/dg-19-claro.svg#only-light)
![Diagrama 19. Recorrido de un paquete por el firewall](../assets/diagramas/dg-19-oscuro.svg#only-dark)

---

## Diagrama 20. Topología { #diagrama-20 }

**Documento de origen:** [`02-LABORATORIOS/lab-09`](../02-LABORATORIOS/lab-09/index.md)

**Función:** Equipos e infraestructura · Procesos y protocolos · Topologías y arquitectura

**Descripción:** Presenta la disposición lógica del escenario, los equipos o segmentos que lo componen y las conexiones que permiten la comunicación. Las etiquetas de los enlaces y las direcciones identifican las relaciones relevantes para reproducir la práctica.

**Elementos que deben identificarse:** equipos o participantes, servicios involucrados, operaciones o mensajes y relaciones de comunicación que aparecen rotulados en la figura. La clasificación cromática se aplica por función y se complementa con las etiquetas del propio diagrama.

![Diagrama 20. Topología](../assets/diagramas/dg-20-claro.svg#only-light)
![Diagrama 20. Topología](../assets/diagramas/dg-20-oscuro.svg#only-dark)

---

## Diagrama 21. Qué añade cada tecnología a un paquete { #diagrama-21 }

**Documento de origen:** [`02-LABORATORIOS/lab-09`](../02-LABORATORIOS/lab-09/index.md)

**Función:** Procesos y protocolos

**Descripción:** Resume la relación funcional entre los componentes representados. Identifica los equipos, servicios, procesos y conexiones que participan en el escenario, conservando las etiquetas técnicas del diagrama original.

**Elementos que deben identificarse:** equipos o participantes, servicios involucrados, operaciones o mensajes y relaciones de comunicación que aparecen rotulados en la figura. La clasificación cromática se aplica por función y se complementa con las etiquetas del propio diagrama.

![Diagrama 21. Qué añade cada tecnología a un paquete](../assets/diagramas/dg-21-claro.svg#only-light)
![Diagrama 21. Qué añade cada tecnología a un paquete](../assets/diagramas/dg-21-oscuro.svg#only-dark)

---

## Diagrama 22. Establecimiento de un túnel { #diagrama-22 }

**Documento de origen:** [`02-LABORATORIOS/lab-09`](../02-LABORATORIOS/lab-09/index.md)

**Función:** Equipos e infraestructura · Procesos y protocolos · Topologías y arquitectura

**Descripción:** Resume la relación funcional entre los componentes representados. Identifica los equipos, servicios, procesos y conexiones que participan en el escenario, conservando las etiquetas técnicas del diagrama original.

**Elementos que deben identificarse:** equipos o participantes, servicios involucrados, operaciones o mensajes y relaciones de comunicación que aparecen rotulados en la figura. La clasificación cromática se aplica por función y se complementa con las etiquetas del propio diagrama.

![Diagrama 22. Establecimiento de un túnel](../assets/diagramas/dg-22-claro.svg#only-light)
![Diagrama 22. Establecimiento de un túnel](../assets/diagramas/dg-22-oscuro.svg#only-dark)

---

## Diagrama 23. NAT-T y AllowedIPs { #diagrama-23 }

**Documento de origen:** [`02-LABORATORIOS/lab-09`](../02-LABORATORIOS/lab-09/index.md)

**Función:** Equipos e infraestructura · Procesos y protocolos

**Descripción:** Resume la relación funcional entre los componentes representados. Identifica los equipos, servicios, procesos y conexiones que participan en el escenario, conservando las etiquetas técnicas del diagrama original.

**Elementos que deben identificarse:** equipos o participantes, servicios involucrados, operaciones o mensajes y relaciones de comunicación que aparecen rotulados en la figura. La clasificación cromática se aplica por función y se complementa con las etiquetas del propio diagrama.

![Diagrama 23. NAT-T y AllowedIPs](../assets/diagramas/dg-23-claro.svg#only-light)
![Diagrama 23. NAT-T y AllowedIPs](../assets/diagramas/dg-23-oscuro.svg#only-dark)

---

## Diagrama 24. Topología { #diagrama-24 }

**Documento de origen:** [`02-LABORATORIOS/lab-10`](../02-LABORATORIOS/lab-10/index.md)

**Función:** Equipos e infraestructura · Topologías y arquitectura

**Descripción:** Presenta la disposición lógica del escenario, los equipos o segmentos que lo componen y las conexiones que permiten la comunicación. Las etiquetas de los enlaces y las direcciones identifican las relaciones relevantes para reproducir la práctica.

**Elementos que deben identificarse:** equipos o participantes, servicios involucrados, operaciones o mensajes y relaciones de comunicación que aparecen rotulados en la figura. La clasificación cromática se aplica por función y se complementa con las etiquetas del propio diagrama.

![Diagrama 24. Topología](../assets/diagramas/dg-24-claro.svg#only-light)
![Diagrama 24. Topología](../assets/diagramas/dg-24-oscuro.svg#only-dark)

---

## Diagrama 25. Red de proveedor: roles PE y P { #diagrama-25 }

**Documento de origen:** [`02-LABORATORIOS/lab-10`](../02-LABORATORIOS/lab-10/index.md)

**Función:** Equipos e infraestructura · Topologías y arquitectura

**Descripción:** Resume la relación funcional entre los componentes representados. Identifica los equipos, servicios, procesos y conexiones que participan en el escenario, conservando las etiquetas técnicas del diagrama original.

**Elementos que deben identificarse:** equipos o participantes, servicios involucrados, operaciones o mensajes y relaciones de comunicación que aparecen rotulados en la figura. La clasificación cromática se aplica por función y se complementa con las etiquetas del propio diagrama.

![Diagrama 25. Red de proveedor: roles PE y P](../assets/diagramas/dg-25-claro.svg#only-light)
![Diagrama 25. Red de proveedor: roles PE y P](../assets/diagramas/dg-25-oscuro.svg#only-dark)

---

## Diagrama 26. Push, swap y pop { #diagrama-26 }

**Documento de origen:** [`02-LABORATORIOS/lab-10`](../02-LABORATORIOS/lab-10/index.md)

**Función:** Equipos e infraestructura · Procesos y protocolos

**Descripción:** Representa las etapas y dependencias del mecanismo técnico. Sigue las conexiones para identificar entradas, operaciones intermedias, protocolos implicados y resultado.

**Elementos que deben identificarse:** equipos o participantes, servicios involucrados, operaciones o mensajes y relaciones de comunicación que aparecen rotulados en la figura. La clasificación cromática se aplica por función y se complementa con las etiquetas del propio diagrama.

![Diagrama 26. Push, swap y pop](../assets/diagramas/dg-26-claro.svg#only-light)
![Diagrama 26. Push, swap y pop](../assets/diagramas/dg-26-oscuro.svg#only-dark)

---

## Diagrama 27. Failover frente a ECMP { #diagrama-27 }

**Documento de origen:** [`02-LABORATORIOS/lab-10`](../02-LABORATORIOS/lab-10/index.md)

**Función:** Decisiones y flujos

**Descripción:** Explica la lógica de selección o diagnóstico mediante condiciones, caminos alternativos y resultados. Los rombos identifican decisiones; las flechas muestran las ramas y su consecuencia.

**Elementos que deben identificarse:** equipos o participantes, servicios involucrados, operaciones o mensajes y relaciones de comunicación que aparecen rotulados en la figura. La clasificación cromática se aplica por función y se complementa con las etiquetas del propio diagrama.

![Diagrama 27. Failover frente a ECMP](../assets/diagramas/dg-27-claro.svg#only-light)
![Diagrama 27. Failover frente a ECMP](../assets/diagramas/dg-27-oscuro.svg#only-dark)

---

## Diagrama 28. Las capas son funciones, no niveles físicos { #diagrama-28 }

**Documento de origen:** [`02-LABORATORIOS/lab-11`](../02-LABORATORIOS/lab-11/index.md)

**Función:** Equipos e infraestructura · Procesos y protocolos · Topologías y arquitectura

**Descripción:** Descompone las funciones o capas que intervienen en el tratamiento de los datos. La anidación y el orden de los elementos muestran cómo se relacionan las cabeceras, unidades de información y operaciones.

**Elementos que deben identificarse:** equipos o participantes, servicios involucrados, operaciones o mensajes y relaciones de comunicación que aparecen rotulados en la figura. La clasificación cromática se aplica por función y se complementa con las etiquetas del propio diagrama.

![Diagrama 28. Las capas son funciones, no niveles físicos](../assets/diagramas/dg-28-claro.svg#only-light)
![Diagrama 28. Las capas son funciones, no niveles físicos](../assets/diagramas/dg-28-oscuro.svg#only-dark)

---

## Diagrama 29. Topología { #diagrama-29 }

**Documento de origen:** [`02-LABORATORIOS/lab-11`](../02-LABORATORIOS/lab-11/index.md)

**Función:** Equipos e infraestructura · Servicios y software · Procesos y protocolos · Topologías y arquitectura

**Descripción:** Presenta la disposición lógica del escenario, los equipos o segmentos que lo componen y las conexiones que permiten la comunicación. Las etiquetas de los enlaces y las direcciones identifican las relaciones relevantes para reproducir la práctica.

**Elementos que deben identificarse:** equipos o participantes, servicios involucrados, operaciones o mensajes y relaciones de comunicación que aparecen rotulados en la figura. La clasificación cromática se aplica por función y se complementa con las etiquetas del propio diagrama.

![Diagrama 29. Topología](../assets/diagramas/dg-29-claro.svg#only-light)
![Diagrama 29. Topología](../assets/diagramas/dg-29-oscuro.svg#only-dark)

---

## Diagrama 30. STP/RSTP: redundancia física sin bucles { #diagrama-30 }

**Documento de origen:** [`02-LABORATORIOS/lab-11`](../02-LABORATORIOS/lab-11/index.md)

**Función:** Equipos e infraestructura · Procesos y protocolos

**Descripción:** Resume la relación funcional entre los componentes representados. Identifica los equipos, servicios, procesos y conexiones que participan en el escenario, conservando las etiquetas técnicas del diagrama original.

**Elementos que deben identificarse:** equipos o participantes, servicios involucrados, operaciones o mensajes y relaciones de comunicación que aparecen rotulados en la figura. La clasificación cromática se aplica por función y se complementa con las etiquetas del propio diagrama.

![Diagrama 30. STP/RSTP: redundancia física sin bucles](../assets/diagramas/dg-30-claro.svg#only-light)
![Diagrama 30. STP/RSTP: redundancia física sin bucles](../assets/diagramas/dg-30-oscuro.svg#only-dark)

---

## Diagrama 31. Ejemplo de crecimiento: Access2 y Access3 { #diagrama-31 }

**Documento de origen:** [`02-LABORATORIOS/lab-11`](../02-LABORATORIOS/lab-11/index.md)

**Función:** Equipos e infraestructura · Topologías y arquitectura

**Descripción:** Resume la relación funcional entre los componentes representados. Identifica los equipos, servicios, procesos y conexiones que participan en el escenario, conservando las etiquetas técnicas del diagrama original.

**Elementos que deben identificarse:** equipos o participantes, servicios involucrados, operaciones o mensajes y relaciones de comunicación que aparecen rotulados en la figura. La clasificación cromática se aplica por función y se complementa con las etiquetas del propio diagrama.

![Diagrama 31. Ejemplo de crecimiento: Access2 y Access3](../assets/diagramas/dg-31-claro.svg#only-light)
![Diagrama 31. Ejemplo de crecimiento: Access2 y Access3](../assets/diagramas/dg-31-oscuro.svg#only-dark)

---

## Diagrama 32. Topología { #diagrama-32 }

**Documento de origen:** [`02-LABORATORIOS/lab-12`](../02-LABORATORIOS/lab-12/index.md)

**Función:** Equipos e infraestructura · Servicios y software · Topologías y arquitectura

**Descripción:** Presenta la disposición lógica del escenario, los equipos o segmentos que lo componen y las conexiones que permiten la comunicación. Las etiquetas de los enlaces y las direcciones identifican las relaciones relevantes para reproducir la práctica.

**Elementos que deben identificarse:** equipos o participantes, servicios involucrados, operaciones o mensajes y relaciones de comunicación que aparecen rotulados en la figura. La clasificación cromática se aplica por función y se complementa con las etiquetas del propio diagrama.

![Diagrama 32. Topología](../assets/diagramas/dg-32-claro.svg#only-light)
![Diagrama 32. Topología](../assets/diagramas/dg-32-oscuro.svg#only-dark)

---

## Diagrama 33. Componentes de una arquitectura ZTNA real { #diagrama-33 }

**Documento de origen:** [`02-LABORATORIOS/lab-12`](../02-LABORATORIOS/lab-12/index.md)

**Función:** Equipos e infraestructura · Servicios y software · Decisiones y flujos · Topologías y arquitectura

**Descripción:** Resume la relación funcional entre los componentes representados. Identifica los equipos, servicios, procesos y conexiones que participan en el escenario, conservando las etiquetas técnicas del diagrama original.

**Elementos que deben identificarse:** equipos o participantes, servicios involucrados, operaciones o mensajes y relaciones de comunicación que aparecen rotulados en la figura. La clasificación cromática se aplica por función y se complementa con las etiquetas del propio diagrama.

![Diagrama 33. Componentes de una arquitectura ZTNA real](../assets/diagramas/dg-33-claro.svg#only-light)
![Diagrama 33. Componentes de una arquitectura ZTNA real](../assets/diagramas/dg-33-oscuro.svg#only-dark)

---

## Diagrama 34. VPC con subred pública y privada { #diagrama-34 }

**Documento de origen:** [`02-LABORATORIOS/lab-12`](../02-LABORATORIOS/lab-12/index.md)

**Función:** Equipos e infraestructura · Servicios y software · Topologías y arquitectura

**Descripción:** Resume la relación funcional entre los componentes representados. Identifica los equipos, servicios, procesos y conexiones que participan en el escenario, conservando las etiquetas técnicas del diagrama original.

**Elementos que deben identificarse:** equipos o participantes, servicios involucrados, operaciones o mensajes y relaciones de comunicación que aparecen rotulados en la figura. La clasificación cromática se aplica por función y se complementa con las etiquetas del propio diagrama.

![Diagrama 34. VPC con subred pública y privada](../assets/diagramas/dg-34-claro.svg#only-light)
![Diagrama 34. VPC con subred pública y privada](../assets/diagramas/dg-34-oscuro.svg#only-dark)

---

## Diagrama 35. Topología { #diagrama-35 }

**Documento de origen:** [`02-LABORATORIOS/lab-13`](../02-LABORATORIOS/lab-13/index.md)

**Función:** Equipos e infraestructura · Servicios y software · Topologías y arquitectura

**Descripción:** Presenta la disposición lógica del escenario, los equipos o segmentos que lo componen y las conexiones que permiten la comunicación. Las etiquetas de los enlaces y las direcciones identifican las relaciones relevantes para reproducir la práctica.

**Elementos que deben identificarse:** equipos o participantes, servicios involucrados, operaciones o mensajes y relaciones de comunicación que aparecen rotulados en la figura. La clasificación cromática se aplica por función y se complementa con las etiquetas del propio diagrama.

![Diagrama 35. Topología](../assets/diagramas/dg-35-claro.svg#only-light)
![Diagrama 35. Topología](../assets/diagramas/dg-35-oscuro.svg#only-dark)

---

## Diagrama 36. Del síntoma a la causa: método de diagnóstico { #diagrama-36 }

**Documento de origen:** [`02-LABORATORIOS/lab-13`](../02-LABORATORIOS/lab-13/index.md)

**Función:** Equipos e infraestructura · Servicios y software · Procesos y protocolos · Decisiones y flujos

**Descripción:** Explica la lógica de selección o diagnóstico mediante condiciones, caminos alternativos y resultados. Los rombos identifican decisiones; las flechas muestran las ramas y su consecuencia.

**Elementos que deben identificarse:** equipos o participantes, servicios involucrados, operaciones o mensajes y relaciones de comunicación que aparecen rotulados en la figura. La clasificación cromática se aplica por función y se complementa con las etiquetas del propio diagrama.

![Diagrama 36. Del síntoma a la causa: método de diagnóstico](../assets/diagramas/dg-36-claro.svg#only-light)
![Diagrama 36. Del síntoma a la causa: método de diagnóstico](../assets/diagramas/dg-36-oscuro.svg#only-dark)

---

## Diagrama 37. Topología { #diagrama-37 }

**Documento de origen:** [`02-LABORATORIOS/lab-14`](../02-LABORATORIOS/lab-14/index.md)

**Función:** Equipos e infraestructura · Servicios y software · Topologías y arquitectura

**Descripción:** Presenta la disposición lógica del escenario, los equipos o segmentos que lo componen y las conexiones que permiten la comunicación. Las etiquetas de los enlaces y las direcciones identifican las relaciones relevantes para reproducir la práctica.

**Elementos que deben identificarse:** equipos o participantes, servicios involucrados, operaciones o mensajes y relaciones de comunicación que aparecen rotulados en la figura. La clasificación cromática se aplica por función y se complementa con las etiquetas del propio diagrama.

![Diagrama 37. Topología](../assets/diagramas/dg-37-claro.svg#only-light)
![Diagrama 37. Topología](../assets/diagramas/dg-37-oscuro.svg#only-dark)

---

## Diagrama 38. Recorrido de un paquete: input, forward y output { #diagrama-38 }

**Documento de origen:** [`02-LABORATORIOS/lab-14`](../02-LABORATORIOS/lab-14/index.md)

**Función:** Procesos y protocolos · Decisiones y flujos

**Descripción:** Describe el intercambio ordenado entre participantes. Las flechas indican quién inicia cada mensaje, quién lo recibe y cómo progresa el protocolo o la operación hasta completar el intercambio.

**Elementos que deben identificarse:** equipos o participantes, servicios involucrados, operaciones o mensajes y relaciones de comunicación que aparecen rotulados en la figura. La clasificación cromática se aplica por función y se complementa con las etiquetas del propio diagrama.

![Diagrama 38. Recorrido de un paquete: input, forward y output](../assets/diagramas/dg-38-claro.svg#only-light)
![Diagrama 38. Recorrido de un paquete: input, forward y output](../assets/diagramas/dg-38-oscuro.svg#only-dark)

---

## Diagrama 39. Topología { #diagrama-39 }

**Documento de origen:** [`02-LABORATORIOS/lab-15`](../02-LABORATORIOS/lab-15/index.md)

**Función:** Equipos e infraestructura · Servicios y software · Topologías y arquitectura

**Descripción:** Presenta la disposición lógica del escenario, los equipos o segmentos que lo componen y las conexiones que permiten la comunicación. Las etiquetas de los enlaces y las direcciones identifican las relaciones relevantes para reproducir la práctica.

**Elementos que deben identificarse:** equipos o participantes, servicios involucrados, operaciones o mensajes y relaciones de comunicación que aparecen rotulados en la figura. La clasificación cromática se aplica por función y se complementa con las etiquetas del propio diagrama.

![Diagrama 39. Topología](../assets/diagramas/dg-39-claro.svg#only-light)
![Diagrama 39. Topología](../assets/diagramas/dg-39-oscuro.svg#only-dark)

---

## Diagrama 40. Mapa del escenario: redes, *gateways* y caminos { #diagrama-40 }

**Documento de origen:** [`02-LABORATORIOS/lab-15`](../02-LABORATORIOS/lab-15/index.md)

**Función:** Equipos e infraestructura · Servicios y software · Topologías y arquitectura

**Descripción:** Resume la relación funcional entre los componentes representados. Identifica los equipos, servicios, procesos y conexiones que participan en el escenario, conservando las etiquetas técnicas del diagrama original.

**Elementos que deben identificarse:** equipos o participantes, servicios involucrados, operaciones o mensajes y relaciones de comunicación que aparecen rotulados en la figura. La clasificación cromática se aplica por función y se complementa con las etiquetas del propio diagrama.

![Diagrama 40. Mapa del escenario: redes, gateways y caminos](../assets/diagramas/dg-40-claro.svg#only-light)
![Diagrama 40. Mapa del escenario: redes, gateways y caminos](../assets/diagramas/dg-40-oscuro.svg#only-dark)

---

## Diagrama 41. Cambio de *master* y *backup* { #diagrama-41 }

**Documento de origen:** [`02-LABORATORIOS/lab-15`](../02-LABORATORIOS/lab-15/index.md)

**Función:** Equipos e infraestructura · Decisiones y flujos

**Descripción:** Resume la relación funcional entre los componentes representados. Identifica los equipos, servicios, procesos y conexiones que participan en el escenario, conservando las etiquetas técnicas del diagrama original.

**Elementos que deben identificarse:** equipos o participantes, servicios involucrados, operaciones o mensajes y relaciones de comunicación que aparecen rotulados en la figura. La clasificación cromática se aplica por función y se complementa con las etiquetas del propio diagrama.

![Diagrama 41. Cambio de master y backup](../assets/diagramas/dg-41-claro.svg#only-light)
![Diagrama 41. Cambio de master y backup](../assets/diagramas/dg-41-oscuro.svg#only-dark)

---

## Diagrama 42. Mapa integral de una infraestructura empresarial { #diagrama-42 }

**Documento de origen:** [`04-REFERENCIA/arquitectura-integral.md`](../04-REFERENCIA/arquitectura-integral.md)

**Función:** Equipos e infraestructura · Servicios y software · Procesos y protocolos · Topologías y arquitectura

**Descripción:** Resume la relación funcional entre los componentes representados. Identifica los equipos, servicios, procesos y conexiones que participan en el escenario, conservando las etiquetas técnicas del diagrama original.

**Elementos que deben identificarse:** equipos o participantes, servicios involucrados, operaciones o mensajes y relaciones de comunicación que aparecen rotulados en la figura. La clasificación cromática se aplica por función y se complementa con las etiquetas del propio diagrama.

![Diagrama 42. Mapa integral de una infraestructura empresarial](../assets/diagramas/dg-42-claro.svg#only-light)
![Diagrama 42. Mapa integral de una infraestructura empresarial](../assets/diagramas/dg-42-oscuro.svg#only-dark)

---

## Diagrama 43. Mapa de seguridad y flujo del tráfico { #diagrama-43 }

**Documento de origen:** [`04-REFERENCIA/arquitectura-integral.md`](../04-REFERENCIA/arquitectura-integral.md)

**Función:** Equipos e infraestructura · Servicios y software · Procesos y protocolos · Decisiones y flujos · Topologías y arquitectura

**Descripción:** Resume la relación funcional entre los componentes representados. Identifica los equipos, servicios, procesos y conexiones que participan en el escenario, conservando las etiquetas técnicas del diagrama original.

**Elementos que deben identificarse:** equipos o participantes, servicios involucrados, operaciones o mensajes y relaciones de comunicación que aparecen rotulados en la figura. La clasificación cromática se aplica por función y se complementa con las etiquetas del propio diagrama.

![Diagrama 43. Mapa de seguridad y flujo del tráfico](../assets/diagramas/dg-43-claro.svg#only-light)
![Diagrama 43. Mapa de seguridad y flujo del tráfico](../assets/diagramas/dg-43-oscuro.svg#only-dark)

---

## Diagrama 44. El esquema en cinco pasos { #diagrama-44 }

**Documento de origen:** [`04-REFERENCIA/diagnostico.md`](../04-REFERENCIA/diagnostico.md)

**Función:** Decisiones y flujos

**Descripción:** Resume la relación funcional entre los componentes representados. Identifica los equipos, servicios, procesos y conexiones que participan en el escenario, conservando las etiquetas técnicas del diagrama original.

**Elementos que deben identificarse:** equipos o participantes, servicios involucrados, operaciones o mensajes y relaciones de comunicación que aparecen rotulados en la figura. La clasificación cromática se aplica por función y se complementa con las etiquetas del propio diagrama.

![Diagrama 44. El esquema en cinco pasos](../assets/diagramas/dg-44-claro.svg#only-light)
![Diagrama 44. El esquema en cinco pasos](../assets/diagramas/dg-44-oscuro.svg#only-dark)

---

## Diagrama 45. De lo simple a lo específico { #diagrama-45 }

**Documento de origen:** [`04-REFERENCIA/diagnostico.md`](../04-REFERENCIA/diagnostico.md)

**Función:** Equipos e infraestructura · Servicios y software · Procesos y protocolos · Decisiones y flujos

**Descripción:** Resume la relación funcional entre los componentes representados. Identifica los equipos, servicios, procesos y conexiones que participan en el escenario, conservando las etiquetas técnicas del diagrama original.

**Elementos que deben identificarse:** equipos o participantes, servicios involucrados, operaciones o mensajes y relaciones de comunicación que aparecen rotulados en la figura. La clasificación cromática se aplica por función y se complementa con las etiquetas del propio diagrama.

![Diagrama 45. De lo simple a lo específico](../assets/diagramas/dg-45-claro.svg#only-light)
![Diagrama 45. De lo simple a lo específico](../assets/diagramas/dg-45-oscuro.svg#only-dark)

---

## Índice de diagramas

01. [Topología](#diagrama-01) — lab-01
2. [Conexión lógica del escenario](#diagrama-02) — lab-01
3. [Esquema de encapsulación con campos](#diagrama-03) — lab-01
4. [Topología](#diagrama-04) — lab-02
5. [Topología](#diagrama-05) — lab-03
6. [Topología](#diagrama-06) — lab-04
7. [Topología](#diagrama-07) — lab-05
8. [Subred frente a VLAN](#diagrama-08) — lab-05
9. [Topología](#diagrama-09) — lab-06
10. [Cómo se elige la ruta: *longest prefix match*](#diagrama-10) — lab-06
11. [Recorrido de un paquete entre sucursales](#diagrama-11) — lab-06
12. [La ruta de métrica 50 desaparece y entra la de métrica 100 (por R2)](#diagrama-12) — lab-06
13. [Topología](#diagrama-13) — lab-07
14. [Cómo se relacionan los cuatro servicios](#diagrama-14) — lab-07
15. [Resolución DNS](#diagrama-15) — lab-07
16. [Proceso DHCP (DORA)](#diagrama-16) — lab-07
17. [Establecimiento y cierre de una conexión TCP](#diagrama-17) — lab-07
18. [Topología](#diagrama-18) — lab-08
19. [Recorrido de un paquete por el firewall](#diagrama-19) — lab-08
20. [Topología](#diagrama-20) — lab-09
21. [Qué añade cada tecnología a un paquete](#diagrama-21) — lab-09
22. [Establecimiento de un túnel](#diagrama-22) — lab-09
23. [NAT-T y AllowedIPs](#diagrama-23) — lab-09
24. [Topología](#diagrama-24) — lab-10
25. [Red de proveedor: roles PE y P](#diagrama-25) — lab-10
26. [Push, swap y pop](#diagrama-26) — lab-10
27. [Failover frente a ECMP](#diagrama-27) — lab-10
28. [Las capas son funciones, no niveles físicos](#diagrama-28) — lab-11
29. [Topología](#diagrama-29) — lab-11
30. [STP/RSTP: redundancia física sin bucles](#diagrama-30) — lab-11
31. [Ejemplo de crecimiento: Access2 y Access3](#diagrama-31) — lab-11
32. [Topología](#diagrama-32) — lab-12
33. [Componentes de una arquitectura ZTNA real](#diagrama-33) — lab-12
34. [VPC con subred pública y privada](#diagrama-34) — lab-12
35. [Topología](#diagrama-35) — lab-13
36. [Del síntoma a la causa: método de diagnóstico](#diagrama-36) — lab-13
37. [Topología](#diagrama-37) — lab-14
38. [Recorrido de un paquete: input, forward y output](#diagrama-38) — lab-14
39. [Topología](#diagrama-39) — lab-15
40. [Mapa del escenario: redes, *gateways* y caminos](#diagrama-40) — lab-15
41. [Cambio de *master* y *backup*](#diagrama-41) — lab-15
42. [Mapa integral de una infraestructura empresarial](#diagrama-42) — 04-REFERENCIA
43. [Mapa de seguridad y flujo del tráfico](#diagrama-43) — 04-REFERENCIA
44. [El esquema en cinco pasos](#diagrama-44) — 04-REFERENCIA
45. [De lo simple a lo específico](#diagrama-45) — 04-REFERENCIA

--- 
