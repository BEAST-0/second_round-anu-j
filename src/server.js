require('dotenv').config();
const app = require('./app');
require('./config/db');

const PORT = process.env.PORT;

app.listen(PORT, () => {
  console.log(`Server is listening on PORT ${PORT}`);
});
