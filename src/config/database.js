import "dotenv/config";

import Sequelize from "sequelize";

const sequelize = new Sequelize(process.env.PGDATABASE, process.env.PGUSER, process.env.PGPASSWORD,
    {
      dialect: 'postgres',
      host: process.env.PGHOST,
      logging: false
    }
);

// Tester : TOP-LEVEL AWAIT autorisé en ESM !
// Pas besoin necessairement d'être dans une fonction 'async'
// Toutefois, si le code EST dans une fonction, il devra être async.
await sequelize.authenticate();

export default sequelize;