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

Si Vite pregunta quin *linter* vols, selecciona **ESLint**. Si pregunta si vols afegir **Vite DevTools**, selecciona **no**. Importa Bootstrap a `src/main.jsx`:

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

- En prémer **Eliminar**, elimina de la llista l'últim personatge.
#### Ampliació 
- Després d’eliminar-lo, actualitza també la selecció perquè no continuï apuntant a un element que ja no existeix.
- Si no hi ha cap element el botó ha d'estar deshabilitat, mostrar-se amb un altre estil i nom.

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
4. Selecciona un `Minion` i prem **Eliminar**: desapareix només el seleccionat.
5. Prova **Eliminar** sense cap selecció: la llista no canvia ni genera cap error.
