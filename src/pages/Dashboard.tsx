import {useFetch} from '../hooks/useFetch';import {api} from '../services/api';import DataTable from '../components/DataTable';
export default function Dashboard(){const{data}=useFetch(api.getDeals);const deals=data||[];
const cards=[['Total Deals',deals.length],['Pending',deals.filter(d=>d.status==='Pending').length],['Completed',deals.filter(d=>d.status==='Completed').length],['API Endpoints in Scope',278],['UI Pages in Scope',86]];
return <section><h2>Dashboard</h2><p className="muted">Pennsylvania titling platform modernisation — monolith PA API split into .NET Core microservices, AngularJS migrated to React.</p>
<div className="grid">{cards.map(([k,v])=><div className="card stat" key={k}><span>{k}</span><strong>{v}</strong></div>)}</div>
<h3>Recent Deals</h3><DataTable columns={['id','customer','vehicle','status','type','amount']} rows={deals as unknown as Record<string,unknown>[]}/></section>;}
