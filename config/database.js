const mongoose = require("mongoose");

const dbConecction = () => {
  mongoose
    .connect(process.env.DB_URL)
    .then((conn) => {
      console.log(`connected to DB: ${conn.connection.host}`);
    })
    // .catch((err) => {
    //   console.error(`Database conne cted err: ${err}`);
    // });
};

module.exports = dbConecction