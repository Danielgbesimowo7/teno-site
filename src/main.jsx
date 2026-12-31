import { createRoot } from 'react-dom/client'
import { useEffect } from 'react'
import { createBrowserRouter, Outlet, RouterProvider, useLocation } from 'react-router-dom'
import './index.css'
import { startScroll } from './lib/motion'
import { ScrollPlace } from './lib/go'
import { Footer, Header } from './components/Frame'
import Home from './pages/Home'
import Club from './pages/Club'
import Programmes from './pages/Programmes'
import Programme from './pages/Programme'
import Coaches from './pages/Coaches'
import Coach from './pages/Coach'
import Membership from './pages/Membership'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

function Shell() {
  const { pathname } = useLocation(), first = useFirst()
  useEffect(() => { if (!first.current) document.querySelector('main')?.focus({ preventScroll: true }); first.current = false }, [pathname])
  return (
    <>
      <a href="#main" className="btn btn-lime fixed left-4 top-4 z-90 -translate-y-24 focus:translate-y-0" onClick={e => { e.preventDefault(); document.querySelector('main').focus() }}>Skip to content</a>
      <Header />
      <ScrollPlace />
      <main id="main" tabIndex={-1} key={pathname} className="page pb-0! outline-none"><Outlet /></main>
      <div className="page" key={'f' + pathname}><Footer /></div>
    </>
  )
}
const f = { current: true }
const useFirst = () => f

const router = createBrowserRouter([{ element: <Shell />, children: [
  { path: '/', element: <Home /> }, { path: '/club', element: <Club /> },
  { path: '/programmes', element: <Programmes /> }, { path: '/programmes/:slug', element: <Programme /> },
  { path: '/coaches', element: <Coaches /> }, { path: '/coaches/:slug', element: <Coach /> },
  { path: '/membership', element: <Membership /> }, { path: '/contact', element: <Contact /> }, { path: '*', element: <NotFound /> },
] }])

// Lines are measured to be animated, so the typeface has to be in place first.
startScroll()
Promise.race([document.fonts.load('400 40px "Urbanist Variable"'), new Promise(r => setTimeout(r, 1200))])
  .finally(() => createRoot(document.getElementById('root')).render(<RouterProvider router={router} />))
