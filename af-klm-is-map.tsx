import React, { useState } from 'react';
import { Database, ShoppingCart, Plane, Users, Wrench, Globe, Shield, Cloud, CreditCard, Package, BarChart3, FileText, Search } from 'lucide-react';

const SystemMap = () => {
  const [selectedDomain, setSelectedDomain] = useState(null);

  const domains = [
    {
      id: 'retailing',
      name: 'Retailing & Distribution',
      icon: ShoppingCart,
      color: 'bg-blue-500',
      systems: [
        { name: 'Amadeus Nevio', desc: 'Offer/Order core transformation' },
        { name: 'AF-KLM Developer Portal', desc: 'NDC & Partner APIs' },
        { name: 'airfrance.com & Mobile App', desc: 'Customer-facing channels' }
      ]
    },
    {
      id: 'payments',
      name: 'Payments & Loyalty',
      icon: CreditCard,
      color: 'bg-green-500',
      systems: [
        { name: 'Worldline & Adyen', desc: 'Payment processing' },
        { name: 'Flying Blue', desc: 'Loyalty program platform' }
      ]
    },
    {
      id: 'customer',
      name: 'Customer Service',
      icon: Users,
      color: 'bg-purple-500',
      systems: [
        { name: 'Salesforce Service Cloud', desc: 'CRM & contact center' }
      ]
    },
    {
      id: 'airport',
      name: 'Airport & Ground Ops',
      icon: Plane,
      color: 'bg-orange-500',
      systems: [
        { name: 'Amadeus Altéa DC-CM', desc: 'Check-in & boarding (DCS)' },
        { name: 'SITA WorldTracer', desc: 'Baggage tracking' }
      ]
    },
    {
      id: 'flight',
      name: 'Flight Operations',
      icon: Globe,
      color: 'bg-cyan-500',
      systems: [
        { name: 'Lido/Flight & 4D IFS', desc: 'Flight planning & optimization' },
        { name: 'Lido Navigation Charts', desc: 'EFB digital charts' },
        { name: 'Air France CCO', desc: '24/7 operations control center' }
      ]
    },
    {
      id: 'crew',
      name: 'Crew Management',
      icon: Users,
      color: 'bg-indigo-500',
      systems: [
        { name: 'Boeing Jeppesen', desc: 'Crew pairing & rostering (13k crew)' }
      ]
    },
    {
      id: 'cargo',
      name: 'Cargo Operations',
      icon: Package,
      color: 'bg-amber-500',
      systems: [
        { name: 'myCargo Portal', desc: 'Shipper/forwarder digital platform' },
        { name: 'Cargo Sales API', desc: 'Quote, book & track' }
      ]
    },
    {
      id: 'mro',
      name: 'MRO & Engineering',
      icon: Wrench,
      color: 'bg-red-500',
      systems: [
        { name: 'IFS Maintenix', desc: 'Enterprise MRO backbone' },
        { name: 'PROGNOS', desc: 'Predictive maintenance (in-house)' }
      ]
    },
    {
      id: 'data',
      name: 'Data & AI',
      icon: BarChart3,
      color: 'bg-pink-500',
      systems: [
        { name: 'Google Cloud Platform', desc: 'Gen-AI & analytics (+ Accenture)' }
      ]
    },
    {
      id: 'finance',
      name: 'Finance & ERP',
      icon: FileText,
      color: 'bg-emerald-500',
      systems: [
        { name: 'SAP Landscape', desc: 'ERP, O2C, R2R (S/4 HANA migration)' }
      ]
    },
    {
      id: 'procurement',
      name: 'Procurement',
      icon: Search,
      color: 'bg-teal-500',
      systems: [
        { name: 'One Procurement Portal', desc: 'Supplier management' },
        { name: 'SAP MM/SRM', desc: 'Source-to-pay modules' }
      ]
    },
    {
      id: 'hr',
      name: 'Human Resources',
      icon: Users,
      color: 'bg-violet-500',
      systems: [
        { name: 'Neocase HR', desc: 'Employee case management' }
      ]
    },
    {
      id: 'security',
      name: 'Security & IAM',
      icon: Shield,
      color: 'bg-slate-600',
      systems: [
        { name: 'Cyber Security SOC', desc: 'SecOps, IAM, cloud security' }
      ]
    },
    {
      id: 'integration',
      name: 'Integration Layer',
      icon: Cloud,
      color: 'bg-gray-500',
      systems: [
        { name: 'AF-KLM Developer Portal', desc: 'API gateway & ecosystem' },
        { name: 'Enterprise Integration', desc: 'ESB/iPaaS (not public)' }
      ]
    }
  ];

  const integrationFlows = [
    { from: 'retailing', to: 'payments', label: 'Order → Payment' },
    { from: 'retailing', to: 'airport', label: 'Booking → Check-in' },
    { from: 'retailing', to: 'customer', label: 'PNR → Service' },
    { from: 'customer', to: 'payments', label: 'Loyalty Integration' },
    { from: 'airport', to: 'flight', label: 'Ops Status' },
    { from: 'flight', to: 'crew', label: 'Schedule → Roster' },
    { from: 'mro', to: 'flight', label: 'Maintenance → Ops' },
    { from: 'data', to: 'customer', label: 'AI Insights' },
    { from: 'data', to: 'mro', label: 'Predictive Analytics' },
    { from: 'finance', to: 'procurement', label: 'Budget → PO' },
    { from: 'retailing', to: 'finance', label: 'Revenue → Billing' },
    { from: 'cargo', to: 'finance', label: 'Cargo Revenue' },
    { from: 'integration', to: 'retailing', label: 'API Gateway' }
  ];

  return (
    <div className="w-full h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6 overflow-auto">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-slate-800 mb-2">
            Air France-KLM Information System Architecture
          </h1>
          <p className="text-slate-600 text-lg">
            Comprehensive view of core operational and indirect systems
          </p>
          <p className="text-sm text-slate-500 mt-2">
            Click on any domain to see detailed system information
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-8">
          {domains.map((domain) => {
            const Icon = domain.icon;
            const isSelected = selectedDomain === domain.id;
            
            return (
              <div
                key={domain.id}
                onClick={() => setSelectedDomain(isSelected ? null : domain.id)}
                className={`${domain.color} ${isSelected ? 'ring-4 ring-yellow-400 scale-105' : ''} 
                  rounded-lg p-4 text-white cursor-pointer transition-all duration-200 
                  hover:shadow-xl hover:scale-102 transform`}
              >
                <div className="flex items-center gap-3 mb-3">
                  <Icon className="w-6 h-6" />
                  <h3 className="font-bold text-lg">{domain.name}</h3>
                </div>
                <div className="space-y-2">
                  {domain.systems.map((system, idx) => (
                    <div key={idx} className="bg-white bg-opacity-20 rounded p-2">
                      <p className="font-semibold text-sm">{system.name}</p>
                      <p className="text-xs opacity-90">{system.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {selectedDomain && (
          <div className="bg-white rounded-lg shadow-lg p-6 mb-8 border-2 border-yellow-400">
            <h2 className="text-2xl font-bold text-slate-800 mb-4">
              {domains.find(d => d.id === selectedDomain)?.name} - Detailed View
            </h2>
            <div className="space-y-3">
              {domains.find(d => d.id === selectedDomain)?.systems.map((system, idx) => (
                <div key={idx} className="border-l-4 border-blue-500 pl-4 py-2">
                  <h4 className="font-bold text-lg text-slate-700">{system.name}</h4>
                  <p className="text-slate-600">{system.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-bold text-slate-800 mb-4 flex items-center gap-2">
            <Cloud className="w-6 h-6" />
            Key Integration Flows
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {integrationFlows.map((flow, idx) => {
              const fromDomain = domains.find(d => d.id === flow.from);
              const toDomain = domains.find(d => d.id === flow.to);
              
              return (
                <div key={idx} className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg border border-slate-200">
                  <div className={`w-3 h-3 rounded-full ${fromDomain?.color}`}></div>
                  <span className="text-sm font-medium text-slate-700">{flow.label}</span>
                  <div className={`w-3 h-3 rounded-full ${toDomain?.color}`}></div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-8 bg-amber-50 border border-amber-200 rounded-lg p-6">
          <h3 className="font-bold text-lg text-amber-900 mb-3">Key Strategic Initiatives</h3>
          <ul className="space-y-2 text-sm text-amber-800">
            <li>• <strong>PSS Transformation:</strong> Multi-year migration to Amadeus Nevio (Offer/Order model)</li>
            <li>• <strong>Cloud & AI:</strong> Google Cloud partnership for Gen-AI across operations</li>
            <li>• <strong>SAP Modernization:</strong> S/4 HANA migration planning</li>
            <li>• <strong>Predictive Maintenance:</strong> In-house PROGNOS platform for aircraft health</li>
            <li>• <strong>Resilience:</strong> Enhanced DR/BCP post-CrowdStrike outage (Jul 2024, ~$11M impact)</li>
          </ul>
        </div>

        <div className="mt-6 text-center text-sm text-slate-500">
          <p>Based on publicly available information from Air France-KLM sources</p>
          <p className="mt-1">Some corporate systems (HRIS, payroll, revenue management) not publicly disclosed</p>
        </div>
      </div>
    </div>
  );
};

export default SystemMap;