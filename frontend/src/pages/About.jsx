import React from 'react';
import Container from '../components/Container';
import Card from '../components/Card';

const About = () => {
  return (
    <div className="min-h-screen bg-[#F8FAFC] py-16">
      <Container>
        {/* About Us Section */}
        <section className="mb-16">
          <h1 className="text-4xl font-bold text-[#0F172A] mb-8 text-center">
            ABOUT US
          </h1>
          <div className="space-y-6 text-[#334155] text-lg leading-relaxed max-w-4xl mx-auto">
            <p>
              PranUrjaTek is a pioneering company at the intersection of renewable energy 
              and advanced technology. We are committed to creating sustainable solutions 
              that empower businesses and communities to transition toward a cleaner, more 
              efficient energy future.
            </p>
            <p>
              With expertise spanning solar energy systems and cutting-edge software development, 
              we deliver integrated solutions that maximize efficiency, reduce costs, and minimize 
              environmental impact. Our team of dedicated professionals works tirelessly to ensure 
              that every project we undertake exceeds expectations and contributes to a sustainable tomorrow.
            </p>
          </div>
        </section>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <Card>
            <h2 className="text-2xl font-bold text-[#0F172A] mb-4">
              OUR MISSION
            </h2>
            <p className="text-[#334155] leading-relaxed">
              To accelerate the adoption of renewable energy through innovative solar solutions 
              and intelligent software platforms, making sustainable energy accessible, affordable, 
              and efficient for everyone.
            </p>
          </Card>

          <Card>
            <h2 className="text-2xl font-bold text-[#0F172A] mb-4">
              OUR VISION
            </h2>
            <p className="text-[#334155] leading-relaxed">
              To be the leading provider of integrated solar and software solutions that transform 
              how organizations generate, manage, and optimize energy, creating a sustainable and 
              technologically advanced future.
            </p>
          </Card>
        </div>

        {/* Why Choose Us */}
        <section>
          <h2 className="text-3xl font-bold text-[#0F172A] mb-8 text-center">
            WHY CHOOSE US
          </h2>
          <Card>
            <ul className="space-y-4">
              <li className="flex items-start">
                <span className="inline-block w-3 h-3 bg-[#10B981] rounded-full mt-2 mr-4 flex-shrink-0"></span>
                <div>
                  <h3 className="text-xl font-semibold text-[#0F172A] mb-2">Integrated Solutions</h3>
                  <p className="text-[#334155]">Seamlessly combining solar technology with advanced software for comprehensive energy management.</p>
                </div>
              </li>
              <li className="flex items-start">
                <span className="inline-block w-3 h-3 bg-[#10B981] rounded-full mt-2 mr-4 flex-shrink-0"></span>
                <div>
                  <h3 className="text-xl font-semibold text-[#0F172A] mb-2">Expert Team</h3>
                  <p className="text-[#334155]">Highly skilled professionals with deep expertise in renewable energy and software development.</p>
                </div>
              </li>
              <li className="flex items-start">
                <span className="inline-block w-3 h-3 bg-[#10B981] rounded-full mt-2 mr-4 flex-shrink-0"></span>
                <div>
                  <h3 className="text-xl font-semibold text-[#0F172A] mb-2">Customized Approach</h3>
                  <p className="text-[#334155]">Tailored solutions designed to meet the unique needs of each client and project.</p>
                </div>
              </li>
              <li className="flex items-start">
                <span className="inline-block w-3 h-3 bg-[#10B981] rounded-full mt-2 mr-4 flex-shrink-0"></span>
                <div>
                  <h3 className="text-xl font-semibold text-[#0F172A] mb-2">Quality & Reliability</h3>
                  <p className="text-[#334155]">Commitment to delivering high-quality products and services with ongoing support and maintenance.</p>
                </div>
              </li>
              <li className="flex items-start">
                <span className="inline-block w-3 h-3 bg-[#10B981] rounded-full mt-2 mr-4 flex-shrink-0"></span>
                <div>
                  <h3 className="text-xl font-semibold text-[#0F172A] mb-2">Sustainability Focus</h3>
                  <p className="text-[#334155]">Dedicated to environmental stewardship and helping clients reduce their carbon footprint.</p>
                </div>
              </li>
            </ul>
          </Card>
        </section>
      </Container>
    </div>
  );
};

export default About;