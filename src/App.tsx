import Login from './pages/Login';
import ProtectedRoute from './components/ProtectedRoute';
import { Routes, Route } from 'react-router-dom'; import Layout from './components/Layout'; import Dashboard from './pages/Dashboard'; import ModulePage from './pages/ModulePage'; import { api } from './services/api';

const rows = (p: Promise<unknown>) => p.then(d => d as Record<string, unknown>[]);
export default function App() {
    return (
        <Routes>
            <Route path="login" element={<Login />} />
            <Route element={<ProtectedRoute />}>
                <Route element={<Layout />}>
                    <Route index element={<Dashboard />} />
                    
<Route path="transactions" element={<ModulePage title="Transactions" description="My Deals, pending/approved/rejected deals, trade-in, plate, liens, lease, insurance, PennDOT reports." loader={()=>rows(api.getDeals())}/>}/>
<Route path="inventory" element={<ModulePage title="Inventory" description="Manual add/edit inventory, export inventory, retrieve inventory on demand." loader={()=>rows(api.getInventory())}/>}/>
<Route path="billing" element={<ModulePage title="Billing" description="Transaction billing, pay by credit card/e-check, account statements." loader={()=>rows(api.getBilling())}/>}/>
<Route path="documents" element={<ModulePage title="Document" description="Document scan and upload, verification, OCR upload, deal attribute feedback." loader={()=>rows(api.getDocuments())}/>}/>
<Route path="reports" element={<ModulePage title="Reports" description="Separate reporting portal: PennDOT, Dealer, DLDV and POD deals reports in PDF/Excel." loader={()=>rows(api.getReports())}/>}/>
<Route path="accounts" element={<ModulePage title="Account" description="Account fees, lien/lease holder mapping and favourites, Salesforce import, inventory shipping." loader={()=>rows(api.getAccounts())}/>}/>
<Route path="admin" element={<ModulePage title="Admin" description="Product association, Salesforce import, address, Motive integration, dealer groups, account audit log." loader={()=>rows(api.getAdmin())}/>}/>
<Route path="configuration" element={<ModulePage title="Configuration" description="VIN decode, NMVTIS inquiry and product-specific inquiries." loader={()=>rows(api.getConfiguration())}/>}/>
<Route path="users" element={<ModulePage title="User" description="Users, roles (T21PA), inventory access, clone user, reset password/MFA, registration status." loader={()=>rows(api.getUsers())}/>}/>

                    </Route>
                </Route>
        </Routes>);
}
