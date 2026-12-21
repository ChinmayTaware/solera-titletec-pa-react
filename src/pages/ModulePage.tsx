import DataTable from '../components/DataTable';import {useFetch} from '../hooks/useFetch';
export default function ModulePage({title,description,loader}:{title:string;description:string;loader:()=>Promise<Record<string,unknown>[]>}){
const{data,loading,error}=useFetch(loader);
return <section><h2>{title}</h2><p className="muted">{description}</p>{loading&&<p>Loading...</p>}{error&&<p className="error">{error}</p>}
{data&&<DataTable columns={Object.keys(data[0]||{})} rows={data}/>}</section>;}
