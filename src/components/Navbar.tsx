import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { user, isAuthenticated } = useAuthStore()

  return (
    <nav className="bg-dark-100 shadow-lg border-b border-dark-200">
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-center py-5">
          <Link to="/" className="text-primary font-inter font-bold text-2xl tracking-tight">
            Python学习平台
          </Link>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-2">
            <div className="flex items-center space-x-1 mr-6">
              <Link to="/" className="px-4 py-2 rounded-md text-light hover:text-primary hover:bg-dark-200/50 transition-all duration-300">
                首页
              </Link>
              <Link to="/courses" className="px-4 py-2 rounded-md text-light hover:text-primary hover:bg-dark-200/50 transition-all duration-300">
                课程
              </Link>
              <Link to="/profile" className="px-4 py-2 rounded-md text-light hover:text-primary hover:bg-dark-200/50 transition-all duration-300">
                个人中心
              </Link>
            </div>
            <div className="flex items-center space-x-3">
              {isAuthenticated ? (
                <div className="flex items-center space-x-3">
                  <span className="text-light">欢迎, {user?.name}</span>
                </div>
              ) : (
                <>
                  <Link to="/login" className="btn-secondary">
                    登录
                  </Link>
                  <Link to="/register" className="btn-primary">
                    注册
                  </Link>
                </>
              )}
            </div>
          </div>
          
          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-light"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
        
        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-5 space-y-3 border-t border-dark-200">
            <Link to="/" className="block px-4 py-3 rounded-md text-light hover:text-primary hover:bg-dark-200/50 transition-all duration-300">
              首页
            </Link>
            <Link to="/courses" className="block px-4 py-3 rounded-md text-light hover:text-primary hover:bg-dark-200/50 transition-all duration-300">
              课程
            </Link>
            <Link to="/profile" className="block px-4 py-3 rounded-md text-light hover:text-primary hover:bg-dark-200/50 transition-all duration-300">
              个人中心
            </Link>
            <div className="pt-3 space-y-3">
              {isAuthenticated ? (
                <>
                  <div className="px-4 py-3 text-light">
                    欢迎, {user?.name}
                  </div>
                </>
              ) : (
                <>
                  <Link to="/login" className="block btn-secondary w-full text-center">
                    登录
                  </Link>
                  <Link to="/register" className="block btn-primary w-full text-center">
                    注册
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar