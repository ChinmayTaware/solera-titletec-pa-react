import type {Deal,InventoryItem,UserAccount,BillingRecord,ReportItem,DocumentItem,AccountItem,AdminItem,ConfigItem} from '../types';
export const deals:Deal[]=[
{id:'DL-1001',customer:'Chinmay',vehicle:'2023 Ford F-150',vin:'1FTFW1E50PFA10001',status:'Pending',type:'Title Transfer',amount:1250,createdAt:'2026-12-18'},
{id:'DL-1002',customer:'Sarah Johnson',vehicle:'2022 Toyota Camry',vin:'4T1C11AK5NU100002',status:'Approved',type:'Registration',amount:480,createdAt:'2026-12-17'},
{id:'DL-1003',customer:'Mike Davis',vehicle:'2024 Honda CR-V',vin:'2HKRS4H70RH100003',status:'Completed',type:'Plate Transfer',amount:320,createdAt:'2026-12-15'},
{id:'DL-1004',customer:'Emily Brown',vehicle:'2021 Jeep Wrangler',vin:'1C4HJXDN5MW100004',status:'Rejected',type:'Lien Recording',amount:210,createdAt:'2026-12-14'},
{id:'DL-1005',customer:'David Wilson',vehicle:'2023 Chevrolet Silverado',vin:'3GCUYDED5PG100005',status:'Pending',type:'Trade-In',amount:1890,createdAt:'2026-12-20'}];
export const inventory:InventoryItem[]=[
{id:'INV-1',stockNo:'STK-501',vehicle:'2023 Ford F-150 XLT',vin:'1FTFW1E50PFA10001',status:'Available',location:'Harrisburg Lot'},
{id:'INV-2',stockNo:'STK-502',vehicle:'2022 Toyota Camry SE',vin:'4T1C11AK5NU100002',status:'Sold',location:'Pittsburgh Lot'},
{id:'INV-3',stockNo:'STK-503',vehicle:'2024 Honda CR-V EX',vin:'2HKRS4H70RH100003',status:'In Transit',location:'Philadelphia Lot'}];
export const users:UserAccount[]=[
{id:'USR-1',name:'Chinmay Taware',email:'chinmay@example.com',role:'Admin',status:'Active'},
{id:'USR-2',name:'Priya Sharma',email:'priya@example.com',role:'Dealer User',status:'Active'},
{id:'USR-3',name:'Alex Carter',email:'alex@example.com',role:'Title Clerk',status:'Invited'}];
export const billing:BillingRecord[]=[
{id:'BIL-1',dealId:'DL-1001',method:'Credit Card',amount:1250,status:'Paid',date:'2026-12-18'},
{id:'BIL-2',dealId:'DL-1002',method:'E-Check',amount:480,status:'Paid',date:'2026-12-17'},
{id:'BIL-3',dealId:'DL-1005',method:'Credit Card',amount:1890,status:'Pending',date:'2026-12-20'}];
export const reports:ReportItem[]=[
{id:'RPT-1',name:'PennDOT Daily Report',type:'PennDOT',generatedAt:'2026-12-20',format:'PDF'},
{id:'RPT-2',name:'Dealer Deals Report',type:'Dealer',generatedAt:'2026-12-19',format:'Excel'},
{id:'RPT-3',name:'DLDV Report',type:'DLDV',generatedAt:'2026-12-18',format:'PDF'},
{id:'RPT-4',name:'POD Deals Report',type:'POD',generatedAt:'2026-12-17',format:'Excel'}];
export const documents:DocumentItem[]=[
{id:'DOC-1',name:'Title_Copy_DL1001.pdf',dealId:'DL-1001',status:'Verified',uploadedAt:'2026-12-18'},
{id:'DOC-2',name:'Insurance_Proof_DL1002.pdf',dealId:'DL-1002',status:'Pending OCR',uploadedAt:'2026-12-17'},
{id:'DOC-3',name:'ID_Proof_DL1005.jpg',dealId:'DL-1005',status:'Uploaded',uploadedAt:'2026-12-20'}];
export const accounts:AccountItem[]=[
{id:'ACC-1',name:'Miller Auto Group',type:'Dealer',status:'Active',balance:15420},
{id:'ACC-2',name:'Keystone Motors',type:'Dealer',status:'Active',balance:8930},
{id:'ACC-3',name:'Liberty Lien Holder',type:'Lien Holder',status:'Active',balance:2210}];
export const adminItems:AdminItem[]=[
{id:'ADM-1',name:'Product Association',detail:'TitleTec PA products mapped to dealers',status:'Configured'},
{id:'ADM-2',name:'Salesforce Import',detail:'Dealer accounts imported from Salesforce',status:'Synced'},
{id:'ADM-3',name:'Dealer Group',detail:'Pennsylvania dealer groups',status:'Active'}];
export const configItems:ConfigItem[]=[
{id:'CFG-1',key:'VIN_DECODE_PROVIDER',value:'NMVTIS',description:'VIN decode and NMVTIS inquiry provider'},
{id:'CFG-2',key:'STATE',value:'PA',description:'Rollout state'},
{id:'CFG-3',key:'REPORT_FORMAT',value:'PDF/Excel',description:'Default report download formats'}];
