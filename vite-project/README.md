# Web Worker - Calcul long

Projet JavaScript utilisant un **Web Worker** pour effectuer un calcul en
arriere-plan sans bloquer l'interface de la page.

## Prerequis

- [Node.js](https://nodejs.org/) (version 20 ou plus recommandee)
- npm, installe automatiquement avec Node.js
- Git, pour recuperer le projet avec la commande `git clone`

## Recuperer le projet

Depuis un terminal, telechargez le depot puis entrez dans son dossier :

```bash
git clone <URL_DU_DEPOT>
cd vite-project
```

Remplacez `<URL_DU_DEPOT>` par l'adresse HTTPS ou SSH du depot Git.

Si le projet a ete fourni sous forme d'archive ZIP :

1. Decompressez l'archive.
2. Ouvrez un terminal dans le dossier `vite-project`.
3. Passez directement a l'etape d'installation.

## Installer les dependances

Depuis le dossier `vite-project`, executez :

```bash
npm install
```

Cette commande installe Vite et les autres dependances declarees dans
`package.json`.

## Lancer le projet en developpement

```bash
npm run dev
```

Vite affiche ensuite une adresse locale dans le terminal, generalement :

```text
http://localhost:5173/
```

Ouvrez cette adresse dans un navigateur. Pour arrêter le serveur, utilisez
`Ctrl+C` dans le terminal.

## Utiliser l'application

- Cliquez sur **Calculer un milliard** pour lancer une boucle d'un milliard
  d'iterations dans le Worker.
- La progression est affichee toutes les 100 000 iterations.
- Cliquez sur **Tester le clic** pour verifier que l'interface principale
  reagit aux interactions.

## Comment fonctionne le Worker

- `index.html` recupere les elements de la page et cree le Worker avec
  `new Worker("./src/worker.js")`.
- Lorsque le bouton de calcul est active, `index.html` envoie la limite
  `1000000000` au Worker avec `worker.postMessage(...)`.
- `src/worker.js` recoit cette limite, execute la boucle en arriere-plan et
  transmet periodiquement sa progression a la page.
- `index.html` ecoute ces messages avec `worker.addEventListener("message",
  ...)` et met a jour l'affichage.

Cette separation permet au navigateur de rester utilisable pendant le calcul.

## Structure du projet

```text
vite-project/
├── index.html       Interface HTML et communication avec le Worker
├── package.json     Scripts npm et dependances
├── README.md        Documentation du projet
└── src/
    ├── worker.js    Calcul execute dans un thread Worker
    └── style.css    Feuilles de style
```

## Creer une version de production

```bash
npm run build
```

Les fichiers generes sont places dans le dossier `dist`.

Pour tester localement cette version :

```bash
npm run preview
```
