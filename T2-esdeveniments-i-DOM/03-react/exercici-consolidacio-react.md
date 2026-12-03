# Exercici de consolidació: llista de personatges

Després de completar i posar en comú l’exercici del botó, crea **un projecte React nou des de zero** per practicar components, renderitzat de llistes, esdeveniments, props i estat.

## Crear el projecte

No continuïs el projecte `my-first-app`: crea’n un de nou amb Vite i React:

```bash
npm create vite@latest llista-personatges 
cd llista-personatges
npm install
npm i bootstrap@latest
npm run dev
```

Al menú de Vite, selecciona **React** i la variant **JavaScript**. Si pregunta quin *linter* vols, selecciona **ESLint**; si pregunta si vols afegir **Vite DevTools**, selecciona **no**. Importa Bootstrap a `src/main.jsx`:

```jsx
import 'bootstrap/dist/css/bootstrap.min.css'
```

## Què cal fer

Reprodueix la interfície i el comportament de la captura. La llista inicial conté `Zelda`, `Link`, `Impa`, `Prunia` i `Riju`, i `Link` comença seleccionat.

![Captura de referència de l’exercici](ExempleAfegirEliminarCaptura1.png)

### Llista de personatges

- Mostra els personatges com una llista de Bootstrap.
- En fer clic en un personatge, aquest queda seleccionat visualment, com `Link` a la captura.
- Només hi pot haver un personatge seleccionat alhora.
- Implementa la selecció amb l’esdeveniment `onClick`, seguint l’exemple de llista fet a classe.

### Botó «Afegir»

- En prémer **Afegir**, afegeix un personatge anomenat `Minion` al final de la llista.
- Cada clic afegeix un nou element. Per exemple, després de prémer dues vegades, la llista conté dos `Minion`, com a la captura.
- Els elements repetits han de ser identificables de manera única per React quan es renderitza la llista.

### Botó «Eliminar»

- En prémer **Eliminar**, elimina de la llista l’últim personatge, independentment de quin estigui seleccionat.

#### Ampliació

- Si s’elimina el personatge seleccionat, selecciona el primer dels que queden. Si s’elimina un altre personatge, mantén la selecció actual.
- Si la llista queda buida, no hi ha cap selecció i es mostra el missatge `No hi ha personatges`.
- Amb la llista buida, el botó queda deshabilitat, canvia a l’estil gris (`btn-secondary`) i mostra el text `Res per eliminar`.

## Requisits tècnics

- Guarda la llista i la selecció a l’estat de React amb `useState`.
- Actualitza l’estat de manera immutable; no modifiquis directament l’array existent.
- Renderitza els elements de la llista a partir de les dades amb `.map()` i assigna una `key` estable a cada element.
- Organitza el codi en components. Com a mínim, separa la llista o cada element de llista en un component propi i passa-hi les dades i les funcions necessàries amb props.
- Fes servir classes de Bootstrap per a la llista, l’estat seleccionat i els botons.
- No manipulis el DOM directament.

## Comprova el resultat

1. En iniciar l’aplicació, apareixen els cinc personatges inicials.
2. Selecciona diferents personatges: la selecció es mou a l’element clicat.
3. Prem **Afegir** dues vegades: apareixen dos `Minion` al final.
4. Prem **Eliminar**: desapareix l’últim element, encara que no sigui el seleccionat.
5. Selecciona l’últim personatge i prem **Eliminar**: desapareix i queda seleccionat el primer dels que queden.
6. Elimina tots els personatges: es mostra `No hi ha personatges` i el botó mostra `Res per eliminar` deshabilitat i amb estil gris.

## Per practicar més

Mostra més informació de cada personatge. En lloc de gestionar només un *string*, representa cada personatge amb un objecte que contingui camps com `id`, `nom`, `vida` i `tipus`.

1. Actualitza la gestió de les dades per treballar amb aquests objectes.
2. Substitueix el component de llista per una taula (`Table`) amb una capçalera per als camps.
