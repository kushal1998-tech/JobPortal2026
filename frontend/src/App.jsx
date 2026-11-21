
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import Navbar from './components/shared/Navbar'
import Login from './components/authentications/Login'
import Signup from './components/authentications/Signup'
import Home from './components/Home'
import Jobs from './components/Jobs'
import Browse from './components/Browse'
import Profile from './components/Profile'
import JobDescription from './components/JobDescription'
import Companies from './components/admin/Companies'
import CreateCompany from './components/admin/CreateCompany'
import CompanySetup from './components/admin/CompanySetup'


const appRouter=createBrowserRouter([
  {
    path:"/",
    element:<Home/>

  },
  { path:"/login",
    element:<Login/>
  },
  {path:"/signup",
    element:<Signup/>
  },
  {
    path:"/jobs",
    element:<Jobs/>
  },
  {
path:"/jobDescription/:id",
element:<JobDescription/>
  },
   {
    path:"/browse",
    element:<Browse/>
  },
   {
    path:"/profile",
    element:<Profile/>
  },

  // for admin sides
{
  path:"/admin/companies",
  element:<Companies/>
},
{
  path:"/admin/companies/:id",
  element:<CompanySetup/>
},
{
  path:"/admin/createCompany",
  element:<CreateCompany/>
},
{
  path:"/admin/jobs",
  element:<Jobs/>
}

])
function App() {

  

  return (
    <>
  <RouterProvider router={appRouter}/>
    </>
  )
}

export default App
