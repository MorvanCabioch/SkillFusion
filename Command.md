1. Création du projet

création dossier Apotheose
cd Apotheose 
git clone git@github.com:O-clock-Helsinki/apo-skillfusion.git

   FRONT:
mkdir apps
cd apps
npx sv create front
    Template : SvelteKit minimal
    Prettier : oui (selection avec espace)
    ESLint : oui (selection avec espace)
    TypeScript : non
    Package manager : npm

cd front
npm install

    BACK:
Dans APOTHEOSE/apo-skillfusion/apps
mkdir api
cd api
npm init -y
npm install express cors dotenv pg
npm install -D nodemon
psql --version