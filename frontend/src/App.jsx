
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import Navbar from './components/shared/Navbar'
import Login from './components/authentications/Login'
import Signup from './components/authentications/Signup'
import Home from './components/Home'


import Browse from './components/Browse'
import Profile from './components/Profile'
import JobDescription from './components/JobDescription'
import Companies from './components/admin/Companies'
import CreateCompany from './components/admin/CreateCompany'
import CompanySetup from './components/admin/CompanySetup'
import AdminJobs from './components/admin/AdminJobs'
import Jobs from './components/Jobs'
import CreateJob from './components/admin/CreateJob'
import Applicants from './components/admin/Applicants'
import ProtectAccess from './components/admin/ProtectAccess'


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
  element:
  <ProtectAccess><CompanySetup/></ProtectAccess>
},
{
  path:"/admin/createCompany",
  element:  <ProtectAccess><CreateCompany/></ProtectAccess>
},
{
  path:"/admin/jobs",
  element: <ProtectAccess><AdminJobs/></ProtectAccess>
},
{
  path:"/admin/newJobs",
  element: <ProtectAccess><CreateJob/></ProtectAccess>
},
{
  path:"/admin/jobs/:id/applicants",
  element:<ProtectAccess><Applicants/></ProtectAccess>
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
