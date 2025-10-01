// This file was implemented to define constants used throughout the application.
import { User, Role, DataSet, QueryLogEntry, Subsection } from './types.ts';
import { INFLATION_DATA, GDP_DATA, INDUSTRY_OUTLOOK_DATA, FUTURE_REPORTS_DATA, ECCENTRIC_DATA } from './services/dataService.ts';

export const USERS: User[] = [
    { id: 1, email: 'admin@apriori.com', role: Role.Admin, status: 'active' },
    { id: 2, email: 'staff@apriori.com', role: Role.Staff, status: 'active' },
    { id: 3, email: 'disabled.staff@apriori.com', role: Role.Staff, status: 'disabled' },
];

export const DATA_SETS: DataSet[] = [
    { name: 'Annual Consumer Price Inflation (Percentage)', records: INFLATION_DATA },
    { name: 'GDP in Constant 2015 USD', records: GDP_DATA },
    { name: 'Industry Outlook: Smartphones', records: INDUSTRY_OUTLOOK_DATA },
    { name: 'Future-Of Reports (Qualitative)', records: [FUTURE_REPORTS_DATA] },
    { name: 'Eccentric Data: Sales vs. Weather', records: ECCENTRIC_DATA },
];

export const QUERY_LOGS: QueryLogEntry[] = [
    {
        id: 'log1',
        userId: 2,
        query: 'Which country had the highest inflation in 2022?',
        response: 'Based on the provided data, Angola had the highest inflation in 2022.',
        isUnanswered: false,
        timestamp: new Date('2023-10-26T10:00:00Z').toISOString(),
    },
    {
        id: 'log2',
        userId: 2,
        query: 'Compare the GDP growth of China and the United States from 2018 to 2022.',
        response: 'China\'s GDP grew from $13.5T to $16.3T, while the US GDP grew from $19.5T to $20.9T in the same period.',
        isUnanswered: false,
        timestamp: new Date('2023-10-26T10:05:00Z').toISOString(),
    },
    {
        id: 'log3',
        userId: 2,
        query: 'What is the correlation between GDP and inflation for Brazil?',
        isUnanswered: true,
        timestamp: new Date('2023-10-26T11:20:00Z').toISOString(),
    },
];

export const SAMPLE_PROMPTS: string[] = [
    "What was the GDP of the United States in 2022?",
    "Show the inflation trend for Germany over the last 5 years.",
    "Compare the GDP of China and Japan in 2021.",
    "Which country experienced the highest inflation in this dataset and in what year?"
];

export const COUNTRY_DATA_STRUCTURE: Subsection[] = [
    { name: 'Production-level', subSubsections: [
        { name: 'Aggregate Output', indicators: [ { name: 'Nominal GDP' }, { name: 'Real GDP' }, { name: 'GDP Growth rate' }, { name: 'GNP = GNI (Current Local Currency Unit)' }, { name: 'GDP per capita' } ] },
        { name: 'Productivity/Efficiency', indicators: [ { name: 'GVA' } ] },
        { name: 'Sectoral Composition', indicators: [ { name: 'GVA Breakdown - Agri' }, { name: 'GVA Breakdown - Industry' }, { name: 'GVA Breakdown - Services' } ] }
    ] },
    { name: 'Labor market', subSubsections: [
        { name: 'Core Employment Metrics', indicators: [ { name: 'Unemployment Rate' }, { name: 'Labor Force Participation Rate (LFPR)' }, { name: 'Employment-to-Population Ratio' } ] },
        { name: 'Demographic Groups', indicators: [ { name: 'Female (15-24) LFPR' } ] },
        { name: 'Employment Quality', indicators: [ { name: 'Vulnerable Employment' }, { name: 'Informal employment (% of total non agricultural employment)' } ] }
    ] },
    { name: 'External Sector', subSubsections: [
        { name: 'Balance of Payments (BoP)', indicators: [ { name: 'Current Account Balance' }, { name: 'Current Account Balance as % of GDP' }, { name: 'Trade Balance (Exports - Imports) / External Balance of Goods & Services' }, { name: 'Remittance Inflow/ Personal Remittance Recieved as % of GDP' }, { name: 'Capital Account Balance' }, { name: 'Financial Account Flows' } ] },
        { name: 'International Investment', indicators: [ { name: 'Foreign Direct Investment (FDI) inflows as % of GDP' }, { name: 'Foreign Direct Investment (FDI) outflows as % of GDP' }, { name: 'Foreign Portfolio Investment (FPI/FII)' } ] },
        { name: 'External Stability', indicators: [ { name: 'External Debt' }, { name: 'External Debt as % of GNI' }, { name: 'Total Reserves (includes Gold, Current US $)' }, { name: 'Level of external debt component (constant LCU)' } ] }
    ] },
    { name: 'Monetary Side', subSubsections: [
        { name: 'Currency and Forex', indicators: [ { name: 'Nominal Exchange Rate' }, { name: 'Real Effective Exchange Rate' } ] },
        { name: 'Interest Rates', indicators: [ { name: 'Interest Rate Spread (lending rate minus deposit rate, %)' }, { name: 'Central Bank Repo Rate' }, { name: 'Lending Rate' }, { name: 'Deposit Rate' } ] },
        { name: 'Credit and Liquidity', indicators: [ { name: 'Bond Yields (sovereign yiEM curve)' }, { name: 'Domestic Credit provided by financial sector (% of GDP)' }, { name: 'Money Supply Growth' } ] }
    ] },
    { name: 'Fiscal Side', subSubsections: [
        { name: 'Revenue and Expenditure', indicators: [ { name: 'Government Expenditure (% of GDP)' }, { name: 'Government Revenue (% of GDP)' }, { name: 'Tax Revenue (% of GDP)' }, { name: 'Non Tax Revenue' } ] },
        { name: 'Fiscal Balance and Debt', indicators: [ { name: 'Subsidy & other transfers as % of GDP' }, { name: 'Cash Deficit / Surplus (% of GDP)' }, { name: 'Revenue Deficit' }, { name: 'Primary Deficit' }, { name: 'Government debt as % of GDP' } ] },
        { name: 'Sovereign Risk', indicators: [ { name: 'Sovereign Credit Ratings' } ] }
    ] },
    { name: 'Prices and Inflation', subSubsections: [
        { name: 'Consumer Inflation', indicators: [ { name: 'Consumer Price Index (2010 =100)' }, { name: 'Consumer Prices Inflation (annual %)' } ] },
        { name: 'Producer and Wholesale Inflation', indicators: [ { name: 'WPI' }, { name: 'PPI' } ] },
        { name: 'Asset and Commodity Prices', indicators: [ { name: 'House Price To Income Ratio' }, { name: 'Commodity prices index (oil, gas, coal, metal, agriculture)' }, { name: 'Export/Import price indices' } ] }
    ] },
    { name: 'Investment and Savings', subSubsections: [
        { name: 'Capital Formation', indicators: [ { name: 'Gross Capital Formation (% of GDP)' }, { name: 'Gross Fixed Capital Formation (GFCF) (% of GDP)' }, { name: 'Public Investment (% of GDP)' } ] },
        { name: 'Savings', indicators: [ { name: 'Gross Domestic Savings (% of GDP)' }, { name: 'Personal Savings' }, { name: 'Gross Savings Rate (data for India | Alternate source to above)' } ] }
    ] },
    { name: 'Physical Infrastructure', subSubsections: [
        { name: 'Basic Amenities Access', indicators: [ { name: 'Electricity access rate (% of population)' }, { name: 'Water supply and sanitation access rate (% of population)' } ] },
        { name: 'Trade and Logistics Performance', indicators: [ { name: 'Logistics performance index (World Bank)' }, { name: 'Density of Rail network' }, { name: 'Density of Road Network' } ] },
        { name: 'Digital & Connectivity', indicators: [ { name: 'Industrial parks/SEZs' }, { name: 'Internet penetration rate (% of population using Internet)' }, { name: 'Smartphone Penetration rate' }, { name: 'Mobile Cellular Subscription Rate (per 100 people)' }, { name: 'Fixed Broadband Subscription Rate' } ] }
    ] },
    { name: 'Social/Development Indicators', subSubsections: [
        { name: 'Income Inequality', indicators: [ { name: 'GDP Per Capita (Constant LCU)' }, { name: 'GDP Per Capita (PPP, Current International $)' }, { name: 'Household Disposable Income' }, { name: 'Income Inequality (Gini Coefficient)' }, { name: 'Poverty Headcount Ratio (as per National poverty lines)' } ] },
        { name: 'Health & Demographic Indicators', indicators: [ { name: 'Life Expectancy at Birth' }, { name: 'Infant Mortality Rate (per 1,000 live births)' }, { name: 'Maternal Mortality Ratio (National Estimate)' }, { name: 'Prevalence of Undernourishment (% of population)' } ] },
        { name: 'Education & Development', indicators: [ { name: 'Human Development Index (HDI)' }, { name: 'Literacy rate (% of people ages 15 & above)' }, { name: 'School (Secondary education) Enrollment Ratio (%net)' } ] }
    ] },
    { name: 'Ecological/Climate', subSubsections: [
        { name: 'Climate Risk and Resilience', indicators: [ { name: 'Climate risk index' }, { name: 'Climate Change Performance Index' }, { name: 'Natural disaster frequency' }, { name: 'Precipitation/rainfall anomalies' } ] },
        { name: 'Pollution & Resources', indicators: [ { name: 'CO2 Emissions (per capita, total)' }, { name: 'Air Quality Index (AQI) - Major Indian Cities' }, { name: 'Freshwater Withdrawal (% of available resources)' } ] },
        { name: 'Policy', indicators: [ { name: 'Renewable Energy Consumption (% of total consumption)' }, { name: 'Environmental Policy Stringency Index' }, { name: 'Carbon pricing/carbon tax' }, { name: 'Circular Economy Score / Material Footprint' }, { name: 'ESG policy adoption at national level' } ] }
    ] },
    { name: 'Global Context', subSubsections: [
        { name: 'World Economic Environment', indicators: [ { name: 'World GDP Growth' }, { name: 'World Trade Volume Growth' }, { name: 'Global FDI Inflows' }, { name: 'Global Interest Rate Trends (Fed, ECB, BoJ, etc.)' }, { name: 'Commodity & Energy Price Indices (World Bank/IMF data)' } ] },
        { name: 'Benchmarking & Competitiveness', indicators: [ { name: 'Ease of Doing Business Rank (World bank - historical)' }, { name: 'Global Competitiveness Index (WEF)' }, { name: 'Global Innovation Index (WIPO)' } ] }
    ] },
    { name: 'Sentiment & Forward-Looking Indicators', subSubsections: [
        { name: 'Confidence Surveys', indicators: [ { name: 'Consumer Confidence Index' }, { name: 'Business Confidence Index' } ] },
        { name: 'Lead Indicators & Activity', indicators: [ { name: 'Purchasing Managers\' Index (PMI) - Manufacturing' }, { name: 'Purchasing Managers\' Index (PMI) - Services' }, { name: 'Index of Industrial Production (IIP) Growth' }, { name: 'Economic Surprise Index' } ] }
    ] }
];

export const CONSUMER_DATA_STRUCTURE: Subsection[] = [
    { name: 'Population structure and Dynamics', subSubsections: [
        { name: 'Size and Growth', indicators: [ { name: 'Total Population' }, { name: 'Population Growth Rate (Annual %)' }, { name: 'Birth and Death Rate' }, { name: 'Net Migration Rate' }, { name: 'Population Density (People per sq. km of land area)' } ] },
        { name: 'Age and Gender Composition', indicators: [ { name: 'Population by Age Group (0-14, 15-24, 25-54, 55-64, 65+ years) (% of total)' }, { name: 'Youth Population' }, { name: 'Working Age Population' }, { name: 'Elderly Population' }, { name: 'Median Age of Population' }, { name: 'Age of First Marriage' }, { name: 'Sex Ratio (Total population: Male per 100 Female)' }, { name: 'Sex Ratio at Birth' } ] },
        { name: 'Household Composition', indicators: [ { name: 'Average Household Size' }, { name: 'Distribution of Households by Type (Single-Person, Nuclear, Extended)' }, { name: 'Marital Status Distribution (% Never Married, Married, Divorced, Widowed)' } ] }
    ] },
    { name: 'Socioeconomic Profile', subSubsections: [
        { name: 'Income and Purchasing Power', indicators: [ { name: 'Median Household Income' }, { name: 'Mean Household Income' }, { name: 'Income Distribution (Gini Coefficient)' }, { name: 'Personal Disposable Income (India)' }, { name: 'Household Disposable Income (Global)' }, { name: 'Prevalence of Population below National Poverty Line' } ] },
        { name: 'Education and Employment', indicators: [ { name: 'Adult Literacy Rate (% of population aged 15+)' }, { name: 'Primary Education Completion Rate (% of relevant age group)' }, { name: 'Educational Attainment (% of population with Secondary, Tertiary education)' }, { name: 'Unemployment Rate (Total)' }, { name: 'Unemployment Rate (by gender)' }, { name: 'Labor Force Participation Rate (Total)' }, { name: 'Labor Force Participation Rate (Female)' }, { name: 'Employment by Sector (% of total employment in Agriculture, Industry, Services)' } ] },
        { name: 'Social Classification', indicators: [ { name: 'Share of population of Consumption by income level' }, { name: 'New Consumer Classification System (NCCS) Distribution (A1 to E3)' }, { name: 'Groups by Caste (Pg 17 ->)' } ] }
    ] },
    { name: 'Geographic Distribution', subSubsections: [
        { name: 'Urbanisation', indicators: [ { name: 'Urban Population (% of total population)' }, { name: 'Urban Population Growth Rate (Annual %)' }, { name: 'Rural Population (% of total population)' } ] },
        { name: 'Regional Clusters', indicators: [ { name: 'Population of Top Metropolitan Areas/Cities' }, { name: 'Population Distribution by State/Region' } ] },
        { name: 'Spending Patterns', indicators: [ { name: 'Household Final Consumption Expenditure (HFCE) (% of GDP annual growth)' }, { name: 'Average Monthly Household Expenditure (MPCE)' }, { name: 'Mean Annual Household Expenditure by Category (Food, Housing, Transport, etc)' }, { name: 'Share of Wallet (% of total spend on Essentials vs. Discretionary)' }, { name: 'Monthly Per Capita Consumption Expenditure (MPCE) by Income Quintile' } ] }
    ] },
    { name: 'Assets, Savings, and Investments', subSubsections: [
        { name: 'Asset Ownership', indicators: [ { name: 'Rural vs. Urban Expenditure Differential by Category' }, { name: 'Home Ownership Rate (% of households)' }, { name: 'Motor Vehicle Ownership Rate (per 1000 people)' }, { name: 'Smartphone Ownership (% of adults)' }, { name: 'Durable Goods Ownership (% of households with TV, Refrigerator, AC, Washing Machine)' } ] },
        { name: 'Savings & Credit', indicators: [ { name: 'Gross Household Savings Rate (% of GDP)' }, { name: 'Bank Account Penetration (% of population aged 15+)' }, { name: 'Financial Inclusion Index (RBI)' }, { name: 'Indian Households Debt-to-GDP ratio' } ] }
    ] },
    { name: 'Digital and Technology Adoption', subSubsections: [
        { name: 'Access & Connectivity', indicators: [ { name: 'Internet Penetration Rate (% of total population)' }, { name: 'State-wise Internet Penetration data (Internet Subscribers per 100 Population)' }, { name: 'Mobile Cellular Subscriptions (per 100 people)' }, { name: 'Active Mobile Broadband Subscriptions (per 100 people)' }, { name: 'Fixed Broadband Subscriptions (per 100 people)' }, { name: 'E-commerce Penetration (% of internet users who purchased online in past year)' }, { name: 'Digital Payment Adoption (% of adults who used a digital payment in past year)' }, { name: 'UPI Transaction Volume (Number and Value)' } ] }
    ] },
    { name: 'Media Consumption Habits', subSubsections: [
        { name: 'Traditional Media', indicators: [ { name: 'Television Viewership (Average daily viewing minutes, TRP of top channels)' } ] }
    ] },
    { name: 'Lifestyle, Values, and health', subSubsections: [
        { name: 'Lifestyle & Diet', indicators: [ { name: 'Alcohol Consumption (Litres of pure alcohol per capita per year)' }, { name: 'Tobacco Use Prevalence (% of adults)' }, { name: 'Dietary Pattern (% Vegetarian, % Non-Vegetarian)' } ] },
        { name: 'Health & Wellness', indicators: [ { name: '% of Freelance workers' }, { name: 'Life Expectancy at Birth' }, { name: 'Fertility Rate' }, { name: 'Prevalence of Obesity (% of adults)' }, { name: 'Prevalence of Diabetes (% of adults)' }, { name: 'Public vs Private Healthcare usage' } ] },
        { name: 'Values & Attitudes', indicators: [ { name: 'Environmental Concern (% who agree climate change is a serious threat)' } ] }
    ] },
    { name: 'Preference Indicators', subSubsections: [
        { name: 'Mental Well-Being', indicators: [ { name: 'Consumer Confidence Index (Score)' }, { name: 'Stress/Anxiety Prevalence (%)' }, { name: 'Indulgence vs Restraint' }, { name: 'Individual vs Collective' }, { name: 'Level of Conservatism' }, { name: 'Long-Term Orientation' }, { name: 'Degree of Self Expression' }, { name: 'Religiosity' }, { name: 'Trust in Institutions' }, { name: 'Global Innovation Index' }, { name: 'Family Satisfaction' } ] }
    ] },
];

export const COMPANY_DATA_STRUCTURE: Subsection[] = [
    { name: 'Business and Financial Strength', subSubsections: [
        { name: 'Revenue and Profitability', indicators: [ { name: 'Total Revenue' }, { name: 'Revenue Growth Rate (yoy)' }, { name: 'Net Income/PAT' }, { name: 'Gross Profit Margin' }, { name: 'Operating Profit Margin' }, { name: 'Net Profit Margin' }, { name: 'EBITDA/EBITDA Margin' }, { name: 'Return on Equity (ROE)' }, { name: 'Return on Assets' }, { name: 'Return on Capital Employed' } ] },
        { name: 'Financial Stability and Liquidity', indicators: [ { name: 'Debt to Equity Ratio' }, { name: 'Free Cash Flow' }, { name: 'Operating Cash Flow' }, { name: 'Current Ratio/Quick Ratio' } ] },
        { name: 'Investment and Valuation', indicators: [ { name: 'Market Capitalization' }, { name: 'P/E Ratio' }, { name: 'Earnings per Share (EPS)' }, { name: 'Dividend Yield' }, { name: 'P/S ratio (Price to Sales)' }, { name: 'R&D Expenditure (% of revenue)' }, { name: 'Dividend Payout Ratio' } ] }
    ] },
    { name: 'Market Presence/Marketing muscle', subSubsections: [
        { name: 'Market Metrics', indicators: [ { name: 'Industry Size' }, { name: 'Company\'s Estimated Market Share (%)' }, { name: 'Market Ranking (if any)' } ] },
        { name: 'Growth Metrics', indicators: [ { name: 'Sales Growth vs. Industry Growth' }, { name: 'Volume Growth' } ] },
        { name: 'Marketing Muscle', indicators: [ { name: 'Marketing & Advertising Spend (absolute and as % of sales)' }, { name: 'Cost per Acquisition (CPA) / Customer Acquisition Cost (CAC)' }, { name: 'Customer Lifetime Value (LTV)' }, { name: 'Digital Marketing Metrics (e.g., Click-Through Rate, Conversion Rate, Engagement Rate by platform)' } ] }
    ] },
    { name: 'Innovations', subSubsections: [
        { name: 'Innovation Metrics', indicators: [ { name: 'Number of Products/SKUs' }, { name: 'Product Line Depth and Breadth' }, { name: 'Sales by Product Line (Portfolio Analysis - BCG Matrix, etc.)' }, { name: 'New Product Vitality Index (% of sales from products launched in last X years)' }, { name: 'Product Quality & Reliability Ratings (e.g., J.D. Power awards, review scores)' }, { name: 'R&D Spending (absolute and as % of revenue)' }, { name: 'Number of Patents Filed/Granted (and citations)' }, { name: 'Number of New Product Launches per year' } ] }
    ] },
    { name: 'Strategic Insights/Strengths', subSubsections: [
        { name: 'Customer Base & Loyalty', indicators: [ { name: 'Total Customer Count' }, { name: 'Customer Retention Rate / Churn Rate' }, { name: 'Average Order Value (AOV)' }, { name: 'Purchase Frequency' } ] },
        { name: 'Channel Strategy', indicators: [ { name: '% of Sales by Channel (Direct, Indirect, Online, Retail, Wholesale)' }, { name: 'E-commerce Penetration (% of total sales)' }, { name: 'Geographic Coverage (e.g., countries, cities served)' } ] },
        { name: 'Leadership and Strategy', indicators: [ { name: 'CEO Approval Ratings (internal/external)' }, { name: 'ESG Scores (from MSCI, Sustainalytics, etc.)' } ] },
        { name: 'Industry Dynamics', indicators: [ { name: 'Industry Concentration (Herfindahl-Hirschman Index - HHI)' }, { name: 'Porter\'s Five Forces Analysis Data' } ] }
    ] }
];

export const CATEGORY_DATA_STRUCTURE: Subsection[] = [
  { name: 'Category Health & Size', subSubsections: [
    { name: 'Market Fundamentals', indicators: [ { name: 'Total Market Size' }, { name: 'Total Market Volume (Units Sold)' }, { name: 'Average Selling Price (ASP)' }, { name: 'Market Value Growth Rate (YoY)' }, { name: 'Market Volume Growth Rate (YoY)' }, { name: 'Average Category Gross Margin' }, { name: 'Average Category Operating Margin' }, { name: 'Capital Intensity Ratio (CapEx / Revenue)' } ] },
    { name: 'Growth Drivers & Lifecycle', indicators: [ { name: 'Sector Wise P/E ratio' }, { name: 'GDP Growth Correlation' }, { name: 'Demographic Tailwinds (e.g., Target Population Growth)' }, { name: 'Regulatory Incentives/Penalties' }, { name: 'Technological Adoption Rate' }, { name: 'Market S-Curve Adoption Stage (Introduction, Growth, Maturity, Decline)' }, { name: 'New-to-Category Buyer Rate (%)' }, { name: 'Replacement Rate / Upgrade Cycle Length' } ] }
  ]},
  { name: 'Competitive Landscape', subSubsections: [
    { name: 'Market Structure', indicators: [ { name: 'Herfindahl-Hirschman Index (HHI)' }, { name: 'CR4 / CR8 (Market Share of Top 4/8 Players)' }, { name: 'Number of Active Competitors' }, { name: 'Incumbent vs. Disruptor Market Share' }, { name: 'Private vs. Public Company Breakdown' }, { name: 'Global vs. Regional vs. Local Player Share' } ] },
    { name: 'Competitive Dynamics', indicators: [ { name: 'Price War Frequency/Intensity' }, { name: 'Rate of New Product Launches' }, { name: 'Marketing & Sales Spend as % of Revenue (Category Avg.)' }, { name: 'R&D Investment Required' }, { name: 'Regulatory & Compliance Hurdles' }, { name: 'Brand Loyalty / Switching Costs' } ] },
    { name: 'Demand Elasticity', indicators: [ { name: 'Age, Income, Gender, Geography of Primary Segments' }, { name: 'Lifestyle Alignment, Values, Motivations' }, { name: 'Purchase Frequency & Occasion' }, { name: 'Top Funnel Channels (Awareness)' }, { name: 'Key Consideration Factors (Features, Brand, Price)' }, { name: 'Primary Purchase Channels (Online DTC, Marketplaces, Retail)' }, { name: 'Price Elasticity of Demand' }, { name: 'Cross-Elasticity with Substitute Categories' }, { name: 'Brand Loyalty Rate (%)' }, { name: 'Customer Churn Rate (%)' } ] }
  ]},
  { name: 'Product & Innovation', subSubsections: [
    { name: 'Product Analysis', indicators: [ { name: 'Net Promoter Score (NPS) - Category Average' }, { name: ' % of Products with "Table Stakes" Features' }, { name: 'Key Differentiating Features & Their Prevalence' }, { name: 'Performance & Reliability Benchmarks (e.g., Failure Rates)' }, { name: 'Number of SKUs / Product Variants in the Category' } ] },
    { name: 'Innovation Velocity', indicators: [ { name: 'R&D Spend as % of Revenue (Category Avg.)' }, { name: 'Patents Filed (Annual, by Area - e.g., "Tech", Sustainability)' }, { name: 'Rate of Meaningful Innovation (e.g., "10x" improvements)' } ] }
  ]},
  { name: 'Supply Chain & Cost Struct', subSubsections: [
    { name: 'Production & Sourcing', indicators: [ { name: 'Dominant Production Model (e.g., Outsourced vs. Vertical)' }, { name: 'Primary Geographies of Manufacturing' }, { name: 'Cost Breakdown of Key Raw Materials/Components' }, { name: 'Supplier Concentration (e.g., HHI for Key Components)' } ] },
    { name: 'Logistics & Distribution', indicators: [ { name: 'Revenue Split: Direct-to-Consumer (DTC) vs. Wholesale vs. E-commerce Marketplace' }, { name: 'Typical Wholesale/Retail Markups' }, { name: 'Average Cost-to-Serve (as % of Revenue)' } ] }
  ]},
  { name: 'Go-to-Market (GTM) & Marketing', subSubsections: [
    { name: 'Marketing Strategies', indicators: [ { name: 'Marketing Spend Breakdown: Digital vs. Traditional' }, { name: 'Digital Spend Breakdown: Performance vs. Brand' }, { name: 'Dominant Value Propositions (e.g., "Convenience", "Premium", "Eco-Friendly")' } ] },
    { name: 'Commercial Effectiveness', indicators: [ { name: 'Average Customer Acquisition Cost (CAC)' }, { name: 'Sales Cycle Length (for considered purchases)' }, { name: 'Discount Depth & Frequency' } ] }
  ]},
  { name: 'External & Regulatory Envi', subSubsections: [
    { name: 'Regulatory Framework', indicators: [ { name: 'Key Regulations Impacting the Category' }, { name: 'Cost of Compliance' }, { name: 'Carbon Footprint Benchmarks' }, { name: 'ESG Reporting Standards & Adoption' } ] },
    { name: 'Macro Risks', indicators: [ { name: 'Cyclicality (Discretionary vs. Staples)' }, { name: 'Supply Chain Dependency Risk (Single Region/Country)' } ] }
  ]},
  { name: 'Forward-Looking Indicators', subSubsections: [
    { name: 'Growth Levers', indicators: [ { name: 'Total Addressable Market (TAM) Growth Projections' }, { name: 'Unmet Needs / White Space Analysis' } ] },
    { name: 'Threats & Disruption', indicators: [ { name: 'Threat Level from Alternative Solutions' }, { name: 'Emerging Technologies That Could Disrupt/Enhance the Category' } ] },
    { name: 'Investment & Sentiment', indicators: [ { name: 'VC Funding into Category Startups' }, { name: 'Analyst & Investor Sentiment (Bullish/Bearish)' } ] },
    { name: 'Pricing Indices', indicators: [ { name: 'Wholesale Price Index' }, { name: 'Wholesale Price Index (Core Industries)' }, { name: 'Growth WPI (Core Industries)' } ] }
  ]}
];
