import React from 'react';
import Container from '../components/Container';
import Card from '../components/Card';
import Button from '../components/Button';

const PowervedaSolar = () => {
  return (
    <div className="min-h-screen bg-[#F8FAFC] py-16">
      <Container>
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-[#0F172A] mb-6">
            Powerveda Solar
          </h1>
          <p className="text-xl text-[#334155] max-w-3xl mx-auto">
            Comprehensive solar energy solutions for residential, commercial, and industrial needs.
          </p>
        </div>

        <Card className="mb-12">
          <h2 className="text-2xl font-bold text-[#0F172A] mb-6">
            Our Solar Solutions
          </h2>
          <ul className="space-y-6">
            <li className="flex items-start">
              <span className="inline-block w-3 h-3 bg-[#10B981] rounded-full mt-2 mr-4 flex-shrink-0"></span>
              <div>
                <h3 className="text-xl font-semibold text-[#0F172A] mb-2">
                  High-efficiency solar panel installations
                </h3>
                <p className="text-[#334155]">
                  State-of-the-art photovoltaic systems designed for maximum energy generation 
                  and long-term reliability. Our installations are tailored to your specific 
                  energy requirements and site conditions.
                </p>
              </div>
            </li>
            <li className="flex items-start">
              <span className="inline-block w-3 h-3 bg-[#10B981] rounded-full mt-2 mr-4 flex-shrink-0"></span>
              <div>
                <h3 className="text-xl font-semibold text-[#0F172A] mb-2">
                  Customized energy storage solutions
                </h3>
                <p className="text-[#334155]">
                  Advanced battery systems that store excess solar energy for use during peak 
                  demand or nighttime hours, ensuring uninterrupted power supply and maximum 
                  energy independence.
                </p>
              </div>
            </li>
            <li className="flex items-start">
              <span className="inline-block w-3 h-3 bg-[#10B981] rounded-full mt-2 mr-4 flex-shrink-0"></span>
              <div>
                <h3 className="text-xl font-semibold text-[#0F172A] mb-2">
                  Smart grid integration and monitoring
                </h3>
                <p className="text-[#334155]">
                  Intelligent systems that connect your solar installation to the grid, 
                  providing real-time monitoring, analytics, and automated optimization for 
                  peak performance and efficiency.
                </p>
              </div>
            </li>
            <li className="flex items-start">
              <span className="inline-block w-3 h-3 bg-[#10B981] rounded-full mt-2 mr-4 flex-shrink-0"></span>
              <div>
                <h3 className="text-xl font-semibold text-[#0F172A] mb-2">
                  Maintenance and support services
                </h3>
                <p className="text-[#334155]">
                  Comprehensive post-installation support including regular maintenance, 
                  performance monitoring, troubleshooting, and system upgrades to ensure 
                  optimal operation throughout the system's lifecycle.
                </p>
              </div>
            </li>
          </ul>
        </Card>

        <div className="text-center">
          <h3 className="text-2xl font-bold text-[#0F172A] mb-4">
            Ready to Go Solar?
          </h3>
          <p className="text-[#334155] mb-8 max-w-2xl mx-auto">
            Contact us today to discuss your solar energy needs and discover how our 
            solutions can help you achieve energy independence and sustainability.
          </p>
          <Button to="/contact" variant="primary">
            Get in Touch
          </Button>
        </div>
      </Container>
    </div>
  );
};

export default PowervedaSolar;