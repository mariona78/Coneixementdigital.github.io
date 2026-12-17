# L'intrús de Nadal: com posar-lo en marxa

El joc necessita Firebase perquè tots els mòbils vegin el mateix alhora. És gratuït i es configura en uns 5 minuts.

## 1. Crea el projecte

1. Ves a <https://console.firebase.google.com> i entra amb el teu compte de Google.
2. **Crea un projecte** (per exemple: `intrus-nadal`). Pots desactivar Google Analytics, no cal.

## 2. Activa la base de dades en temps real

1. Al menú de l'esquerra: **Compilació › Realtime Database** (o *Build › Realtime Database*).
2. **Crea una base de dades**. Tria la ubicació **Bèlgica (europe-west1)**.
3. Tria **Comença en mode bloquejat** i continua.
4. Ves a la pestanya **Regles**, enganxa-hi això i prem **Publica**:

```json
{
  "rules": {
    ".read": false,
    ".write": false,
    "rooms": {
      "$codi": {
        ".read": true,
        ".write": true,
        ".validate": "$codi.matches(/^[A-Z]{4}$/)"
      }
    }
  }
}
```

Amb aquestes regles només es poden fer servir sales de 4 lletres i no es pot llistar la resta de partides.

## 3. Copia la configuració

1. A la pàgina principal del projecte, prem la icona **`</>`** (afegir una app web).
2. Posa-li un nom (`intrus-nadal`) i prem **Registra l'app**. No cal Firebase Hosting.
3. Et sortirà un bloc `const firebaseConfig = { ... }`. Copia el que hi ha entre les claus.
4. Obre `intrus-nadal/config.js` i substitueix-ne el contingut. Comprova que hi ha la línia `databaseURL` (ha d'acabar en `firebasedatabase.app`). Si no hi és, copia-la de la pàgina de Realtime Database.

La `apiKey` de Firebase no és secreta: és normal que estigui a la pàgina web. El que protegeix les dades són les regles del pas 2.

## 4. Publica-ho

Puja els canvis a GitHub. El joc quedarà a:
`https://coneixementdigital.github.io/intrus-nadal/`

## El dia del sopar

- Prova-ho abans al restaurant amb 2 o 3 mòbils per comprovar que la connexió funciona.
- La persona presentadora crea la partida i ensenya el codi QR. Ha de tenir el mòbil obert i amb bateria, perquè és qui fa avançar el joc.
- Si algú es desconnecta, només cal que torni a obrir l'enllaç: recupera el seu lloc i els seus punts.
- Recomanat: 4 rondes i 8-10 segons per pista. Amb 25-30 persones, cada ronda dura uns 6 minuts.
