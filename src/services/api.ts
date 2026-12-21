import axios from 'axios';
import {deals,inventory,users,billing,reports,documents,accounts,adminItems,configItems} from '../mock/dummyData';
// Set VITE_USE_MOCK=false and VITE_API_BASE_URL to call real .NET Core microservices via Kong API Gateway.
const USE_MOCK=import.meta.env.VITE_USE_MOCK!=='false';
export const http=axios.create({baseURL:import.meta.env.VITE_API_BASE_URL||'/api',timeout:15000});
http.interceptors.request.use(c=>{const t=localStorage.getItem('token');if(t)c.headers.Authorization=`Bearer ${t}`;return c;});
const delay=(ms=350)=>new Promise(r=>setTimeout(r,ms));
async function get<T>(path:string,mock:T):Promise<T>{if(USE_MOCK){await delay();return structuredClone(mock);}const{data}=await http.get<T>(path);return data;}
export const api={
 getDeals:()=>get('/transactions/deals',deals),
 getDeal:(id:string)=>get(`/transactions/deals/${id}`,deals.find(d=>d.id===id)),
 createDeal:(payload:unknown)=>USE_MOCK?Promise.resolve({id:'DL-NEW',...payload as object}):http.post('/transactions/deals',payload).then(r=>r.data),
 getInventory:()=>get('/inventory',inventory),
 getUsers:()=>get('/users',users),
 getBilling:()=>get('/billing/transactions',billing),
 getReports:()=>get('/reports',reports),
 getDocuments:()=>get('/documents',documents),
 getAccounts:()=>get('/accounts',accounts),
 getAdmin:()=>get('/admin',adminItems),
 getConfiguration:()=>get('/configuration',configItems),
};
