# Mobile App

Mobile version of the OnMatch's product.

> Ce projet est basé sur un framework [React Native](https://reactnative.dev/)

<br/>

### Soft. needed:
- Expo (npm install --global expo-cli   https://docs.expo.dev/get-started/installation/)
- Jest (npm install --save-dev jest   https://jestjs.io/fr/docs/getting-started)

<br/>

### Mandatory:
> **It is Really important to use this versions! If you don't have these, install it (nvm it's kdo c: )**
- Node `^16.14.0`
- Npm `^8.5.2`

## Dependencies:
- React `^17.0.2`
- Expo `^44.0.6`
- Redux `^4.1.2`
- jest `^27.0.6`

## Scripts usefull :
- `npm run start`: Launch mobile app on default config
- `npm run start:android `: Launch an android version of the mobile app
- `npm run start:ios`: Launch an ios's version of the mobile app
- `npm run lint` : Enlight see nomenclature error
- `npm run lint:fix`: Automatically fix nomenclature
- `npm run test` : Execute the unit test detailled in `__tests__` folder (with Jest's lib)

<br/>

### Install : 
`npm install`

### Execute : 
`npm run start`

<br/>

## CI/CD
- `npm install`
- `npm test` (*Launch only if `npm install` is done without error*)

<br/>

## Git Hooks
### pre-commit
npx lint-staged
> Run `eslint --fix` commad on all `.js` & `.jsx` files

### pre-push
npm test

# Folders schema
```
mobile-app/
├─ __tests__/ #Dossier contenant les tests d'intégrations
│  ├─ <nom du test>.spec.js
├─ src/
│  ├─ assets/ #Dossier contenant les assets (images, fichiers spéciaux...) du projet
│  ├─ components/ #Dossier contenant les composants React qui seront réutilisés partout dans le projet
│  ├─ constants/ #Dossier contenant les constantes qui seront réutilisées partout dans le projet
│  ├─ containers/ #Dossier contenant les pages (litées dans le dossier navigation) du projet
│  ├─ hooks/ #Dossier contenant les hooks React custom
│  ├─ navigation/ #Dossier contenant la liste des pages de l'app et la navbar
│  │  ├─ navbar.js #Fichier permettant l'instantiation de la navbar
│  │  ├─ Navigation.jsx #Fichier permettant l'instantiation des pages de l'app
│  ├─ redux/ #Dossier contenant les instances Redux
│  ├─ translation/
│  │  ├─ components/ #Dossier contenant les fichiers de traduction dana chaques langues disponible
│  │  ├─ i18n.js #Fichier permettant l'instantiation des traductions
│  ├─ utils/ #Dossier contenant les fonctions utiles qui seront réutilisés partout dans le projet
├─ .env #Fichier de variable environnement à copier du fichier .env.example
├─ .env.example #Fichier de variable environnement exemple
├─ .eslintrc #Fichier contenant la liste des règles d'ESLint
├─ package.json #Fichier contenant la liste des dépendance du projet
```