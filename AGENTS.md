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
