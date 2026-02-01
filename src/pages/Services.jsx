import React from 'react';
import { Users, BarChart3, Globe, Megaphone, PenTool, CheckCircle2, ArrowRight } from 'lucide-react';

const ServicesHero = () => {
  return (
    <section className="pt-40 pb-20 bg-gray-50">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-gray-200 text-gray-600 text-xs font-semibold uppercase tracking-wider mb-8">
            Our Expertise
          </div>
          <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 leading-[1.1] mb-8">
            Comprehensive <br/> <span className="text-primary">Business Solutions.</span>
          </h1>
          <p className="text-xl text-gray-500 leading-relaxed max-w-2xl">
            From strategic management consulting to digital transformation, we provide the holistic support you need to scale effectively.
          </p>
        </div>
      </div>
    </section>
  );
};

const DetailedServices = () => {
  const serviceList = [
    {
      id: "consulting",
      icon: Users,
      title: "Management Consulting",
      desc: "Our core offering. Whether you need a Growth Pilot to transition to the next level or a Transformation Pilot for major overhauls, we provide the strategic guidance for positive change.",
      features: [
        "Virtual COO: Part-time executive leadership",
        "Board Advisory: Holistic directors to round out expertise",
        "Business Growth Pilot: Transition support for scaling",
        "Transformation Pilot: Structural change management"
      ],
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    },
    {
      id: "data",
      icon: BarChart3,
      title: "Data Analytics and AI",
      desc: "Leverage the power of data. We help you understand your business metrics and implement AI solutions to automate processes and gain deeper insights.",
      features: [
        "Business Intelligence Dashboards",
        "Process Automation",
        "Predictive Analytics",
        "AI Integration Strategy"
      ],
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    },
    {
      id: "web",
      icon: Globe,
      title: "Website Development",
      desc: "Modern, responsive websites that convert. From brochure sites to complex web applications, we build digital presences that reflect your professional standing.",
      features: [
        "Custom Web Design",
        "E-commerce Solutions",
        "CMS Implementation",
        "Performance Optimization"
      ],
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    },
    {
      id: "marketing",
      icon: Megaphone,
      title: "Digital Marketing",
      desc: "Reach your ideal client. Our holistic marketing strategies integrate SEO, social media, and content marketing to drive sustainable growth.",
      features: [
        "Search Engine Optimization (SEO)",
        "Social Media Management",
        "Content Strategy",
        "Lead Generation Campaigns"
      ],
      image: "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    },
    {
      id: "graphic",
      icon: PenTool,
      title: "Graphic Solutions",
      desc: "Visual communication that speaks volumes. Branding, collateral, and design assets that align with your strategic goals.",
      features: [
        "Brand Identity Design",
        "Marketing Collateral",
        "Presentation Design",
        "UI/UX Design"
      ],
      image: "https://images.unsplash.com/photo-1626785774573-4b799314348d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="flex flex-col gap-32">
          {serviceList.map((service, index) => (
            <div key={service.id} id={service.id} className={`flex flex-col lg:flex-row gap-16 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
              <div className="lg:w-1/2">
                <div className="w-12 h-12 bg-blue-50 text-primary rounded-xl flex items-center justify-center mb-6">
                  <service.icon size={24} />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">{service.title}</h2>
                <p className="text-gray-500 text-lg leading-relaxed mb-8">
                  {service.desc}
                </p>
                <ul className="space-y-4 mb-8">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3 text-gray-700 font-medium">
                      <CheckCircle2 className="w-5 h-5 text-green-500" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <button className="flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all">
                  Learn more about {service.title} <ArrowRight className="w-4 h-4" />
                </button>
              </div>
              <div className="lg:w-1/2">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="rounded-[32px] shadow-2xl w-full object-cover h-[400px]"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  return (
    <div className="bg-white min-h-screen">
      <ServicesHero />
      <DetailedServices />
      <section className="py-24 bg-[#111111] text-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 text-center">
            <h2 className="text-3xl font-bold mb-6">Ready to Scale?</h2>
            <p className="text-gray-400 mb-10 max-w-xl mx-auto">
                Contact us today to discuss how our holistic services can be tailored to your business needs.
            </p>
            <button className="bg-primary text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-600 transition-colors">
                Get a Quote
            </button>
        </div>
      </section>
    </div>
  );
};

export default Services;
