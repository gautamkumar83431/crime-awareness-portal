import React, {useEffect, useState} from 'react';
import axios from 'axios';
export default function AdminDashboard({user}){
  const [crimes,setCrimes]=useState([]);
  useEffect(()=>{ (async ()=>{
    try{
      const res = await axios.get('http://localhost:5000/api/admin/crimes',{headers:{Authorization:'Bearer '+user.token}});
      setCrimes(res.data.crimes||[]);
    }catch(e){}
  })(); },[user]);

  const verify = async (id)=>{
    try{
      const res = await axios.post('http://localhost:5000/api/admin/verify/'+id, null, {headers:{Authorization:'Bearer '+user.token}});
      setCrimes(crimes.map(c=> c._id===id ? res.data.crime : c));
    }catch(e){ console.log(e); }
  };

  return (
    <div>
      <h2 className="text-xl mb-4">Admin - All Reports</h2>
      <div className="grid gap-4">
        {crimes.map(c=>(
          <div key={c._id} className="bg-white p-4 rounded shadow flex justify-between items-start">
            <div>
              <h3 className="font-semibold">{c.title} {c.verified && <span className="text-green-600 text-sm">[Verified]</span>}</h3>
              <p className="text-sm">{c.description}</p>
              <p className="text-xs text-gray-500 mt-2">By: {c.reporter?.name} ({c.reporter?.email})</p>
            </div>
            <div>
              {!c.verified && <button onClick={()=>verify(c._id)} className="px-3 py-1 bg-green-600 text-white rounded">Verify</button>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
