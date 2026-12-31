import { useEffect } from 'react'
export const useTitle = t => useEffect(() => { document.title = t ? `${t}. Teno` : 'Teno. Beyond the baseline.' }, [t])
