const app = express();

require('dotenv').config();
require('express-async-errors');

app.use(express.json());

app.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`);
});