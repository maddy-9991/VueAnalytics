import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { ApolloServer } from 'apollo-server-express';
import { typeDefs, resolvers } from './schema.js';

dotenv.config();
const app = express();
app.use(cors());

const server = new ApolloServer({ typeDefs, resolvers });
await server.start();
server.applyMiddleware({ app, path: '/graphql' });

const PORT = process.env.PORT || 4001;
app.get('/healthz', (_,res)=>res.json({ ok:true }));
app.listen(PORT, ()=> console.log(`API http://localhost:${PORT}/graphql`));
