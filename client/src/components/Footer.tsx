import { Facebook, Twitter, Linkedin } from "lucide-react";
import { motion } from "framer-motion";

export default function Footer() {
  const platformLinks = [
    "Binary Options",
    "Forex Trading", 
    "Blockchain Assets",
    "Trading Tools"
  ];

  const supportLinks = [
    "Help Center",
    "Contact Us",
    "Terms of Service",
    "Privacy Policy"
  ];

  return (
    <motion.footer 
      id="contact" 
      className="bg-card border-t border-border py-16"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-primary-foreground" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3z"/>
                </svg>
              </div>
              <span className="text-xl font-bold gradient-text">TradePro</span>
            </div>
            <p className="text-muted-foreground mb-6 max-w-md">
              Your trusted partner in financial markets. Trade binary options, forex, and blockchain investments with confidence on our regulated platform.
            </p>
            <div className="flex space-x-4">
              <motion.a 
                href="#" 
                className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                data-testid="social-twitter"
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
              >
                <Twitter className="w-5 h-5" />
              </motion.a>
              <motion.a 
                href="#" 
                className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                data-testid="social-facebook"
                whileHover={{ scale: 1.1, rotate: -5 }}
                whileTap={{ scale: 0.95 }}
              >
                <Facebook className="w-5 h-5" />
              </motion.a>
              <motion.a 
                href="#" 
                className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                data-testid="social-linkedin"
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
              >
                <Linkedin className="w-5 h-5" />
              </motion.a>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Platform</h4>
            <ul className="space-y-2 text-muted-foreground">
              {platformLinks.map((link, index) => (
                <li key={index}>
                  <a href="#" className="hover:text-foreground transition-colors" data-testid={`platform-link-${index}`}>
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-muted-foreground">
              {supportLinks.map((link, index) => (
                <li key={index}>
                  <a href="#" className="hover:text-foreground transition-colors" data-testid={`support-link-${index}`}>
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-muted-foreground text-sm">
              © 2024 TradePro. All rights reserved. Regulated by CFTC, IFSC, and CySEC.
            </p>
            <div className="flex items-center space-x-4 mt-4 md:mt-0 text-sm text-muted-foreground">
              <span>Risk Warning: Trading involves substantial risk</span>
            </div>
          </div>
        </div>
      </div>
    </motion.footer>
  );
}
