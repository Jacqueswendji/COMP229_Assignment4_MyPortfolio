import { randomBytes } from 'node:crypto';
const production = process.env.NODE_ENV === 'production';
if (production && (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32 || !process.env.MONGODB_URI)) throw new Error('Production requires MONGODB_URI and JWT_SECRET (32+ characters).');
export default { env: process.env.NODE_ENV || 'development', port: process.env.PORT || 3000, jwtSecret: process.env.JWT_SECRET || randomBytes(32).toString('hex'), mongoUri: process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/PortfolioAssignment4' };
