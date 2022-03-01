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
- `npm run android `: Launch an android version of the mobile app
- `npm run ios`: Launch an ios's version of the mobile app
- `npm run web`: Launch an web's version of the mobile app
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
