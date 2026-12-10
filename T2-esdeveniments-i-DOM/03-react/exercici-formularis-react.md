# Exercici de consolidació: formulari de personatges

Crea **un projecte React nou des de zero**, sense continuar `my-first-app` ni l’exercici de la llista. L’exercici avança en tres fases: primer afegir personatges sense validació, després validar les dades i finalment mostrar-les en una taula.

## Crear el projecte

Crea un projecte nou amb Vite i React:

```bash
npm create vite@latest formulari-personatges
cd formulari-personatges
npm install
npm i bootstrap@latest
npm run dev
```

Al menú de Vite, selecciona **React** i **JavaScript**. Si pregunta quin *linter* vols, selecciona **ESLint**; si pregunta si vols afegir **Vite DevTools**, selecciona **no**. Importa Bootstrap a `src/main.jsx`:

```jsx
import 'bootstrap/dist/css/bootstrap.min.css'
```

## Dades d’un personatge

El formulari ha de permetre introduir com a mínim aquests camps:

| Camp | Tipus de camp | Tipus de dada |
| --- | --- | --- |
| Nom | Text (`text`) | Cadena (`string`) |
| Espècie | Text o selector (`text` / `select`) | Cadena (`string`) |
| Vida | Número (`number`) | Nombre (`number`) |
| Data de naixement | Data (`date`) | Cadena amb format de data (`string`) |
| És viu? | Casella de selecció (`checkbox`) | Booleà (`boolean`) |

Cada personatge també necessita un identificador únic per poder-lo renderitzar a la llista i, més endavant, a la taula. L’identificador no cal que sigui un camp que s’ompli al formulari.

## Fase 1 — Afegir personatges sense validació

Construeix un formulari controlat amb React i `useState`:

- Cada camp ha de tenir una etiqueta associada i actualitzar l’estat quan canvia.
- En enviar el formulari, evita la recàrrega de la pàgina i crea un objecte amb totes les dades del personatge.
- Mantén l’array de personatges a `App`. Passa al formulari una funció `onAddCharacter` perquè li comuniqui el nou personatge. `App` afegeix aquest objecte a l’estat sense modificar l’array existent.
- Mostra els personatges afegits en una llista de Bootstrap. En aquesta primera fase n’hi ha prou de mostrar els camps principals.
- Després d’afegir un personatge, neteja el formulari i deixa els valors inicials dels camps (per exemple, la casella «És viu?» torna a desmarcar-se).
- **No afegeixis encara validacions** pròpies ni atributs com `required`, `min` o `max`. Prova què passa si envies el formulari buit o amb valors inesperats.

## Fase 2 — Afegir validació

Quan la primera fase funcioni, afegeix validació amb **React Hook Form** i **Zod**, tal com s’explica a la [guia de formularis amb React](guia-fomularis-react.md).

Instal·la les dependències necessàries des de la carpeta del projecte:

```bash
npm install react-hook-form zod @hookform/resolvers
```

Defineix i comprova aquestes regles:

- **Nom:** obligatori i no pot contenir només espais.
- **Espècie:** obligatòria.
- **Vida:** nombre enter entre `0` i `100`.
- **Data de naixement:** obligatòria i no pot ser una data futura.
- **És viu?:** és un booleà; pot estar marcat o desmarcat.

Mostra un missatge d’error al costat de cada camp invàlid. Si fas servir `noValidate` al formulari, els errors es mostraran amb RHF/Zod en lloc dels missatges de validació natius del navegador.

**Atenció als tipus:** els camps de text i data arriben com a cadenes. El camp `number` també pot arribar com a cadena si no el converteixes. Amb RHF, configura el registre del camp perquè el valor de vida sigui un `number`:

```jsx
<input
  type="number"
  {...register('life', { valueAsNumber: true })}
/>
```

Després fes que l’esquema Zod validi aquest tipus. Si el camp és buit, `valueAsNumber` produeix `NaN`; comprova que també es rebutgi aquest cas. La casella `checkbox` ha de produir un `boolean`.

## Fase 3 — Mostrar els personatges en una taula

Quan la validació funcioni, substitueix la llista per una taula de Bootstrap:

- Crea capçaleres per a `Nom`, `Espècie`, `Vida`, `Data de naixement` i `És viu?`.
- Mostra cada personatge en una fila, amb les dades a la columna corresponent.
- Passa l’array de personatges d’`App` al component de taula amb una prop `characters`. La taula mostra cada personatge en una fila amb `.map()` i utilitza el seu identificador únic com a `key`.
- Si encara no s’ha afegit cap personatge, mostra un missatge com `Encara no hi ha personatges`.
- Comprova que els valors introduïts i validats al formulari apareixen correctament a la taula.

## Requisits tècnics

- Divideix la interfície en components i passa les dades o funcions necessàries amb props.
- Actualitza els arrays d’estat de manera immutable.
- Fes servir `onSubmit` per gestionar l’enviament del formulari.
- No manipulis el DOM directament.
- Fes servir les classes de Bootstrap per donar estil al formulari, als errors i a la taula.

## Comprova el resultat

1. A la primera fase, pots afegir diversos personatges i veure’ls a la llista.
2. Després d’afegir-ne un, el formulari es reinicia.
3. A la segona fase, prova d’enviar el formulari buit i valors fora dels límits: es mostren els errors corresponents i no s’afegeix cap personatge invàlid.
4. Comprova que la casella produeix un booleà i que vida es desa com a nombre.
5. A la tercera fase, els personatges vàlids apareixen en files de la taula; si no n’hi ha, es mostra el missatge buit.

## Per practicar més

- Afegeix un camp de tipus enumerat, per exemple `Tipus` amb opcions seleccionables.
- Afegeix un botó per eliminar una fila de la taula.
- Mostra les dates en un format més llegible que el valor original del camp `date`.
