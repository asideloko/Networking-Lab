# Política de seguridad

## Alcance

NETWORKING Lab es un sitio estático de documentación (Zensical, publicado en GitHub Pages). No tiene servidor propio, formularios, cuentas ni base de datos. Las prácticas se ejecutan en el equipo de cada persona, por lo que conviene hacerlo en una máquina virtual dedicada, tal como indica la guía de uso.

## Cómo reportar una vulnerabilidad

Usa **Security → Report a vulnerability** en el repositorio para enviar un reporte privado. No abras un issue público con detalles de la vulnerabilidad.

Pueden reportarse, por ejemplo:

- Comandos de un laboratorio que modifiquen el sistema anfitrión de forma no documentada o sin reversión.
- Scripts del sitio que carguen recursos de terceros o expongan datos de los visitantes.
- Credenciales, tokens o datos personales publicados por error.
- Debilidades en el flujo de publicación (`.github/workflows`).

## Medidas vigentes

- El despliegue se hace solo desde `main`, con permisos mínimos y acciones fijadas a un commit completo.
- Las dependencias de Python se instalan con versiones y hashes fijos (`requirements.txt`).
- Dependabot propone actualizaciones semanales de dependencias y acciones.
- CodeQL analiza los workflows, el JavaScript y los scripts de Python.
- `scripts/validar.py` rechaza recursos externos incrustados y patrones peligrosos en los laboratorios.
- El sitio no usa analítica, cookies de seguimiento ni fuentes o scripts de terceros.
