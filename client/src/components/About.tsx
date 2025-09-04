export default function About() {
  const stats = [
    { value: "10M+", label: "Active Traders" },
    { value: "$2.5B+", label: "Daily Volume" },
    { value: "99.9%", label: "Uptime" },
    { value: "150+", label: "Countries" }
  ];

  return (
    <section id="about" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="fade-in">
            <img 
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
              alt="Professional financial team in modern office" 
              className="rounded-2xl shadow-2xl w-full h-auto" 
            />
          </div>
          
          <div className="fade-in">
            <div className="mb-6">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-accent/10 text-accent border border-accent/20">
                🚀 Our Mission
              </span>
            </div>
            
            <h2 className="text-3xl lg:text-5xl font-bold mb-8">
              Catalyst for <span className="gradient-text">Blockchain</span> Adoption
            </h2>
            
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              We are pioneering the future of financial markets by bridging traditional trading with innovative blockchain technology. Our mission is to democratize access to global markets while maintaining the highest standards of security and regulatory compliance.
            </p>
            
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Our team combines decades of experience in traditional financing with cutting-edge blockchain expertise, creating a platform that serves both institutional and retail traders with enterprise-grade tools and insights.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <div key={index} className="bg-muted/50 rounded-xl p-6" data-testid={`stat-${index}`}>
                  <h4 className="text-2xl font-bold text-primary mb-2">{stat.value}</h4>
                  <p className="text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
