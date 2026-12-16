---
title: "LABORATORIO 04 · DIRECCIONAMIENTO IP Y SUBREDES"
description: 'Direccionamiento IP y Subredes: IPv4, CIDR, máscaras de red, subnetting, VLSM, rangos de direcciones, gateways y enrutamiento entre subredes.'
---

<p class="tema-eyebrow">LABORATORIO 04</p>

# DIRECCIONAMIENTO IP Y SUBREDES

<p class="tema-meta"><span>21 secciones</span><span>1 diagrama</span><span>4 tablas</span></p>

## Un concepto nuevo

La oficina de Networking SecOps sigue creciendo. Ahora los empleados se han organizado en dos departamentos —Ventas e IT— y el administrador necesita separar su tráfico: cada grupo debe tener su propio espacio de direcciones, pero ambos deben poder comunicarse entre sí y salir a Internet. En este laboratorio dividirás la red en subredes con VLSM, asignarás direcciones a cada departamento y configurarás el router como *gateway* de cada una.

## Introducción técnica

Cuando todos los equipos comparten una sola subred, el tráfico entre grupos no puede distinguirse ni controlarse. Dividir el direccionamiento en subredes convierte el tráfico entre ellas en tráfico **enrutado**, sobre el que pueden aplicarse políticas, y permite repartir el espacio de direcciones según las necesidades reales de cada grupo.

Este laboratorio calcula las subredes con VLSM a partir de `10.0.0.0/24`, las asigna a dos grupos (Ventas e IT) y configura el router como *gateway* de cada una.

!!! warning "Subred IP no es lo mismo que VLAN"
    Una **subred IP** es una división lógica de **capa 3**; una **VLAN** es una división lógica de **capa 2** (dominio de broadcast). Suelen asociarse una VLAN con una subred IP, pero no son conceptos equivalentes. En este laboratorio solo dividimos el direccionamiento (capa 3): todos los equipos siguen conectados al **mismo bridge**, es decir, al mismo dominio de broadcast. Reducir los dominios de broadcast exigirá VLAN (laboratorio 05).

## Objetivos de aprendizaje

Al terminar este laboratorio deberías poder:

- calcular subredes con VLSM: ordenar los requerimientos de mayor a menor, elegir el prefijo y alinear los bloques sin solapamientos;
- explicar con la operación AND cómo un equipo decide si un destino es local o debe ir al *gateway*;
- distinguir subred IP (capa 3) de VLAN (capa 2) y explicar por qué aquí el dominio de broadcast sigue siendo uno;
- verificar el diseño con `ip route get`, `ip neigh` y capturas.

### Conocimientos previos y relación con la práctica anterior

- **Conocimientos previos:** Direccionamiento IPv4: lo necesario (dirección, máscara, prefijo, red, broadcast y hosts utilizables) se resume en «Fundamento necesario». Conceptos de los laboratorios 01 a 03: ARP, bridge y *gateway*.
- **Relación con la práctica anterior:** *Escenario nuevo con limpieza previa.* El Paso 1 comprueba el estado anterior; el Paso 2 detecta, y elimina con confirmación, los recursos que coinciden con los nombres de esta práctica; el Paso 3 crea su propia topología. Reutiliza conceptos, no recursos.

## Estado inicial

- Todos los clientes están en la misma subred `10.0.1.0/24`.
- Se necesitan dos subredes, una para Ventas y otra para IT, más un segmento `/30` entre el router y el switch.
- El router debe encaminar entre las subredes que tiene conectadas.

## Resultado que se construirá

Quedan dos subredes con tamaño ajustado a su número de equipos, un segmento `/30` de gestión y un router con una dirección por subred sobre su única interfaz hacia el switch. Se verifica la comunicación dentro de cada subred, entre subredes y hacia Internet, y se examina la relación entre red, subred y host.

## Herramientas necesarias

-   Linux con privilegios de superusuario.
-   Comandos: `ip`, `ping`, `tcpdump`, `ipcalc` (opcional).
-   Conocimientos de subnetting y notación [CIDR](https://www.rfc-editor.org/rfc/rfc4632).

## Diseño de subredes

**Red base:** `10.0.0.0/24`. Las tres subredes se calculan **dentro** de este bloque. La asignación es un **ejemplo de reparto de direcciones**, no una arquitectura obligatoria para todas las empresas.

**Requisitos:**

-   Subred 1: Ventas → 10 hosts + 1 *gateway* = 11 direcciones (mínimo /28 → 14 hosts útiles).
-   Subred 2: IT → 5 hosts + 1 *gateway* = 6 direcciones (mínimo /29 → 6 hosts útiles).
-   Subred 3: Enlace de gestión router-switch → 2 direcciones, router y switch (mínimo /30 → 2 hosts útiles).

**Debe recordarse:** el *gateway* y cualquier equipo de infraestructura también consumen una dirección útil. Al dimensionar una subred, cuéntalos junto con los clientes.

**Cálculo VLSM:**

| Subred | Hosts Necesarios | Máscara | Tamaño del Bloque | Dirección de Red | Rango de Hosts | Broadcast |
|--------|------------------|---------|-------------------|------------------|----------------|-----------|
| Ventas | 10 (+1 gateway) | /28 | 16 | 10.0.0.0/28 | 10.0.0.1 - 10.0.0.14 | 10.0.0.15 |
| IT | 5 (+1 gateway) | /29 | 8 | 10.0.0.16/29 | 10.0.0.17 - 10.0.0.22 | 10.0.0.23 |
| Enlace Router-Switch | 2 | /30 | 4 | 10.0.0.24/30 | 10.0.0.25 - 10.0.0.26 | 10.0.0.27 |

**Quién usa cada dirección y por qué:**

| Subred | Hosts (clientes) | Gateway | Motivo |
|--------|------------------|---------|--------|
| Ventas `10.0.0.0/28` | `10.0.0.1` – `10.0.0.3` (los de la demostración; el rango admite hasta `.13`) | `10.0.0.14` (última útil) | Convención de este laboratorio: se reserva la **última** dirección útil para el router y las primeras para los equipos. |
| IT `10.0.0.16/29` | `10.0.0.17` – `10.0.0.19` (admite hasta `.21`) | `10.0.0.22` (última útil) | Misma convención. |
| Enlace `10.0.0.24/30` | — | Router `10.0.0.25`, switch `10.0.0.26` | Las dos únicas direcciones útiles identifican ambos extremos. |

La convención «primera dirección útil = gateway» es habitual, pero no obligatoria: lo importante es que sea una dirección fija, documentada y **no asignada a un cliente**.

### Cálculo VLSM y operación AND

Los prefijos no se eligen por intuición. Para cada subred:

1. Cuenta los hosts requeridos, incluidos gateway, servidores e interfaces de infraestructura.
2. Ordena los requerimientos de mayor a menor para evitar fragmentar el espacio.
3. Se busca el menor número de bits de host `h` que cumpla `2^h - 2 >= hosts` (para subredes IPv4 convencionales; `/31` punto a punto es una excepción específica).
4. Se calcula el prefijo `/(32-h)` y el tamaño del bloque `2^h` direcciones.
5. Alinea la siguiente dirección de red al múltiplo del tamaño de bloque, determina broadcast y rango usable, y se verifica que no haya solapamientos.

La decisión de red local se obtiene con una operación AND bit a bit entre IP y máscara: `1 AND 1 = 1`; cualquier otro par produce `0`. Por ejemplo, `10.0.0.18 AND 255.255.255.248 = 10.0.0.16`, por lo que `10.0.0.18/29` pertenece a `10.0.0.16/29`. Si el destino AND máscara produce otra red, el host no hace ARP por el destino: consulta la tabla de rutas y resuelve por ARP la MAC del siguiente salto (normalmente el gateway).

Antes de configurar, valida cada subred con una calculadora CIDR o con Python; después confirma en Linux con `ip route get DESTINO`, `ip route show table main` y `ip neigh show`. La calculadora verifica el cálculo, pero no sustituye el razonamiento sobre gateway y rutas.

## Fundamento necesario

Antes de calcular subredes conviene fijar cinco ideas:

- Una **dirección IPv4** son 32 bits escritos como cuatro octetos, por ejemplo `10.0.0.18`.
- La **máscara** (`255.255.255.248`) o el **prefijo CIDR** (`/29`) indica cuántos bits identifican la red; los restantes identifican al host. En `/29` hay 29 bits de red y 3 de host.
- Con `h` bits de host, la subred tiene `2^h` direcciones. La primera es la **dirección de red** y la última la de **broadcast**, así que quedan `2^h − 2` utilizables: en un `/29` hay 8 direcciones y 6 utilizables.
- Para decidir si un destino es local, el equipo aplica la máscara a la dirección (AND bit a bit) y compara con sus redes conectadas: si coincide, resuelve su MAC por ARP; si no, envía el paquete al *gateway*.
- **VLSM** no es otra tecnología: consiste en repartir un bloque con prefijos de distinto tamaño según las necesidades de cada grupo.

## Topología

![Diagrama 06. Topología](../../assets/diagramas/dg-06-claro.svg#only-light)
![Diagrama 06. Topología](../../assets/diagramas/dg-06-oscuro.svg#only-dark)

**Nota sobre la topología (qué diseño se representa):** el router se conecta al switch mediante **un único enlace** (`veth-rs`) que es un **puerto de acceso sin etiquetas** del bridge. **No es un enlace troncal** con VLAN y subinterfaces; ese diseño es distinto y se estudia en el laboratorio 05. Dos consecuencias:

-   Todos los equipos (Ventas, IT, el switch y el router) comparten **un único dominio de broadcast**. Los clientes de subredes distintas *podrían* comunicarse directamente a nivel de enlace si se les configurara una dirección de la otra subred; lo que se les impide es hacerlo por IP, porque cada uno solo considera «local» su propia subred y manda lo demás al gateway.
-   La subred `/30` **no es un enlace de tránsito de capa 3** entre dos redes: es el direccionamiento de **gestión** del switch (`10.0.0.26`) y de una de las direcciones del router (`10.0.0.25`), ambos sobre el mismo segmento de capa 2. Se incluye para practicar VLSM y para dar al switch una IP de administración.

## Construcción de la red

### Paso 1: Verificar el estado actual

Asegurémonos de que los laboratorios anteriores están funcionando:

```bash
# Verificar namespaces
ip netns list

# Verificar conectividad
ip netns exec cliente1 ping -c 2 10.0.1.3
```

### Paso 2: Preparar el entorno

El bloque detecta los nombres que utiliza este laboratorio, muestra los recursos existentes y solicita confirmación antes de eliminarlos.

```bash
(
# Entre paréntesis: si una comprobación falla, `exit` termina solo este bloque y no cierra tu sesión.
# Inventario único de recursos administrados por este laboratorio.
RECURSOS_LAB=(
  "ns:cliente1" "ns:cliente2" "ns:cliente3" "ns:cliente4" "ns:router" "ns:switch"
  "ns:ventas1" "ns:ventas2" "ns:ventas3" "ns:ventas4" "ns:it1" "ns:it2" "ns:it3"
  "link:veth-c1" "link:veth-c2" "link:veth-c3" "link:veth-c4"
  "link:veth-v1" "link:veth-v2" "link:veth-v3" "link:veth-v4"
  "link:veth-i1" "link:veth-i2" "link:veth-i3" "link:veth-sr" "link:veth-host"
  "marker:/tmp/lab04-host-route.added"
)
EXISTENTES=""; IF_EXISTENTES=""; ROUTE_MARKER=0
for recurso in "${RECURSOS_LAB[@]}"; do
  tipo=${recurso%%:*}; nombre=${recurso#*:}
  case "$tipo" in
    ns) if ip netns list | awk '{print $1}' | grep -Fxq "$nombre"; then EXISTENTES="$EXISTENTES $nombre"; fi ;;
    link) if ip link show "$nombre" >/dev/null 2>&1; then IF_EXISTENTES="$IF_EXISTENTES $nombre"; fi ;;
    marker) [ -f "$nombre" ] && ROUTE_MARKER=1 ;;
  esac
done
# No borrar por nombre: cada namespace debe llevar la marca escrita al crearlo el proyecto.
NS_SIN_MARCA=""
for ns in $EXISTENTES; do
  if [ "$(sudo ip netns exec "$ns" cat /sys/class/net/lo/ifalias 2>/dev/null)" != networking-lab-owned ]; then
    NS_SIN_MARCA="$NS_SIN_MARCA $ns"
  fi
done
if [ -n "$NS_SIN_MARCA" ]; then
  echo "Se aborta sin borrar namespaces sin marca de propiedad:$NS_SIN_MARCA"
  echo "Comprueba manualmente su origen; no se eliminarán por coincidencia de nombre."
  exit 1
fi
IF_SIN_MARCA=""
for dev in $IF_EXISTENTES; do
  if [ "$(cat /sys/class/net/$dev/ifalias 2>/dev/null)" != networking-lab-lab-04 ]; then
    IF_SIN_MARCA="$IF_SIN_MARCA $dev"
  fi
done
if [ "$(cat /sys/class/net/veth-host/ifalias 2>/dev/null)" = networking-lab-lab-02 ]; then
  echo "veth-host pertenece a Lab02 y sus reglas del host siguen activas: ejecuta primero «Revertir los cambios del host» del laboratorio 02."
fi
if [ -n "$IF_SIN_MARCA" ]; then
  echo "Se aborta: interfaces sin marca de propiedad:$IF_SIN_MARCA"
  exit 1
fi

for f in /tmp/lab04-ip_forward.orig /tmp/lab04-host-nat.added /tmp/lab04-forward-out.added /tmp/lab04-forward-in.added; do
  if [ -e "$f" ]; then echo "Existe el marcador $f; ejecuta la reversión completa de Lab04 antes de repetirlo."; exit 1; fi
done
for ns in $EXISTENTES; do
  PIDS=$(sudo ip netns pids "$ns" 2>/dev/null || true)
  if [ -n "$PIDS" ]; then echo "$ns tiene procesos activos ($PIDS); deténlos desde su práctica propietaria antes de limpiar."; exit 1; fi
done
printf 'Namespaces existentes: %s\nInterfaces existentes: %s\nRuta del laboratorio registrada: %s\n' "${EXISTENTES:-(ninguno)}" "${IF_EXISTENTES:-(ninguna)}" "${ROUTE_MARKER:-0}"
if [ -n "$EXISTENTES$IF_EXISTENTES" ] || [ "$ROUTE_MARKER" = 1 ]; then
  read -r -p "¿Eliminar únicamente estos recursos del laboratorio 04? (s/N) " CONFIRMAR
  if [ "$CONFIRMAR" != s ]; then echo "Cancelado"; exit 1; fi
  for ns in $EXISTENTES; do
    if [ "$(sudo ip netns exec "$ns" cat /sys/class/net/lo/ifalias 2>/dev/null)" = networking-lab-owned ]; then
      ip netns del "$ns" 2>/dev/null || true
    else
      echo "Se conserva $ns: no tiene la marca de propiedad Networking Lab."
    fi
  done
  if [ -f /tmp/lab04-host-route.added ]; then
    ip route del 10.0.0.0/24 via 192.168.1.2 2>/dev/null || true
    rm -f /tmp/lab04-host-route.added
  fi
  for dev in $IF_EXISTENTES; do
    if [ "$(cat /sys/class/net/$dev/ifalias 2>/dev/null)" = networking-lab-lab-04 ]; then ip link del "$dev" 2>/dev/null || true
    else echo "Se conserva $dev: no tiene la marca exacta de Lab04."
    fi
  done
fi
)
```

### Paso 3: Crear namespaces

```bash
# Router
ip netns add router
ip netns exec router ip link set lo alias networking-lab-owned

# Switch (bridge)
ip netns add switch
ip netns exec switch ip link set lo alias networking-lab-owned

# Clientes del departamento Ventas (3 para demostración)
ip netns add ventas1
ip netns exec ventas1 ip link set lo alias networking-lab-owned
ip netns add ventas2
ip netns exec ventas2 ip link set lo alias networking-lab-owned
ip netns add ventas3
ip netns exec ventas3 ip link set lo alias networking-lab-owned

# Clientes del departamento IT (3 para demostración)
ip netns add it1
ip netns exec it1 ip link set lo alias networking-lab-owned
ip netns add it2
ip netns exec it2 ip link set lo alias networking-lab-owned
ip netns add it3
ip netns exec it3 ip link set lo alias networking-lab-owned
```

### Paso 4: Crear el bridge en el switch

```bash
# Crear bridge
ip netns exec switch ip link add br0 type bridge
ip netns exec switch ip link set br0 up
```

### Paso 5: Conectar clientes de Ventas al switch

```bash
# Ventas 1
ip link add veth-v1 type veth peer name veth-sv1
ip link set veth-v1 alias networking-lab-lab-04
ip link set veth-sv1 alias networking-lab-lab-04
ip link set veth-v1 netns ventas1
ip link set veth-sv1 netns switch
ip netns exec ventas1 ip addr add 10.0.0.1/28 dev veth-v1
ip netns exec ventas1 ip link set veth-v1 up
ip netns exec ventas1 ip link set lo up
ip netns exec ventas1 ip route add default via 10.0.0.14
ip netns exec switch ip link set veth-sv1 master br0
ip netns exec switch ip link set veth-sv1 up

# Ventas 2
ip link add veth-v2 type veth peer name veth-sv2
ip link set veth-v2 alias networking-lab-lab-04
ip link set veth-sv2 alias networking-lab-lab-04
ip link set veth-v2 netns ventas2
ip link set veth-sv2 netns switch
ip netns exec ventas2 ip addr add 10.0.0.2/28 dev veth-v2
ip netns exec ventas2 ip link set veth-v2 up
ip netns exec ventas2 ip link set lo up
ip netns exec ventas2 ip route add default via 10.0.0.14
ip netns exec switch ip link set veth-sv2 master br0
ip netns exec switch ip link set veth-sv2 up

# Ventas 3
ip link add veth-v3 type veth peer name veth-sv3
ip link set veth-v3 alias networking-lab-lab-04
ip link set veth-sv3 alias networking-lab-lab-04
ip link set veth-v3 netns ventas3
ip link set veth-sv3 netns switch
ip netns exec ventas3 ip addr add 10.0.0.3/28 dev veth-v3
ip netns exec ventas3 ip link set veth-v3 up
ip netns exec ventas3 ip link set lo up
ip netns exec ventas3 ip route add default via 10.0.0.14
ip netns exec switch ip link set veth-sv3 master br0
ip netns exec switch ip link set veth-sv3 up
```

### Paso 6: Conectar clientes de IT al switch

```bash
# IT 1
ip link add veth-i1 type veth peer name veth-si1
ip link set veth-i1 alias networking-lab-lab-04
ip link set veth-si1 alias networking-lab-lab-04
ip link set veth-i1 netns it1
ip link set veth-si1 netns switch
ip netns exec it1 ip addr add 10.0.0.17/29 dev veth-i1
ip netns exec it1 ip link set veth-i1 up
ip netns exec it1 ip link set lo up
ip netns exec it1 ip route add default via 10.0.0.22
ip netns exec switch ip link set veth-si1 master br0
ip netns exec switch ip link set veth-si1 up

# IT 2
ip link add veth-i2 type veth peer name veth-si2
ip link set veth-i2 alias networking-lab-lab-04
ip link set veth-si2 alias networking-lab-lab-04
ip link set veth-i2 netns it2
ip link set veth-si2 netns switch
ip netns exec it2 ip addr add 10.0.0.18/29 dev veth-i2
ip netns exec it2 ip link set veth-i2 up
ip netns exec it2 ip link set lo up
ip netns exec it2 ip route add default via 10.0.0.22
ip netns exec switch ip link set veth-si2 master br0
ip netns exec switch ip link set veth-si2 up

# IT 3
ip link add veth-i3 type veth peer name veth-si3
ip link set veth-i3 alias networking-lab-lab-04
ip link set veth-si3 alias networking-lab-lab-04
ip link set veth-i3 netns it3
ip link set veth-si3 netns switch
ip netns exec it3 ip addr add 10.0.0.19/29 dev veth-i3
ip netns exec it3 ip link set veth-i3 up
ip netns exec it3 ip link set lo up
ip netns exec it3 ip route add default via 10.0.0.22
ip netns exec switch ip link set veth-si3 master br0
ip netns exec switch ip link set veth-si3 up
```

### Paso 7: Conectar el switch al router (enlace /30)

```bash
# Crear par veth switch-router
ip link add veth-sr type veth peer name veth-rs
ip link set veth-sr alias networking-lab-lab-04
ip link set veth-rs alias networking-lab-lab-04
ip link set veth-sr netns switch
ip link set veth-rs netns router

# El puerto hacia el router es un puerto más del bridge (capa 2, sin IP propia)
ip netns exec switch ip link set veth-sr master br0
ip netns exec switch ip link set veth-sr up

# IP de gestión del switch en el bridge (enlace /30 con el router)
ip netns exec switch ip addr add 10.0.0.26/30 dev br0
ip netns exec switch ip route add default via 10.0.0.25

# Configurar el router: enlace /30 y una IP de gateway por cada subred
ip netns exec router ip link set veth-rs up
ip netns exec router ip addr add 10.0.0.25/30 dev veth-rs
ip netns exec router ip addr add 10.0.0.14/28 dev veth-rs   # gateway de Ventas
ip netns exec router ip addr add 10.0.0.22/29 dev veth-rs   # gateway de IT
```

!!! info "Por qué el router tiene tres IP en una misma interfaz"
    Todos los equipos cuelgan del mismo bridge (sin VLAN), así que el router debe tener, en esa única interfaz, una dirección dentro de cada subred para actuar como su *gateway*. Las VLAN del laboratorio 05 resolverán esto de forma limpia, con una subinterfaz por segmento.

### Paso 8: Configurar NAT y enrutamiento en el router

El router necesita saber cómo llegar a las subredes de Ventas e IT y tener NAT hacia Internet.

```bash
(
# Entre paréntesis: si una comprobación falla, `exit` termina solo este bloque y no cierra tu sesión.
# Interfaz real de salida del host (eth0, enp0s3, wlan0, tun0…): se detecta antes de tocar nada.
WAN_IF=$(ip -4 route get 8.8.8.8 2>/dev/null | awk '{for (i=1;i<=NF;i++) if ($i=="dev") {print $(i+1); exit}}')
if [ -z "$WAN_IF" ]; then echo "No se pudo determinar la interfaz de salida (ip route get 8.8.8.8). Revisa la ruta por defecto del host."; exit 1; fi
echo "Interfaz de salida del host: $WAN_IF"

# Habilitar forwarding
ip netns exec router sysctl -w net.ipv4.ip_forward=1

# Las subredes de Ventas, IT y el enlace /30 ya son redes conectadas al router
# (por las IP de veth-rs): no necesitan rutas estáticas.

# CAMBIO EN EL HOST: el valor original de ip_forward se guarda antes de activarlo
# y se restaura en «Revertir los cambios del host».
# Configurar NAT (asumiendo que el host tiene una interfaz con Internet)
# En este laboratorio, simulamos Internet con el host
if [ -e /sys/class/net/veth-host ]; then
  echo "veth-host ya existe; comprueba y revierte el laboratorio anterior antes de continuar."
  exit 1
fi
ip link add veth-host type veth peer name veth-wan
ip link set veth-host alias networking-lab-lab-04
ip link set veth-wan alias networking-lab-lab-04
ip link set veth-wan netns router
ip netns exec router ip addr add 192.168.1.2/24 dev veth-wan
ip netns exec router ip link set veth-wan up
ip addr add 192.168.1.1/24 dev veth-host
ip link set veth-host up

# Ruta por defecto del router hacia el host (sin ella no hay salida a Internet)
ip netns exec router ip route add default via 192.168.1.1

# El host reenvía y traduce el tráfico hacia la red real; la interfaz se guarda para que la reversión use la misma
echo "$WAN_IF" > /tmp/lab04-wan_if
if [ ! -e /tmp/lab04-ip_forward.orig ]; then
  sysctl -n net.ipv4.ip_forward > /tmp/lab04-ip_forward.orig
fi
sysctl -w net.ipv4.ip_forward=1
if ! iptables -C FORWARD -i veth-host -o "$WAN_IF" -s 192.168.1.0/24 -j ACCEPT 2>/dev/null; then
  iptables -I FORWARD 1 -i veth-host -o "$WAN_IF" -s 192.168.1.0/24 -j ACCEPT && touch /tmp/lab04-forward-out.added
fi
if ! iptables -C FORWARD -i "$WAN_IF" -o veth-host -d 192.168.1.0/24 -m conntrack --ctstate RELATED,ESTABLISHED -j ACCEPT 2>/dev/null; then
  iptables -I FORWARD 1 -i "$WAN_IF" -o veth-host -d 192.168.1.0/24 -m conntrack --ctstate RELATED,ESTABLISHED -j ACCEPT && touch /tmp/lab04-forward-in.added
fi
if ! iptables -t nat -C POSTROUTING -s 192.168.1.0/24 -o "$WAN_IF" -j MASQUERADE 2>/dev/null; then
  iptables -t nat -A POSTROUTING -s 192.168.1.0/24 -o "$WAN_IF" -j MASQUERADE && touch /tmp/lab04-host-nat.added
fi

# NAT
ip netns exec router iptables -t nat -A POSTROUTING -o veth-wan -j MASQUERADE
ip netns exec router iptables -A FORWARD -i veth-rs -o veth-wan -j ACCEPT
ip netns exec router iptables -A FORWARD -i veth-wan -o veth-rs -m conntrack --ctstate RELATED,ESTABLISHED -j ACCEPT

# Ruta opcional del host hacia las redes del laboratorio
if ! ip route show 10.0.0.0/24 | grep -q 'via 192.168.1.2'; then
  ip route add 10.0.0.0/24 via 192.168.1.2 && touch /tmp/lab04-host-route.added
fi
)
```

### Paso 9: Verificar conectividad dentro de la misma subred

```bash
# Ventas 1 a Ventas 2 (misma subred)
ip netns exec ventas1 ping -c 4 10.0.0.2

# IT 1 a IT 2 (misma subred)
ip netns exec it1 ping -c 4 10.0.0.18
```

**Resultado esperado:** 0% de pérdida (comunicación directa a través del switch).

### Paso 10: Verificar conectividad entre subredes

```bash
# Ventas 1 a IT 1 (diferente subred)
ip netns exec ventas1 ping -c 4 10.0.0.17
```

**Resultado esperado:** 0% de pérdida (el tráfico pasa por el router).

### Paso 11: Verificar conectividad a Internet

```bash
# Ventas 1 a Internet
ip netns exec ventas1 ping -c 4 8.8.8.8

# IT 1 a Internet
ip netns exec it1 curl -I http://google.com
```

Si `curl` no resuelve el nombre, se consulta la nota «DNS dentro de un namespace» del laboratorio 02.

**Resultado esperado:** Respuestas exitosas (si el host tiene salida real a Internet).

### Paso 11b: Pruebas negativas

Comprobar lo que **debe fallar** confirma que el diseño funciona por las razones correctas.

```bash
# 1. Sin gateway no hay camino hacia otra subred
ip netns exec ventas1 ip route del default
ip netns exec ventas1 ping -c 2 -W 1 10.0.0.17      # Network is unreachable
ip netns exec ventas1 ping -c 2 10.0.0.2            # sigue funcionando: misma subred, no necesita gateway
ip netns exec ventas1 ip route add default via 10.0.0.14   # restaurar

# 2. Dirección válida de la subred IT, pero sin ningún equipo
ip netns exec ventas1 ping -c 1 -W 5 10.0.0.20      # Destination Host Unreachable (llega tras ~3 s de ARP sin respuesta)
```

**Por qué ocurre:** en la prueba 1 el kernel no tiene ninguna ruta hacia `10.0.0.17` (queda fuera de `10.0.0.0/28`), por eso falla de inmediato y sin enviar nada; dentro de la propia subred no hace falta gateway. En la prueba 2 el paquete sí llega al router, pero este no obtiene respuesta ARP de `10.0.0.20` y devuelve un ICMP *host unreachable*: la subred existe, el equipo no.

### Experimento: máscara incorrecta y decisión de siguiente salto

Se añade temporalmente `10.0.0.9/28` a `ventas2` (dirección libre dentro de Ventas). Se observa la decisión correcta y luego se reduce la máscara de `ventas1` de `/28` a `/29`: el destino `.9` quedará fuera del prefijo local y, como el gateway `.14` tampoco cabe en un `/29` (`10.0.0.0/29` llega solo hasta `.7`), el host se queda sin ruta. Las interfaces de este laboratorio son `veth-v1` y `veth-v2`:

```bash
sudo ip netns exec ventas2 ip addr add 10.0.0.9/28 dev veth-v2
sudo ip netns exec ventas1 ip route get 10.0.0.9

sudo ip netns exec ventas1 ip addr del 10.0.0.1/28 dev veth-v1
sudo ip netns exec ventas1 ip addr add 10.0.0.1/29 dev veth-v1
sudo ip netns exec ventas1 ip route show                          # ya no hay ruta por defecto
sudo ip netns exec ventas1 ip route get 10.0.0.9                  # Network is unreachable
sudo ip netns exec ventas1 ip route add default via 10.0.0.14     # Nexthop has invalid gateway
sudo ip netns exec ventas1 ip neigh show

# Reversión exacta: la dirección /28 y también la ruta por defecto que se perdió.
sudo ip netns exec ventas1 ip addr del 10.0.0.1/29 dev veth-v1
sudo ip netns exec ventas1 ip addr add 10.0.0.1/28 dev veth-v1
sudo ip netns exec ventas1 ip route add default via 10.0.0.14
sudo ip netns exec ventas2 ip addr del 10.0.0.9/28 dev veth-v2
```

**Resultado esperado:** con `/28`, `10.0.0.9` es local y se resuelve directamente por ARP; con `/29`, queda fuera del prefijo local y `ip route get` responde `Network is unreachable`: al quitar la única dirección de `veth-v1` el kernel retiró también la ruta por defecto, y no se puede volver a crear mientras `10.0.0.14` quede fuera de la subred (`Nexthop has invalid gateway`). La reversión restaura la dirección **y** la ruta por defecto, y se ejecuta incluso si una prueba falla.

## Observación y análisis

### Paso 12: Ver las tablas de enrutamiento

```bash
# Ruta en Ventas 1
ip netns exec ventas1 ip route show

# Ruta en el router
ip netns exec router ip route show
```

**Análisis:**

- Los clientes tienen una ruta por defecto hacia su gateway.
- El router tiene una ruta *conectada* por cada subred (por las IP de `veth-rs`) y una ruta por defecto hacia el host.

### Paso 13: Capturar tráfico entre subredes

```bash
# Capturar en el router (interfaz hacia el switch)
ip netns exec router tcpdump -i veth-rs -n icmp
```

En otra terminal:

```bash
ip netns exec ventas1 ping -c 1 10.0.0.17
```

**Interpretación:**

1.  El paquete sale de Ventas 1 con origen 10.0.0.1 y destino 10.0.0.17.
2.  **Es Ventas 1 quien decide** que 10.0.0.17 no está en su subred (`10.0.0.0/28`) y, por su ruta por defecto, envía la trama con IP destino 10.0.0.17 pero **MAC destino = la del gateway** (`10.0.0.14`, resuelta por ARP). El switch no examina direcciones IP: conmuta la trama por la MAC.
3.  El router recibe el paquete, se consulta su tabla de enrutamiento (10.0.0.17 pertenece a la red conectada `10.0.0.16/29`) y lo reenvía **por la misma interfaz** con una nueva trama (MAC origen: la del router; MAC destino: la de IT 1). Por entrar y salir por la misma interfaz, Linux puede enviar a Ventas 1 un *ICMP redirect* (aviso de que existe un camino más directo). Si el cliente lo acepta, que es lo habitual por defecto, los paquetes siguientes pueden ir directamente a IT 1 sin pasar por el router; por eso este rebote se observa con claridad en el primer `ping` (`-c 1`) tras vaciar la caché ARP.
4.  El switch conmuta esa trama hacia el puerto de IT 1.

En la captura se ve cada ICMP **dos veces** (entrada y salida del router por `veth-rs`), con distintas MAC pero las mismas IP: es la huella de un router que reenvía por una sola interfaz (*[router-on-a-stick](https://www.cisco.com/c/en/us/support/docs/lan-switching/inter-vlan-routing/14976-50.html)* sin VLAN).

## Pruebas de comportamiento

### Prueba 1: Cálculo de subredes adicionales

La siguiente variación añade una subred **Administración** para 4 hosts y dimensiona su prefijo y rango de direcciones.

**Solución:**

- 4 hosts + 1 *gateway* = 5 direcciones → /29 (8 direcciones, 6 hosts útiles).
- Las direcciones `10.0.0.0`–`10.0.0.27` ya están asignadas. Un /29 debe empezar en un múltiplo de 8, y `10.0.0.28` no lo es (a partir de ahí solo cabe un /30). El siguiente bloque /29 libre es `10.0.0.32/29` (hosts `.33`–`.38`, broadcast `.39`).

### Prueba 2: Tabla ARP

```bash
# Ver tabla ARP en Ventas 1
ip netns exec ventas1 ip neigh show
```

### Prueba 3: Incorporación de un cliente

Se agrega un cuarto cliente al departamento Ventas (`10.0.0.4/28`) con su `veth` al bridge y el *gateway* de la subred. **Efecto esperado:** el cliente nuevo alcanza a los demás de Ventas directamente por ARP y a IT a través del router, sin tocar la configuración del router, porque la subred ya está conectada a él.

```bash
ip netns add ventas4
ip netns exec ventas4 ip link set lo alias networking-lab-owned
ip link add veth-v4 type veth peer name veth-sv4
ip link set veth-v4 alias networking-lab-lab-04
ip link set veth-sv4 alias networking-lab-lab-04
ip link set veth-v4 netns ventas4
ip link set veth-sv4 netns switch
ip netns exec ventas4 ip addr add 10.0.0.4/28 dev veth-v4
ip netns exec ventas4 ip link set veth-v4 up
ip netns exec ventas4 ip link set lo up
ip netns exec ventas4 ip route add default via 10.0.0.14
ip netns exec switch ip link set veth-sv4 master br0
ip netns exec switch ip link set veth-sv4 up

# Ida: a un cliente de Ventas (directo por ARP) y a IT (a través del router)
ip netns exec ventas4 ping -c 4 10.0.0.1
ip netns exec ventas4 ping -c 4 10.0.0.17
# Retorno: desde IT y desde otro cliente de Ventas hacia el cliente nuevo
ip netns exec it1 ping -c 4 10.0.0.4
ip netns exec ventas1 ping -c 4 10.0.0.4
```

Que el primer `ping` funcione no basta: la comunicación con IT solo queda demostrada si los paquetes también **vuelven**. Los dos últimos `ping` parten de otros equipos hacia `10.0.0.4`, de modo que comprueban que el router y el resto de la red conocen el camino de regreso hacia el cliente nuevo.

### Prueba 4: VLSM con tres departamentos y dos enlaces

Con el bloque `192.168.10.0/24`, diseña subredes para Ventas (**60** hosts), Soporte (**28**), Invitados (**12**) y dos enlaces punto a punto `/30`. Cuenta también la dirección del *gateway*.

??? success "Solución"
    Se asigna de mayor a menor, sin solapar:

    | Segmento | Hosts + gateway | Máscara | Subred | Rango útil |
    |----------|-----------------|---------|--------|------------|
    | Ventas | 61 | /26 (62 útiles) | 192.168.10.0/26 | .1 – .62 |
    | Soporte | 29 | /27 (30 útiles) | 192.168.10.64/27 | .65 – .94 |
    | Invitados | 13 | /28 (14 útiles) | 192.168.10.96/28 | .97 – .110 |
    | Enlace 1 | 2 | /30 | 192.168.10.112/30 | .113 – .114 |
    | Enlace 2 | 2 | /30 | 192.168.10.116/30 | .117 – .118 |

    Quedan libres desde `192.168.10.120` para crecer.

### Prueba 5: Dimensionamiento con crecimiento

La variación dimensiona Ventas para **25 equipos** con un crecimiento previsto del **50 %** en dos años, incluyendo el gateway.

??? success "Solución"
    25 × 1,5 ≈ 38 equipos + 1 gateway = 39 direcciones. `/27` ofrece 30 útiles (insuficiente); `/26` ofrece 62: **`/26`**. Dimensionar solo para hoy obliga a renumerar al crecer.

### Prueba 6: Detección de solapamientos

La comprobación de solapamiento contrasta `10.0.0.0/25` (Ventas) con `10.0.0.64/26` (IT).

??? success "Solución"
    **No.** `10.0.0.0/25` abarca `10.0.0.0`–`10.0.0.127`, y `10.0.0.64/26` (`.64`–`.127`) queda **dentro**: se solapan. IT podría ir en `10.0.0.128/26`.

## Diagnóstico de problemas frecuentes
| Error | Causa | Solución |
|-------|-------|----------|
| Clientes en diferentes subredes no pueden hacer ping | El router no tiene una IP de *gateway* en cada subred, o `ip_forward` vale 0. | Verificar `ip addr show dev veth-rs` en el router y `sysctl net.ipv4.ip_forward`. |
| `ping: connect: Network is unreachable` | Máscara de subred incorrecta. | Verificar `ip addr show` en el cliente. |
| No sale a Internet | NAT no configurado. | Verificar reglas de iptables y `ip_forward=1`. |

## Revertir los cambios del host

```bash
NS_LEFT=0
for ns in router switch ventas1 ventas2 ventas3 ventas4 it1 it2 it3; do
  if sudo ip netns list | awk '{print $1}' | grep -Fxq "$ns"; then
    if [ "$(sudo ip netns exec "$ns" cat /sys/class/net/lo/ifalias 2>/dev/null)" != networking-lab-owned ]; then echo "Se conserva $ns: no tiene la marca de propiedad Networking Lab."; NS_LEFT=1
    else
      PIDS=$(sudo ip netns pids "$ns" 2>/dev/null || true)
      if [ -n "$PIDS" ]; then echo "Se conserva $ns: quedan procesos activos ($PIDS); deténlos desde su terminal."; NS_LEFT=1; fi
    fi
  fi
done
if [ "$NS_LEFT" = 0 ]; then
  for ns in router switch ventas1 ventas2 ventas3 ventas4 it1 it2 it3; do
    if sudo ip netns list | awk '{print $1}' | grep -Fxq "$ns"; then sudo ip netns del "$ns" 2>/dev/null || true; fi
  done
  # Reglas del host: se retiran con la interfaz que se guardó al crearlas.
  WAN_IF=$(cat /tmp/lab04-wan_if 2>/dev/null)
  if [ -z "$WAN_IF" ] && { [ -f /tmp/lab04-host-nat.added ] || [ -f /tmp/lab04-forward-out.added ] || [ -f /tmp/lab04-forward-in.added ]; }; then
    echo "No se encontró /tmp/lab04-wan_if: revisa y retira a mano las reglas de Lab04 (iptables -t nat -S POSTROUTING; iptables -S FORWARD)."
  fi
  if [ -n "$WAN_IF" ]; then
    if [ -f /tmp/lab04-host-nat.added ]; then iptables -t nat -D POSTROUTING -s 192.168.1.0/24 -o "$WAN_IF" -j MASQUERADE 2>/dev/null || true; rm -f /tmp/lab04-host-nat.added; fi
    if [ -f /tmp/lab04-forward-out.added ]; then iptables -D FORWARD -i veth-host -o "$WAN_IF" -s 192.168.1.0/24 -j ACCEPT 2>/dev/null || true; rm -f /tmp/lab04-forward-out.added; fi
    if [ -f /tmp/lab04-forward-in.added ]; then iptables -D FORWARD -i "$WAN_IF" -o veth-host -d 192.168.1.0/24 -m conntrack --ctstate RELATED,ESTABLISHED -j ACCEPT 2>/dev/null || true; rm -f /tmp/lab04-forward-in.added; fi
    rm -f /tmp/lab04-wan_if
  fi
  if [ -f /tmp/lab04-ip_forward.orig ]; then sysctl -w net.ipv4.ip_forward="$(cat /tmp/lab04-ip_forward.orig)"; rm -f /tmp/lab04-ip_forward.orig; fi
  if [ -f /tmp/lab04-host-route.added ]; then ip route del 10.0.0.0/24 via 192.168.1.2 2>/dev/null || true; rm -f /tmp/lab04-host-route.added; fi
  if [ "$(cat /sys/class/net/veth-host/ifalias 2>/dev/null)" = networking-lab-lab-04 ]; then ip link del veth-host; fi
  for f in /sys/class/net/*/ifalias; do
    [ -r "$f" ] || continue
    [ "$(cat "$f")" = networking-lab-lab-04 ] || continue
    dev=${f%/ifalias}; dev=${dev##*/}
    ip link del "$dev" 2>/dev/null || true
  done
else echo "Se conservan reglas host, rutas, enlaces y marcadores: hay procesos activos en namespaces."; fi
```

## Profundización: cómo calcula un host su red local

Un host no decide si el destino es local por proximidad numérica ni por pertenecer al mismo edificio. Se aplica la máscara al origen y al destino y se comparan los prefijos:

\[\text{red} = \text{IP} \;\text{AND}\; \text{máscara}\]

Ejemplo: `10.0.0.18/29` pertenece a `10.0.0.16/29`. La máscara `/29` equivale a `255.255.255.248`; el tamaño del bloque en el último octeto es 8. El rango va de `.16` a `.23`, con hosts `.17`–`.22` y broadcast `.23`.

### Algoritmo VLSM verificable

1. Ordena los segmentos por demanda de hosts, de mayor a menor.
2. Se añade red y broadcast en IPv4 tradicional: para H hosts, busca el menor n tal que `2^n - 2 ≥ H`.
3. El prefijo es `32 - n`.
4. Se calcula el tamaño del bloque y alinea el inicio al múltiplo correspondiente.
5. Se asigna gateway y hosts sin usar red ni broadcast.
6. Se comprueba que los intervalos no se solapen y que caben en el bloque padre.
7. Reserva espacio de crecimiento y documenta las decisiones.

### Demostración de decisión local o gateway

```bash
sudo ip netns exec ventas1 ip route get 10.0.0.20
sudo ip netns exec ventas1 ip route get 10.0.0.30
sudo ip netns exec ventas1 ip route show
sudo ip netns exec ventas1 ip neigh show
```

El primer destino puede ser local según la máscara configurada; el segundo puede requerir gateway. Se cambia temporalmente la máscara en un cliente de laboratorio y se predice antes de probar: una máscara demasiado amplia puede hacer que el host intente ARP por un destino remoto; una demasiado estrecha puede enviar al gateway un destino que debería ser local. Se restaura la máscara al terminar.

**Evidencia:** cálculo binario de AND, tabla de subredes, `ip route get` antes/después y explicación de qué IP se resuelve por ARP (destino local o siguiente salto).

## Conceptos clave

| Concepto | Aplicación en el laboratorio |
|----------|------------------------------|
| Prefijo y máscara | Indican cuántos bits identifican la red |
| VLSM | Reparto de `10.0.0.0/24` en bloques de distinto tamaño, de mayor a menor |
| Operación AND | Decide si un destino es local o debe ir al *gateway* |
| Subred frente a VLAN | La subred es capa 3; aquí el dominio de broadcast sigue siendo único |
| Gateway | El router tiene una dirección por subred sobre su único enlace al switch |
| Solapamiento | Se detecta comprobando los rangos de cada bloque |

## Análisis técnico y decisiones

El host aplica la máscara a la dirección destino y se compara el prefijo resultante con sus redes conectadas. Si el destino pertenece a una red local, resuelve su MAC; de lo contrario, utiliza la ruta seleccionada, normalmente el gateway. Una máscara más corta puede hacer que el cliente considere locales direcciones que el resto de la red considera remotas, provocando ARP sin respuesta y rutas asimétricas. Una subred contiene direcciones de red, broadcast y direcciones utilizables; el tamaño del prefijo determina cuántas hay disponibles. VLSM permite ajustar el tamaño de cada segmento, pero requiere inventario y planificación de crecimiento. El direccionamiento de tamaño fijo simplifica la uniformidad, a costa de desperdiciar espacio o limitar capacidad.

## Qué no demuestra esta práctica

- La división en subredes IP no separa los dominios de broadcast: todos los equipos siguen en el mismo bridge.
- El segmento `/30` no es un enlace de tránsito de capa 3: es direccionamiento de gestión sobre el mismo segmento de capa 2.
- El único enlace entre router y switch es un puerto de acceso sin etiquetas, no un trunk con VLAN y subinterfaces (eso se estudia en el laboratorio 05).

## Comprensión y reflexión

Responde con tus propias palabras antes de abrir las respuestas orientativas. Un resultado correcto en la terminal no demuestra por sí solo que se haya comprendido el mecanismo.

**Nivel 1 — Reconocimiento.** ¿Cuántas direcciones utilizables tiene un `/28` y un `/29`? ¿Cuáles son la dirección de red y la de broadcast de `10.0.0.16/29`?

**Nivel 2 — Interpretación.** Con la operación AND, explica por qué `10.0.0.18/29` pertenece a `10.0.0.16/29` y qué ocurre si un cliente configura una máscara más corta de la que corresponde.

**Nivel 3 — Razonamiento.** Ventas crece de 14 a 20 equipos. ¿Qué prefijo necesita, por qué no cabe en el lugar actual del plan y cómo reorganizarías el reparto?

**Caso de diagnóstico.** Un equipo de IT no alcanza a uno de Ventas aunque ambos tienen *gateway* configurado. Aplica el [método de diagnóstico](../../04-REFERENCIA/diagnostico.md): síntoma, capa o mecanismo, herramientas, evidencia y conclusión técnica.

??? success "Respuestas orientativas"
    **Nivel 1.** `/28`: 16 direcciones, 14 utilizables. `/29`: 8 direcciones, 6 utilizables. En `10.0.0.16/29` la red es `10.0.0.16` y el broadcast `10.0.0.23`.

    **Nivel 2.** `10.0.0.18 AND 255.255.255.248 = 10.0.0.16`. Con una máscara más corta el cliente considera locales direcciones que no lo son: envía ARP sin respuesta en lugar de usar el *gateway*, y pueden aparecer rutas asimétricas.

    **Nivel 3.** Un `/27` ofrece 30 utilizables. Empezando en `10.0.0.0` abarcaría `.0` a `.31` y solaparía con IT y con el `/30`; hay que recalcular poniendo primero el bloque mayor y desplazando los demás.

    **Caso de diagnóstico.** Síntoma: sin comunicación entre subredes. Mecanismo: decisión local o *gateway*. Herramientas: `ip addr`, `ip route get`, `ip neigh`, `tcpdump arp`. Evidencia: ARP sin respuesta o máscara distinta de la prevista. Conclusión: corregir la máscara o el *gateway* del equipo.

## Estado final

Queda implementada la división en subredes con VLSM, con comunicación verificada dentro de cada una y entre ellas a través del router, que encamina porque tiene las redes directamente conectadas y no necesita rutas estáticas.

Límite: la división en subredes IP **no** separa los dominios de broadcast. Todos los equipos siguen colgados del mismo bridge.

# ¡Bien hecho!

La red de Networking SecOps ya está organizada en dos subredes: Ventas e IT tienen su propio espacio de direcciones y pueden comunicarse entre sí y con Internet a través del router. Has calculado el reparto con VLSM, has configurado el router como *gateway* de cada subred y has comprobado con pruebas positivas y negativas que el diseño funciona por las razones correctas. En el Laboratorio 05 separaremos también la capa 2 con VLAN para aislar los dominios de broadcast.

## Continuidad técnica

La empresa queda con dos subredes (Ventas e IT) y un segmento `/30` entre router y switch, todo en un mismo dominio de broadcast. En el laboratorio 05 se separa también la capa 2 con VLAN; el direccionamiento cambia a redes `/24` independientes porque allí se estudia la segmentación y no el reparto VLSM: son escenarios distintos.
