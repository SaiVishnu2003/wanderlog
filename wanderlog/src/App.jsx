import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { BucketProvider } from './context/BucketContext'
import ProtectedRoute from './components/ProtectedRoute'
import Navbar from './components/Navbar'
import AuthPage from './pages/AuthPage'
import ExplorePage from './pages/ExplorePage'
import CountryDetailPage from './pages/CountryDetailPage'
import BucketListPage from './pages/BucketListPage'

function Layout({ children }) {
  return (
    <>
      <Navbar />
      {children}
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <BucketProvider>
          <Routes>
            <Route path="/login" element={<AuthPage />} />
            <Route path="/" element={<Navigate to="/explore" replace />} />
            <Route path="/explore" element={
              <ProtectedRoute>
                <Layout><ExplorePage /></Layout>
              </ProtectedRoute>
            } />
            <Route path="/country/:code" element={
              <ProtectedRoute>
                <Layout><CountryDetailPage /></Layout>
              </ProtectedRoute>
            } />
            <Route path="/bucketlist" element={
              <ProtectedRoute>
                <Layout><BucketListPage /></Layout>
              </ProtectedRoute>
            } />
            <Route path="*" element={<Navigate to="/explore" replace />} />
          </Routes>
        </BucketProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}
