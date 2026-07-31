import { HashRouter, Routes, Route } from 'react-router-dom'
import MainLayout from '@/layouts/MainLayout'
import Home from '@/pages/Home'
import CampusTools from '@/pages/CampusTools'
import Emotion from '@/pages/Emotion'
import Secondhand from '@/pages/Secondhand'
import Message from '@/pages/Message'
import Profile from '@/pages/Profile'
import Login from '@/pages/Login'

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/campus-tools" element={<CampusTools />} />
          <Route path="/emotion" element={<Emotion />} />
          <Route path="/secondhand" element={<Secondhand />} />
          <Route path="/message" element={<Message />} />
          <Route path="/profile" element={<Profile />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}
