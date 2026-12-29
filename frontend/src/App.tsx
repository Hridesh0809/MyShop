import {useEffect, useState } from 'react'

export default function App(){
  
  const [status, setStatus] = useState('Checking...')

  useEffect(() =>
  {
    fetch('api/health')
    .then(res => res.json())
    .then(data => setStatus(data.status))
    .catch(() => setStatus('API not reachable'))
  }, [])

  return <h1>API status: {status}</h1>

}
