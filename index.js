import  mongoose from 'mongoose';

import { MONGO_URI, PORT } from './backend/config/env.js';
import app from './backend/app.js';
mongoose.connect(MONGO_URI)
  .then((res) => {    
    app.listen(PORT, () => {
      console.log('Server running on port', process.env.PORT);
    });
  })
  .catch(err => console.error(err));
