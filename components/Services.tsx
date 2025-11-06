
import React from 'react';
import { InstallationIcon, MaintenanceIcon, FilterIcon, RepairIcon } from './icons';

const services = [
  {
    icon: <InstallationIcon className="h-10 w-10 text-blue-500" />,
    name: 'Professional Installation',
    description: 'Our certified technicians ensure a seamless and correct installation of your new water purifier.',
    charges: {
      fitting: '₹500',
      labour: '₹300',
      fixed: '₹200'
    }
  },
  {
    icon: <MaintenanceIcon className="h-10 w-10 text-blue-500" />,
    name: 'Regular Maintenance & AMC',
    description: 'We offer Annual Maintenance Contracts (AMC) to keep your purifier in top condition, ensuring longevity.',
    charges: {
      fitting: '₹0',
      labour: '₹500',
      fixed: '₹1,200 '
    }
  },
  {
    icon: <FilterIcon className="h-10 w-10 text-blue-500" />,
    name: 'Filter Replacement & Cleaning',
    description: 'Timely filter replacement and cleaning services to guarantee the purest drinking water for your family.',
    charges: {
      fitting: '₹150',
      labour: '₹200',
      fixed: '₹400 (per visit)'
    }
  },
  {
    icon: <RepairIcon className="h-10 w-10 text-blue-500" />,
    name: 'Expert Repair Services',
    description: 'Facing issues? Our expert team is ready to diagnose and fix any problem with your water purifier quickly.',
    charges: {
      fitting: '₹0',
      labour: '₹600',
      fixed: '₹300'
    }
  },
];

const ServiceCard: React.FC<{ icon: React.ReactNode; name: string; description: string; charges: { fitting: string; labour: string; fixed: string } }> = ({ icon, name, description, charges }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-8 text-center flex flex-col items-center transform hover:-translate-y-2 transition-transform duration-300 h-full">

      <div className="bg-blue-100 rounded-full p-4 mb-6">
        {icon}
      </div>

      <h3 className="text-xl font-semibold mb-3 text-gray-800">{name}</h3>

      {/* Make the description take up leftover height */}
      <p className="text-gray-600 leading-relaxed text-left flex-grow">
        {description}
      </p>

      {/* Charges pinned to bottom */}
      <div className="mt-auto pt-6 text-gray-700 text-sm text-left w-full">
        <p><strong>Fitting Charges:</strong> {charges.fitting}</p>
        <p><strong>Labour Charges:</strong> {charges.labour}</p>
        <p><strong>Fixed Charges:</strong> {charges.fixed}</p>
      </div>

    </div>
  );
};


const Services: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Our Services</h2>
          <p className="text-lg text-gray-600 mt-4 max-w-2xl mx-auto">Comprehensive care for your water purifier to ensure its performance and longevity.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={index} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
