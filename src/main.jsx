import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter , Routes,Route} from "react-router-dom";
import './index.css'
import Landing from './pages/Landing.jsx'
import Auth from "./pages/Auth.jsx"
import Dash from "./pages/Dashboard.jsx"
import Transactions from "./pages/Transactions.jsx";
import Insights from "./pages/Insights.jsx";
createRoot(document.getElementById('root')).render(
  <StrictMode>
     <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing/>} />
          <Route path="/Auth" element={<Auth/>} />
          <Route path="/Dashboard" element={<Dash/>} />
          <Route path="/Transactions" element={<Transactions />} />
          <Route path="/Insights" element={<Insights />} />
          
        </Routes>    
     </BrowserRouter>
   </StrictMode>
)
