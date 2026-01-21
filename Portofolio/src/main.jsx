import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './Pages/Home.jsx'
import Amathal from './Pages/Amathal.jsx'
import Gallery from './Pages/Gallery.jsx'
import Layout from './Components/Layout.jsx'
import './index.css';
const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />, // Wrap pages with Layout to include Navbar
    children: [
      {
        path: '/',
        element: <Home />,
      },
      {
        path: '/amathal',
        element: <Amathal />,
      },
      {
        path: '/gallery',
        element: <Gallery />,
      },
    ],
    errorElement: <div>Error</div>,
  },
]);
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/>
    {/* <App /> */}
  </StrictMode>,
)
