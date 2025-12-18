import React from 'react';
import Container from '../components/Container';
import Card from '../components/Card';
import Button from '../components/Button';

const Ecosystems = () => {
  return (
    <div className="min-h-screen bg-[#F8FAFC] py-16">
      <Container>
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-[#0F172A] mb-6">
            OUR ECOSYSTEMS
          </h1>
          <p className="text-lg text-[#334155] max-w-3xl mx-auto">
            Explore our two complementary ecosystems designed to deliver comprehensive 
            solutions for renewable energy and digital transformation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Solar Ecosystem Card */}
          <Card className="h-full">
            <div className="flex flex-col h-full">
              <div className="mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-[#10B981] to-[#059669] rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                </div>
              </div>
              <h2 className="text-2xl font-bold text-[#0F172A] mb-4">
                Powerveda Solar
              </h2>
              <p className="text-[#334155] mb-6 flex-grow">
                Comprehensive solar energy solutions for residential, commercial, and industrial needs, 
                including high-efficiency installations, energy storage, smart grid integration, and 
                ongoing maintenance and support.
              </p>
              <div className="mt-auto">
                <Button to="/powerveda-solar" variant="primary">
                  Explore Solar Solutions
                </Button>
              </div>
            </div>
          </Card>

          {/* Software Ecosystem Card */}
          <Card className="h-full">
            <div className="flex flex-col h-full">
              <div className="mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-[#10B981] to-[#059669] rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
              </div>
              <h2 className="text-2xl font-bold text-[#0F172A] mb-4">
                Powerveda Software
              </h2>
              <p className="text-[#334155] mb-6 flex-grow">
                Advanced software platforms to optimize operations and drive digital transformation, 
                featuring energy management systems, IoT-enabled monitoring, custom enterprise 
                development, and cloud-based solutions.
              </p>
              <div className="mt-auto">
                <Button to="/powerveda-software" variant="primary">
                  Explore Software Solutions
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </Container>
    </div>
  );
};

export default Ecosystems;