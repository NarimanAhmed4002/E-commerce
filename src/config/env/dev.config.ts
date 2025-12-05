import { access } from 'fs';

export default () => ({
  port: process.env.PORT,
  db: {
    url: process.env.DB_URL,
  },
  email: process.env.USER,
  pass: process.env.PASS,
  access: { jwt_secret: process.env.JWT_SECRET },
  tokenAccess: {},
  cloud: {},
});
