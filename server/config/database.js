const {Sequelize} = require('sequelize');

const connectionString = 'postgresql://postgres:nenvof-7gisfu-cubXig@db.mxopwfrynykdjclebrgx.supabase.co:5432/postgres';

const sequelize = new Sequelize(connectionString, {
  dialect: 'postgres',
  dialectOptions: {
    ssl: {
      require: true,
      rejectUnauthorized: false
    }
  }
});

async function testDbConnection() {
try {
  await sequelize.authenticate();
  console.log('Connection has been established successfully.');
} catch (error) {
  console.error('Unable to connect to the database:', error);
}
}
testDbConnection();

module.exports = sequelize;