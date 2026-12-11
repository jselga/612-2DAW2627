# Tema 2 - Pt1: Gestor de Tasques amb React
- [Tema 2 - Pt1: Gestor de Tasques amb React](#tema-2---pt1-gestor-de-tasques-amb-react)
  - [Objectiu de la pràctica](#objectiu-de-la-pràctica)
  - [Exemples d'implementació UI](#exemples-dimplementació-ui)
  - [Camps del formulari i validacions obligatòries](#camps-del-formulari-i-validacions-obligatòries)
    - [**1. Nom de la tasca** (`taskName`)](#1-nom-de-la-tasca-taskname)
    - [**2. Categoria** (`taskCategory`)](#2-categoria-taskcategory)
    - [**3. Data límit** (`taskDueDate`)](#3-data-límit-taskduedate)
    - [**4. Prioritat** (`taskPriority`)](#4-prioritat-taskpriority)
    - [**5. Important** (`taskImportant`)](#5-important-taskimportant)
    - [**6. Descripció** (`taskDescription`)](#6-descripció-taskdescription)
  - [Funcionament mínim que ha de tenir l'aplicació](#funcionament-mínim-que-ha-de-tenir-laplicació)
    - [✔ **Crear tasques**](#-crear-tasques)
    - [✔ **Llistar tasques**](#-llistar-tasques)
    - [✔ **Marcar com a feta / desfer**](#-marcar-com-a-feta--desfer)
    - [✔ **Eliminar tasques**](#-eliminar-tasques)
  - [Estructura del projecte](#estructura-del-projecte)
  - [README: Què ha de contenir](#readme-què-ha-de-contenir)
  - [Criteris d'avaluació orientatius](#criteris-davaluació-orientatius)
    - [Fins a 7 punts](#fins-a-7-punts)
  - [**Fins a 3 punts extres (opcions)**](#fins-a-3-punts-extres-opcions)
  - [Lliurament](#lliurament)
  - [Demostració de l'aplicació](#demostració-de-laplicació)
  - [Requisits per agilitzar el testeig i preparació de l'entorn](#requisits-per-agilitzar-el-testeig-i-preparació-de-lentorn)
    - [✔ Fitxers que han d’estar disponibles](#-fitxers-que-han-destar-disponibles)
    - [✔ Configuració mínima de l'entorn](#-configuració-mínima-de-lentorn)
    - [✔ Indicació visual de formulari validat](#-indicació-visual-de-formulari-validat)
    - [✔ Carregar dades de prova](#-carregar-dades-de-prova)
    - [Proves suggerides (opcionals)](#proves-suggerides-opcionals)
  - [✔ Recordatori per a l'estudiant](#-recordatori-per-a-lestudiant)

##  Objectiu de la pràctica
Construir una aplicació senzilla de **Gestor de Tasques** utilitzant:
- **React + Vite** per al frontend
- **Bootstrap** per a l'estil visual
- **React Hook Form (RHF)** per a la gestió del formulari
- **Zod** per a les validacions
- **localStorage** per guardar les dades de manera persistent (extres)

La pràctica segueix els exercicis fets a classe: formulari controlat, migració a RHF/Zod, gestió d’un array amb estat i callbacks, i presentació dels registres primer en una llista i després en una taula. Com a referència, revisa [l’exercici de formularis](../exercici-formularis-react.md), [l’exercici de llista](../exercici-consolidacio-react.md), la [guia de formularis](../guia-fomularis-react.md) i la [guia breu de React](../guia-breu-react.md).

L'aplicació ha de permetre:
1. **Crear una tasca** mitjançant un formulari validat
2. **Llistar totes les tasques creades**
3. **Marcar una tasca com a feta** (toggle)
4. **Eliminar una tasca**
5. **Persistir les dades** a `localStorage` perquè no es perdin en refrescar la pàgina (extres)

---

## Exemples d'implementació UI
*Possible mockup del formulari* 

![taskForm mockup](taskFormMockup.png)

*Possible mockup del llistat:*
![taskList mockup](taskListMockup.png)
 *Les imatges són orientatives; no cal replicar exactament l’estil. Es poden adaptar colors, mides i distribució sempre que es mantinguin els camps obligatoris i la lògica del formulari i la llista.*
 
---

## Camps del formulari i validacions obligatòries
El formulari ha d'incloure els següents camps i complir **totes** les validacions indicades:

### **1. Nom de la tasca** (`taskName`)
- Tipus: text
- Validacions:
  - Obligatori
  - Mínim **5 caràcters** després d’eliminar espais al principi i al final

### **2. Categoria** (`taskCategory`)
- Tipus: select
- Opcions mínimes:
  - "Personal"
  - "Casa"
  - "Feina"
  - "Estudis"
- Validacions:
  - Obligatòria
  - Valor ha de pertànyer a una de les categories predefinides

### **3. Data límit** (`taskDueDate`)
- Tipus: date
- Validacions:
  - Obligatòria
  - Data **posterior** a la data actual
  - Es recomana `z.coerce.date()` per validar el valor rebut del camp HTML `date` ([documentació de coerció de Zod](https://zod.dev/api#coercion))

### **4. Prioritat** (`taskPriority`)
- Tipus: radio group
- Valors possibles:
  - "baixa"
  - "mitja"
  - "alta"
- Validacions:
  - Obligatòria

### **5. Important** (`taskImportant`)
- Tipus: checkbox
- Validacions:
  - Cap (opcional)

### **6. Descripció** (`taskDescription`)
- Tipus: textarea
- Validacions:
  - Opcional
  - Màxim **300 caràcters** 

---

##  Funcionament mínim que ha de tenir l'aplicació
Per obtenir la qualificació base (fins a 7 punts), l'aplicació ha de complir:

### ✔ **Crear tasques**
- Formulari de creació de tasques
- Afegir-les a l’array d’estat compartit
- Validacions actives amb missatges d'error
- Reiniciar el formulari després d’afegir una tasca vàlida
- Cada tasca té un identificador únic i comença amb `taskDone: false`.

### ✔ **Llistar tasques**
- Mostrar nom, categoria, data, prioritat, important, descripció
- Implementar primer el renderitzat amb `.map()` en una llista i després presentar les tasques en una taula com al mockup
- Mostrar un missatge quan encara no hi ha tasques.


### ✔ **Marcar com a feta / desfer**
- Canviar l'estat de la tasca amb un botó o checkbox

### ✔ **Eliminar tasques**
- Botó que les elimina de la llista i del localStorage (si es fa l'extra)


---

##  Estructura del projecte
Organitza el projecte utilitzant components reutilitzables:

- `Input`
- `Select`
- `RadioGroup`
- `Textarea`
- `TaskList`
- ...

Tenir un schema Zod:
- `taskSchema.js`

L’estat de l’array de tasques ha de viure a `App`. El formulari comunica una tasca nova a `App` mitjançant una funció passada per props; `App` actualitza l’array i el passa a `TaskList` o `TaskItem` mitjançant props. Per marcar o eliminar, els components de tasca criden callbacks definits a `App`.

I opcionalment:
- components d'error com `ErrorMessage`

---

##  README: Què ha de contenir
Cada alumne ha d'incloure un README amb:
- Descripció de l'aplicació
- Captura del resultat final
- Explicació breu de com executar el projecte
- Funcionalitats implementades
- Recursos utilitzats, biblioteques i fonts d'informació 
- Passos seguits per la implementació del projecte (bitàcola)
- Es recomana utilitzar Git per portar el control de versions i fer commits petits que descriguin els canvis implementats.
- (Opcional) Millores afegides més enllà del mínim requerit

---

##  Criteris d'avaluació orientatius
Els punts següents són orientatius i serveixen perquè l'alumne entengui què es valora:

###  Fins a 7 punts 
| Criteri | Punts |
| --- | ---: |
| Camps obligatoris, validacions Zod i missatges d’error | 2 |
| Crear una tasca vàlida, afegir-la a l’estat compartit i reiniciar el formulari | 1 |
| Fitxer seed obligatori i càrrega funcional de les dades de prova | 1 |
| Llista/taula completa amb totes les dades i claus úniques | 1 |
| Marcar/desmarcar com a feta i eliminar tasques | 1 |
| Componentització i actualització immutable de l’estat | 0,5 |
| README, captura i projecte executable | 0,5 |
| **Total** | **7** |

### **Fins a 3 punts extres (opcions)**
| Extra | Punts màxims |
| --- | ---: |
| Persistència amb `localStorage` | 1 |
| Cerca, filtres o ordenació | 1 |
| Exportació/importació JSON | 0,5 |
| Confirmació abans d’eliminar (modal o alternativa accessible) | 0,5 |
| **Total màxim** | **3** |


---



## Lliurament
L'alumne ha de lliurar:
1. Enllaç al repositori o ZIP del projecte (sense node_modules)
2. README complet
---

## Demostració de l'aplicació

Podeu consultar una demostració de l’aplicació a [Docker Hub](https://hub.docker.com/r/jselga/taskmanager-demo). Per executar-la amb Docker:

```bash
docker run -dp 8000:80 jselga/taskmanager-demo
```

## Requisits per agilitzar el testeig i preparació de l'entorn

### ✔ Fitxers que han d’estar disponibles
El projecte ha d'incloure:
- El fitxer obligatori `src/data/seedTasks.json`, amb un array de tasques vàlides segons el model del projecte.
- Components separats per al formulari i la llista: `TaskForm.jsx`, `TaskList.jsx` i `TaskItem.jsx` (es poden afegir altres components).
- Un esquema de validació Zod: `taskSchema.js`.
- `App.jsx` i l'estructura habitual de Vite.

Cada objecte de `seedTasks.json` ha de tenir `id`, `taskName`, `taskCategory`, `taskDueDate`, `taskPriority`, `taskImportant`, `taskDescription` i `taskDone`. Per exemple:

```json
[
  {
    "id": "seed-1",
    "taskName": "Comprar ingredients per sopar",
    "taskCategory": "Casa",
    "taskDueDate": "2099-12-31",
    "taskPriority": "mitja",
    "taskImportant": false,
    "taskDescription": "Verdures, pollastre i arròs",
    "taskDone": false
  }
]
```

La data es desa al JSON com a cadena `YYYY-MM-DD`. Si l’esquema transforma la data en un objecte `Date`, normalitza també les dades seed en carregar-les.

### ✔ Configuració mínima de l'entorn
S'ha d'assegurar que:
- El projecte s'executa amb `npm install` i `npm run dev`.
- Hi ha suport per a **React Hook Form**, **Zod** i `zodResolver`.
- Està configurat **Bootstrap** per a l'estilització.
- Els noms dels camps coincideixen amb els de l'enunciat: `taskName`, `taskCategory`, `taskDueDate`, `taskPriority`, `taskImportant` i `taskDescription`.
- El navegador mostra un formulari funcional i una àrea on es llistaran les tasques.

Documentació: [React Hook Form](https://react-hook-form.com/get-started), [Zod](https://zod.dev/api) i [formularis Bootstrap 5.3](https://getbootstrap.com/docs/5.3/forms/overview/).

### ✔ Indicació visual de formulari validat
Quan es fa `submit` del formulari i les dades són vàlides, l'alumnat ha d’implementar **una confirmació simple** com ara:
- Un `console.log(data)` de l'objecte final creat, **o**
- Mostrar temporalment les dades sota el formulari.

Aquest retorn serveix per verificar ràpidament que els camps estan validats i que el model de dades és correcte.

### ✔ Carregar dades de prova
La càrrega del fitxer `src/data/seedTasks.json` és **obligatòria** i ha de permetre provar la llista sense introduir totes les tasques manualment. Implementa una d'aquestes opcions:
- Un botó **Carrega dades de prova** a la interfície, o
- Càrrega automàtica activada amb una variable d'entorn, per exemple `VITE_USE_SEED=true`.

El JSON ha de contenir un array de tasques amb els mateixos camps que les tasques creades pel formulari. Cada element ha de tenir un identificador únic i un estat inicial `taskDone` booleà. La càrrega pot actualitzar directament l'estat de React; no cal fer servir `localStorage` per a aquesta funcionalitat.

---
### Proves suggerides (opcionals)
Comprova manualment, com a mínim, que:
- Una tasca vàlida s'afegeix a la col·lecció i una tasca invàlida no.
- Les dades de prova es carreguen sense omplir el formulari.
- Marcar com a feta/desfer i eliminar una tasca actualitza la interfície.

Les proves automatitzades són opcionals i es poden fer amb l'entorn de testing que es treballi o es triï per al projecte.

---

## ✔ Recordatori per a l'estudiant
L'objectiu d'aquesta pràctica és:
- Dominar formularis amb React Hook Form
- Aprendre a validar amb Zod
- Gestionar estat i componentització
- Persistir dades al navegador amb `localStorage` (extra)
- Escriure documentació tècnica



> Nota: Aquest document es pot actualitzar per redefinir criteris o afegir guies.
