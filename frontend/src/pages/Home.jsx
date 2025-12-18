import React from 'react';
import Container from '../components/Container';
import Card from '../components/Card';
import Button from '../components/Button';

const Home = () => {
  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Hero Section */}
      <section className="py-20">
        <Container>
          <div className="text-center">
            <h1 className="text-5xl font-bold text-[#0F172A] mb-6">
              Welcome to PranUrjaTek
            </h1>
            <p className="text-xl text-[#334155] max-w-3xl mx-auto leading-relaxed">
              Your trusted partner in sustainable energy and innovative software solutions. 
              We combine cutting-edge solar technology with powerful software platforms to 
              drive efficiency, sustainability, and growth for businesses across industries.
            </p>
          </div>
        </Container>
      </section>

      {/* What We Offer Section */}
      <section className="py-16">
        <Container>
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-[#0F172A] mb-4">
              WHAT WE OFFER
            </h2>
            <p className="text-lg text-[#334155] max-w-2xl mx-auto">
              Discover our comprehensive range of solar energy solutions and software 
              services designed to meet the evolving needs of modern businesses.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Powerveda Solar Card */}
            <Card>
              <div className="h-full flex flex-col">
                <h3 className="text-2xl font-bold text-[#0F172A] mb-4">
                  Powerveda Solar
                </h3>
                <p className="text-[#334155] mb-6">
                  Comprehensive solar energy solutions for residential, commercial, and industrial needs.
                </p>
                <ul className="space-y-3 mb-6 flex-grow">
                  <li className="flex items-start">
                    <span className="inline-block w-2 h-2 bg-[#10B981] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <span className="text-[#334155]">High-efficiency solar panel installations</span>
                  </li>
                  <li className="flex items-start">
                    <span className="inline-block w-2 h-2 bg-[#10B981] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <span className="text-[#334155]">Customized energy storage solutions</span>
                  </li>
                  <li className="flex items-start">
                    <span className="inline-block w-2 h-2 bg-[#10B981] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <span className="text-[#334155]">Smart grid integration and monitoring</span>
                  </li>
                  <li className="flex items-start">
                    <span className="inline-block w-2 h-2 bg-[#10B981] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <span className="text-[#334155]">Maintenance and support services</span>
                  </li>
                </ul>
                <div className="mt-auto">
                  <Button to="/powerveda-solar" variant="primary">
                    Learn More
                  </Button>
                </div>
              </div>
            </Card>

            {/* Powerveda Software Card */}
            <Card>
              <div className="h-full flex flex-col">
                <h3 className="text-2xl font-bold text-[#0F172A] mb-4">
                  Powerveda Software
                </h3>
                <p className="text-[#334155] mb-6">
                  Advanced software platforms to optimize operations and drive digital transformation.
                </p>
                <ul className="space-y-3 mb-6 flex-grow">
                  <li className="flex items-start">
                    <span className="inline-block w-2 h-2 bg-[#10B981] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <span className="text-[#334155]">Energy management and analytics platforms</span>
                  </li>
                  <li className="flex items-start">
                    <span className="inline-block w-2 h-2 bg-[#10B981] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <span className="text-[#334155]">IoT-enabled monitoring systems</span>
                  </li>
                  <li className="flex items-start">
                    <span className="inline-block w-2 h-2 bg-[#10B981] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <span className="text-[#334155]">Custom enterprise software development</span>
                  </li>
                  <li className="flex items-start">
                    <span className="inline-block w-2 h-2 bg-[#10B981] rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <span className="text-[#334155]">Cloud-based solutions and APIs</span>
                  </li>
                </ul>
                <div className="mt-auto">
                  <Button to="/powerveda-software" variant="primary">
                    Learn More
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </Container>
      </section>
    </div>
  );
};

export default Home;