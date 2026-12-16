---
title: "LABORATORIO 12 · ARQUITECTURAS MODERNAS DE RED"
description: "Laboratorio 12 de NETWORKING Lab — Arquitecturas Modernas de Red."
---

<p class="tema-eyebrow">LABORATORIO 12</p>

# ARQUITECTURAS MODERNAS DE RED

<p class="tema-meta"><span>19 secciones</span><span>3 diagramas</span><span>12 tablas</span></p>

## Fuera de la oficina

La arquitectura empresarial tradicional ya funciona (laboratorio 11), pero Networking SecOps adopta un modelo de trabajo híbrido: parte de sus aplicaciones vive en la nube y sus usuarios trabajan desde fuera. En este laboratorio conectarás la sede con una red virtual de nube, publicarás aplicaciones con acceso mínimo por usuario y limitarás la comunicación entre servidores con microsegmentación.

## Introducción técnica

Cuando parte de las aplicaciones vive en la nube y los usuarios trabajan desde fuera, el perímetro deja de ser suficiente. Hacen falta conectividad privada entre sede y nube, acceso de cada usuario **solo a las aplicaciones que necesita** y límites entre servidores para que el compromiso de uno no se propague.

Este laboratorio representa esa arquitectura: una red local (`OnPremise`) conectada a una red virtual de nube (VPC), un *broker* con política por aplicación (modelo ZTNA simplificado) y microsegmentación entre servidores.

!!! warning "Qué es real y qué es simulado"
    - **Real y ejecutable:** conectividad híbrida OnPremise ↔ [VPC](https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html), acceso remoto con *política por aplicación* en un broker (modelo ZTNA simplificado con `iptables`) y **[microsegmentación](https://www.cisa.gov/zero-trust-maturity-model)** entre servidores.
    - **Simulado / conceptual:** el *Identity Provider* (solo se representa como un nodo alcanzable, no autentica a nadie) y **[SASE](https://www.cisco.com/site/us/en/learn/topics/security/what-is-secure-access-service-edge-sase.html)** ([SWG](https://www.cisa.gov/resources-tools/resources/cloud-security-technical-reference-architecture), [CASB](https://www.cisa.gov/resources-tools/resources/cloud-security-technical-reference-architecture), SD-WAN en un PoP): se explica en el análisis, pero no se construye. Un ZTNA real verifica identidad, dispositivo y contexto en cada conexión; aquí solo se emula la parte de *acceso mínimo por aplicación*.

!!! warning "Nube: abstracción didáctica, no la arquitectura real de AWS"
    La VPC se representa como un router Linux y EC2/RDS como *namespaces*. Es una **abstracción válida para enseñar**, pero no reproduce AWS: una **VPC** es una **red virtual definida en la infraestructura del proveedor** (con tablas de rutas, gateways, grupos de seguridad y ACL propios); una **instancia EC2** es un **recurso de cómputo**; **RDS** es un **servicio administrado de bases de datos** (no un host al que se accede por SSH); y la conectividad y la seguridad de AWS usan componentes específicos. **No debe equipararse un *namespace* Linux con una instancia administrada en la nube.**

## Objetivos de aprendizaje

Al terminar este laboratorio deberías poder:

- describir la conectividad híbrida entre una red local y una red virtual de nube;
- distinguir ZTNA (acceso por aplicación) de una VPN tradicional (acceso a una red) y situar Zero Trust, ZTNA y SASE;
- aplicar microsegmentación para limitar cada base de datos a su servidor y puerto;
- separar lo que se construye de lo que solo se representa (proveedor de identidad, SASE, AWS).

### Conocimientos previos y relación con la práctica anterior

- **Conocimientos previos:** Laboratorios 08 y 09 (firewall y VPN) y 11 (arquitectura). Zero Trust, ZTNA y SASE se desarrollan en el apartado de análisis.
- **Relación con la práctica anterior:** *Escenario nuevo.* Construye desde cero `OnPremise`, `AWS_VPC`, `ZTNA_Broker` y los demás namespaces. El Paso 0 solo retira recursos de Lab12; no elimina `br-wan` ni recursos de otras prácticas, cuya reversión se ejecuta por separado. El laboratorio 13 continúa sobre esta red.

## Mapa de conceptos y ruta de lectura

| Nivel | Contenido |
|-------|-----------|
| **Concepto principal** | Mínimo privilegio: cada usuario y cada servidor alcanza solo lo que necesita, con política por defecto de denegar |
| **Conceptos secundarios** | Conectividad híbrida entre sede y VPC; diferencia entre proveedor de identidad y *broker*; microsegmentación entre servidores |
| **Tecnologías comparativas** | VPN tradicional frente a ZTNA, conexión privada frente a VPN, y Zero Trust, ZTNA y SASE como modelo, tecnología y servicio |
| **Ampliación** | Grupos de seguridad y ACL de nube, subred pública y privada, componentes de una arquitectura ZTNA real |
| **Reservado para otras prácticas** | Autenticación real, MFA y emisión de tokens; SASE (SWG y CASB); VPN cifrada (laboratorio 09) |

El laboratorio tiene tres partes:

- **Parte A, infraestructura (Pasos 1 a 4):** sede, VPC y enlace híbrido.
- **Parte B, acceso por aplicación (Pasos 5 a 8):** *broker*, usuarios remotos, servicios de prueba y política del *broker*.
- **Parte C, microsegmentación y verificación (Pasos 9 y 10).**

**Ruta recomendada en una primera lectura:** la parte B con «Regla a regla» y la matriz de acceso; después la parte C. La parte A prepara el escenario y puede leerse más rápido.

## Estado inicial

- Parte de las aplicaciones permanece en la sede y parte se aloja en la nube.
- La sede y la nube deben comunicarse de forma privada.
- Los usuarios remotos deben llegar solo a las aplicaciones que necesitan.
- Un servidor comprometido no debe poder moverse libremente hacia los demás.

## Resultado que se construirá

Quedan operativos el enrutamiento entre `OnPremise` y la VPC, un *broker* que permite a cada usuario alcanzar únicamente su aplicación y una microsegmentación que limita cada base de datos a su servidor y a su puerto (3306 en la sede, 5432 en la nube). Se comprueban los accesos permitidos y los bloqueados, y se distingue lo que se construye de lo que solo se representa (identidad, SASE, AWS).

## Topología

![Diagrama 32. Topología](../../assets/diagramas/dg-32-claro.svg#only-light)
![Diagrama 32. Topología](../../assets/diagramas/dg-32-oscuro.svg#only-dark)

**Direccionamiento:**

| Dispositivo | Interfaz | Dirección IP | Ubicación |
|-------------|----------|--------------|-----------|
| OnPremise (router) | br-lan | 10.0.0.1/24 | OnPremise |
| Servidor App | - | 10.0.0.10/24 | OnPremise |
| Servidor DB | - | 10.0.0.20/24 | OnPremise |
| OnPremise ↔ VPC | enlace híbrido (un `veth`) | 172.16.255.0/30 (OnPremise .1, VPC .2) | Conexión privada |
| VPC (router) | subred de aplicaciones | 10.100.1.1/24 | AWS (VPC 10.100.0.0/16) |
| EC2 Server | - | 10.100.1.10/24 | AWS |
| VPC (router) | subred de datos | 10.100.2.1/24 | AWS |
| RDS Server | - | 10.100.2.10/24 | AWS |
| ZTNA Broker ↔ OnPremise | conector | 172.16.254.0/30 (OnPremise .1, Broker .2) | Broker |
| ZTNA Broker ↔ VPC | conector | 172.16.253.0/30 (VPC .1, Broker .2) | Broker |
| ZTNA Broker ↔ [IDP](https://csrc.nist.gov/glossary/term/identity_provider) | - | 192.168.200.0/30 (Broker .1, IDP .2) | Broker |
| ZTNA Broker (usuarios) | br-users | 10.8.0.1/24 | Broker |
| Usuario 1 / Usuario 2 | - | 10.8.0.2/24 y 10.8.0.3/24 | Remoto |

La red `10.8.0.0/24` es una **red virtual de acceso de los usuarios del escenario**. Que exista no prueba que haya un sistema ZTNA real: el control lo ejerce la política del Paso 8.

## Construcción

### Paso 0: Limpiar ejecuciones anteriores de Lab12

Este paso solo retira namespaces creados por Lab12. No elimina `br-wan`, `veth-host`, `veth-wan-fw`, `veth-wan-cvpn` ni recursos de otros laboratorios; ejecuta la reversión de cada práctica anterior por separado.

```bash
(
# Entre paréntesis: si una comprobación falla, `exit` termina solo este bloque y no cierra tu sesión.
NS_LAB="OnPremise AppServer DBServer AWS_VPC EC2_Server RDS_Server ZTNA_Broker IDP User1 User2 User3"
EXISTENTES=$(sudo ip netns list | awk '{print $1}' | while read -r ns; do
  for esperado in $NS_LAB; do [ "$ns" = "$esperado" ] && echo "$ns"; done
done)
for ns in $EXISTENTES; do
  if [ "$(sudo ip netns exec "$ns" cat /sys/class/net/lo/ifalias 2>/dev/null)" != networking-lab-lab-12 ]; then echo "Se aborta: $ns no tiene la marca exclusiva de Lab12."; exit 1; fi
  PIDS=$(sudo ip netns pids "$ns" 2>/dev/null || true)
  if [ -n "$PIDS" ]; then echo "$ns tiene procesos activos ($PIDS); ejecuta la limpieza de Lab12 antes de repetir."; exit 1; fi
done
if [ -e /tmp/lab12-pids ]; then echo "/tmp/lab12-pids existe; ejecuta la limpieza completa antes de repetir Lab12."; exit 1; fi
for ns in $EXISTENTES; do sudo ip netns del "$ns" 2>/dev/null || true; done
)
```

Si quedan recursos de otra práctica, ejecuta primero su reversión; este paso no los modifica.
### Paso 1: Crear namespaces y la función auxiliar

```bash
for ns in OnPremise AppServer DBServer AWS_VPC EC2_Server RDS_Server ZTNA_Broker IDP User1 User2; do
  sudo ip netns add $ns
done
for ns in OnPremise AppServer DBServer AWS_VPC EC2_Server RDS_Server ZTNA_Broker IDP User1 User2; do sudo ip netns exec "$ns" ip link set lo alias networking-lab-lab-12; done
# Los routers deben reenviar paquetes
for r in OnPremise AWS_VPC ZTNA_Broker; do
  sudo ip netns exec $r sysctl -qw net.ipv4.ip_forward=1
done

# enlace NS_A IF_A IP_A NS_B IF_B IP_B
enlace() {
  sudo ip link add $2 type veth peer name $5
  sudo ip link set $2 alias networking-lab-lab-12
  sudo ip link set $5 alias networking-lab-lab-12
  sudo ip link set $2 netns $1
  sudo ip link set $5 netns $4
  sudo ip netns exec $1 ip addr add $3 dev $2
  sudo ip netns exec $1 ip link set $2 up
  sudo ip netns exec $4 ip addr add $6 dev $5
  sudo ip netns exec $4 ip link set $5 up
}
```

### Paso 2: Red OnPremise (un único segmento con App y DB)

La LAN `10.0.0.0/24` es **un solo segmento**: el router la presenta con un bridge y los servidores se conectan a él (no se reutiliza la subred en dos interfaces distintas).

```bash
sudo ip netns exec OnPremise ip link add br-lan type bridge
sudo ip netns exec OnPremise ip addr add 10.0.0.1/24 dev br-lan
sudo ip netns exec OnPremise ip link set br-lan up

for s in "AppServer veth-app veth-op-app 10.0.0.10/24" "DBServer veth-db veth-op-db 10.0.0.20/24"; do
  set -- $s
  sudo ip link add $2 type veth peer name $3
  sudo ip link set $2 alias networking-lab-lab-12
  sudo ip link set $3 alias networking-lab-lab-12
  sudo ip link set $2 netns $1
  sudo ip link set $3 netns OnPremise
  sudo ip netns exec OnPremise ip link set $3 master br-lan
  sudo ip netns exec OnPremise ip link set $3 up
  sudo ip netns exec $1 ip addr add $4 dev $2
  sudo ip netns exec $1 ip link set $2 up
  sudo ip netns exec $1 ip link set lo up
  sudo ip netns exec $1 ip route add default via 10.0.0.1
done
```

### Paso 3: Red en la nube (VPC con dos subredes)

Una VPC `10.100.0.0/16` se organiza en subredes. Cada servidor tiene un *gateway* que **está dentro de su propia subred**.

```bash
enlace AWS_VPC veth-vpc-ec2 10.100.1.1/24 EC2_Server veth-ec2 10.100.1.10/24
enlace AWS_VPC veth-vpc-rds 10.100.2.1/24 RDS_Server veth-rds 10.100.2.10/24
sudo ip netns exec EC2_Server ip route add default via 10.100.1.1
sudo ip netns exec RDS_Server ip route add default via 10.100.2.1
sudo ip netns exec EC2_Server ip link set lo up
sudo ip netns exec RDS_Server ip link set lo up
```

### Paso 4: Conectar OnPremise con la nube (conectividad híbrida)

Un `veth` representa una conexión virtual entre dos extremos, **pero no reproduce por sí mismo una VPN, AWS Direct Connect ni una interconexión privada empresarial**: no hay cifrado, negociación, ni medio contratado con el proveedor. Aquí solo sirve para ilustrar que ambos entornos están enlazados.

```bash
enlace OnPremise veth-op-vpc 172.16.255.1/30 AWS_VPC veth-vpc-op 172.16.255.2/30
sudo ip netns exec OnPremise ip route add 10.100.0.0/16 via 172.16.255.2
sudo ip netns exec AWS_VPC ip route add 10.0.0.0/24 via 172.16.255.1
```

### Paso 5: Broker de acceso (ZTNA) e identidad

El broker es el **único** punto de entrada de los usuarios remotos. Se conecta a OnPremise y a la nube mediante "conectores" y a un proveedor de identidad (simulado).

**IDP y broker no son el mismo componente.** El **proveedor de identidad (IDP)** participa en la **autenticación** y en la emisión o validación de la identidad (y, normalmente, de sus atributos). El **broker** (punto de aplicación de políticas) **aplica o coordina** las políticas de acceso según la arquitectura, consultando lo que el IDP afirma. En el laboratorio el IDP es solo un nodo alcanzable que **no autentica a nadie**.

```bash
enlace ZTNA_Broker veth-bk-op 172.16.254.2/30 OnPremise veth-op-bk 172.16.254.1/30
enlace ZTNA_Broker veth-bk-vpc 172.16.253.2/30 AWS_VPC veth-vpc-bk 172.16.253.1/30
enlace ZTNA_Broker veth-bk-idp 192.168.200.1/30 IDP veth-idp 192.168.200.2/30

# Rutas del broker hacia las aplicaciones y de ellas de vuelta hacia los usuarios
sudo ip netns exec ZTNA_Broker ip route add 10.0.0.0/24 via 172.16.254.1
sudo ip netns exec ZTNA_Broker ip route add 10.100.0.0/16 via 172.16.253.1
sudo ip netns exec OnPremise ip route add 10.8.0.0/24 via 172.16.254.2
sudo ip netns exec AWS_VPC ip route add 10.8.0.0/24 via 172.16.253.2
```

### Paso 6: Usuarios remotos

Los usuarios comparten un único segmento `10.8.0.0/24` mediante un bridge en el broker (una sola IP `10.8.0.1`, no repetida en dos interfaces).

```bash
sudo ip netns exec ZTNA_Broker ip link add br-users type bridge
sudo ip netns exec ZTNA_Broker ip addr add 10.8.0.1/24 dev br-users
sudo ip netns exec ZTNA_Broker ip link set br-users up

for u in "User1 veth-user1 veth-bk-u1 10.8.0.2/24" "User2 veth-user2 veth-bk-u2 10.8.0.3/24"; do
  set -- $u
  sudo ip link add $2 type veth peer name $3
  sudo ip link set $2 alias networking-lab-lab-12
  sudo ip link set $3 alias networking-lab-lab-12
  sudo ip link set $2 netns $1
  sudo ip link set $3 netns ZTNA_Broker
  sudo ip netns exec ZTNA_Broker ip link set $3 master br-users
  sudo ip netns exec ZTNA_Broker ip link set $3 up
  sudo ip netns exec $1 ip addr add $4 dev $2
  sudo ip netns exec $1 ip link set $2 up
  sudo ip netns exec $1 ip link set lo up
  sudo ip netns exec $1 ip route add default via 10.8.0.1
done
```

### Paso 7: Servicios de prueba

Cada aplicación se representa con un servicio TCP sencillo (`nc` en modo escucha):

```bash
(
# Entre paréntesis: si una comprobación falla, `exit` termina solo este bloque y no cierra tu sesión.
if [ -e /tmp/lab12-pids ]; then
  echo "Existe un registro de procesos anterior; ejecuta la limpieza del laboratorio 12 antes de repetirlo"
  exit 1
fi
: > /tmp/lab12-pids
sudo ip netns exec AppServer sh -c 'nc -lk -p 8080 >/dev/null 2>&1 </dev/null & echo "$! 8080" >> /tmp/lab12-pids'
sudo ip netns exec DBServer  sh -c 'nc -lk -p 3306 >/dev/null 2>&1 </dev/null & echo "$! 3306" >> /tmp/lab12-pids'
sudo ip netns exec EC2_Server sh -c 'nc -lk -p 8080 >/dev/null 2>&1 </dev/null & echo "$! 8080" >> /tmp/lab12-pids'
sudo ip netns exec RDS_Server sh -c 'nc -lk -p 5432 >/dev/null 2>&1 </dev/null & echo "$! 5432" >> /tmp/lab12-pids'
)
```

### Paso 8: Política [Zero Trust](https://csrc.nist.gov/pubs/sp/800/207/final) en el broker (acceso mínimo por aplicación)

Por defecto **nada** pasa a través del broker. Se abre solo lo necesario para cada usuario: el Usuario 1 accede a la aplicación on-premise y el Usuario 2 a la aplicación en la nube.

!!! warning "Una IP de origen no es una identidad"
    Las reglas identifican al usuario por su dirección (`-s 10.8.0.2`), que es un **sustituto** de la identidad. En un ZTNA real la decisión se basa en la identidad verificada del usuario, el estado del dispositivo y el contexto, **no** en la dirección de red. Lo que sí ilustra bien este paso es el **acceso por recurso y puerto**: el usuario no recibe acceso a la red interna ni a la subred de datos, solo a **una aplicación concreta**.

```bash
sudo ip netns exec ZTNA_Broker iptables -P FORWARD DROP
sudo ip netns exec ZTNA_Broker iptables -A FORWARD -m conntrack --ctstate ESTABLISHED,RELATED -j ACCEPT
sudo ip netns exec ZTNA_Broker iptables -A FORWARD -s 10.8.0.2 -d 10.0.0.10 -p tcp --dport 8080 -j ACCEPT
sudo ip netns exec ZTNA_Broker iptables -A FORWARD -s 10.8.0.3 -d 10.100.1.10 -p tcp --dport 8080 -j ACCEPT
```

### Paso 9: Microsegmentación entre servidores

Cada servidor acepta **solo** lo que su función necesita, con política por defecto "denegar":

```bash
# DB (on-premise): solo el servidor App, y solo al puerto 3306
sudo ip netns exec DBServer iptables -P INPUT DROP
sudo ip netns exec DBServer iptables -A INPUT -i lo -j ACCEPT
sudo ip netns exec DBServer iptables -A INPUT -m conntrack --ctstate ESTABLISHED,RELATED -j ACCEPT
sudo ip netns exec DBServer iptables -A INPUT -s 10.0.0.10 -p tcp --dport 3306 -j ACCEPT

# RDS (nube): solo EC2, y solo al puerto 5432
sudo ip netns exec RDS_Server iptables -P INPUT DROP
sudo ip netns exec RDS_Server iptables -A INPUT -i lo -j ACCEPT
sudo ip netns exec RDS_Server iptables -A INPUT -m conntrack --ctstate ESTABLISHED,RELATED -j ACCEPT
sudo ip netns exec RDS_Server iptables -A INPUT -s 10.100.1.10 -p tcp --dport 5432 -j ACCEPT
```

### Paso 10: Verificar

Primero confirma que los procesos de escucha están activos; si no aparecen, no interpretes un timeout como un bloqueo de política:

```bash
for ns in AppServer DBServer EC2_Server RDS_Server; do
  echo "=== $ns ==="
  sudo ip netns exec "$ns" ss -lntp
 done
```

Después prueba los permisos por aplicación:

```bash
# Usuario 1: SÍ a la app on-premise, NO a la de la nube
sudo ip netns exec User1 nc -zv -w 2 10.0.0.10 8080
sudo ip netns exec User1 nc -zv -w 2 10.100.1.10 8080

# Usuario 2: SÍ a la app en la nube, NO a la on-premise ni a las bases de datos
sudo ip netns exec User2 nc -zv -w 2 10.100.1.10 8080
sudo ip netns exec User2 nc -zv -w 2 10.0.0.10 8080
sudo ip netns exec User2 nc -zv -w 2 10.0.0.20 3306

# Microsegmentación: App -> DB (SÍ, 3306); App -> DB por otro puerto (NO); EC2 -> RDS (SÍ); on-premise -> RDS (NO)
sudo ip netns exec AppServer nc -zv -w 2 10.0.0.20 3306
sudo ip netns exec AppServer nc -zv -w 2 10.0.0.20 22
sudo ip netns exec EC2_Server nc -zv -w 2 10.100.2.10 5432
sudo ip netns exec AppServer nc -zv -w 2 10.100.2.10 5432
```

**Resultado esperado:** `succeeded` en las conexiones permitidas y expiración del tiempo de espera en las demás. Se verifica con conexiones TCP a puertos concretos (no con `ping`): las políticas son por aplicación y puerto.

## Análisis

**Cloud Networking:** VPC con subredes y conectividad híbrida (aquí, un enlace privado entre OnPremise y la VPC).

**Zero Trust** ([NIST](https://www.nist.gov/) SP 800-207) es un **modelo**, no un producto: la presencia de un broker y de una red de usuarios **no constituye por sí misma Zero Trust**. Se define por principios:

-   **Verificación explícita** de la identidad (usuario y, cuando procede, dispositivo y servicio).
-   **Evaluación del contexto** (estado del dispositivo, ubicación, riesgo, hora).
-   **Autorización por recurso**, no por pertenencia a una red.
-   **Acceso de mínimo privilegio**.
-   **Reevaluación continua de la confianza**: el acceso no se concede de una vez para siempre.
-   **Protección de los recursos**, no solo del perímetro.

**En este laboratorio** solo se ilustran el acceso por recurso (Paso 8), el mínimo privilegio y la microsegmentación (Paso 9). **No** hay verificación de identidad, evaluación de contexto ni reevaluación.

**ZTNA:** acceso remoto por aplicación a través de un broker (en el laboratorio, con una política estática; en producción, decidida por el proveedor de identidad y el estado del dispositivo).

**SASE (conceptual):** SD-WAN + SWG + CASB + ZTNA como servicio en la nube. No se construye en este laboratorio.

**Microsegmentación:** políticas granulares App→DB y EC2→RDS.

### Flujo Usuario → IdP → Broker → Aplicación

El **proveedor de identidad (IdP)** responde a «¿quién eres y puedes acceder?»; el **broker** aplica la política: «¿puede *esta* identidad llegar a *esta* aplicación?». En el laboratorio el IdP es solo un nodo alcanzable, pero el flujo real es:

### Componentes de una arquitectura ZTNA real

| Componente | Responsabilidad | Evidencia o decisión |
|---|---|---|
| **Identity Provider (IdP)** | Autentica al usuario y emite una identidad verificable | Sesión, token firmado y atributos/claims; puede exigir [MFA](https://csrc.nist.gov/pubs/sp/800/63/b/4/final) |
| **MFA** | Añade un factor independiente a la contraseña o credencial primaria | Resultado de autenticación multifactor y política de recuperación |
| **Claims** | Transportan atributos como usuario, grupos, rol y nivel de autenticación | Claims firmados y vigencia del token; no son una dirección IP |
| **Device posture** | Evalúa el estado del dispositivo (gestión, cifrado, parches, [EDR](https://www.cisa.gov/sites/default/files/2023-08/CDM_Tech%20Volume2_v2.5.pdf), certificado) | Señal de cumplimiento y contexto, con fecha y fuente |
| **[PDP](https://csrc.nist.gov/pubs/sp/800/207/final) (Policy Decision Point)** | Evalúa identidad, dispositivo, contexto, recurso y riesgo | Decisión `allow/deny` y condiciones de sesión |
| **[PEP](https://csrc.nist.gov/pubs/sp/800/207/final) (Policy Enforcement Point)** | Aplica la decisión en el punto de acceso al recurso | Abre, limita o corta la sesión; puede residir en broker, gateway o agente |
| **Broker/conector** | Establece el canal hacia la aplicación privada sin exponer toda la red | Conexión específica a la aplicación/puerto, no una ruta general a la LAN |
| **Revocación y reevaluación** | Invalida sesiones o vuelve a evaluar cambios de identidad, postura o riesgo | Expiración, revocación de token/sesión y cierre de conexión existente |

**Flujo de decisión:** el IdP autentica y entrega claims; el PDP combina esos atributos con la postura del dispositivo y el contexto; el PEP aplica la decisión para una aplicación concreta. MFA autentica mejor, pero no sustituye al PDP; el broker transporta la conexión, pero no debe confundirse con el IdP. La autorización puede reevaluarse durante la sesión y revocarse si cambian las condiciones.

**Alcance de esta práctica:** el nodo `IDP` no emite tokens, no ejecuta MFA ni valida postura; el broker aplica reglas estáticas de IP/puerto y representa una función de PEP simplificada. No hay PDP real, claims firmados, evaluación continua ni revocación de sesiones. La prueba demuestra acceso mínimo por aplicación, no una plataforma ZTNA completa.

![Diagrama 33. Componentes de una arquitectura ZTNA real](../../assets/diagramas/dg-33-claro.svg#only-light)
![Diagrama 33. Componentes de una arquitectura ZTNA real](../../assets/diagramas/dg-33-oscuro.svg#only-dark)

### Regla a regla: qué hace cada línea de la política

Política del *broker* (Paso 8):

| Regla | Qué hace | Qué ocurre si falta |
|-------|----------|----------------------|
| `-P FORWARD DROP` | Nada atraviesa el *broker* salvo lo permitido | Todo el tráfico queda permitido: no hay política |
| `ESTABLISHED,RELATED … ACCEPT` | Deja pasar las respuestas de conexiones ya autorizadas | Se autoriza la ida, pero las respuestas se descartan |
| `-s 10.8.0.2 -d 10.0.0.10 … 8080` | Usuario 1 alcanza solo la aplicación de la sede | Usuario 1 no llega a su aplicación |
| `-s 10.8.0.3 -d 10.100.1.10 … 8080` | Usuario 2 alcanza solo la aplicación de la nube | Usuario 2 no llega a su aplicación |

Política de cada base de datos (Paso 9):

| Regla | Qué hace | Qué ocurre si falta |
|-------|----------|----------------------|
| `-P INPUT DROP` | Cualquier conexión entrante se descarta por defecto | El servidor acepta todo lo que llegue |
| `-i lo … ACCEPT` | Permite el tráfico local del propio servidor | Se pueden bloquear servicios que se comunican por `lo` |
| `ESTABLISHED,RELATED … ACCEPT` | Permite las respuestas a conexiones que el servidor inició | Fallan las conexiones salientes del servidor |
| `-s <servidor> … --dport <puerto>` | Solo ese origen y solo ese puerto | La base de datos no es accesible ni siquiera para su servidor |

Dos ideas conviene retener: una regla permite un flujo concreto, y la política por defecto decide qué ocurre con todo lo demás.

### Matriz de acceso por usuario, aplicación y puerto

Hace visible el **mínimo privilegio**: cada fila es un permiso explícito; todo lo que no aparece está denegado.

| Origen | Destino | Puerto | Permitido |
|--------|---------|--------|-----------|
| Usuario 1 (`10.8.0.2`) | App on-premise (`10.0.0.10`) | TCP 8080 | **Sí** (Paso 8) |
| Usuario 2 (`10.8.0.3`) | EC2 (`10.100.1.10`) | TCP 8080 | **Sí** (Paso 8) |
| Usuario 1 | EC2 (nube) | 8080 | No |
| Usuario 2 | App on-premise | 8080 | No |
| Cualquier usuario | Bases de datos (`10.0.0.20`, `10.100.2.10`) | cualquiera | No |
| App (`10.0.0.10`) | DB (`10.0.0.20`) | TCP 3306 | **Sí** (Paso 9) |
| EC2 (`10.100.1.10`) | RDS (`10.100.2.10`) | TCP 5432 | **Sí** (Paso 9) |
| App | RDS (nube) | 5432 | No |

La política por defecto es **denegar**: lo que no aparece en la tabla no pasa. Mantener una matriz así permite revisar el mínimo privilegio sin leer reglas una por una.

### Cómo interpretar el resultado de una verificación

Las reglas de este laboratorio descartan paquetes (`DROP`), por lo que un bloqueo se manifiesta como una espera que termina sin respuesta. Eso no es lo único que produce una espera sin respuesta, así que el resultado hay que leerlo con cuidado:

| Resultado de `nc -zv -w 2` | Qué indica | Qué hay que comprobar |
|----------------------------|------------|------------------------|
| `succeeded` | El paquete llegó y el servicio escucha: el flujo está permitido | Que el flujo debía estar permitido según la matriz |
| Tiempo de espera agotado | Una regla descarta el paquete, o el destino no responde | Primero `ss -lntp` en el destino; si el servicio escucha, revisar la política |
| `Connection refused` | El paquete llegó pero no hay servicio escuchando: no es un bloqueo por `DROP` | Arrancar el servicio de prueba (Paso 7) |

Por eso el Paso 10 pide confirmar primero los procesos de escucha: sin ese paso, un servicio caído se confundiría con una política que funciona.

### Conectividad híbrida, VPN y conexión dedicada

| | VPN sitio a sitio sobre Internet | Conexión privada dedicada (tipo *Direct Connect*) | Este laboratorio |
|--|-----------------------------------|------------------------------------------------------|------------------|
| Medio | Internet público | Circuito privado contratado | Un `veth` entre dos *namespaces* |
| Cifrado | Sí (IPsec, WireGuard) | No por defecto (se añade si se requiere) | No |
| Latencia y capacidad | Variables | Predecibles, contratadas | Las del kernel |
| Coste y plazo | Bajo y rápido | Alto y lento | Ninguno |

Una conexión `veth` **no** es una VPN ni una conexión dedicada: solo representa que existe un enlace privado.

### VPC con subred pública y privada

![Diagrama 34. VPC con subred pública y privada](../../assets/diagramas/dg-34-claro.svg#only-light)
![Diagrama 34. VPC con subred pública y privada](../../assets/diagramas/dg-34-oscuro.svg#only-dark)

Aquí hay dos subredes (`10.100.1.0/24` aplicaciones y `10.100.2.0/24` datos), sin Internet: la diferencia pública/privada la define **qué ruta tiene cada subred** hacia la puerta de enlace.

### Zero Trust, ZTNA y SASE

| Término | Qué es | Nivel |
|---------|--------|-------|
| **Zero Trust** | **Modelo** de seguridad: no se confía por estar «dentro» de la red | Principios (NIST SP 800-207) |
| **ZTNA** | **Tecnología** de acceso remoto por aplicación, bajo Zero Trust | Acceso |
| **SASE** | **Servicio** en la nube que combina red (SD-WAN) y seguridad (SWG, CASB, ZTNA) | Arquitectura de servicio |

No son sinónimos: ZTNA puede ser un componente de SASE, y ambos intentan aplicar Zero Trust.

### Qué cambia entre una VPN, ZTNA y microsegmentación

Las tres ideas responden a preguntas distintas y se complementan; ninguna sustituye a las otras.

| | VPN tradicional | ZTNA | Microsegmentación |
|--|-----------------|------|-------------------|
| **Pregunta que responde** | ¿Puedo entrar a la red? | ¿Puedo usar esta aplicación? | ¿Qué puede hablar con qué dentro de la red? |
| **Unidad de decisión** | La red o un segmento | La aplicación y el puerto | El servidor y el puerto |
| **Qué ve el usuario tras conectarse** | Normalmente toda la red alcanzable | Solo las aplicaciones autorizadas | No aplica: protege el tráfico entre servidores |
| **Dónde se ve en este laboratorio** | Es el punto de comparación; esta práctica no construye una VPN de acceso | Paso 8, política del *broker* | Paso 9, reglas de cada base de datos |
| **Qué limita si algo se compromete** | Poco: la persona queda dentro de la red | El acceso del usuario a otras aplicaciones | El movimiento lateral entre servidores |

La lección de la práctica es que la seguridad por capas combina las tres: quien entra, a qué accede y qué puede alcanzar desde allí.

### Grupos de seguridad y ACL de nube

La microsegmentación del Paso 9 equivale, en un proveedor de nube, a **grupos de seguridad** (reglas con estado, asociadas a recursos: «la base de datos solo acepta el puerto 5432 desde el grupo de la aplicación») y **ACL de subred** (reglas sin estado, a nivel de subred). Es la misma idea que `iptables` entre `App` y `DB`, con otra herramienta.

## Pruebas de comportamiento

### Prueba 1: Usuario remoto adicional

Se configura un tercer usuario en el broker (`10.8.0.4`) con acceso solo a la base de datos de la nube por el puerto 5432 y se comprueba que los demás usuarios no ganan ese acceso. Hacen falta dos reglas: la del broker (que lo deja pasar) y la de la propia base de datos, que solo acepta a EC2 y debe aceptar también ese origen.

```bash
# Usuario 3 (10.8.0.4), conectado al mismo bridge de usuarios del broker
sudo ip netns add User3
sudo ip netns exec User3 ip link set lo alias networking-lab-lab-12
sudo ip link add veth-user3 type veth peer name veth-bk-u3
sudo ip link set veth-user3 alias networking-lab-lab-12
sudo ip link set veth-bk-u3 alias networking-lab-lab-12
sudo ip link set veth-user3 netns User3
sudo ip link set veth-bk-u3 netns ZTNA_Broker
sudo ip netns exec ZTNA_Broker ip link set veth-bk-u3 master br-users
sudo ip netns exec ZTNA_Broker ip link set veth-bk-u3 up
sudo ip netns exec User3 ip addr add 10.8.0.4/24 dev veth-user3
sudo ip netns exec User3 ip link set veth-user3 up
sudo ip netns exec User3 ip link set lo up
sudo ip netns exec User3 ip route add default via 10.8.0.1

# Política: el broker lo deja llegar a RDS:5432 y la base acepta ese origen
sudo ip netns exec ZTNA_Broker iptables -A FORWARD -s 10.8.0.4 -d 10.100.2.10 -p tcp --dport 5432 -j ACCEPT
sudo ip netns exec RDS_Server iptables -A INPUT -s 10.8.0.4 -p tcp --dport 5432 -j ACCEPT

# Usuario 3: SÍ a la base de datos de la nube; NO a las aplicaciones ni a la base on-premise
sudo ip netns exec User3 nc -zv -w 2 10.100.2.10 5432
sudo ip netns exec User3 nc -zv -w 2 10.100.1.10 8080
sudo ip netns exec User3 nc -zv -w 2 10.0.0.10 8080
sudo ip netns exec User3 nc -zv -w 2 10.0.0.20 3306

# Los demás usuarios no ganan ese acceso
sudo ip netns exec User1 nc -zv -w 2 10.100.2.10 5432
sudo ip netns exec User2 nc -zv -w 2 10.100.2.10 5432

# Retirar el Usuario 3 (borrar el namespace elimina el par veth)
sudo ip netns exec ZTNA_Broker iptables -D FORWARD -s 10.8.0.4 -d 10.100.2.10 -p tcp --dport 5432 -j ACCEPT
sudo ip netns exec RDS_Server iptables -D INPUT -s 10.8.0.4 -p tcp --dport 5432 -j ACCEPT
sudo ip netns del User3
```

### Prueba 2: Políticas SASE

Redacta (sin implementarlas) las políticas que un SASE aplicaría al tráfico de los usuarios: categorías web permitidas (SWG), aplicaciones SaaS autorizadas (CASB) y condiciones de dispositivo.

## Conceptos clave

| Concepto | Aplicación |
|----------|------------|
| Cloud Networking | VPC con subredes, conectividad híbrida |
| Zero Trust | Denegar por defecto, acceso mínimo |
| ZTNA | Acceso remoto por aplicación (broker) |
| SASE | SD-WAN + SWG + CASB (conceptual) |
| Microsegmentación | Políticas granulares entre servidores |

## Limpieza del laboratorio

La práctica crea diez *namespaces* (once si ejecutas la Prueba 1, que añade `User3`); las interfaces, rutas, reglas `iptables` y parámetros de reenvío configurados dentro de ellos quedan aislados del host. La limpieza detiene los procesos que permanezcan dentro de esos espacios y elimina únicamente los nombres de esta topología.

```bash
# Detener solo listeners cuyo PID y puerto coinciden con el registro de esta práctica.
# Se valida /proc/PID/cmdline para no matar un proceso ajeno si el PID fue reutilizado.
PROC_LEFT=0
if [ -f /tmp/lab12-pids ]; then
  while read -r pid port; do
    [[ "$pid" =~ ^[0-9]+$ && "$port" =~ ^(8080|3306|5432)$ ]] || continue
    [ -r "/proc/$pid/cmdline" ] || continue
    cmdline=$(tr '\0' ' ' < "/proc/$pid/cmdline")
    case "$cmdline" in
      *nc*"-lk -p $port"*) sudo kill -TERM "$pid" 2>/dev/null || true ;;
      *) echo "PID $pid no coincide con nc en puerto $port; no se detiene."; PROC_LEFT=1 ;;
    esac
  done < /tmp/lab12-pids
  sleep 1
  while read -r pid port; do
    [[ "$pid" =~ ^[0-9]+$ && "$port" =~ ^(8080|3306|5432)$ ]] || continue
    [ -r "/proc/$pid/cmdline" ] || continue
    cmdline=$(tr '\0' ' ' < "/proc/$pid/cmdline")
    case "$cmdline" in
      *nc*"-lk -p $port"*) sudo kill -KILL "$pid" 2>/dev/null || true ;;
    esac
  done < /tmp/lab12-pids
fi
NS_LEFT=0
for ns in OnPremise AppServer DBServer AWS_VPC EC2_Server RDS_Server ZTNA_Broker IDP User1 User2 User3; do
  if sudo ip netns list | awk '{print $1}' | grep -Fxq "$ns"; then
    if [ "$(sudo ip netns exec "$ns" cat /sys/class/net/lo/ifalias 2>/dev/null)" != networking-lab-lab-12 ]; then echo "Se conserva $ns: no tiene la marca exclusiva de Lab12."; NS_LEFT=1
    else
      PIDS=$(sudo ip netns pids "$ns" 2>/dev/null || true)
      if [ -n "$PIDS" ]; then echo "Se conserva $ns: quedan procesos no registrados ($PIDS)."; NS_LEFT=1; fi
    fi
  fi
done
if [ "$NS_LEFT" = 0 ] && [ "$PROC_LEFT" = 0 ]; then
  for ns in OnPremise AppServer DBServer AWS_VPC EC2_Server RDS_Server ZTNA_Broker IDP User1 User2 User3; do
    if sudo ip netns list | awk '{print $1}' | grep -Fxq "$ns"; then sudo ip netns del "$ns" 2>/dev/null || true; fi
  done
  for f in /sys/class/net/*/ifalias; do
    [ -r "$f" ] || continue
    [ "$(cat "$f")" = networking-lab-lab-12 ] || continue
    dev=${f%/ifalias}; dev=${dev##*/}
    sudo ip link del "$dev" 2>/dev/null || true
  done
else echo "Se conservan las interfaces host y /tmp/lab12-pids para inspección posterior."; fi
if [ "$NS_LEFT" = 0 ] && [ "$PROC_LEFT" = 0 ]; then sudo rm -f /tmp/lab12-pids; else echo "Se conserva /tmp/lab12-pids; hay procesos que requieren revisión."; fi
```

**Comprobación:** `sudo ip netns list` no debe mostrar ninguno de esos nombres, `User3` incluido. Para repetir el laboratorio, vuelve a ejecutar desde el Paso 0.

## Profundización: identidad, políticas y procesos

Una regla que autoriza `10.8.0.2 → aplicación:8080` demuestra segmentación por dirección y puerto, no identidad Zero Trust. Una dirección IP puede cambiar, compartirse o suplantarse dentro de ciertos límites. En una arquitectura real, el acceso requiere identidad autenticada, contexto del dispositivo, decisión de política y aplicación de esa decisión en un punto de enforcement. MFA, claims, posture, expiración y revocación son piezas distintas; no las simula el firewall de esta prueba.

### Experimento: por qué una IP no es identidad

Se cambia la IP de un usuario dentro de la topología y la salida muestra que la regla basada en IP deja de coincidir o puede autorizar a otro equipo que use esa dirección. Se registra la regla efectiva y el resultado. Un sistema real necesitaría evidencia adicional (credenciales, certificado de dispositivo y contexto de la sesión) para vincular una sesión con una identidad autenticada.

```bash
# Antes: User1 (10.8.0.2) llega a la aplicación on-premise y no a la de la nube
sudo ip netns exec User1 nc -zv -w 2 10.0.0.10 8080
sudo ip netns exec User1 nc -zv -w 2 10.100.1.10 8080

# 1) Con otra IP la regla deja de coincidir, aunque sea el mismo usuario
#    (al quitar su única dirección se pierde también la ruta por defecto: se vuelve a crear)
sudo ip netns exec User1 ip addr del 10.8.0.2/24 dev veth-user1
sudo ip netns exec User1 ip addr add 10.8.0.9/24 dev veth-user1
sudo ip netns exec User1 ip route add default via 10.8.0.1
sudo ip netns exec User1 nc -zv -w 2 10.0.0.10 8080

# 2) Si otro equipo usa la IP de User2 (que se queda sin ella), hereda su autorización a la nube
sudo ip netns exec User2 ip addr del 10.8.0.3/24 dev veth-user2
sudo ip netns exec User1 ip addr del 10.8.0.9/24 dev veth-user1
sudo ip netns exec User1 ip addr add 10.8.0.3/24 dev veth-user1
sudo ip netns exec User1 ip route add default via 10.8.0.1
sudo ip netns exec User1 nc -zv -w 2 10.100.1.10 8080

# Restaurar las direcciones originales
sudo ip netns exec User1 ip addr del 10.8.0.3/24 dev veth-user1
sudo ip netns exec User1 ip addr add 10.8.0.2/24 dev veth-user1
sudo ip netns exec User1 ip route add default via 10.8.0.1
sudo ip netns exec User2 ip addr add 10.8.0.3/24 dev veth-user2
sudo ip netns exec User2 ip route add default via 10.8.0.1
```

### Procesos: eliminar namespaces no siempre detiene servicios

Los namespaces aíslan la red, no el ciclo de vida de todos los procesos ni el sistema de archivos. Los servidores `nc` iniciados en segundo plano deben tener PID registrados y detenerse selectivamente antes de borrar los namespaces. No debe usarse `pkill nc` ni patrones amplios. Para cada servicio, se registra PID y puerto al arrancarlo. La limpieza comprueba `/proc/$pid/cmdline` antes de enviar `TERM`; espera y usa `KILL` solo como último recurso sobre el mismo PID validado. Después verifica que el puerto dejó de escuchar con `ss -lntup`.

La conectividad `veth` hacia la VPC es una abstracción de underlay; no es AWS VPC real, VPN cifrada ni SASE. Se mantiene explícito qué parte es ejecutable, simulada o conceptual en la introducción técnica y en el estado final.

## Diagnóstico de problemas frecuentes

| Síntoma | Causa probable | Solución |
|---------|----------------|----------|
| Un usuario alcanza puertos que no debería | Política del *broker* demasiado amplia | Restringir por aplicación y puerto. |
| Un usuario no accede a su aplicación | Regla ausente, ruta incorrecta o puerto no permitido | Revisar las reglas del *broker*, `ip route` y `ss`. |
| Un servidor alcanza una base de datos que no le corresponde | Falta microsegmentación | Limitar origen y puerto (3306 en la sede, 5432 en la nube). |
| Se esperaba una autenticación real del usuario | El proveedor de identidad es un nodo alcanzable que no autentica | Es un límite declarado; un proveedor real valida identidad y emite tokens. |

## Análisis técnico y decisiones

ZTNA limita el acceso a aplicaciones concretas según identidad, política y contexto; una VPN tradicional suele proporcionar acceso a una red o segmento más amplio. Si el broker permite cualquier puerto hacia la base de datos, desaparece la restricción por aplicación y aumenta la superficie de exposición. Un IdP representado como nodo alcanzable no autentica usuarios: un IdP real valida identidades, aplica MFA y emite tokens o aserciones verificables. Una VPC simulada con namespaces no reproduce el plano de control, servicios gestionados, IAM ni aislamiento físico del proveedor cloud. ZTNA resulta útil para usuarios remotos que necesitan aplicaciones concretas, mientras que la conectividad de red completa puede seguir requiriendo VPN. MFA, postura del dispositivo y evaluación continua refuerzan el modelo.

## Qué no demuestra esta práctica

- El proveedor de identidad es solo un nodo alcanzable: no autentica a nadie.
- SASE se explica pero no se construye, y una política basada en direcciones IP no equivale a verificar identidad.
- La VPC es una abstracción didáctica: no reproduce AWS (tablas de rutas, grupos de seguridad ni servicios administrados).

## Comprensión y reflexión

Responde con tus propias palabras antes de abrir las respuestas orientativas. Un resultado correcto en la terminal no demuestra por sí solo que se haya comprendido el mecanismo.

**Nivel 1 — Reconocimiento.** ¿En qué se diferencian el alcance de una VPN tradicional y el de ZTNA?

**Nivel 2 — Interpretación.** Con la matriz de acceso usuario–aplicación–puerto del laboratorio, indica qué debe poder alcanzar cada usuario y qué debe quedar bloqueado.

**Nivel 3 — Razonamiento.** Si el *broker* permitiera cualquier puerto hacia la base de datos, ¿qué principio se pierde? ¿Qué no valida el proveedor de identidad simulado?

**Caso de diagnóstico.** Un usuario remoto no accede a su aplicación. Aplica el [método de diagnóstico](../../04-REFERENCIA/diagnostico.md): síntoma, capa o mecanismo, herramientas, evidencia y conclusión técnica.

??? success "Respuestas orientativas"
    **Nivel 1.** La VPN suele dar acceso a una red o segmento; ZTNA limita el acceso a aplicaciones concretas según identidad, política y contexto.

    **Nivel 2.** Cada usuario debe alcanzar solo su aplicación en su puerto; cualquier otro destino o puerto debe quedar bloqueado, y se comprueba con accesos permitidos y bloqueados.

    **Nivel 3.** Se pierde el acceso mínimo por aplicación y aumenta la superficie expuesta. El proveedor de identidad simulado no valida identidades, no aplica MFA ni emite tokens.

    **Caso de diagnóstico.** Síntoma: sin acceso a una aplicación. Mecanismo: política del *broker*, ruta o microsegmentación. Herramientas: reglas del *broker*, `ip route`, `ss`, `tcpdump`. Evidencia: dónde se descarta el tráfico. Conclusión: regla, ruta o puerto no permitido para ese usuario.

## Estado final

Queda implementada la conectividad híbrida, el acceso mínimo por aplicación y la microsegmentación, con accesos permitidos y bloqueados verificados.

El escenario no equivale a una plataforma ZTNA ni a AWS: la verificación de identidad, la evaluación de contexto y SASE se explican pero no se construyen, y una política basada en direcciones IP no equivale a verificar identidad.

## Continuidad técnica

Networking SecOps tiene sede, nube, acceso remoto y segmentación, pero no sabe cómo se comporta todo ello en funcionamiento. En el laboratorio 13 se pasa de construir a observar: se monitoriza el tráfico, se centralizan los registros y se diagnostica con evidencias.
