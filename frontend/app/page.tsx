import { Suspense } from 'react'
import HomClient from './HomeClient'

export default function HomePage() {
  return (
    <Suspense fallback={<div className="flex justify-center items-center min-h-screen"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600" /></div>}>
      <HomClient />
    </Suspense>
  )
}
