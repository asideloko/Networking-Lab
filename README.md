# NETWORKING LAB

### Laboratorios prácticos de redes · SecOpsMX

**Del fundamento teórico a la comprensión técnica mediante escenarios de
red, topologías y demostraciones prácticas.**

[**Abrir el sitio de
documentación**](https://asideloko.github.io/Networking-Lab/) ·
[**Consultar el
repositorio**](https://github.com/asideloko/Networking-Lab) · [**Libro
de referencia**](https://leanpub.com/networking-fundamentos)

---
## Acerca del proyecto

**NETWORKING Lab** es el complemento práctico del libro *NETWORKING ---
Fundamentos, Arquitecturas y Despliegue Práctico*, de **Guillermo
Castillo (SecOpsMX)**.

El proyecto organiza conceptos fundamentales de redes de computadoras en
escenarios didácticos que permiten estudiar el funcionamiento de
protocolos, tecnologías, arquitecturas y servicios de infraestructura.
Su propósito es conectar los fundamentos teóricos con su representación
técnica mediante topologías, esquemas de comunicación, direccionamiento,
configuraciones ilustrativas, comandos y resultados.

El contenido se desarrolla a través de **15 laboratorios**, acompañados
de material de referencia técnica y anexos de consulta.

> **Propósito:** comprender cómo funcionan las redes, cómo interactúan
> sus componentes y qué ocurre durante los distintos procesos de
> comunicación; no limitar el aprendizaje a la reproducción de comandos.

## Contenido del proyecto

Los laboratorios están organizados en tres bloques temáticos que
permiten avanzar desde los fundamentos de infraestructura hasta los
escenarios integrales de operación.

### Bloque I · Fundamentos e infraestructura

| N.º | Laboratorio |
|---:|---|
| 01 | Fundamentos de Redes y Encapsulación |
| 02 | Transmisión de Datos y Capa Física |
| 03 | Componentes de Red y Conmutación |
| 04 | Direccionamiento IP y Subredes |
| 05 | Conmutación y Segmentación de Red |

### Bloque II · Conectividad y servicios

| N.º | Laboratorio |
|---:|---|
| 06 | Enrutamiento y Conectividad entre Redes |
| 07 | Protocolos y Servicios de Red |
| 08 | Seguridad en Redes |
| 09 | VPN y Tunelización |
| 10 | Infraestructura WAN y Core |

### Bloque III · Arquitecturas y operación

| N.º | Laboratorio |
|---:|---|
| 11 | Arquitectura de Red Empresarial |
| 12 | Arquitecturas Modernas de Red |
| 13 | Monitoreo y Diagnóstico de Redes |
| 14 | Herramientas Linux Avanzadas |
| 15 | Implementación Práctica Integral |

## Enfoque de aprendizaje

Cada laboratorio desarrolla un recorrido técnico que relaciona los
conceptos con su aplicación y observación práctica. Según el tema, el
contenido puede incluir:

1.  Fundamentos y conceptos esenciales.
2.  Identificación de protocolos, tecnologías y componentes.
3.  Descripción del escenario y sus objetivos.
4.  Topologías, esquemas de comunicación y direccionamiento.
5.  Configuraciones y comandos explicados.
6.  Procedimientos de comprobación y diagnóstico.
7.  Interpretación de salidas y resultados.
8.  Alcances, limitaciones y relación con otros temas.

La secuencia busca favorecer la comprensión del funcionamiento de una
red y el razonamiento técnico necesario para analizar su comportamiento.

## Tecnologías y áreas de estudio

El material aborda, entre otras, las siguientes áreas:

-   Modelos de comunicación y encapsulación.
-   Ethernet y transmisión de datos.
-   Direccionamiento IPv4 e IPv6.
-   Conmutación (*switching*) y segmentación mediante VLAN.
-   Enrutamiento (*routing*) y conectividad entre redes.
-   Protocolos y servicios de infraestructura.
-   Seguridad de redes y filtrado de tráfico.
-   VPN y tecnologías de tunelización.
-   Infraestructura WAN y arquitecturas empresariales.
-   Monitoreo, observabilidad y diagnóstico.
-   Administración de redes mediante herramientas Linux.
-   Alta disponibilidad e integración de servicios.

## Entorno de simulación y alcance

Los laboratorios utilizan escenarios didácticos basados en tecnologías
de **Linux**, incluidos *network namespaces*, interfaces virtuales y
herramientas de administración y diagnóstico de redes.

El nivel de representación puede variar según el objetivo de cada
práctica. Algunos escenarios modelan procesos o componentes concretos
para facilitar su estudio; por ello, una demostración didáctica no debe
interpretarse automáticamente como una implementación completa de
infraestructura empresarial.

> [!IMPORTANT]
>
> Este proyecto tiene una finalidad educativa. Los
> escenarios y configuraciones se presentan para estudiar conceptos y
> procedimientos en entornos controlados. No sustituyen equipos físicos
> ni plataformas especializadas de simulación, y sus resultados pueden
> variar según el kernel, las herramientas, los módulos disponibles y la
> configuración del entorno.

Cuando una práctica simplifique una tecnología o tenga alguna limitación
relevante, debe atenderse la explicación correspondiente dentro de su
documentación.

## Requisitos de ejecución

Para realizar las prácticas se recomienda un entorno Linux con acceso a
las funciones de red requeridas por cada laboratorio.

| Requisito | Consideraciones |
|---|---|
| Sistema operativo | Linux; Debian o Ubuntu son opciones recomendadas. |
| Entorno | Preferentemente una máquina virtual dedicada a las prácticas. |
| Kernel | Soporte para las funciones utilizadas, como *network namespaces*, `veth` y bridges. |
| Permisos | `root` o las capacidades necesarias, como `CAP_NET_ADMIN` y `CAP_NET_RAW`, según la práctica. |
| Herramientas | Las indicadas en cada laboratorio; pueden incluir `iproute2`, `bridge`, `nftables`, `iptables`, `tcpdump`, `dnsmasq`, `keepalived`, `openvpn` y `wireguard-tools`. |

Algunas prácticas pueden requerir módulos o componentes adicionales, por
ejemplo `8021q`, `ip_gre`, `xfrm_user`, `tun` o soporte para WireGuard.
La disponibilidad debe verificarse en el sistema donde se ejecutará cada
ejercicio.

### Comprobar el entorno

Antes de iniciar una práctica, conviene identificar la versión del
kernel y las herramientas instaladas:

```bash
uname -sr
ip -Version
bridge -Version
nft --version 2>/dev/null || iptables --version
ethtool --version 2>/dev/null || true
openvpn --version 2>/dev/null | head -1 || true
wg --version 2>/dev/null || true
```

Estos comandos permiten obtener una referencia inicial del entorno. No
sustituyen la comprobación de los requisitos específicos de cada
laboratorio.

> [!WARNING]
>
> **Android/Termux no es un entorno de ejecución soportado
> para estas topologías.** Las restricciones de aislamiento y las
> capacidades disponibles del kernel pueden impedir la creación de
> *network namespaces*, bridges y enlaces `veth`, incluso después de
> instalar herramientas como `iproute2`.
>
> El sitio de documentación sí puede consultarse desde Android. Para
> ejecutar las prácticas, utiliza Linux en un equipo físico o en una
> máquina virtual. WSL2 puede ser útil para ejercicios básicos, pero la
> disponibilidad de módulos y funciones de red depende de su kernel.

> [!CAUTION]
>
> Realiza las prácticas en una máquina virtual, laboratorio
> aislado o entorno de pruebas. No ejecutes configuraciones que
> modifiquen interfaces, rutas, firewall o servicios directamente en
> sistemas de producción sin una evaluación previa y autorización
> expresa.

## Sitio de documentación

La documentación se publica como un sitio estático generado con
**Zensical**. El contenido técnico se mantiene principalmente en
archivos Markdown y se organiza mediante una configuración centralizada.

**Acceso al sitio:** <https://asideloko.github.io/Networking-Lab/>

## Desarrollo local

Puedes obtener el proyecto y ejecutar el sitio en un entorno compatible
con Python.

### 1. Clonar el repositorio

```bash
git clone https://github.com/asideloko/Networking-Lab.git
cd Networking-Lab
```

### 2. Instalar las dependencias

```bash
python -m pip install -r requirements.txt
```

Se recomienda utilizar un entorno virtual de Python para mantener
aisladas las dependencias del proyecto.

### 3. Iniciar el servidor de desarrollo

```bash
zensical serve
```

Cuando el servidor esté disponible, abre la siguiente dirección en el
navegador:

```text
http://localhost:8000
```

### 4. Generar el sitio estático

Para construir la versión estática del sitio:

```bash
zensical build
```

Los archivos generados se guardan en el directorio `site/`. Este
directorio corresponde al resultado de compilación y no al contenido
fuente de la documentación.

## Estructura del repositorio

La organización principal del proyecto es la siguiente:

```text
Networking-Lab/
├── .github/
│   └── workflows/
│       └── docs.yml
├── docs/
│   ├── 02-LABORATORIOS/
│   │   ├── lab-01/ ... lab-15/
│   ├── 04-REFERENCIA/
│   ├── 05-ANEXOS/
│   ├── assets/
│   │   └── diagramas/
│   ├── fonts/
│   │   ├── Bai-Jamjure/
│   │   ├── Bai-Jamjuree/
│   │   ├── Chakra-Petch/
│   │   └── TexGyre-Cursor/
│   ├── javascripts/
│   ├── stylesheets/
│   ├── index.md
│   ├── robots.txt
│   └── googlef0ffac3bc1fc8518.html
├── overrides/
│   ├── main.html
│   └── partials/
│       └── header.html
├── scripts/
│   ├── aplicar_tipografias.py
│   ├── auditar_enlaces.py
│   └── validar.py
├── README.md
├── requirements.txt
└── zensical.toml
```

### Directorios y archivos principales

| Ruta | Función |
|---|---|
| `.github/workflows/docs.yml` | Automatización de validación, compilación y despliegue. |
| `docs/` | Contenido fuente y recursos de la documentación del sitio. |
| `docs/02-LABORATORIOS/` | Los 15 laboratorios prácticos, organizados individualmente. |
| `docs/04-REFERENCIA/` | Material de consulta técnica. |
| `docs/05-ANEXOS/` | Guías y documentación complementaria. |
| `docs/assets/` | Recursos gráficos y diagramas utilizados por la documentación. |
| `docs/fonts/` | Archivos tipográficos locales utilizados por el diseño del sitio. |
| `docs/javascripts/` | Código JavaScript complementario del sitio. |
| `docs/stylesheets/` | Hojas de estilo y reglas de presentación. |
| `overrides/` | Plantillas y personalizaciones de la presentación. |
| `scripts/aplicar_tipografias.py` | Herramienta auxiliar para aplicar configuraciones tipográficas. |
| `scripts/auditar_enlaces.py` | Herramienta auxiliar para auditar enlaces. |
| `scripts/validar.py` | Script de validación del contenido del proyecto. |
| `requirements.txt` | Dependencias de Python. |
| `zensical.toml` | Configuración principal de Zensical. |

## Validación del proyecto

El repositorio incluye un script para realizar comprobaciones sobre el
contenido:

```bash
python scripts/validar.py
```

Para comprobar también que el sitio puede generarse:

```bash
zensical build
```

Una compilación correcta debe finalizar sin errores. La validación del
contenido y la compilación cumplen funciones complementarias: una no
sustituye a la otra.

## Libro de referencia

**NETWORKING --- Fundamentos, Arquitecturas y Despliegue Práctico**

| Dato | Información |
|---|---|
| Autor | Guillermo Castillo |
| Identidad editorial | SecOpsMX |
| Edición | 1 · 2026 |

El libro desarrolla los fundamentos y las arquitecturas que sirven de
base al recorrido práctico del repositorio.

[**Consultar el libro en
Leanpub**](https://leanpub.com/networking-fundamentos)

## Licencia y condiciones de uso

Este proyecto se distribuye bajo los términos de la licencia
**Creative Commons Atribución-NoComercial-SinDerivadas 4.0 Internacional
(CC BY-NC-ND 4.0)**.

Consulta el archivo [`LICENSE`](LICENSE) para conocer las condiciones
de uso y distribución del material.

[Consultar licencia oficial](https://creativecommons.org/licenses/by-nc-nd/4.0/deed.es).
## Autoría

**Desarrollado por Guillermo Castillo · SecOpsMX**

*NETWORKING Lab --- Comprender las redes desde sus fundamentos hasta su
implementación técnica.*
