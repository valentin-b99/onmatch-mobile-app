# Mobile App

Mobile version of the OnMatch's product.

> Ce projet est basé sur un framework [Next.js](https://nextjs.org/)

<br/>

### Soft. needed:
- Expo (npm install --global expo-cli   https://docs.expo.dev/get-started/installation/)
- Jest (npm install --save-dev jest   https://jestjs.io/fr/docs/getting-started)

<br/>

## Dependencies :
- Axios `^0.21.1`
- Expo `^42.0.1`
- React `^16.13.1`
- Redux `^4.1.0`
- Eslint `^7.32.0`
- Husky `^7.0.1`
- Jest  `^27.0.6`

## Scripts usefull :
- `npm run start`: Launch mobile app on default config
- `npm run android `: Launch an android version of the mobile app
- `npm run ios`: Launch an ios's version of the mobile app 
- `npm run web`: Launch an web's version of the mobile app 
- `npm run lint` : Enlight see nomenclature error 
- `npm run lint:fix`: Automatically fix nomenclature
- `npm run test` : Execute the unit test detailled in `__tests__` folder (with Jest's lib)

<br/>

## Start the project in local with docker
### Edit .env file 
Copy `.env.example` file to `.env` and replace variables.

### Edit config file
If needed, edit variables of the `config.js` file.

**Mind to not push theses changes!**

### Build : 
`docker-compose -f docker-compose-local.yml build`

### Execute : 
`docker-compose -f docker-compose-local.yml up`

<br/>

## Start the project in local without docker
### Edit .env file 
Copy `.env.example` file to `.env` and replace variables.

### Edit config file
If needed, edit variables of the `config.js` file.

**Mind to not push theses changes!**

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
