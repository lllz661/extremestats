import { Routes, Route } from 'react-router-dom'
import AppLayout from './layouts/AppLayout'
import Home from './pages/Home'
import Athletes from './pages/Athletes'
import AthleteProfile from './pages/AthleteProfile'
import Events from './pages/Events'
import Rankings from './pages/Rankings'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<Home />} />
        <Route path="athletes" element={<Athletes />} />
        <Route path="athletes/:id" element={<AthleteProfile />} />
        <Route path="events" element={<Events />} />
        <Route path="rankings" element={<Rankings />} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
