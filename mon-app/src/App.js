

import { BrowserRouter, Route, Routes } from 'react-router-dom';
import PublicRoutes from './pages/Publics/PublicRoutes';
import AdminRoute from './pages/Admin/AdminRoute';
import AuthRouter from './pages/Auth/AuthRouter';
import AuthGuard from './_helpers/AuthGuard';
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from 'react';
import { ToastContainer } from 'react-toastify';


function App() {
 
  useEffect(() => {
    AOS.init({
      offset: 100,
      duration: 500,
      easing: "ease-in-sine",
      delay: 100,
    });
    AOS.refresh();
  }, []);
  
  return (
    <>
    <ToastContainer/>
     <BrowserRouter>
      <Routes>
        <Route path="/*" element={<PublicRoutes/>}/>
        <Route path="/admin/*" element={
          <AuthGuard>
            <AdminRoute/>
          </AuthGuard>
        }/>
        <Route path="/auth/*" element={<AuthRouter/>}/> 
      </Routes>   
     </BrowserRouter>
          
    </>
  );
}

export default App;
