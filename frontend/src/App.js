import './App.css';
import Navbar from './components/layout/Navbar/Navbar';
import Footer from './components/layout/Footer/Footer';
import AppRoutes from './routes/AppRoutes';
import { useAuth } from './hooks/useAuth';
import SignInModal from './components/ui/SignInModal/SignInModal';
import SignUpModal from './components/ui/SignUpModal/SignUpModal';

function App() {
  const { 
    isSignInModalOpen, 
    closeSignInModal, 
    openSignUpModal,
    isSignUpModalOpen, 
    closeSignUpModal, 
    openSignInModal 
  } = useAuth();

  return (
    <div className="app-wrapper">
      <Navbar />
      <main className="app-main">
        <AppRoutes />
      </main>
      <Footer />
      
      {/* Global Modals */}
      <SignInModal 
          isOpen={isSignInModalOpen} 
          onClose={closeSignInModal} 
          onSwitchToSignUp={openSignUpModal}
      />
      <SignUpModal
          isOpen={isSignUpModalOpen}
          onClose={closeSignUpModal}
          onSwitchToSignIn={openSignInModal}
      />
    </div>
  );
}

export default App;