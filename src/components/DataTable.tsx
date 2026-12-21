export default function DataTable({columns,rows}:{columns:string[];rows:Record<string,unknown>[]}){
return <div className="card tableWrap"><table><thead><tr>{columns.map(c=><th key={c}>{c}</th>)}</tr></thead>
<tbody>{rows.map((r,i)=><tr key={i}>{columns.map(c=><td key={c}>{String(r[c]??'')}</td>)}</tr>)}</tbody></table></div>;}
