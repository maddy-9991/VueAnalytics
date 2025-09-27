import { gql } from 'apollo-server-express';

export const typeDefs = gql`
  type KPI { name: String!, value: Float! }
  type Point { t: String!, v: Float! }
  type Query {
    kpis: [KPI!]!
    metric(series: String!): [Point!]!
  }
`;

function series(name){
  const now = Date.now();
  return Array.from({length: 30}).map((_,i)=>{
    const t = new Date(now - (29-i)*3600*1000).toISOString();
    const base = name === 'revenue' ? 1000 : 300;
    const v = base + Math.sin(i/5)*50 + Math.random()*30;
    return { t, v: Math.round(v*100)/100 };
  });
}

export const resolvers = {
  Query: {
    kpis: ()=> [
      { name: "MRR (€)", value: 12450 },
      { name: "Active Users", value: 842 },
      { name: "Conversion (%)", value: 3.7 }
    ],
    metric: (_, { series: s }) => series(s)
  }
};
