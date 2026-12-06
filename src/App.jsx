
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Add from './pages/Add'
import Display from './pages/Display'
import Find from './pages/Find'
import Header from './component/Header'
import { ToastContainer, Zoom } from 'react-toastify'


function App() {
 

  return (
   <>
   <Header/>
   <Routes>
    <Route path='/' element={<Add />} />
    <Route path='/display' element={<Display/>} />
    <Route path='/find' element={<Find/>} />
   </Routes>
   <ToastContainer
position="top-right"
autoClose={5000}
hideProgressBar={false}
newestOnTop={false}
closeOnClick={false}
rtl={false}
pauseOnFocusLoss
draggable
pauseOnHover
theme="dark"
transition={Zoom}
/>
   </>
  )
}

export default App
