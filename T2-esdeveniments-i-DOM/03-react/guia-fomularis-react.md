# Formularis amb React: de `useState` a React Hook Form i Zod

## Objectiu

Aquesta guia acompanya el recorregut fet a classe: comencem amb un formulari HTML, el gestionem amb estat de React i, quan el formulari creix, el migrem a **React Hook Form (RHF)** i afegim validació amb **Zod**.

Per seguir el desenvolupament pas a pas, consulta els commits en aquest ordre:

### Formulari controlat amb React

1. `FormsInit`
2. `FormsBase-1`
3. `FormsBase-2`


### Formulari amb llibreries

4. `ReactHookForms`
5. `IntroReactHookForms`
6. `ZodValidation`
7. `RHForms&Zod`

## 1. Com funciona un formulari HTML?

Un formulari agrupa camps i permet enviar-ne les dades. Cada camp hauria de tenir una etiqueta associada i un atribut `name`; el botó d’enviament ha de ser de tipus `submit`.

```jsx
function Form() {
  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    console.log(Object.fromEntries(formData));
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="name">Nom</label>
      <input id="name" name="name" type="text" />
      <button type="submit">Enviar</button>
    </form>
  );
}
```

En React podem gestionar l’enviament amb `onSubmit`. El navegador, per defecte, intenta enviar el formulari i recarregar la pàgina; `event.preventDefault()` evita aquest comportament perquè l’aplicació pugui processar les dades.

Els atributs HTML com `required`, `type="email"` i `minLength` permeten afegir validacions bàsiques al navegador. Més endavant veurem com expressar validacions més completes des de React.

## 2. Formulari controlat amb `useState`

En un formulari controlat, React conserva el valor dels camps a l’estat. L’atribut `value` connecta l’input amb l’estat i `onChange` actualitza aquest valor.

```jsx
import { useState } from 'react';

function Form() {
  const [name, setName] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    console.log('Nom enviat:', name);
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="name">Nom</label>
      <input
        id="name"
        name="name"
        value={name}
        onChange={(event) => setName(event.target.value)}
      />
      <button type="submit">Enviar</button>
    </form>
  );
}
```

Quan hi ha molts camps, gestionar un estat i un `onChange` per a cadascun pot fer créixer el codi. També ens cal decidir on i quan validar els valors i com mostrar els errors.

> Els inputs controlats provoquen una actualització de React quan canvia el seu valor. Això forma part del funcionament normal; el problema pràctic dels formularis grans és sobretot la quantitat de codi i la gestió de les validacions.

## 3. Introducció a React Hook Form

React Hook Form simplifica el registre dels camps, l’enviament i l’estat dels errors. En el cas habitual, els inputs s’integren amb `register` i no cal guardar cada valor en un `useState` propi.

Instal·la la llibreria des de la carpeta del projecte:

```bash
npm install react-hook-form
```

Exemple mínim:

```jsx
import { useForm } from 'react-hook-form';

function Form() {
  const { register, handleSubmit } = useForm();

  function onSubmit(data) {
    console.log(data);
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <label htmlFor="name">Nom</label>
      <input id="name" {...register('name')} />
      <button type="submit">Enviar</button>
    </form>
  );
}
```

Conceptes clau:

- `useForm()` prepara la gestió del formulari.
- `register('name')` connecta el camp amb RHF.
- `handleSubmit(onSubmit)` valida el formulari i crida `onSubmit` amb les dades quan l’enviament és vàlid.
- `formState.errors` conté els errors de validació.

RHF també permet definir validacions senzilles al mateix camp:

```jsx
const {
  register,
  handleSubmit,
  formState: { errors },
} = useForm();

<input
  {...register('name', { required: 'El nom és obligatori' })}
/>
{errors.name && <p role="alert">{errors.name.message}</p>}
```

Per mostrar errors com els de l’exemple en comptes dels missatges de validació natius del navegador, es pot afegir `noValidate` a l’element `<form>`.

## 4. Validació amb Zod

Zod permet descriure les dades esperades en un esquema reutilitzable. L’esquema següent exigeix nom i cognom i valida el format del correu electrònic:

```bash
npm install zod
```

```js
import { z } from 'zod';

export const userSchema = z.object({
  name: z.string().min(1, 'El nom és obligatori'),
  lastname: z.string().min(1, 'El cognom és obligatori'),
  email: z.email({ error: 'Introdueix un correu vàlid' }),
});
```

Si un camp és opcional, `.optional()` permet que el valor no hi sigui; no vol dir que una cadena buida compleixi automàticament les altres validacions del camp.

## 5. Integrar Zod amb React Hook Form

Instal·la el paquet de *resolvers*:

```bash
npm install @hookform/resolvers
```

El *resolver* adapta l’esquema perquè RHF el faci servir en validar el formulari:

```jsx
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { userSchema } from './schemas/user';

const {
  register,
  handleSubmit,
  formState: { errors },
} = useForm({
  resolver: zodResolver(userSchema),
});
```

Els errors de Zod es poden mostrar al costat dels camps amb `formState.errors`:

```jsx
<label htmlFor="email">Correu electrònic</label>
<input id="email" type="email" {...register('email')} />
{errors.email && <p role="alert">{errors.email.message}</p>}
```

L’esquema i el formulari han de concordar: els noms passats a `register` (`name`, `lastname`, `email`) han de coincidir amb les propietats definides a `userSchema`.

## 6. Seqüència didàctica

1. Construir un formulari HTML amb etiquetes, camps i botó d’enviament.
2. Gestionar un camp amb `useState`, `value` i `onChange`.
3. Capturar l’enviament amb `onSubmit` i evitar la recàrrega amb `preventDefault()`.
4. Afegir validacions HTML i després validacions manuals.
5. Migrar els camps a React Hook Form amb `register` i `handleSubmit`.
6. Definir un esquema Zod i connectar-lo amb RHF mitjançant `zodResolver`.
7. Mostrar els errors al costat dels camps i comprovar els casos vàlids i no vàlids.

## Errors freqüents

### `errors` sempre és buit

Comprova que el camp estigui registrat i que tingui una regla de validació o que el formulari tingui configurat el resolver:

```jsx
useForm({ resolver: zodResolver(userSchema) });
```

### Un camp numèric arriba com a text

Els valors dels inputs arriben habitualment com a cadenes. Si el camp representa un número, decideix explícitament on convertir-lo i assegura’t que l’esquema validi el tipus resultant. Una cadena buida també s’ha de tractar de manera intencionada.

### No apareixen els missatges d’error de RHF/Zod

La validació nativa del navegador pot aturar l’enviament abans que RHF mostri els seus errors. Per practicar la validació amb RHF/Zod, es pot afegir `noValidate` a `<form>`.

### Després d’instal·lar dependències, l’aplicació no s’inicia

Des de la carpeta del projecte, instal·la les dependències i torna a iniciar el servidor:

```bash
npm install
npm run dev
```

## Exercici de consolidació

Practica els formularis amb un projecte nou de personatges: primer afegeix camps sense validació, després integra RHF i Zod, i finalment presenta les dades en una taula. [Obre l’enunciat de l’exercici](exercici-formularis-react.md).

## Recursos

- [React: inputs](https://react.dev/reference/react-dom/components/input)
- [React: formularis](https://react.dev/reference/react-dom/components/form)
- [React Hook Form: Get Started](https://react-hook-form.com/get-started)
- [Zod: documentació](https://zod.dev/)
- [React Hook Form Resolvers](https://github.com/react-hook-form/resolvers)
- [MDN: formularis HTML](https://developer.mozilla.org/en-US/docs/Learn/Forms)
