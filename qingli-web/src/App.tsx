import { HashRouter, Routes, Route } from 'react-router-dom'
import TabLayout from '@/layouts/TabLayout'
import Home from '@/pages/Home'
import Secondhand from '@/pages/Secondhand'
import Message from '@/pages/Message'
import Profile from '@/pages/Profile'
import CampusTools from '@/pages/CampusTools'
import Emotion from '@/pages/Emotion'
import Login from '@/pages/Login'

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route element={<TabLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/secondhand" element={<Secondhand />} />
          <Route path="/message" element={<Message />} />
          <Route path="/profile" element={<Profile />} />
        </Route>
        <Route path="/campus-tools" element={<CampusTools />} />
        <Route path="/emotion" element={<Emotion />} />
      </Routes>
    </HashRouter>
  )
}
