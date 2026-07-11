import { BrowserRouter,Routes,Route} from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Watch from './pages/Watch';
import Register from './pages/Register';
import Upload from './pages/Upload';
import Channel from './pages/Channel';
import Trending from './pages/Trending';
import ResetPassword from './pages/ResetPassword';
import {useState} from 'react';
import ProtectedRoute from './components/ProtectedRoute';
import ForgotPassword from './pages/ForgotPassword';

function App(){
  const [token,setToken]=useState(localStorage.getItem('token'));

  return(
    <BrowserRouter>
      <Navbar token={token} setToken={setToken}/>
      <div style={{ paddingTop:'56px'}}>
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/login" element={<Login setToken={setToken}/>}/>
          <Route path="/watch/:id" element={<Watch/>}/>
          <Route path="/register" element={<Register/>}/>
          <Route path="/upload" element={
            <ProtectedRoute token={token}>
              <Upload/>
            </ProtectedRoute>
          }/>
          <Route path="/channel/:userId" element={<Channel/>}/>
          <Route path="/trending" element={<Trending/>}/>
          <Route path="/reset-password/:token" element={<ResetPassword/>}/>
          <Route path="/forgot-password" element={<ForgotPassword/>}/>
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App;
