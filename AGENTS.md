# Instruccions del Projecte per a OpenCode

## Stack Tecnològic
- Entorn: Node.js (sense frameworks pesants, només Express o servidor natiu HTTP).
- Interfície: HTML5 i CSS3 modern (responsiva, en un sol arxiu o carpeta `public/`).
- Port: L'aplicació ha d'escoltar sempre la variable d'entorn `process.env.PORT || 3000`.

## Regles de Desplegament (Dokploy CLI)
- El servidor de producció és un equip local anomenat `kuu` (`http://192.168.1.6:3000`).
- El CLI oficial `dokploy` ja està instal·lat i autenticat en aquest PC.
- Quan et demani desplegar o revisar l'estat de l'aplicació:
  1. Assegura't que els canvis estan guardats i pujats a Git (`git add`, `git commit`, `git push`).
  2. Utilitza les ordres de `dokploy` (ex: `dokploy project all`, `dokploy application deploy`, etc.) per gestionar el desplegament.
  3. Verifica sempre els logs o l'estat del contenidor després de desplegar.

## Identificadors i Notes Tècniques de Dokploy
- **Project ID (`kuu-homelab`):** `gKEZd6mS_XZoft26VPBaY`
- **Environment ID (`production`):** `ZbLM1wd8Lhwyq0FiltKdE`
- **Application ID (`kuu-homelab`):** `5aoX4T4iYdk20bwpdMxW1`
- **Domini de producció (Cloudflare Tunnel):** `https://kuu.sonamagat.eu`
- **Domini local alternatiu:** `http://sslip.io`

### Nota sobre el CLI i la API de Dokploy (v0.32.1)
- Per a desplegaments estàndard d'aquesta app ja creada, fes servir: `dokploy application deploy --applicationId 5aoX4T4iYdk20bwpdMxW1`
- Si cal fer crides directes als endpoints tRPC o hi ha desajustos de versió amb el CLI instal·lat:
  - El paràmetre `watchPaths` s'ha d'enviar sempre com un array (ex. `[]`).
  - Les consultes `GET` requereixen l'input embolicat dins d'un objecte `json` (ex. `?input={"json":{...}}`).

### Regles de Dominis i Xarxa (Cloudflare Wildcard)
- El servidor té configurat un túnel de Cloudflare amb wildcard `*.sonamagat.eu` apuntant a `http://dokploy-traefik:80`.
- Per a qualsevol nova aplicació o servei desplegat a Dokploy:
  1. Assigna-li automàticament un subdomini sota `*.sonamagat.eu` (ex. `nom-app.sonamagat.eu`).
  2. Configura el domini a Dokploy amb `https: false` i el port intern del contenidor (ex. `3000`), ja que el certificat SSL el gestiona Cloudflare externament.
  3. Verifica l'accés públic fent una petició HTTP a `https://<subdomini>.sonamagat.eu`.
  