import { Users, Trophy, Clock, Shield } from "lucide-react";
import { useState } from "react";
import FloatingForm from "./form";

export default function SchoolMarathonSpecial() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState("");

  const features = [
    {
      icon: Trophy,
      title: "Championship Quality",
      description: "Professional-grade dry-fit tees for peak performance during marathons and sports events.",
    },
    {
      icon: Users,
      title: "Bulk School Orders",
      description: "Specialized solutions for school uniforms and sports kits with custom branding.",
    },
    {
      icon: Clock,
      title: "Quick Turnaround",
      description: "Guaranteed delivery within 10-15 days for all bulk orders.",
    },
    {
      icon: Shield,
      title: "Child-Safe Fabrics",
      description: "Hypoallergenic, breathable materials perfect for children's sensitive skin.",
    }
  ];

  const handleSchoolInquiry = () => {
    setSelectedProduct("School Uniforms (MOQ 100 pcs)");
    setIsFormOpen(true);
  };

  const handleMarathonQuote = () => {
    setSelectedProduct("Marathon T-Shirt (MOQ 1000 pcs)");
    setIsFormOpen(true);
  };

  return (
    <>
      <section id="school-marathon" className="py-8 sm:py-12 lg:py-16 bg-white scroll-mt-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header Section */}
          <div className="text-center mb-8 sm:mb-12">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-[#0c0d0d] mb-3 sm:mb-4 tracking-tight">
              SCHOOL & CORPORATES
            </h1>
            <p className="text-base sm:text-lg text-[#6a809b] max-w-md mx-auto font-medium px-4 sm:px-0">
              Custom apparel for institutions and athletes
            </p>
          </div>

          {/* Main Content */}
          <div className="space-y-8 sm:space-y-12">
            
            {/* Features Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div 
                    key={index}
                    className="text-center p-4 sm:p-6 border-2 border-[#0c0d0d] hover:border-[#dc2626] transition-colors rounded-xl"
                  >
                    <div className="w-12 h-12 sm:w-16 sm:h-16 bg-[#113c72] mx-auto mb-3 sm:mb-4 flex items-center justify-center rounded-lg">
                      <Icon className="w-6 h-6 sm:w-8 sm:h-8 text-[#f2e704]" />
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-[#0c0d0d] mb-2 sm:mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#6a809b] leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Visual Blocks with Images */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              {/* School Wear Section */}
              <div className="relative aspect-[4/3] md:aspect-video overflow-hidden group rounded-xl">
                <img 
                  src="schluniform.jpeg"
                  alt="School uniforms and sports kits"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center rounded-xl">
                  <span className="text-white text-xl sm:text-2xl md:text-3xl font-black tracking-wider drop-shadow-lg text-center px-4">
                    UNIFORM
                  </span>
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-[#0c0d0d] p-3 sm:p-4 text-center rounded-b-xl">
                  <span className="text-[#f2e704] text-xs sm:text-sm font-bold">UNIFORMS & SPORTS KITS</span>
                </div>
              </div>

              {/* Marathon Gear Section */}
              <div className="relative aspect-[4/3] md:aspect-video overflow-hidden group rounded-xl">
                <img 
                  src="https://images.unsplash.com/photo-1552674605-db6ffd4facb5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                  alt="Marathon and event apparel"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center rounded-xl">
                  <span className="text-white text-xl sm:text-2xl md:text-3xl font-black tracking-wider drop-shadow-lg text-center px-4">
                    MARATHON
                  </span>
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-[#0c0d0d] p-3 sm:p-4 text-center rounded-b-xl">
                  <span className="text-[#f2e704] text-xs sm:text-sm font-bold">EVENT APPAREL</span>
                </div>
              </div>
            </div>

            {/* Stats and CTA Section */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
              
              {/* Stats Block */}
              <div className="md:col-span-2 bg-[#113c72] p-6 sm:p-8 rounded-xl">
                <h3 className="text-xl sm:text-2xl font-bold text-[#f2e704] mb-6 sm:mb-8">OUR IMPACT</h3>
                <div className="grid grid-cols-3 gap-4 sm:gap-6">
                  <div className="text-center">
                    <div className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-1 sm:mb-2">50K+</div>
                    <div className="text-xs sm:text-sm text-[#f2e704] font-bold uppercase tracking-wider leading-tight">
                      Student Kits
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-1 sm:mb-2">200+</div>
                    <div className="text-xs sm:text-sm text-[#f2e704] font-bold uppercase tracking-wider leading-tight">
                      Events
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-1 sm:mb-2">98%</div>
                    <div className="text-xs sm:text-sm text-[#f2e704] font-bold uppercase tracking-wider leading-tight">
                      Satisfaction
                    </div>
                  </div>
                </div>
              </div>

              {/* CTA Block */}
              <div className="bg-[#0c0d0d] p-6 sm:p-8 rounded-xl">
                <h3 className="text-lg sm:text-xl font-bold text-white mb-4 sm:mb-6">GET STARTED</h3>
                <div className="space-y-3 sm:space-y-4">
                  <button 
                    onClick={handleSchoolInquiry}
                    className="w-full bg-[#dc2626] text-white py-3 sm:py-4 px-4 sm:px-6 font-bold text-base sm:text-lg hover:bg-[#b91c1c] transition-colors rounded-lg"
                  >
                    SCHOOL INQUIRY
                  </button>
                  <button 
                    onClick={handleMarathonQuote}
                    className="w-full border-2 border-[#f2e704] text-[#f2e704] py-3 sm:py-4 px-4 sm:px-6 font-bold text-base sm:text-lg hover:bg-[#f2e704] hover:text-[#0c0d0d] transition-colors rounded-lg"
                  >
                    MARATHON QUOTE
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Floating Form */}
      <FloatingForm 
        isOpen={isFormOpen} 
        onClose={() => setIsFormOpen(false)}
        defaultProduct={selectedProduct}
      />
    </>
  );
}