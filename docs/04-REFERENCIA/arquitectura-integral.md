---
title: "ARQUITECTURA INTEGRAL Y MAPAS DE SÍNTESIS"
description: "Mapa integral de una infraestructura empresarial, comparación de tecnologías de conectividad, mapa de seguridad y matriz de disponibilidad de NETWORKING Lab."
---

<p class="tema-eyebrow">REFERENCIA</p>

# ARQUITECTURA INTEGRAL Y MAPAS DE SÍNTESIS

Los laboratorios usan topologías distintas a propósito: cada uno aísla un mecanismo. Estos mapas **reúnen las piezas** para ver la infraestructura como un **sistema** y no como una colección de dispositivos. No sustituyen las topologías particulares ni son una configuración ejecutable: son un **esquema conceptual**.

## Mapa integral de una infraestructura empresarial

![Diagrama 42. Mapa integral de una infraestructura empresarial](../assets/diagramas/dg-42-claro.svg#only-light)
![Diagrama 42. Mapa integral de una infraestructura empresarial](../assets/diagramas/dg-42-oscuro.svg#only-dark)

| Zona | Función | Laboratorios |
|------|---------|--------------|
| Acceso, Distribución, Core | Conectar equipos, segmentar y transportar | 03, 05, 11 |
| Firewall y DMZ | Controlar el tráfico entre zonas | 08, 11 |
| Sucursales y túneles | Extender la red a otras sedes | 06, 09 |
| WAN / proveedor | Transporte entre sedes | 10 |
| Nube y acceso remoto | Entornos modernos y Zero Trust | 12 |
| NOC y colector | Observar y diagnosticar | 13, 14 |

## Qué está implementado y qué es una arquitectura de referencia

El mapa anterior es una síntesis, no una única topología desplegada. La serie utiliza escenarios independientes para aislar mecanismos. La continuidad de Networking SecOps es narrativa y conceptual; no implica que todos los namespaces y enlaces persistan de un laboratorio al siguiente.

| Área | Evidencia ejecutable en la serie | Alcance que permanece conceptual o parcial |
|---|---|---|
| Ethernet/switching/VLAN | Bridges, veth, FDB y VLAN filtering en labs 01–05; acceso empresarial en 11 | No equivale a ASIC/switch físico ni a toda la redundancia de un campus |
| Routing/WAN | Rutas estáticas, GRE, OSPF y multipath IP en 06, 10, 15 | Lab 10 no implementa un core MPLS real ni LDP/MP-BGP/VRF |
| Servicios | DHCP, DNS, NAT/PAT en 07; DHCP y zona DNS interna opcional en 15 | La zona DNS del lab 15 es una demostración pequeña, no una infraestructura autoritativa empresarial completa |
| Seguridad/VPN | Firewall, DNAT, SSH/TLS, XFRM manual, OpenVPN/WireGuard de laboratorio | No es PKI/IKE empresarial completo, ni plataforma ZTNA/SASE real |
| Nube híbrida | Conectividad por veth/namespaces en 12 | No es una cuenta/VPC AWS real ni un transporte dedicado |
| Operación | Herramientas, métricas, capturas y colector rsyslog en 13–14 | rsyslog no es un SIEM completo; iperf3 sobre veth no certifica una WAN física |
| Integración | VLSM, OSPF, firewall, DHCP/NAT y VRRP parcial en 15 | No reúne en ejecución todas las tecnologías de los 15 laboratorios |

Esta tabla permite explicar qué se ha construido, qué se ha representado y qué haría falta para un despliegue real. No presentes una abstracción didáctica como una implementación de producto o servicio empresarial.

## Comparación de tecnologías de conectividad

| Tecnología | Qué resuelve | Cifra | Complejidad | Dónde se practica |
|------------|--------------|-------|-------------|-------------------|
| **Rutas estáticas** | Conectar redes con caminos fijos | No | Baja; no escala | 06, 10 |
| **GRE** | Enlace virtual entre redes no contiguas | No | Baja | 06, 09 |
| **IPsec** | Proteger tráfico entre sedes | Sí | Alta (claves, políticas, NAT-T) | 09 |
| **OpenVPN** | VPN de acceso remoto o sitio a sitio | Sí | Media (PKI en producción) | 09 |
| **WireGuard** | VPN ligera basada en pares de claves | Sí | Baja | 09 |
| **MPLS** | Transporte del proveedor con servicios (L3VPN, QoS) | No por defecto | Alta; lo opera el proveedor | 10 (conceptual) |
| **SD-WAN** | Gestión por políticas sobre varios transportes | Según diseño | Media; control centralizado | 10 (conceptual) |

## Mapa de seguridad y flujo del tráfico

Qué zonas se comunican, quién controla y dónde se aplica la política:

![Diagrama 43. Mapa de seguridad y flujo del tráfico](../assets/diagramas/dg-43-claro.svg#only-light)
![Diagrama 43. Mapa de seguridad y flujo del tráfico](../assets/diagramas/dg-43-oscuro.svg#only-dark)

Principios que se repiten: **denegar por defecto**, permitir solo el flujo necesario (**mínimo privilegio**), **no confiar** en la ubicación del origen y **dejar rastro** de lo denegado.

## Matriz de disponibilidad

| Componente | Fallo posible | Mecanismo relacionado | Se practica en |
|------------|---------------|------------------------|----------------|
| Enlace | Pérdida de conectividad | Ruta alternativa (métrica) | 06, 10, 11 |
| Router | Pérdida de *gateway* | VRRP | 15 |
| Ruta | Pérdida de camino | OSPF (reconvergencia) | 15 |
| Servicio | Aplicación inaccesible | Monitoreo y diagnóstico | 13, 14 |
| Segmento | Acceso no autorizado | Firewall y microsegmentación | 08, 12 |
| Salida WAN | Pérdida de Internet con el *gateway* vivo | WAN independiente y seguimiento (`track`) | 15 (caso B) |

!!! warning "Disponibilidad no es presencia de equipos duplicados"
    Un equipo de respaldo solo aporta disponibilidad si hay un mecanismo que **detecte el fallo** y **mueva el tráfico**, y si el respaldo **no comparte** el mismo punto único de fallo (la misma WAN, el mismo *switch*).

Véase también: [Comparaciones conceptuales](comparaciones.md) · [Método de diagnóstico](diagnostico.md).
