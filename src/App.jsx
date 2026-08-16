import { Routes, Route } from 'react-router-dom'
import PublicLayout from './layouts/PublicLayout'
import AdminLayout from './layouts/AdminLayout'
import ProtectedRoute from './admin/components/ProtectedRoute'

import Home from './pages/Home'
import Projects from './pages/Projects'
import ProjectDetail from './pages/ProjectDetail'
import NotFound from './pages/NotFound'

import AdminLogin from './admin/pages/Login'
import AdminDashboard from './admin/pages/Dashboard'
import AdminProfile from './admin/pages/ProfilePage'
import AdminProjects from './admin/pages/ProjectsAdmin'
import AdminSkills from './admin/pages/Skills'
import AdminLinks from './admin/pages/Links'
import AdminInterests from './admin/pages/Interests'
import AdminContact from './admin/pages/Contact'
import AdminTheme from './admin/pages/Theme'

export default function App() {
  return (
    <Routes>
      {/* Public site */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/:slug" element={<ProjectDetail />} />
      </Route>

      {/* Admin auth */}
      <Route path="/admin/login" element={<AdminLogin />} />

      {/* Admin dashboard (protected) */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<AdminDashboard />} />
        <Route path="profile" element={<AdminProfile />} />
        <Route path="projects" element={<AdminProjects />} />
        <Route path="skills" element={<AdminSkills />} />
        <Route path="links" element={<AdminLinks />} />
        <Route path="interests" element={<AdminInterests />} />
        <Route path="contact" element={<AdminContact />} />
        <Route path="theme" element={<AdminTheme />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
