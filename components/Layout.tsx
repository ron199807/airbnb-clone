import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import { Header } from './Header'
import { Footer } from './Footer'
import { ToastContainer } from 'react-toastify'
// @ts-ignore: allow importing CSS without type declarations
import 'react-toastify/dist/ReactToastify.css'
import { FiArrowUp } from 'react-icons/fi'

interface LayoutProps {
  children: React.ReactNode
  hideFooter?: boolean
  fullWidth?: boolean
}

export const Layout: React.FC<LayoutProps> = ({ 
  children, 
  hideFooter = false,
  fullWidth = false 
}) => {
  const router = useRouter()
  const [showScrollTop, setShowScrollTop] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkScroll = () => {
      setShowScrollTop(window.scrollY > 500)
    }

    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }

    window.addEventListener('scroll', checkScroll)
    window.addEventListener('resize', checkMobile)
    
    checkScroll()
    checkMobile()

    return () => {
      window.removeEventListener('scroll', checkScroll)
      window.removeEventListener('resize', checkMobile)
    }
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Special layouts for specific pages
  const isHomePage = router.pathname === '/'
  const isPropertyPage = router.pathname.includes('/property/')
  const isSearchPage = router.pathname === '/search'

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Header with conditional styling */}
      <Header 
        transparent={isHomePage}
        showSearch={!isHomePage && !isPropertyPage}
        variant={isPropertyPage ? 'compact' : 'default'}
      />

      {/* Main Content */}
      <main className={`flex-grow ${!fullWidth ? 'container mx-auto px-4 md:px-6' : ''}`}>
        {children}
      </main>

      {/* Footer */}
      {!hideFooter && <Footer />}

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-40 w-12 h-12 bg-black text-white rounded-full shadow-lg hover:bg-gray-800 transition-all duration-300 flex items-center justify-center group"
          aria-label="Scroll to top"
        >
          <FiArrowUp className="text-xl group-hover:-translate-y-1 transition-transform" />
        </button>
      )}

      {/* Toast Notifications */}
      <ToastContainer
        position={isMobile ? "top-center" : "top-right"}
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />

      {/* Loading Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-1 z-50">
        <div 
          className="h-full bg-gradient-to-r from-rose-500 to-orange-500 transition-all duration-300"
          style={{ 
            width: router.events ? '0%' : '100%',
            opacity: router.events ? '1' : '0'
          }}
        />
      </div>

      {/* Backdrop for modals */}
      <div id="modal-backdrop" className="fixed inset-0 bg-black/50 z-40 hidden" />

      {/* Mobile Bottom Navigation */}
      {isMobile && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t z-30 md:hidden">
          <div className="flex justify-around items-center py-2">
            <button
              onClick={() => router.push('/')}
              className={`flex flex-col items-center p-2 ${
                router.pathname === '/' ? 'text-rose-500' : 'text-gray-600'
              }`}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              <span className="text-xs mt-1">Home</span>
            </button>
            
            <button
              onClick={() => router.push('/search')}
              className={`flex flex-col items-center p-2 ${
                router.pathname === '/search' ? 'text-rose-500' : 'text-gray-600'
              }`}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <span className="text-xs mt-1">Search</span>
            </button>
            
            <button
              onClick={() => router.push('/trips')}
              className="flex flex-col items-center p-2 text-gray-600"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span className="text-xs mt-1">Trips</span>
            </button>
            
            <button
              onClick={() => router.push('/wishlists')}
              className="flex flex-col items-center p-2 text-gray-600"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
              <span className="text-xs mt-1">Wishlists</span>
            </button>
          </div>
        </div>
      )}

      {/* Accessibility Features */}
      <button
        className="sr-only focus:not-sr-only fixed top-4 left-4 z-50 bg-black text-white px-4 py-2 rounded"
        onClick={() => {
          // Focus on main content
          const main = document.querySelector('main')
          main?.setAttribute('tabindex', '-1')
          main?.focus()
        }}
      >
        Skip to main content
      </button>
    </div>
  )
}

// Extended Header component with props
interface HeaderProps {
  transparent?: boolean
  showSearch?: boolean
  variant?: 'default' | 'compact'
}

export const EnhancedHeader: React.FC<HeaderProps> = ({ 
  transparent = false,
  showSearch = true,
  variant = 'default'
}) => {
  return (
    <header className={`
      ${transparent ? 'absolute top-0 left-0 right-0 bg-transparent' : 'bg-white border-b'}
      ${variant === 'compact' ? 'py-3' : 'py-4'}
      z-30 transition-all duration-300
    `}>
      {/* Header implementation remains the same but with conditional styling */}
      <Header />
    </header>
  )
}