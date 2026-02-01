import React from 'react';
import { ArrowRight, CheckCircle2, Trophy, Users, Target } from 'lucide-react';

const AboutHero = () => {
  return (
    <section className="pt-40 pb-20 bg-white">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 text-primary text-xs font-semibold uppercase tracking-wider mb-8">
            About Callister Consulting
          </div>
          <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 leading-[1.1] mb-8">
            Holistic Business <br/> <span className="text-gray-400">Consulting & Growth.</span>
          </h1>
          <p className="text-xl text-gray-500 leading-relaxed max-w-2xl">
            We see your business as a complex ecosystem. Our mission is to help you transition from 5 to 50+ employees with a coordinated, metamorphic approach that ensures sustainable success.
          </p>
        </div>
      </div>
    </section>
  );
};

const OurStory = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row gap-16">
          <div className="lg:w-1/2">
            <img 
              src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
              alt="Team Collaboration" 
              className="rounded-[32px] w-full h-[600px] object-cover shadow-2xl"
            />
          </div>
          <div className="lg:w-1/2 flex flex-col justify-center space-y-8">
            <h2 className="text-3xl font-bold text-gray-900">The Founder's Vision</h2>
            <div className="space-y-6 text-gray-500 text-lg leading-relaxed">
              <p>
                Callister Consulting & Contracting is dedicated to helping you run and grow your business in Australia. Our expert, Brendon, has a holistic understanding of what business is—not just a collection of departments, but a living ecosystem.
              </p>
              <p>
                Backed by years of experience, Brendon has the capability to transition your company from having 5 people to 50 and more. Small-medium businesses grow through phases that meet the needs of the business at each size.
              </p>
              <p>
                Transitioning to the next phase is metamorphic and needs a holistic and coordinated approach to change if it is to be done smoothly and efficiently.
              </p>
            </div>
            
            <div className="pt-8 grid grid-cols-2 gap-8">
              <div className="space-y-2">
                <h4 className="text-4xl font-bold text-gray-900">10+</h4>
                <p className="text-sm text-gray-500 font-medium uppercase tracking-wide">Years Experience</p>
              </div>
              <div className="space-y-2">
                <h4 className="text-4xl font-bold text-gray-900">100%</h4>
                <p className="text-sm text-gray-500 font-medium uppercase tracking-wide">Commitment</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Values = () => {
  const values = [
    {
      icon: Target,
      title: "Holistic Vision",
      desc: "We address issues in their entirety, ensuring no part of the ecosystem is left behind."
    },
    {
      icon: Users,
      title: "People First",
      desc: "We believe that empowering your workforce is the most effective way to drive sustainable growth."
    },
    {
      icon: Trophy,
      title: "Excellence",
      desc: "We are committed to delivering customized strategies that set the standard for your industry."
    }
  ];

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Core Values</h2>
          <p className="text-gray-500">The principles that guide our metamorphic approach to business consulting.</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {values.map((val, i) => (
            <div key={i} className="bg-white p-10 rounded-[24px] shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-blue-50 text-primary rounded-xl flex items-center justify-center mb-6">
                <val.icon size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{val.title}</h3>
              <p className="text-gray-500 leading-relaxed">
                {val.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CTA = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="bg-[#111111] rounded-[32px] p-12 lg:p-24 text-center text-white relative overflow-hidden">
          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-3xl lg:text-5xl font-bold mb-8">Ready to transition your business?</h2>
            <p className="text-gray-400 text-lg mb-10">
              Engage a holistic consultant to provide you with the understanding of the what, where, how, and why of positive change.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-primary text-white px-8 py-4 rounded-xl font-medium hover:bg-blue-600 transition-colors">
                Contact Us Now
              </button>
              <button className="bg-white/10 backdrop-blur-sm text-white border border-white/20 px-8 py-4 rounded-xl font-medium hover:bg-white/20 transition-colors">
                View Services
              </button>
            </div>
          </div>
          
          {/* Decorative gradients */}
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
            <div className="absolute -top-[50%] -left-[20%] w-[800px] h-[800px] bg-blue-900/20 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-[50%] -right-[20%] w-[800px] h-[800px] bg-primary/10 rounded-full blur-3xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <div className="bg-white min-h-screen">
      <AboutHero />
      <OurStory />
      <Values />
      <CTA />
    </div>
  );
};

export default About;
