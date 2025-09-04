import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <motion.header 
      className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
            <svg className="w-5 h-5 text-primary-foreground" fill="currentColor" viewBox="0 0 20 20">
              <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3z"/>
            </svg>
          </div>
          <span className="text-xl font-bold gradient-text">TradePro</span>
        </div>
        
        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center space-x-8">
          <a href="#home" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="nav-home">
            Home
          </a>
          <a href="#about" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="nav-about">
            About
          </a>
          <a href="#features" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="nav-features">
            Features
          </a>
          <a href="#contact" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="nav-contact">
            Contact
          </a>
        </div>
        
        {/* Auth Buttons */}
        <div className="hidden lg:flex items-center space-x-4">
          <Button variant="ghost" data-testid="button-login">
            Login
          </Button>
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90 transition-all transform hover:scale-105" data-testid="button-signup">
            Sign Up
          </Button>
        </div>
        
        {/* Mobile Menu Button */}
        <Button
          variant="ghost" 
          size="icon"
          className="lg:hidden"
          onClick={toggleMobileMenu}
          data-testid="button-mobile-menu"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </Button>
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div 
          className="lg:hidden bg-background border-b border-border"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="container mx-auto px-4 py-4 space-y-4">
            <a href="#home" className="block text-muted-foreground hover:text-foreground transition-colors" data-testid="mobile-nav-home">
              Home
            </a>
            <a href="#about" className="block text-muted-foreground hover:text-foreground transition-colors" data-testid="mobile-nav-about">
              About
            </a>
            <a href="#features" className="block text-muted-foreground hover:text-foreground transition-colors" data-testid="mobile-nav-features">
              Features
            </a>
            <a href="#contact" className="block text-muted-foreground hover:text-foreground transition-colors" data-testid="mobile-nav-contact">
              Contact
            </a>
            <div className="flex flex-col space-y-2 pt-4">
              <Button variant="ghost" data-testid="mobile-button-login">
                Login
              </Button>
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90" data-testid="mobile-button-signup">
                Sign Up
              </Button>
            </div>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}
