# NETWORKING LAB

### Laboratorios teórico-práctico de **NETWORKING** · **SecOpsMX**


[**Abrir el sitio de documentación**](https://asideloko.github.io/Networking-Lab/) ·
[**Consultar el repositorio**](https://github.com/asideloko/Networking-Lab) ·
[**Libro de referencia**](https://leanpub.com/networking-fundamentos)

---

## Acerca del proyecto

**NETWORKING LAB** es el complemento práctico del libro *NETWORKING —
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

https://gitdiagram.com/asideloko/fundamentos-de-redes?utm_source=readme&utm_medium=picture


[![Architecture diagram of asideloko/fundamentos-de-redes](https://gitdiagram.com/asideloko/fundamentos-de-redes/diagram.png)](https://gitdiagram.com/asideloko/fundamentos-de-redes?utm_source=readme&utm_medium=picture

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

Puedes obtener el proyecto y ejecutar el sitio en un entorno con
Python. El flujo de publicación usa Python 3.14; se recomienda la misma
versión para obtener resultados equivalentes.

### 1. Clonar el repositorio

```bash
git clone https://github.com/asideloko/Networking-Lab.git
cd Networking-Lab
```

### 2. Instalar las dependencias

```bash
python -m venv .venv
source .venv/bin/activate
python -m pip install --require-hashes -r requirements.txt
```

`requirements.txt` fija la versión y el hash de cada dependencia, por lo
que `pip` rechaza cualquier paquete que no coincida. Se recomienda usar un
entorno virtual para mantener aisladas las dependencias del proyecto.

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


### Directorios y archivos principales

| Ruta | Función |
|---|---|
| `.github/workflows/docs.yml` | Validación, compilación y despliegue del sitio en GitHub Pages. |
| `.github/workflows/codeql.yml` | Análisis de seguridad (CodeQL) de los workflows, el JavaScript y los scripts de Python. |
| `.github/dependabot.yml` | Actualizaciones periódicas de dependencias de Python y de acciones de GitHub. |
| `docs/` | Contenido fuente y recursos de la documentación del sitio. |
| `docs/02-LABORATORIOS/` | Los 15 laboratorios prácticos, organizados individualmente. |
| `docs/04-REFERENCIA/` | Material de consulta técnica. |
| `docs/05-ANEXOS/` | Guías y documentación complementaria. |
| `docs/assets/` | Recursos gráficos, diagramas e insignia de licencia utilizados por la documentación. |
| `docs/assets/terminal-salidas.json` | Salidas de comandos verificadas que muestra la terminal simulada de cada laboratorio. |
| `docs/fonts/` | Archivos tipográficos locales utilizados por el diseño del sitio. |
| `docs/javascripts/` | Código JavaScript complementario del sitio. |
| `docs/stylesheets/` | Hojas de estilo y reglas de presentación. |
| `overrides/` | Plantillas y personalizaciones de la presentación. |
| `scripts/auditar_enlaces.py` | Herramienta auxiliar para auditar enlaces. |
| `scripts/validar.py` | Script de validación del contenido y de la integridad del proyecto. |
| `lychee.toml` | Configuración de la auditoría de enlaces del flujo de publicación. |
| `requirements.in` | Dependencia directa del proyecto (Zensical, versión fija). |
| `requirements.txt` | Dependencias de Python con versiones y hashes fijos, generadas desde `requirements.in`. |
| `zensical.toml` | Configuración principal de Zensical. |
| `SECURITY.md` | Política de seguridad y forma de reportar vulnerabilidades. |
| `Muestra-Libro.pdf` | Muestra del libro de referencia. |

## Seguridad

El sitio es estático: no tiene servidor propio, formularios, cuentas ni
analítica, y no solicita fuentes, scripts ni imágenes a dominios de
terceros. El flujo de publicación aplica estas medidas:

-   Permisos mínimos del `GITHUB_TOKEN`; solo el trabajo de despliegue
    recibe `pages: write` e `id-token: write`.
-   Acciones de GitHub fijadas a un commit completo.
-   Dependencias de Python instaladas con versiones y hashes fijos.
-   Análisis con CodeQL y actualizaciones automáticas con Dependabot.

Para reportar una vulnerabilidad, consulta [`SECURITY.md`](SECURITY.md).

## Libro de referencia

**NETWORKING — Fundamentos, Arquitecturas y Despliegue Práctico**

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

*NETWORKING LAB- Teórico-Práctico.*
