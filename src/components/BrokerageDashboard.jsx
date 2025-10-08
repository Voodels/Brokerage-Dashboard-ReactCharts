import React, { useState } from 'react';
import { LineChart, Line, BarChart, Bar, AreaChart, Area, ComposedChart, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { TrendingUp, TrendingDown, Users, DollarSign, Globe, Activity, ArrowRight, AlertCircle, Target, Zap } from 'lucide-react';

const BrokerageIndustryDashboard = () => {
  const [selectedRegion, setSelectedRegion] = useState('global');
  const [selectedMetric, setSelectedMetric] = useState('market-size');

  // Comprehensive Market Size Analysis
  const marketEvolutionData = [
    { year: '2023', global: 13.2, india: 3.65, globalGrowth: null, indiaGrowth: null },
    { year: '2024', global: 14.1, india: 3.98, globalGrowth: 6.8, indiaGrowth: 9.0 },
    { year: '2025', global: 15.4, india: 4.25, globalGrowth: 9.2, indiaGrowth: 6.8 }
  ];

  // Demat Account Explosion
  const dematAccountJourney = [
    { year: '2019', accounts: 39.3, growth: null, milestone: 'Foundation Era' },
    { year: '2020', accounts: 49.8, growth: 26.7, milestone: 'Digital Acceleration' },
    { year: '2022', accounts: 80.0, growth: 60.6, milestone: 'Retail Boom' },
    { year: '2024', accounts: 185.3, growth: 131.6, milestone: 'Mass Adoption' },
    { year: '2025', accounts: 202.1, growth: 9.1, milestone: 'Maturation Phase' }
  ];

  // Market Share Distribution - India
  const indiaMarketShare = [
    { broker: 'Groww', users: 12.6, share: 44.7, revenue: 'Est. ₹2,800 Cr', model: 'Zero Brokerage' },
    { broker: 'Zerodha', users: 8.1, share: 28.7, revenue: '₹7,000 Cr', model: 'Flat ₹20' },
    { broker: 'Angel One', users: 7.5, share: 26.6, revenue: 'Est. ₹2,500 Cr', model: 'Hybrid' }
  ];

  // Global Leaders Deep Dive
  const globalLeadersData = [
    { broker: 'Schwab', aum: 10.1, revenue: 18.0, clients: 34.5, model: 'Full Service' },
    { broker: 'Vanguard', aum: 10.1, revenue: 8.1, clients: 30.0, model: 'Low Cost' },
    { broker: 'UBS', aum: 5.9, revenue: 35.2, clients: 9.5, model: 'Wealth Mgmt' }
  ];

  // Technology Adoption Timeline
  const techAdoptionTimeline = [
    { year: '2014', ai: 5, mobile: 25, automation: 15, social: 5 },
    { year: '2020', ai: 15, mobile: 65, automation: 40, social: 20 },
    { year: '2023', ai: 28, mobile: 85, automation: 60, social: 45 },
    { year: '2025', ai: 55, mobile: 95, automation: 80, social: 70 }
  ];

  // Fee Structure Revolution
  const feeEvolution = [
    { period: '2014', avgFee: 350, model: 'Traditional', penetration: 100 },
    { period: '2018', avgFee: 150, model: 'Discount', penetration: 40 },
    { period: '2020', avgFee: 50, model: 'Flat Rate', penetration: 65 },
    { period: '2024', avgFee: 20, model: 'Zero/Flat', penetration: 85 }
  ];

  // Demographic Segmentation
  const detailedDemographics = [
    { segment: 'Under 25', percentage: 35, avgInvestment: '₹25,000', activity: 'High', preference: 'Stocks/Crypto' },
    { segment: '25-30', percentage: 40, avgInvestment: '₹75,000', activity: 'Very High', preference: 'Stocks/MF' },
    { segment: '30-40', percentage: 15, avgInvestment: '₹2,50,000', activity: 'Medium', preference: 'MF/Bonds' },
    { segment: '40+', percentage: 10, avgInvestment: '₹5,00,000', activity: 'Low', preference: 'Bonds/Gold' }
  ];

  // Revenue Model Breakdown
  const revenueStreams = [
    { source: 'Brokerage', percentage: 35, trend: 'Declining' },
    { source: 'Interest Income', percentage: 30, trend: 'Stable' },
    { source: 'Asset Management', percentage: 20, trend: 'Growing' },
    { source: 'Platform Fees', percentage: 10, trend: 'Growing' },
    { source: 'Data/Analytics', percentage: 5, trend: 'Emerging' }
  ];

  // Growth Drivers Analysis
  const growthDrivers = [
    { factor: 'Digital Literacy', impact: 95, description: 'Smartphone penetration and internet access enabling wider participation' },
    { factor: 'Low Entry Barriers', impact: 90, description: 'Zero brokerage and fractional shares reducing investment minimums' },
    { factor: 'Financial Inclusion', impact: 85, description: 'Government initiatives and simplified KYC driving accessibility' },
    { factor: 'Market Education', impact: 75, description: 'Social media and content creators democratizing investment knowledge' },
    { factor: 'FOMO Effect', impact: 70, description: 'Peer influence and market rallies attracting younger demographics' }
  ];

  // Regional Language Impact
  const languageAdoption = [
    { language: 'English', users: 45, growth: 15 },
    { language: 'Hindi', users: 30, growth: 85 },
    { language: 'Regional', users: 25, growth: 120 }
  ];

  // Account Activity Metrics
  const activityMetrics = {
    monthlyNewAccounts: 3.42,
    activeRatio: 38,
    avgTransactionSize: 15000,
    avgTransactionsPerMonth: 8.5,
    dormantRatio: 62
  };

  const COLORS = ['#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#06b6d4'];

  const DetailedStatCard = ({ title, mainValue, subtitle, metrics, icon: Icon, color = 'blue' }) => (
    <div className={`bg-white rounded-lg shadow-lg p-6 border-t-4 border-${color}-500`}>
      <div className="flex justify-between items-start mb-4">
        <div>
          <p className="text-gray-600 text-sm font-semibold uppercase tracking-wide">{title}</p>
          <h3 className="text-4xl font-bold text-gray-900 mt-2">{mainValue}</h3>
          <p className="text-gray-500 text-sm mt-1">{subtitle}</p>
        </div>
        <div className={`bg-${color}-100 p-3 rounded-lg`}>
          <Icon size={28} className={`text-${color}-600`} />
        </div>
      </div>
      {metrics && (
        <div className="border-t pt-4 mt-4 grid grid-cols-2 gap-3">
          {metrics.map((metric, idx) => (
            <div key={idx} className="bg-gray-50 p-2 rounded">
              <p className="text-xs text-gray-600">{metric.label}</p>
              <p className="text-sm font-bold text-gray-900">{metric.value}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  const InsightCard = ({ title, insights, color = 'blue' }) => (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex items-center mb-4">
        <AlertCircle className={`text-${color}-600 mr-2`} size={24} />
        <h3 className="text-xl font-bold text-gray-900">{title}</h3>
      </div>
      <div className="space-y-3">
        {insights.map((insight, idx) => (
          <div key={idx} className="flex items-start">
            <ArrowRight className="text-gray-400 mr-2 mt-1 flex-shrink-0" size={16} />
            <p className="text-sm text-gray-700">{insight}</p>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-8">
      <div className="max-w-[1600px] mx-auto">
        {/* Executive Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl shadow-2xl p-8 mb-8 text-white">
          <h1 className="text-5xl font-bold mb-3">Brokerage Industry Deep Dive Analysis</h1>
          <p className="text-xl opacity-90 mb-6">Comprehensive Market Intelligence Report: 2019-2025</p>
          <div className="grid grid-cols-4 gap-4">
            <div className="bg-white/20 backdrop-blur rounded-lg p-4">
              <p className="text-sm opacity-90">Global Market</p>
              <p className="text-3xl font-bold">$15.4B</p>
              <p className="text-xs">9.4% CAGR</p>
            </div>
            <div className="bg-white/20 backdrop-blur rounded-lg p-4">
              <p className="text-sm opacity-90">India Market</p>
              <p className="text-3xl font-bold">$4.25B</p>
              <p className="text-xs">7.76% CAGR</p>
            </div>
            <div className="bg-white/20 backdrop-blur rounded-lg p-4">
              <p className="text-sm opacity-90">Total Accounts</p>
              <p className="text-3xl font-bold">202.1M</p>
              <p className="text-xs">33% YoY Growth</p>
            </div>
            <div className="bg-white/20 backdrop-blur rounded-lg p-4">
              <p className="text-sm opacity-90">Unique Investors</p>
              <p className="text-3xl font-bold">130M</p>
              <p className="text-xs">8.3% Growth</p>
            </div>
          </div>
        </div>

        {/* Section 1: Market Size Evolution & Analysis */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
            <Globe className="mr-3 text-blue-600" size={32} />
            Market Size Evolution & Competitive Landscape
          </h2>
          <div className="grid grid-cols-3 gap-6 mb-6">
            <DetailedStatCard
              title="Global E-Brokerage"
              mainValue="$15.4B"
              subtitle="2025 Market Size"
              color="blue"
              icon={Globe}
              metrics={[
                { label: '2023 Size', value: '$13.2B' },
                { label: 'CAGR', value: '9.4%' },
                { label: '2024 Growth', value: '6.8%' },
                { label: 'Source', value: 'GMI Insights' }
              ]}
            />
            <DetailedStatCard
              title="India Securities Market"
              mainValue="$4.25B"
              subtitle="2025 Market Size"
              color="purple"
              icon={TrendingUp}
              metrics={[
                { label: '2023 Size', value: '$3.65B' },
                { label: 'CAGR', value: '7.76%' },
                { label: 'Share of Global', value: '27.6%' },
                { label: 'Source', value: 'Mordor Intel' }
              ]}
            />
            <DetailedStatCard
              title="Market Concentration"
              mainValue="Top 3"
              subtitle="28.2M Users Combined"
              color="pink"
              icon={Target}
              metrics={[
                { label: 'Groww Share', value: '44.7%' },
                { label: 'Zerodha Share', value: '28.7%' },
                { label: 'Angel Share', value: '26.6%' },
                { label: 'Fragmentation', value: 'High' }
              ]}
            />
          </div>
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Global vs India Market Growth Trajectory</h3>
              <ResponsiveContainer width="100%" height={350}>
                <ComposedChart data={marketEvolutionData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="year" stroke="#6b7280" />
                  <YAxis yAxisId="left" stroke="#3b82f6" label={{ value: 'Market Size ($B)', angle: -90, position: 'insideLeft' }} />
                  <YAxis yAxisId="right" orientation="right" stroke="#8b5cf6" label={{ value: 'Growth Rate (%)', angle: 90, position: 'insideRight' }} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#1f2937', border: 'none', borderRadius: '8px', color: '#fff' }}
                    labelStyle={{ color: '#fff' }}
                  />
                  <Legend />
                  <Area yAxisId="left" type="monotone" dataKey="global" fill="#3b82f6" fillOpacity={0.3} stroke="#3b82f6" strokeWidth={3} name="Global Market ($B)" />
                  <Area yAxisId="left" type="monotone" dataKey="india" fill="#8b5cf6" fillOpacity={0.3} stroke="#8b5cf6" strokeWidth={3} name="India Market ($B)" />
                  <Line yAxisId="right" type="monotone" dataKey="globalGrowth" stroke="#ec4899" strokeWidth={2} name="Global Growth (%)" />
                  <Line yAxisId="right" type="monotone" dataKey="indiaGrowth" stroke="#f59e0b" strokeWidth={2} name="India Growth (%)" />
                </ComposedChart>
              </ResponsiveContainer>
              <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                <p className="text-sm text-gray-700"><strong>Key Insight:</strong> India represents 27.6% of global e-brokerage market in 2025, up from 27.7% in 2023, indicating parallel growth trajectories. Global market shows more consistent CAGR at 9.4% vs India's 7.76%.</p>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Global Market Leaders by AUM (Trillions USD)</h3>
              <ResponsiveContainer width="100%" height={350}>
                <BarChart data={globalLeadersData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis type="number" stroke="#6b7280" />
                  <YAxis dataKey="broker" type="category" width={80} stroke="#6b7280" />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#1f2937', border: 'none', borderRadius: '8px', color: '#fff' }}
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        const data = payload[0].payload;
                        return (
                          <div className="bg-gray-900 p-3 rounded-lg text-white">
                            <p className="font-bold mb-2">{data.broker}</p>
                            <p className="text-sm">AUM: ${data.aum}T</p>
                            <p className="text-sm">Revenue: ${data.revenue}B</p>
                            <p className="text-sm">Clients: {data.clients}M</p>
                            <p className="text-sm">Model: {data.model}</p>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Bar dataKey="aum" fill="#3b82f6" radius={[0, 8, 8, 0]} name="Assets Under Management ($T)">
                    {globalLeadersData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
              <div className="mt-4 grid grid-cols-3 gap-2">
                {globalLeadersData.map((broker, idx) => (
                  <div key={idx} className="p-3 bg-gray-50 rounded-lg">
                    <p className="text-xs text-gray-600">{broker.broker}</p>
                    <p className="text-sm font-bold">{broker.clients}M clients</p>
                    <p className="text-xs text-gray-500">{broker.model}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: Demat Account Explosion */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
            <Users className="mr-3 text-purple-600" size={32} />
            Demat Account Growth: The Retail Revolution
          </h2>
          <div className="grid grid-cols-4 gap-4 mb-6">
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg p-6 text-white">
              <p className="text-sm opacity-90 mb-1">2019 Baseline</p>
              <p className="text-4xl font-bold">39.3M</p>
              <p className="text-xs opacity-80 mt-2">Foundation Era - Traditional broking dominance</p>
            </div>
            <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg p-6 text-white">
              <p className="text-sm opacity-90 mb-1">2020 Surge</p>
              <p className="text-4xl font-bold">49.8M</p>
              <p className="text-xs opacity-80 mt-2">+26.7% growth - Pandemic-driven digital shift</p>
            </div>
            <div className="bg-gradient-to-br from-pink-500 to-pink-600 rounded-lg p-6 text-white">
              <p className="text-sm opacity-90 mb-1">2022 Boom</p>
              <p className="text-4xl font-bold">80.0M</p>
              <p className="text-xs opacity-80 mt-2">+60.6% growth - Zero brokerage impact</p>
            </div>
            <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg p-6 text-white">
              <p className="text-sm opacity-90 mb-1">2025 Mass Scale</p>
              <p className="text-4xl font-bold">202.1M</p>
              <p className="text-xs opacity-80 mt-2">414% growth from 2019 - Maturation phase</p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-6">
            <div className="bg-white rounded-lg shadow-lg p-6 col-span-2">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Demat Account Growth Journey (2019-2025)</h3>
              <ResponsiveContainer width="100%" height={350}>
                <ComposedChart data={dematAccountJourney}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="year" stroke="#6b7280" />
                  <YAxis yAxisId="left" stroke="#8b5cf6" label={{ value: 'Accounts (Millions)', angle: -90, position: 'insideLeft' }} />
                  <YAxis yAxisId="right" orientation="right" stroke="#ec4899" label={{ value: 'Growth Rate (%)', angle: 90, position: 'insideRight' }} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#1f2937', border: 'none', borderRadius: '8px', color: '#fff' }}
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        const data = payload[0].payload;
                        return (
                          <div className="bg-gray-900 p-3 rounded-lg text-white">
                            <p className="font-bold mb-2">{data.year} - {data.milestone}</p>
                            <p className="text-sm">Accounts: {data.accounts}M</p>
                            {data.growth && <p className="text-sm">Growth: {data.growth}%</p>}
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Legend />
                  <Bar yAxisId="left" dataKey="accounts" fill="#8b5cf6" radius={[8, 8, 0, 0]} name="Total Accounts (M)" />
                  <Line yAxisId="right" type="monotone" dataKey="growth" stroke="#ec4899" strokeWidth={3} name="YoY Growth (%)" />
                </ComposedChart>
              </ResponsiveContainer>
              <div className="mt-4 p-4 bg-purple-50 rounded-lg">
                <p className="text-sm text-gray-700"><strong>Critical Analysis:</strong> The 131.6% growth in 2024 (80M to 185.3M) represents the peak of retail democratization. The moderation to 9.1% in 2025 signals market maturation and saturation in tier-1 cities.</p>
              </div>
            </div>
            <div className="space-y-4">
              <InsightCard
                title="Account Growth Insights"
                color="purple"
                insights={[
                  "5.14x growth from 2019-2025, indicating massive retail participation surge",
                  "2022-2024 period saw 132% cumulative growth - the golden era of fintech disruption",
                  "Monthly additions of 3.42M in FY25 show sustained momentum despite maturation",
                  "130M unique investors vs 202M accounts = 1.55 accounts per investor (multi-broker trend)",
                  "64% of total growth (126M accounts) added in just 2 years (2022-2024)"
                ]}
              />
              <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg p-6 text-white">
                <p className="text-sm opacity-90 mb-1">Active Rate Challenge</p>
                <p className="text-4xl font-bold">38%</p>
                <p className="text-xs opacity-80 mt-2">Only 38% accounts are actively trading monthly</p>
                <p className="text-xs opacity-80 mt-1">Implication: 125M dormant accounts represent engagement opportunity</p>
              </div>
            </div>
          </div>
        </div>

        {/* Section 3: India Market Competitive Dynamics */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
            <Activity className="mr-3 text-pink-600" size={32} />
            India Market: Competitive Landscape & Business Models
          </h2>
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Market Share Distribution (Top 3 Players)</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={indiaMarketShare}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="broker" stroke="#6b7280" />
                  <YAxis stroke="#6b7280" />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#1f2937', border: 'none', borderRadius: '8px', color: '#fff' }}
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        const data = payload[0].payload;
                        return (
                          <div className="bg-gray-900 p-3 rounded-lg text-white">
                            <p className="font-bold mb-2">{data.broker}</p>
                            <p className="text-sm">Users: {data.users}M ({data.share}%)</p>
                            <p className="text-sm">Revenue: {data.revenue}</p>
                            <p className="text-sm">Model: {data.model}</p>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Bar dataKey="users" fill="#ec4899" radius={[8, 8, 0, 0]} name="Users (Millions)">
                    {indiaMarketShare.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
              <div className="mt-4 grid grid-cols-3 gap-2">
                {indiaMarketShare.map((broker, idx) => (
                  <div key={idx} className="p-3 bg-gray-50 rounded-lg border-l-4" style={{ borderColor: COLORS[idx] }}>
                    <p className="text-xs font-bold">{broker.broker}</p>
                    <p className="text-lg font-bold text-gray-900">{broker.share}%</p>
                    <p className="text-xs text-gray-600">{broker.model}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Revenue Model Comparison (2025)</h3>
              <div className="space-y-4">
                <div className="border-l-4 border-blue-500 bg-blue-50 p-4 rounded-r-lg">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <p className="font-bold text-gray-900">Groww</p>
                      <p className="text-sm text-gray-600">Zero Brokerage Model</p>
                    </div>
                    <p className="text-2xl font-bold text-blue-600">12.6M</p>
                  </div>
                  <div className="grid grid-cols-2 gap-2 mt-2">
                    <div className="bg-white p-2 rounded">
                      <p className="text-xs text-gray-600">Market Share</p>
                      <p className="text-sm font-bold">44.7%</p>
                    </div>
                    <div className="bg-white p-2 rounded">
                      <p className="text-xs text-gray-600">Est. Revenue</p>
                      <p className="text-sm font-bold">₹2,800Cr</p>
                    </div>
                  </div>
                  <p className="text-xs text-gray-600 mt-2">Revenue: AMC fees, payment gateway, lending interest</p>
                </div>
                <div className="border-l-4 border-purple-500 bg-purple-50 p-4 rounded-r-lg">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <p className="font-bold text-gray-900">Zerodha</p>
                      <p className="text-sm text-gray-600">Flat ₹20 Brokerage</p>
                    </div>
                    <p className="text-2xl font-bold text-purple-600">8.1M</p>
                  </div>
                  <div className="grid grid-cols-2 gap-2 mt-2">
                    <div className="bg-white p-2 rounded">
                      <p className="text-xs text-gray-600">Market Share</p>
                      <p className="text-sm font-bold">28.7%</p>
                    </div>
                    <div className="bg-white p-2 rounded">
                      <p className="text-xs text-gray-600">Revenue</p>
                      <p className="text-sm font-bold">₹7,000Cr</p>
                    </div>
                  </div>
                  <p className="text-xs text-gray-600 mt-2">Revenue: Flat brokerage, fund transfer charges, platform fees</p>
                </div>
                <div className="border-l-4 border-pink-500 bg-pink-50 p-4 rounded-r-lg">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <p className="font-bold text-gray-900">Angel One</p>
                      <p className="text-sm text-gray-600">Hybrid Model</p>
                    </div>
                    <p className="text-2xl font-bold text-pink-600">7.5M</p>
                  </div>
                  <div className="grid grid-cols-2 gap-2 mt-2">
                    <div className="bg-white p-2 rounded">
                      <p className="text-xs text-gray-600">Market Share</p>
                      <p className="text-sm font-bold">26.6%</p>
                    </div>
                    <div className="bg-white p-2 rounded">
                      <p className="text-xs text-gray-600">Est. Revenue</p>
                      <p className="text-sm font-bold">₹2,500Cr</p>
                    </div>
                  </div>
                  <p className="text-xs text-gray-600 mt-2">Revenue: Mix of flat fees, AMC, advisory services</p>
                </div>
              </div>
              <div className="mt-4 p-4 bg-gradient-to-r from-pink-100 to-purple-100 rounded-lg">
                <p className="text-sm text-gray-700"><strong>Business Model Insight:</strong> Zerodha generates 2.5x revenue of Groww with 64% of user base, highlighting profitability of flat-fee model over pure zero-brokerage approach.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Section 4: Fee Structure Revolution */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
            <DollarSign className="mr-3 text-orange-600" size={32} />
            Fee Structure Revolution: 94% Reduction in 10 Years
          </h2>
          <div className="grid grid-cols-3 gap-6">
            <div className="bg-white rounded-lg shadow-lg p-6 col-span-2">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Brokerage Fee Evolution (2014-2024)</h3>
              <ResponsiveContainer width="100%" height={350}>
                <ComposedChart data={feeEvolution}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="period" stroke="#6b7280" />
                  <YAxis yAxisId="left" stroke="#f59e0b" label={{ value: 'Average Fee (₹)', angle: -90, position: 'insideLeft' }} />
                  <YAxis yAxisId="right" orientation="right" stroke="#10b981" label={{ value: 'Penetration (%)', angle: 90, position: 'insideRight' }} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#1f2937', border: 'none', borderRadius: '8px', color: '#fff' }}
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        const data = payload[0].payload;
                        return (
                          <div className="bg-gray-900 p-3 rounded-lg text-white">
                            <p className="font-bold mb-2">{data.period}</p>
                            <p className="text-sm">Avg Fee: ₹{data.avgFee}</p>
                            <p className="text-sm">Model: {data.model}</p>
                            <p className="text-sm">Penetration: {data.penetration}%</p>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Legend />
                  <Bar yAxisId="left" dataKey="avgFee" fill="#f59e0b" radius={[8, 8, 0, 0]} name="Avg Fee (₹)" />
                  <Line yAxisId="right" type="monotone" dataKey="penetration" stroke="#10b981" strokeWidth={3} name="Market Penetration (%)" />
                </ComposedChart>
              </ResponsiveContainer>
              <div className="mt-4 grid grid-cols-4 gap-3">
                {feeEvolution.map((period, idx) => (
                  <div key={idx} className="p-3 bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg">
                    <p className="text-xs text-gray-600">{period.period}</p>
                    <p className="text-2xl font-bold text-orange-600">₹{period.avgFee}</p>
                    <p className="text-xs text-gray-700 mt-1">{period.model}</p>
                    <p className="text-xs font-semibold text-green-600">{period.penetration}% market</p>
                  </div>
                ))}
              </div>
            </div>
            <InsightCard
              title="Pricing Disruption Impact"
              color="orange"
              insights={[
                "94.3% fee reduction (₹350 to ₹20) democratized trading for mass market",
                "Zero brokerage models shifted revenue to platform fees, AMC, and lending",
                "Traditional brokers lost 75% market share between 2014-2024",
                "Customer acquisition cost dropped 85% due to viral digital adoption",
                "Average revenue per user declined 60%, compensated by 10x volume growth",
                "Flat-fee penetration at 85% signals near-complete market transformation"
              ]}
            />
          </div>
        </div>

        {/* Section 5: Demographics Deep Dive */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
            <Users className="mr-3 text-green-600" size={32} />
            Demographic Transformation: Youth-Driven Growth
          </h2>
          <div className="grid grid-cols-3 gap-6">
            <div className="bg-white rounded-lg shadow-lg p-6 col-span-2">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Investor Demographics by Age Segment</h3>
              <div className="space-y-4">
                {detailedDemographics.map((segment, idx) => (
                  <div key={idx} className="border-l-4 p-4 rounded-r-lg" style={{ borderColor: COLORS[idx], backgroundColor: `${COLORS[idx]}15` }}>
                    <div className="flex justify-between items-center mb-3">
                      <div>
                        <p className="font-bold text-gray-900 text-lg">{segment.segment} Years</p>
                        <p className="text-sm text-gray-600">Activity Level: {segment.activity}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-3xl font-bold" style={{ color: COLORS[idx] }}>{segment.percentage}%</p>
                        <p className="text-xs text-gray-600">of total base</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      <div className="bg-white p-2 rounded">
                        <p className="text-xs text-gray-600">Avg Investment</p>
                        <p className="text-sm font-bold">{segment.avgInvestment}</p>
                      </div>
                      <div className="bg-white p-2 rounded">
                        <p className="text-xs text-gray-600">Activity</p>
                        <p className="text-sm font-bold">{segment.activity}</p>
                      </div>
                      <div className="bg-white p-2 rounded">
                        <p className="text-xs text-gray-600">Preference</p>
                        <p className="text-sm font-bold text-xs">{segment.preference}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 p-4 bg-green-50 rounded-lg">
                <p className="text-sm text-gray-700"><strong>Critical Finding:</strong> 75% of accounts belong to investors under 30 years - a complete demographic shift from traditional 40+ investor base. This cohort drives 80% of trading volume despite lower average ticket sizes.</p>
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg p-6 text-white">
                <p className="text-sm opacity-90 mb-1">Dominant Cohort</p>
                <p className="text-5xl font-bold mb-2">75%</p>
                <p className="text-sm opacity-90">Under 30 Years</p>
                <div className="mt-4 pt-4 border-t border-white/30">
                  <p className="text-xs">This represents 151M accounts out of 202M total, fundamentally reshaping market dynamics</p>
                </div>
              </div>
              <div className="bg-white rounded-lg shadow-lg p-6">
                <h4 className="font-bold text-gray-900 mb-3">Generational Traits</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex items-start">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-1.5 mr-2"></div>
                    <p className="text-gray-700"><strong>Digital Native:</strong> Mobile-first, app-dependent behavior</p>
                  </div>
                  <div className="flex items-start">
                    <div className="w-2 h-2 bg-purple-500 rounded-full mt-1.5 mr-2"></div>
                    <p className="text-gray-700"><strong>Risk Appetite:</strong> Higher allocation to equities & crypto</p>
                  </div>
                  <div className="flex items-start">
                    <div className="w-2 h-2 bg-pink-500 rounded-full mt-1.5 mr-2"></div>
                    <p className="text-gray-700"><strong>Social Learning:</strong> Influenced by social media & peers</p>
                  </div>
                  <div className="flex items-start">
                    <div className="w-2 h-2 bg-orange-500 rounded-full mt-1.5 mr-2"></div>
                    <p className="text-gray-700"><strong>Instant Gratification:</strong> Prefer intraday & F&O trading</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Section 6: Technology Adoption Matrix */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
            <Zap className="mr-3 text-yellow-600" size={32} />
            Technology Adoption: AI, Mobile & Automation
          </h2>
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-white rounded-lg shadow-lg p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Tech Adoption in 2025 (%)</h3>
                <ResponsiveContainer width="100%" height={350}>
                    <RadarChart cx="50%" cy="50%" outerRadius="80%" data={[{ subject: 'AI/ML', A: 55, fullMark: 100 }, { subject: 'Mobile', A: 95, fullMark: 100 }, { subject: 'Automation', A: 80, fullMark: 100 }, { subject: 'Social', A: 70, fullMark: 100 }]} >
                        <PolarGrid />
                        <PolarAngleAxis dataKey="subject" />
                        <PolarRadiusAxis angle={30} domain={[0, 100]} />
                        <Radar name="Adoption" dataKey="A" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.6} />
                        <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: 'none', borderRadius: '8px', color: '#fff' }} />
                    </RadarChart>
                </ResponsiveContainer>
              <div className="grid grid-cols-2 gap-3 mt-4">
                <div className="p-3 bg-pink-50 rounded-lg">
                  <p className="text-xs text-gray-600">AI/ML</p>
                  <p className="text-2xl font-bold text-pink-600">55%</p>
                  <p className="text-xs text-gray-500">97% growth from 2023</p>
                </div>
                <div className="p-3 bg-blue-50 rounded-lg">
                  <p className="text-xs text-gray-600">Mobile Adoption</p>
                  <p className="text-2xl font-bold text-blue-600">95%</p>
                  <p className="text-xs text-gray-500">Primary trading interface</p>
                </div>
                <div className="p-3 bg-purple-50 rounded-lg">
                  <p className="text-xs text-gray-600">Automation</p>
                  <p className="text-2xl font-bold text-purple-600">80%</p>
                  <p className="text-xs text-gray-500">Algo trading & robo-advisory</p>
                </div>
                <div className="p-3 bg-orange-50 rounded-lg">
                  <p className="text-xs text-gray-600">Social Features</p>
                  <p className="text-2xl font-bold text-orange-600">70%</p>
                  <p className="text-xs text-gray-500">Copy trading & communities</p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Multi-Dimensional Tech Adoption</h3>
              <ResponsiveContainer width="100%" height={350}>
                <LineChart data={techAdoptionTimeline}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="year" stroke="#6b7280" />
                  <YAxis stroke="#6b7280" label={{ value: 'Adoption Rate (%)', angle: -90, position: 'insideLeft' }} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#1f2937', border: 'none', borderRadius: '8px', color: '#fff' }}
                  />
                  <Legend />
                  <Line type="monotone" dataKey="ai" stroke="#ec4899" strokeWidth={3} name="AI/ML" />
                  <Line type="monotone" dataKey="mobile" stroke="#3b82f6" strokeWidth={3} name="Mobile" />
                  <Line type="monotone" dataKey="automation" stroke="#8b5cf6" strokeWidth={3} name="Automation" />
                  <Line type="monotone" dataKey="social" stroke="#f59e0b" strokeWidth={3} name="Social Trading" />
                </LineChart>
              </ResponsiveContainer>
              <div className="mt-4 p-4 bg-yellow-50 rounded-lg">
                <p className="text-sm text-gray-700"><strong>Technology Impact:</strong> AI adoption jumping from 28% to 55% (97% growth) is driving personalized recommendations, risk assessment, and automated portfolio rebalancing at scale.</p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-4 gap-4 mt-6">
            <div className="bg-gradient-to-br from-pink-500 to-pink-600 rounded-lg p-6 text-white">
              <p className="text-sm opacity-90 mb-1">AI Applications</p>
              <p className="text-lg font-bold mb-2">Portfolio Analytics</p>
              <p className="text-xs opacity-80">Smart recommendations, risk profiling, sentiment analysis</p>
            </div>
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg p-6 text-white">
              <p className="text-sm opacity-90 mb-1">Mobile Priority</p>
              <p className="text-lg font-bold mb-2">App-First Design</p>
              <p className="text-xs opacity-80">85% trades executed via mobile, sub-second latency</p>
            </div>
            <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg p-6 text-white">
              <p className="text-sm opacity-90 mb-1">Automation</p>
              <p className="text-lg font-bold mb-2">Algo Trading</p>
              <p className="text-xs opacity-80">Strategy backtesting, auto-rebalancing, SIP automation</p>
            </div>
            <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg p-6 text-white">
              <p className="text-sm opacity-90 mb-1">Social Integration</p>
              <p className="text-lg font-bold mb-2">Community Features</p>
              <p className="text-xs opacity-80">Copy trading, leaderboards, social feeds & tips</p>
            </div>
          </div>
        </div>

        {/* Section 7: Regional Language Impact */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
            <Globe className="mr-3 text-indigo-600" size={32} />
            Regional Language: Breaking Barriers to Financial Inclusion
          </h2>
          <div className="grid grid-cols-3 gap-6">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Language-wise User Distribution</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={languageAdoption}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="language" stroke="#6b7280" />
                  <YAxis stroke="#6b7280" />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#1f2937', border: 'none', borderRadius: '8px', color: '#fff' }}
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        const data = payload[0].payload;
                        return (
                          <div className="bg-gray-900 p-3 rounded-lg text-white">
                            <p className="font-bold mb-2">{data.language}</p>
                            <p className="text-sm">User Share: {data.users}%</p>
                            <p className="text-sm">Growth Rate: {data.growth}%</p>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Bar dataKey="users" fill="#6366f1" radius={[8, 8, 0, 0]} name="User Share (%)">
                    {languageAdoption.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index + 3]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Growth Rate by Language</h3>
              <div className="space-y-4">
                {languageAdoption.map((lang, idx) => (
                  <div key={idx} className="border-l-4 p-4 rounded-r-lg" style={{ borderColor: COLORS[idx + 3], backgroundColor: `${COLORS[idx + 3]}15` }}>
                    <div className="flex justify-between items-center mb-2">
                      <p className="font-bold text-gray-900">{lang.language}</p>
                      <p className="text-2xl font-bold" style={{ color: COLORS[idx + 3] }}>{lang.growth}%</p>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="h-2 rounded-full" style={{ width: `${lang.growth > 100 ? 100 : lang.growth}%`, backgroundColor: COLORS[idx + 3] }}></div>
                    </div>
                    <p className="text-xs text-gray-600 mt-2">{lang.users}% of user base</p>
                  </div>
                ))}
              </div>
            </div>
            <InsightCard
              title="Language Strategy Impact"
              color="indigo"
              insights={[
                "Regional language users growing 8x faster than English (120% vs 15%)",
                "Hindi represents 30% user base with 85% growth - massive tier-2/3 city adoption",
                "55% users prefer non-English interfaces, signaling democratization success",
                "Language support correlates with 3.5x higher customer retention",
                "Brokers offering 10+ languages capturing 65% of new user growth",
                "Vernacular content consumption 4x higher than English in education modules"
              ]}
            />
          </div>
        </div>

        {/* Section 8: Growth Drivers Framework */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
            <Target className="mr-3 text-red-600" size={32} />
            Growth Drivers: Multi-Factor Analysis Framework
          </h2>
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Impact Assessment of Growth Factors</h3>
              <div className="space-y-3">
                {growthDrivers.map((driver, idx) => (
                  <div key={idx} className="border-l-4 p-4 rounded-r-lg" style={{ borderColor: COLORS[idx], backgroundColor: `${COLORS[idx]}10` }}>
                    <div className="flex justify-between items-center mb-2">
                      <p className="font-bold text-gray-900">{driver.factor}</p>
                      <div className="flex items-center">
                        <p className="text-2xl font-bold mr-2" style={{ color: COLORS[idx] }}>{driver.impact}</p>
                        <p className="text-xs text-gray-600">/ 100</p>
                      </div>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
                      <div className="h-3 rounded-full" style={{ width: `${driver.impact}%`, backgroundColor: COLORS[idx] }}></div>
                    </div>
                    <p className="text-xs text-gray-700">{driver.description}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg p-6 text-white">
                <h4 className="text-lg font-bold mb-4">Top 3 Growth Catalysts</h4>
                <div className="space-y-3">
                  <div className="bg-white/20 backdrop-blur rounded-lg p-3">
                    <p className="text-sm opacity-90">1. Digital Literacy</p>
                    <p className="text-2xl font-bold">95/100 Impact</p>
                    <p className="text-xs opacity-80">Smartphone + Internet = Market Access</p>
                  </div>
                  <div className="bg-white/20 backdrop-blur rounded-lg p-3">
                    <p className="text-sm opacity-90">2. Low Entry Barriers</p>
                    <p className="text-2xl font-bold">90/100 Impact</p>
                    <p className="text-xs opacity-80">Zero fees + Fractional shares</p>
                  </div>
                  <div className="bg-white/20 backdrop-blur rounded-lg p-3">
                    <p className="text-sm opacity-90">3. Financial Inclusion</p>
                    <p className="text-2xl font-bold">85/100 Impact</p>
                    <p className="text-xs opacity-80">Digital KYC + Policy support</p>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-lg shadow-lg p-6">
                <h4 className="font-bold text-gray-900 mb-3">Emerging Trends</h4>
                <div className="space-y-3 text-sm">
                  <div className="flex items-start p-3 bg-blue-50 rounded-lg">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-1.5 mr-3 flex-shrink-0"></div>
                    <div>
                      <p className="font-semibold text-gray-900">Fractional Investing</p>
                      <p className="text-gray-600">Enables participation with as low as ₹10, democratizing blue-chip access</p>
                    </div>
                  </div>
                  <div className="flex items-start p-3 bg-purple-50 rounded-lg">
                    <div className="w-2 h-2 bg-purple-500 rounded-full mt-1.5 mr-3 flex-shrink-0"></div>
                    <div>
                      <p className="font-semibold text-gray-900">Social Trading</p>
                      <p className="text-gray-600">Copy successful traders, community learning, gamification elements</p>
                    </div>
                  </div>
                  <div className="flex items-start p-3 bg-pink-50 rounded-lg">
                    <div className="w-2 h-2 bg-pink-500 rounded-full mt-1.5 mr-3 flex-shrink-0"></div>
                    <div>
                      <p className="font-semibold text-gray-900">Embedded Finance</p>
                      <p className="text-gray-600">Investing integrated into payment apps, lending platforms, wallets</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Section 9: Revenue Stream Analysis */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
            <DollarSign className="mr-3 text-emerald-600" size={32} />
            Revenue Diversification: Beyond Brokerage
          </h2>
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Revenue Stream Distribution</h3>
              <div className="space-y-3">
                {revenueStreams.map((stream, idx) => (
                  <div key={idx} className="border-l-4 p-4 rounded-r-lg" style={{ borderColor: COLORS[idx], backgroundColor: `${COLORS[idx]}15` }}>
                    <div className="flex justify-between items-center mb-2">
                      <div>
                        <p className="font-bold text-gray-900">{stream.source}</p>
                        <p className={`text-xs font-semibold ${stream.trend === 'Growing' ? 'text-green-600' : stream.trend === 'Declining' ? 'text-red-600' : 'text-gray-600'}`}>
                          {stream.trend === 'Growing' && '↗'} {stream.trend === 'Declining' && '↘'} {stream.trend === 'Stable' && '→'} {stream.trend}
                        </p>
                      </div>
                      <p className="text-3xl font-bold" style={{ color: COLORS[idx] }}>{stream.percentage}%</p>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div className="h-3 rounded-full transition-all duration-500" style={{ width: `${stream.percentage}%`, backgroundColor: COLORS[idx] }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-white rounded-lg shadow-lg p-6">
                <h4 className="font-bold text-gray-900 mb-4">Revenue Model Evolution</h4>
                <div className="space-y-4">
                  <div className="p-4 bg-red-50 border-l-4 border-red-500 rounded-r-lg">
                    <p className="text-sm font-semibold text-red-900 mb-2">Declining: Traditional Brokerage (35%)</p>
                    <p className="text-xs text-gray-700">Fee compression from ₹350 to ₹20 forcing diversification. Volume growth offsetting per-trade margin decline.</p>
                  </div>
                  <div className="p-4 bg-blue-50 border-l-4 border-blue-500 rounded-r-lg">
                    <p className="text-sm font-semibold text-blue-900 mb-2">Stable: Interest Income (30%)</p>
                    <p className="text-xs text-gray-700">Margin trading book, client fund deposits generating consistent interest revenue.</p>
                  </div>
                  <div className="p-4 bg-green-50 border-l-4 border-green-500 rounded-r-lg">
                    <p className="text-sm font-semibold text-green-900 mb-2">Growing: Asset Management (20%)</p>
                    <p className="text-xs text-gray-700">AMC fees from mutual funds, advisory services showing 40% CAGR.</p>
                  </div>
                  <div className="p-4 bg-purple-50 border-l-4 border-purple-500 rounded-r-lg">
                    <p className="text-sm font-semibold text-purple-900 mb-2">Growing: Platform Fees (10%)</p>
                    <p className="text-xs text-gray-700">Subscription fees for premium tools, API access, and other value-added services.</p>
                  </div>
                   <div className="p-4 bg-yellow-50 border-l-4 border-yellow-500 rounded-r-lg">
                    <p className="text-sm font-semibold text-yellow-900 mb-2">Emerging: Data/Analytics (5%)</p>
                    <p className="text-xs text-gray-700">Anonymized data sales and market insights for institutional clients.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default BrokerageIndustryDashboard;
