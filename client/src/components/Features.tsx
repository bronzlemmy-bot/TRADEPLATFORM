import { TrendingUp, DollarSign, Shield, Lock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    icon: TrendingUp,
    title: "Binary Options",
    description: "Trade binary options with fixed risk and reward. Perfect for short-term trading strategies with clear profit potential."
  },
  {
    icon: DollarSign,
    title: "Forex & Spreads",
    description: "Access global currency markets with competitive spreads. Trade major, minor, and exotic currency pairs 24/5."
  },
  {
    icon: Shield,
    title: "Blockchain Investments",
    description: "Invest in the future with blockchain assets. Trade cryptocurrencies and blockchain-based financial instruments."
  },
  {
    icon: Lock,
    title: "Secure & Regulated",
    description: "Your funds are protected with bank-grade security and regulatory compliance across multiple jurisdictions."
  }
];

export default function Features() {
  return (
    <section id="features" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 fade-in">
          <h2 className="text-3xl lg:text-5xl font-bold mb-6">
            Why Choose <span className="gradient-text">TradePro</span>?
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Experience the future of trading with our comprehensive platform designed for both beginners and professional traders.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <Card 
              key={index}
              className="fade-in bg-card rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:scale-105 border border-border"
              data-testid={`feature-card-${index}`}
            >
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center mb-6">
                  <feature.icon className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
