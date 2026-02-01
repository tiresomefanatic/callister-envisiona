import React, { useState } from 'react';
import { 
  ArrowRight, 
  CheckCircle2, 
  BarChart3, 
  Globe, 
  PenTool, 
  Megaphone, 
  Users, 
  Menu,
  X,
  PlayCircle,
  Quote,
  MoveRight
} from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full bg-white/95 backdrop-blur-sm z-50 border-b border-gray-100/50">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="flex justify-between items-center h-24">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center text-white">
              <span className="font-bold text-lg">C</span>
            </div>
            <span className="font-bold text-xl tracking-tight text-gray-900">Callister</span>
          </div>
          
          <div className="hidden md:flex items-center gap-10 text-[15px] font-medium text-gray-600">
            <a href="#solutions" className="hover:text-black transition-colors">Solutions</a>
            <a href="#consulting" className="hover:text-black transition-colors">Consulting</a>
            <a href="#resources" className="hover:text-black transition-colors">Resources</a>
            <a href="#about" className="hover:text-black transition-colors">About Us</a>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <button className="text-[15px] font-semibold text-primary px-4 py-2 hover:bg-blue-50 rounded-lg transition-colors">Log in</button>
            <button className="bg-white border border-gray-200 text-gray-900 px-6 py-2.5 rounded-lg text-[15px] font-semibold hover:border-gray-400 transition-all shadow-sm">
              Register
            </button>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600 p-2">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="pt-40 pb-20 bg-white overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row gap-16 lg:items-start">
          <div className="lg:w-[45%] space-y-10 pt-4">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gray-100 text-gray-600 text-xs font-semibold uppercase tracking-wider">
              Management Consulting & Development
            </div>
            
            <h1 className="text-5xl lg:text-[64px] font-semibold text-gray-900 leading-[1.1] tracking-tight">
              Empowering Excellence through <span className="text-gray-900">Holistic Consulting</span>
            </h1>
            
            <p className="text-lg text-gray-500 leading-relaxed max-w-lg">
              Increase your awareness of the complex ecosystem within your organisation. We help you transition from 5 to 50+ employees with a coordinated, metamorphic approach.
            </p>
            
            <div className="flex flex-wrap gap-4 pt-2">
              <button className="bg-primary text-white pl-8 pr-6 py-4 rounded-xl font-medium hover:bg-blue-600 transition-all flex items-center gap-3 shadow-lg shadow-blue-200">
                Start The Transformation <ArrowRight className="w-4 h-4" />
              </button>
              <button className="px-8 py-4 rounded-xl font-medium text-gray-700 border border-gray-200 hover:border-gray-400 hover:bg-gray-50 transition-all">
                Contact us
              </button>
            </div>

            <div className="pt-8 flex items-center gap-12 border-t border-gray-100">
              <div className="flex flex-col">
                <span className="text-3xl font-bold text-gray-900">10+</span>
                <span className="text-sm text-gray-500 font-medium mt-1">Years Experience</span>
              </div>
              <div className="flex flex-col">
                <span className="text-3xl font-bold text-gray-900">100%</span>
                <span className="text-sm text-gray-500 font-medium mt-1">Tailored Solutions</span>
              </div>
            </div>
          </div>

          <div className="lg:w-[55%] relative">
            <div className="flex flex-col gap-6">
              <img 
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
                alt="Executive Coaching" 
                className="w-full h-[380px] object-cover rounded-[32px] shadow-2xl"
              />
              <div className="flex gap-6">
                <img 
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                  alt="Team Workshop" 
                  className="w-2/3 h-[240px] object-cover rounded-[32px] shadow-xl"
                />
                <div className="w-1/3 bg-gray-900 rounded-[32px] p-6 flex flex-col justify-between text-white">
                  <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center">
                    <PlayCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold mb-1">98%</div>
                    <div className="text-xs text-gray-400">Client Satisfaction</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const LogoCloud = () => {
  return (
    <div className="py-16">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="flex flex-wrap justify-between items-center gap-8 grayscale opacity-50">
           {/* Replaced text with generic logo SVGs for better visual accuracy */}
           <div className="flex items-center gap-2 text-xl font-bold text-gray-800"><div className="w-6 h-6 bg-gray-800 rounded-full"></div>Quotient</div>
           <div className="flex items-center gap-2 text-xl font-bold text-gray-800"><div className="w-6 h-6 bg-gray-800 rounded-lg rotate-45"></div>Sisyphus</div>
           <div className="flex items-center gap-2 text-xl font-bold text-gray-800"><div className="w-6 h-6 bg-gray-800 rounded-none"></div>Hourglass</div>
           <div className="flex items-center gap-2 text-xl font-bold text-gray-800"><div className="w-6 h-6 bg-gray-800 rounded-full border-2 border-current"></div>Capsule</div>
           <div className="flex items-center gap-2 text-xl font-bold text-gray-800"><div className="w-6 h-6 bg-gray-800 rounded-tr-xl rounded-bl-xl"></div>Spherule</div>
        </div>
      </div>
    </div>
  );
};

const TwoColumnFeatures = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl font-bold text-gray-900 mb-6 tracking-tight">
            Comprehensive Training and Consulting <br/> Solutions Tailored to Your Needs
          </h2>
          <p className="text-gray-500 text-lg">
            With a focus on individual attention, we are committed to delivering customized strategies, empowering your workforce, and guiding your business to sustainable growth.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Card 1 - Light */}
          <div className="bg-[#F8FAFC] p-12 rounded-[32px] border border-gray-100">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Our Approach to Leadership Development</h3>
            <p className="text-gray-500 mb-8 leading-relaxed">
              Callister is the trusted provider of leadership development solutions that unleash the full potential of leaders and their teams. Our approach combines powerful content based on decades of research with expert consultants.
            </p>
            <button className="inline-flex items-center gap-2 px-6 py-3 bg-white border border-gray-200 rounded-full text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors shadow-sm">
              See more <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Card 2 - White with Content */}
          <div className="bg-white p-12 rounded-[32px] border border-gray-100 shadow-sm">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Leadership development expands a leader's impact.</h3>
            <p className="text-sm font-semibold text-gray-400 uppercase tracking-wide mb-6">As leaders adopt and internalize principles:</p>
            <ul className="space-y-4 mb-10">
              <li className="flex items-start gap-3 text-gray-600">
                <div className="w-1.5 h-1.5 rounded-full bg-gray-400 mt-2"></div>
                Build their character and competence.
              </li>
              <li className="flex items-start gap-3 text-gray-600">
                <div className="w-1.5 h-1.5 rounded-full bg-gray-400 mt-2"></div>
                See their purpose and connect it with key business goals.
              </li>
              <li className="flex items-start gap-3 text-gray-600">
                <div className="w-1.5 h-1.5 rounded-full bg-gray-400 mt-2"></div>
                Develop emotional resilience and agility.
              </li>
            </ul>
            <button className="bg-primary text-white px-6 py-3 rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors">
              Show More Information
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

const InteractiveServices = () => {
  const [activeTab, setActiveTab] = useState(0);

  const services = [
    {
      title: "Management Consulting",
      description: "Small-medium businesses grow through phases. Transitioning to the next phase is metamorphic. We provide the 'what, where, how, and why' of positive change to ensure your transition is smooth and efficient.",
      image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
    {
      title: "Private Training On-Site",
      description: "Tailored training sessions delivered directly at your location. We focus on your team's specific context, challenges, and goals to maximize immediate applicability and impact.",
      image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
    {
      title: "Leadership Training",
      description: "Develop the next generation of leaders. Our curriculum covers emotional intelligence, strategic thinking, conflict resolution, and the art of motivating diverse teams.",
      image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
    {
      title: "Customer Service Training",
      description: "Transform your frontline into brand ambassadors. We teach empathy, problem-solving, and communication skills that turn dissatisfied customers into loyal advocates.",
      image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
    {
      title: "Corporate Training",
      description: "Comprehensive programs for large-scale workforce development. From compliance to culture building, we help you align your entire organization.",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Professional Development <br/> Programs</h2>
          <p className="text-gray-500">Experiential and transformational sales and leadership training</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className="lg:w-[30%]">
            <div className="flex flex-col">
              {services.map((service, index) => (
                <button
                  key={index}
                  onClick={() => setActiveTab(index)}
                  className={`w-full text-left py-6 px-6 border-b border-gray-100 flex items-center justify-between group transition-all duration-300 ${
                    activeTab === index 
                      ? 'bg-gray-50 rounded-xl border-transparent' 
                      : 'hover:bg-gray-50/50'
                  }`}
                >
                  <span className={`font-semibold ${activeTab === index ? 'text-gray-900' : 'text-gray-500'}`}>
                    {service.title}
                  </span>
                  {activeTab === index ? (
                    <div className="w-5 h-5 rounded-full bg-gray-900 text-white flex items-center justify-center text-xs">✓</div>
                  ) : (
                    <div className="w-5 h-5 rounded-full border border-gray-300 group-hover:border-gray-400"></div>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="lg:w-[70%]">
            <div className="bg-gray-50 rounded-[32px] p-8 lg:p-12 h-full flex flex-col justify-between">
               <div className="flex flex-col lg:flex-row gap-10 items-center h-full">
                  <div className="lg:w-1/2 space-y-6">
                    <h3 className="text-2xl font-bold text-gray-900">{services[activeTab].title}</h3>
                    <p className="text-gray-500 leading-relaxed text-[15px]">
                      {services[activeTab].description}
                    </p>
                    <p className="text-gray-500 leading-relaxed text-[15px]">
                      Our proven training methodology fosters confidence, strategic thinking, and a customer-centric approach, ensuring that your team can drive results.
                    </p>
                    <button className="px-6 py-3 bg-white border border-gray-200 rounded-lg text-sm font-semibold text-gray-700 hover:bg-gray-100 transition-colors mt-4">
                      Learn more
                    </button>
                  </div>
                  <div className="lg:w-1/2 h-full">
                    <img 
                      src={services[activeTab].image} 
                      alt={services[activeTab].title}
                      className="w-full h-[300px] lg:h-[400px] object-cover rounded-2xl shadow-lg" 
                    />
                  </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const ProgramGrid = () => {
  const programs = [
    {
      badge: "Paid Program",
      title: "Virtual COO",
      description: "Engage a virtual COO on a part-time basis and stay focused on growing your business while we handle the administration and governance.",
    },
    {
      badge: "Paid Program",
      title: "Board Advisory",
      description: "A healthy board needs specialists. We provide holistic directors to ensure issues are addressed in their entirety, not just by business unit.",
    },
    {
      badge: "Free Consultation",
      title: "Growth Pilot",
      description: "Small-medium businesses grow through phases. Engaging a holistic consultant provides the what, where, how, and why of positive change.",
    },
    {
      badge: "Workshop",
      title: "Transformation Pilot",
      description: "Making a structural change is risky. We ensure all aspects of transformation and change management are addressed to optimize success.",
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Programs to Elevate Your Workforce</h2>
          <p className="text-gray-500">Experiential and transformational sales and leadership training</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {programs.map((program, index) => (
            <div key={index} className="group p-8 rounded-[24px] border border-gray-100 hover:border-gray-200 hover:shadow-xl hover:shadow-gray-100/50 transition-all duration-300 bg-white">
              <span className={`inline-block px-3 py-1 rounded-md text-xs font-semibold mb-6 ${
                program.badge.includes("Free") ? "bg-green-50 text-green-700" : "bg-blue-50 text-blue-700"
              }`}>
                {program.badge}
              </span>
              <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-primary transition-colors">
                {program.title}
              </h3>
              <p className="text-gray-500 leading-relaxed text-sm mb-8">
                {program.description}
              </p>
              <button className="px-6 py-2.5 rounded-lg border border-gray-200 text-sm font-semibold text-gray-600 group-hover:bg-gray-900 group-hover:text-white group-hover:border-gray-900 transition-all">
                Learn more
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const StatsSection = () => {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row gap-20 items-center">
          <div className="lg:w-1/2">
            <h2 className="text-4xl font-bold text-gray-900 mb-6 leading-tight">
              Proving Excellence Through <br/> Training & Consulting
            </h2>
            <p className="text-gray-500 leading-relaxed max-w-md">
              Increasing organizational productivity and driving sustainable growth. Our success stories and client testimonials are a testament to the real improvements that can be achieved.
            </p>
          </div>
          <div className="lg:w-1/2 grid grid-cols-2 gap-y-12 gap-x-8">
             <div>
                <div className="text-4xl font-bold text-gray-900 mb-2">160+</div>
                <div className="text-xs text-gray-500 uppercase tracking-wide">Business Transformations</div>
             </div>
             <div>
                <div className="text-4xl font-bold text-gray-900 mb-2">35+</div>
                <div className="text-xs text-gray-500 uppercase tracking-wide">Years combined experience</div>
             </div>
             <div>
                <div className="text-4xl font-bold text-gray-900 mb-2">5K+</div>
                <div className="text-xs text-gray-500 uppercase tracking-wide">Leaders Mentored</div>
             </div>
             <div>
                <div className="text-4xl font-bold text-gray-900 mb-2">15K+</div>
                <div className="text-xs text-gray-500 uppercase tracking-wide">Hours of Consulting</div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const testimonials = [
    {
      name: "Ralph Edwards",
      role: "CEO, TechFlow",
      text: "We saw a significant increase in business after working with Callister. Their approach has been truly outstanding. We have seen a very effective turnaround.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"
    },
    {
      name: "Kristin Watson",
      role: "Director, FutureScale",
      text: "Callister's change management workshop really helped us navigate a smooth transition during our organizational change. They are experts at this.",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"
    },
    {
      name: "Wade Warren",
      role: "Founder, Innovate",
      text: "Brendon's sales leadership and management program is truly outstanding. We have seen a marked improvement in team performance.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"
    }
  ];

  return (
    <section className="py-24 bg-white">
       <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
             <h2 className="text-3xl font-bold text-gray-900 mb-4">Testimonials and Feedback</h2>
             <p className="text-gray-500">These testimonials provide valuable insight into the transformative power of our services.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
             {testimonials.map((item, i) => (
                <div key={i} className="bg-white p-8 border border-gray-100 rounded-2xl shadow-[0_2px_20px_rgba(0,0,0,0.04)]">
                   <div className="flex items-center gap-4 mb-6">
                      <img src={item.image} alt={item.name} className="w-12 h-12 rounded-full object-cover" />
                      <div>
                         <div className="text-sm font-bold text-gray-900">{item.name}</div>
                         <div className="text-xs text-gray-500">{item.role}</div>
                      </div>
                   </div>
                   <p className="text-gray-600 text-sm leading-relaxed">"{item.text}"</p>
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
        <h2 className="text-3xl font-bold text-gray-900 mb-12 max-w-xl">
          Ready for Training or Consulting to Improve Your Career
        </h2>
        
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white border border-gray-100 p-12 rounded-[32px] shadow-sm">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Find the Appropriate Training.</h3>
            <p className="text-gray-500 mb-10 text-sm">
              Find training that suits your needs and career goals
            </p>
            <button className="bg-primary text-white px-8 py-3 rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors">
              Finding training
            </button>
          </div>
          
          <div className="bg-white border border-gray-100 p-12 rounded-[32px] shadow-sm">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Arrange Your Job Consultation.</h3>
            <p className="text-gray-500 mb-10 text-sm">
              Gain valuable insights and a personalized roadmap to success.
            </p>
            <button className="bg-primary text-white px-8 py-3 rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors">
              Set a Schedule
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-[#111111] text-white pt-20 pb-10">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-16 mb-20 border-b border-gray-800 pb-12">
          <div className="lg:col-span-1">
             <div className="flex items-center gap-3 mb-8">
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-black">
                  <span className="font-bold text-lg">C</span>
                </div>
                <span className="font-bold text-xl tracking-tight">Callister</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed mb-8 max-w-xs">
                Empowering Excellence in Workforce Development and Strategic Consulting. Your Partner for Success.
              </p>
              <div className="flex gap-4">
                 <div className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-white hover:text-black transition-colors cursor-pointer">
                    <Globe size={14} />
                 </div>
                 <div className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-white hover:text-black transition-colors cursor-pointer">
                    <Megaphone size={14} />
                 </div>
              </div>
          </div>

          <div>
             <h4 className="font-bold text-sm mb-6 text-gray-200">Company Info</h4>
             <ul className="space-y-4 text-sm text-gray-500">
                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Our Story</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Legal</a></li>
             </ul>
          </div>

          <div>
             <h4 className="font-bold text-sm mb-6 text-gray-200">Services</h4>
             <ul className="space-y-4 text-sm text-gray-500">
                <li><a href="#" className="hover:text-white transition-colors">Management Consulting</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Data & AI</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Web Development</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Digital Marketing</a></li>
             </ul>
          </div>

          <div>
             <h4 className="font-bold text-sm mb-6 text-gray-200">Learn More</h4>
             <ul className="space-y-4 text-sm text-gray-500">
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Events</a></li>
                <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
             </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center text-xs text-gray-600">
          <p>© 2026 Callister Consulting. All rights reserved.</p>
          <div className="flex gap-8 mt-4 md:mt-0">
             <a href="#" className="hover:text-white transition-colors">Terms of Use</a>
             <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
             <a href="#" className="hover:text-white transition-colors">Security</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 selection:bg-blue-100">
      <Navbar />
      <Hero />
      <LogoCloud />
      <TwoColumnFeatures />
      <InteractiveServices />
      <ProgramGrid />
      <StatsSection />
      <Testimonials />
      <CTA />
      <Footer />
    </div>
  );
}

export default App;