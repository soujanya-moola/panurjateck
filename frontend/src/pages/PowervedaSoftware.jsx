import React from 'react';
import Container from '../components/Container';
import Card from '../components/Card';
import Button from '../components/Button';

const PowervedaSoftware = () => {
  return (
    <div className="min-h-screen bg-[#F8FAFC] py-16">
      <Container>
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-[#0F172A] mb-6">
            Powerveda Software
          </h1>
          <p className="text-xl text-[#334155] max-w-3xl mx-auto">
            Advanced software platforms to optimize operations and drive digital transformation.
          </p>
        </div>

        <Card className="mb-12">
          <h2 className="text-2xl font-bold text-[#0F172A] mb-6">
            Our Software Solutions
          </h2>
          <ul className="space-y-6">
            <li className="flex items-start">
              <span className="inline-block w-3 h-3 bg-[#10B981] rounded-full mt-2 mr-4 flex-shrink-0"></span>
              <div>
                <h3 className="text-xl font-semibold text-[#0F172A] mb-2">
                  Energy management and analytics platforms
                </h3>
                <p className="text-[#334155]">
                  Comprehensive software solutions that provide real-time insights into energy 
                  consumption, generation, and costs. Our platforms enable data-driven decisions 
                  to optimize energy usage and reduce expenses.
                </p>
              </div>
            </li>
            <li className="flex items-start">
              <span className="inline-block w-3 h-3 bg-[#10B981] rounded-full mt-2 mr-4 flex-shrink-0"></span>
              <div>
                <h3 className="text-xl font-semibold text-[#0F172A] mb-2">
                  IoT-enabled monitoring systems
                </h3>
                <p className="text-[#334155]">
                  Internet of Things technology that connects devices and sensors across your 
                  infrastructure, providing continuous monitoring, alerts, and automated responses 
                  to ensure optimal performance and early issue detection.
                </p>
              </div>
            </li>
            <li className="flex items-start">
              <span className="inline-block w-3 h-3 bg-[#10B981] rounded-full mt-2 mr-4 flex-shrink-0"></span>
              <div>
                <h3 className="text-xl font-semibold text-[#0F172A] mb-2">
                  Custom enterprise software development
                </h3>
                <p className="text-[#334155]">
                  Bespoke software solutions designed specifically for your business needs. 
                  From workflow automation to complex enterprise systems, we build scalable 
                  applications that streamline operations and enhance productivity.
                </p>
              </div>
            </li>
            <li className="flex items-start">
              <span className="inline-block w-3 h-3 bg-[#10B981] rounded-full mt-2 mr-4 flex-shrink-0"></span>
              <div>
                <h3 className="text-xl font-semibold text-[#0F172A] mb-2">
                  Cloud-based solutions and APIs
                </h3>
                <p className="text-[#334155]">
                  Modern cloud infrastructure and RESTful APIs that enable seamless integration 
                  with existing systems, providing flexibility, scalability, and secure access 
                  to your data and applications from anywhere.
                </p>
              </div>
            </li>
          </ul>
        </Card>

        <div className="text-center">
          <h3 className="text-2xl font-bold text-[#0F172A] mb-4">
            Transform Your Operations
          </h3>
          <p className="text-[#334155] mb-8 max-w-2xl mx-auto">
            Reach out to us to learn how our software solutions can help you optimize 
            operations, reduce costs, and accelerate your digital transformation journey.
          </p>
          <Button to="/contact" variant="primary">
            Get in Touch
          </Button>
        </div>
      </Container>
    </div>
  );
};

export default PowervedaSoftware;