import {useEffect,useState} from 'react';
export function useFetch<T>(fn:()=>Promise<T>){const[data,setData]=useState<T|null>(null);const[loading,setLoading]=useState(true);const[error,setError]=useState('');
useEffect(()=>{let on=true;fn().then(d=>on&&setData(d)).catch(()=>on&&setError('Failed to load data')).finally(()=>on&&setLoading(false));return()=>{on=false};},[]);
return{data,loading,error};}
