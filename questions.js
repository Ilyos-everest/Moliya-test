const questions = [
  {
    question: 'Interest rate is ___________',
    options: ['the minimum wage level', 'the percentage of money charged for borrowing', 'the total amount of money saved', 'the number of bank branches'],
    answer: 1,
  },
  {
    question: 'Savings accounts help people ___________',
    options: ['avoid paying taxes', 'borrow money easily', 'save and grow their money over time', 'spend money faster'],
    answer: 2,
  },
  {
    question: 'Which is NOT a banking service?',
    options: ['Currency exchange', 'Selling groceries', 'Giving loans', 'Opening accounts'],
    answer: 1,
  },
  {
    question: 'Stock market deals with ___________',
    options: ['agricultural products', 'buying and selling shares of companies', 'real estate properties', 'government bonds only'],
    answer: 1,
  },
  {
    question: 'Bond market involves ___________',
    options: ['selling physical goods', 'buying company shares', 'debt instruments issued by governments or companies', 'trading foreign currency'],
    answer: 2,
  },
  {
    question: 'Investors usually want ___________',
    options: ['to avoid all risks', 'to work for free', 'financial returns on their investments', 'to spend all their money'],
    answer: 2,
  },
  {
    question: 'Inflation means ___________',
    options: ['a general rise in prices over time', 'a decrease in wages', 'a reduction in interest rates', 'a fall in product quality'],
    answer: 0,
  },
  {
    question: 'Dividend is ___________',
    options: ['a government tax', 'a type of bank loan', 'a business expense', 'profit paid to shareholders of a company'],
    answer: 3,
  },
  {
    question: 'Exchange rate refers to ___________',
    options: ['the cost of importing goods', 'the interest on savings', 'the value of one currency compared to another', 'the price of gold'],
    answer: 2,
  },
  {
    question: '"Deadline" means ___________',
    options: ['the team size for a project', 'the budget of a task', 'the final time by which something must be done', 'the start of a project'],
    answer: 2,
  },
  {
    question: '"Revenue" means ___________',
    options: ['income earned by a business from its activities', 'amount of goods in stock', 'total number of employees', 'money spent on expenses'],
    answer: 0,
  },
  {
    question: '"Loss" means ___________',
    options: ['making more profit than expected', 'saving money in a bank', 'increasing production levels', 'when expenses are greater than income'],
    answer: 3,
  },
  {
    question: '"Entrepreneur" is ___________',
    options: ['a government official', 'a factory worker', 'a person who starts and runs a business', 'a bank manager'],
    answer: 2,
  },
  {
    question: '"Startup" usually means ___________',
    options: ['a large established corporation', 'a government department', 'a newly established business with a new idea', 'a non-profit charity'],
    answer: 2,
  },
  {
    question: 'Unemployment means ___________',
    options: ['people who work from home', 'people who are without jobs but looking for work', 'people who work part-time by choice', 'people who are retired'],
    answer: 1,
  },
  {
    question: 'GDP measures ___________',
    options: ['the number of unemployed people', 'the total economic output of a country', 'the amount of gold in reserve', 'the country\'s total population'],
    answer: 1,
  },
  {
    question: 'Import means ___________',
    options: ['selling products to local markets', 'buying goods or services from another country', 'producing goods domestically', 'donating goods to other nations'],
    answer: 1,
  },
  {
    question: 'Export means ___________',
    options: ['selling goods or services to another country', 'manufacturing goods locally', 'storing goods in warehouses', 'buying goods from abroad'],
    answer: 0,
  },
  {
    question: 'Economic growth usually increases ___________',
    options: ['poverty and debt levels', 'production, employment and income', 'unemployment rates', 'import dependency'],
    answer: 1,
  },
  {
    question: 'Advertisement is used to ___________',
    options: ['reduce business costs', 'hire new employees', 'promote products or services to customers', 'manage company finances'],
    answer: 2,
  },
  {
    question: 'A logo is ___________',
    options: ['a financial report', 'a product warranty', 'a type of contract', 'a symbol or design representing a brand'],
    answer: 3,
  },
  {
    question: 'Online marketing uses ___________',
    options: ['television only', 'the internet and digital platforms', 'door-to-door sales only', 'printed newspapers only'],
    answer: 1,
  },
  {
    question: 'Discount means ___________',
    options: ['a reduction in the original price', 'an increase in product quality', 'an extra delivery charge', 'a type of business loan'],
    answer: 0,
  },
  {
    question: 'Which is an example of a fixed cost?',
    options: ['Delivery charges', 'Raw material costs', 'Electricity per unit', 'Rent and salaries'],
    answer: 3,
  },
  {
    question: 'Which situation shows inflation?',
    options: ['Goods become cheaper', 'Prices fall rapidly', 'Wages decrease', 'Prices of goods and services rise over time'],
    answer: 3,
  },
  {
    question: 'What does \'Bankruptcy\' mean?',
    options: ['expanding to new markets', 'making very high profits', 'merging with another company', 'when a person or company cannot pay its debts'],
    answer: 3,
  },
  {
    question: 'Exchange rates affect ___________',
    options: ['company internal budgets', 'international trade and travel costs', 'local production levels only', 'domestic employment only'],
    answer: 1,
  },
  {
    question: 'Which is an intangible asset?',
    options: ['Vehicles and equipment', 'Land and furniture', 'Buildings and machinery', 'Patent, licence, software, brand'],
    answer: 3,
  },
  {
    question: 'Assets are ___________',
    options: ['debts owed to other companies', 'monthly operating costs', 'employee salaries', 'resources owned by a company with economic value'],
    answer: 3,
  },
  {
    question: '\'Liabilities\' mean ___________',
    options: ['profits made each year', 'number of employees', 'debts and financial obligations a company owes', 'resources owned by the company'],
    answer: 2,
  },
  {
    question: 'Expenses are ___________',
    options: ['investments made in stocks', 'assets owned by the company', 'money received from sales', 'costs incurred in running a business'],
    answer: 3,
  },
  {
    question: 'Net profit equals ___________',
    options: ['total sales only', 'revenue plus expenses', 'assets minus liabilities', 'revenue minus all expenses and taxes'],
    answer: 3,
  },
  {
    question: 'Balance sheet shows ___________',
    options: ['only the company\'s profit', 'only the company\'s debts', 'a company\'s assets, liabilities and equity', 'only employee salaries'],
    answer: 2,
  },
  {
    question: 'Cash flow refers to ___________',
    options: ['the cost of production', 'the number of customers', 'money moving into and out of a business', 'the total profit of a company'],
    answer: 2,
  },
  {
    question: 'E-commerce means ___________',
    options: ['traditional market trading', 'importing physical goods only', 'selling only in local shops', 'buying and selling products online via the internet'],
    answer: 3,
  },
  {
    question: '"Merger" means ___________',
    options: ['two companies joining together to form one', 'one company buying another\'s debt', 'a company closing down', 'splitting a company into two'],
    answer: 0,
  },
  {
    question: '"Venture capital" supports ___________',
    options: ['startups and early-stage businesses with funding', 'government projects only', 'large established corporations', 'non-profit organizations'],
    answer: 0,
  },
  {
    question: '"Entrepreneurship" involves ___________',
    options: ['avoiding all financial risks', 'following government rules only', 'working for a large corporation', 'starting and managing a new business with risk'],
    answer: 3,
  },
  {
    question: 'What is \'Fintech\'?',
    options: ['financial technology that improves financial services', 'a type of physical bank branch', 'a traditional trading method', 'a government tax system'],
    answer: 0,
  },
  {
    question: 'What is \'International trade\'?',
    options: ['donating goods to other nations', 'buying and selling goods and services between countries', 'trading only within one country', 'producing goods for local use only'],
    answer: 1,
  },
  {
    question: 'What is a loan?',
    options: ['profit from investments', 'money given as a gift', 'free government funding', 'money borrowed that must be repaid with interest'],
    answer: 3,
  },
  {
    question: 'The total value of goods and services produced in a country is called ___________',
    options: ['GNP (Gross National Product)', 'CPI (Consumer Price Index)', 'ROI (Return on Investment)', 'GDP (Gross Domestic Product)'],
    answer: 3,
  },
  {
    question: 'Total revenue equals total costs, no profit and no loss is called ___________',
    options: ['Cash flow statement', 'Gross revenue', 'Break-even point', 'Net profit margin'],
    answer: 2,
  },
  {
    question: 'Expenses incurred in producing or delivering goods and services are called ___________',
    options: ['Revenue', 'Dividends', 'Assets', 'Costs'],
    answer: 3,
  },
  {
    question: 'Selling in large quantities to retailers is called ___________',
    options: ['E-commerce', 'Drop shipping', 'Retail selling', 'Wholesale'],
    answer: 3,
  },
  {
    question: 'Selling products or services via digital platforms is called ___________',
    options: ['Door-to-door selling', 'Wholesale trading', 'Street vending', 'Online selling / E-commerce'],
    answer: 3,
  },
  {
    question: 'The process that enables a business to estimate future sales is called ___________',
    options: ['Forecasting', 'Invoicing', 'Auditing', 'Budgeting'],
    answer: 0,
  },
  {
    question: 'A T-shirt shop made good revenue. This means the shop made ___________',
    options: ['A break-even result', 'A financial loss', 'Profit from its sales', 'No income at all'],
    answer: 2,
  },
  {
    question: 'Fixed costs do not change regardless of production level. An example is ___________',
    options: ['Electricity per unit produced', 'Rent and salaries', 'Raw material costs', 'Packaging costs per unit'],
    answer: 1,
  },
  {
    question: 'The quality of affording no gain, benefit, or profit is called ___________',
    options: ['Break-even point', 'Unprofitability', 'High profitability', 'Revenue growth'],
    answer: 1,
  },
  {
    question: 'Encouraging customers to buy a more expensive version of a product is called ___________',
    options: ['Upselling', 'Wholesaling', 'Cross-selling', 'Discounting'],
    answer: 0,
  },
  {
    question: 'Selling an additional related product to the customer is called ___________',
    options: ['Cross-selling', 'Upselling', 'Bulk selling', 'Dropshipping'],
    answer: 0,
  },
  {
    question: 'A product or service that brings steady and high profit with little investment is called ___________',
    options: ['Cash cow', 'Startup venture', 'Loss leader', 'Break-even product'],
    answer: 0,
  },
  {
    question: 'Money coming into the business is called ___________',
    options: ['Liability', 'Depreciation', 'Expense / Cash outflow', 'Revenue / Cash inflow'],
    answer: 3,
  },
  {
    question: 'A list of employees\' salaries is called ___________',
    options: ['Balance sheet', 'Cash flow statement', 'Payroll', 'Invoice'],
    answer: 2,
  },
  {
    question: 'Salary after tax is called ___________',
    options: ['Gross salary', 'Base salary', 'Bonus payment', 'Net salary'],
    answer: 3,
  },
  {
    question: 'A document asking for payment and showing the amount to pay is called ___________',
    options: ['Receipt', 'Payroll', 'Balance sheet', 'Invoice'],
    answer: 3,
  },
  {
    question: 'A reduction in the amount a customer has to pay is called ___________',
    options: ['Dividend', 'Discount', 'Interest', 'Bonus'],
    answer: 1,
  },
  {
    question: 'Extra money given for good performance is called ___________',
    options: ['Tax', 'Salary', 'Bonus', 'Discount'],
    answer: 2,
  },
  {
    question: 'What is depreciation?',
    options: ['a company\'s total profit', 'an increase in asset value', 'a type of bank loan', 'a decrease in the value of an asset over time'],
    answer: 3,
  },
  {
    question: 'Which are intangible assets?',
    options: ['Cash and inventory', 'Land and furniture', 'Cars, machinery, buildings', 'Brand, licence, patent, trademarks'],
    answer: 3,
  },
  {
    question: 'Something that has lost its value and is removed from company accounts is called ___________',
    options: ['Liability', 'Depreciation', 'Dividend', 'Write-off'],
    answer: 3,
  },
  {
    question: 'Equipment, machinery, and buildings losing value over time is called ___________',
    options: ['Asset depreciation / Write-off', 'Cash flow', 'Revenue growth', 'Asset appreciation'],
    answer: 0,
  },
  {
    question: 'Non-physical assets like licences and trademarks are called ___________',
    options: ['Fixed assets', 'Current assets', 'Tangible assets', 'Intangible assets'],
    answer: 3,
  },
  {
    question: 'Which are tangible assets?',
    options: ['Brand value', 'Patents and trademarks', 'Software licences', 'Cars, machinery, buildings'],
    answer: 3,
  },
  {
    question: 'Buildings are ___________',
    options: ['current liabilities', 'operating expenses', 'tangible assets', 'intangible assets'],
    answer: 2,
  },
  {
    question: 'Which are Fixed Assets (Long-term)?',
    options: ['Cash and bank balance', 'Buildings, machinery, equipment, vehicles', 'Accounts receivable', 'Stock and inventory'],
    answer: 1,
  },
  {
    question: 'Financial obligations or debts a company must pay in the future are called ___________',
    options: ['Assets', 'Revenue', 'Equity', 'Liabilities'],
    answer: 3,
  },
  {
    question: 'A financial statement showing a company\'s assets, liabilities, and equity is called ___________',
    options: ['Income statement', 'Balance sheet', 'Cash flow statement', 'Payroll'],
    answer: 1,
  },
  {
    question: 'The process of sending or delivering goods from one place to another is called ___________',
    options: ['Shipping', 'Forecasting', 'Invoicing', 'Billing'],
    answer: 0,
  },
  {
    question: 'The process of sending an invoice to a customer for payment is called ___________',
    options: ['Billing', 'Payroll', 'Auditing', 'Shipping'],
    answer: 0,
  },
  {
    question: 'Someone who owes money is called ___________',
    options: ['Shareholder', 'Debtor', 'Creditor', 'Investor'],
    answer: 1,
  },
  {
    question: 'A company\'s final profit or loss after all expenses and taxes is called ___________',
    options: ['Bottom line', 'Net revenue', 'Cash flow', 'Gross profit'],
    answer: 0,
  },
  {
    question: 'The money left after expenses are deducted from revenue is called ___________',
    options: ['Loss', 'Profit', 'Liability', 'Asset'],
    answer: 1,
  },
  {
    question: 'When costs are higher than income, a business has a ___________',
    options: ['Profit', 'Loss', 'Break-even', 'Revenue surplus'],
    answer: 1,
  },
  {
    question: 'If net profit is negative, the company is ___________',
    options: ['Making a loss', 'Growing rapidly', 'Breaking even', 'Making a profit'],
    answer: 0,
  },
  {
    question: 'A loan used to buy a house or property, paid back monthly, is called ___________',
    options: ['Mortgage', 'Venture capital', 'Bond', 'Dividend'],
    answer: 0,
  },
  {
    question: 'Achieving a goal or desired result after effort is called ___________',
    options: ['Success', 'Loss', 'Bankruptcy', 'Failure'],
    answer: 0,
  },
  {
    question: 'When a company can no longer pay its debts as planned, it is called ___________',
    options: ['Insolvency', 'Break-even', 'Merger', 'Profitability'],
    answer: 0,
  },
  {
    question: 'When one company buys another company, it is called ___________',
    options: ['Sell-off', 'Bankruptcy', 'Takeover', 'Merger'],
    answer: 2,
  },
  {
    question: 'What is a merger?',
    options: ['when two companies combine to form one', 'when a company sells its shares', 'when a company fires employees', 'when a company goes bankrupt'],
    answer: 0,
  },
  {
    question: 'What is a sell-off?',
    options: ['when a company sells part of its business or assets', 'when a company increases production', 'when a company merges with another', 'when a company borrows money'],
    answer: 0,
  },
  {
    question: 'Why do companies do mergers?',
    options: ['to close unprofitable branches', 'to increase profit, market share and efficiency', 'to avoid paying taxes legally', 'to reduce their staff numbers'],
    answer: 1,
  },
  {
    question: 'Protecting yourself and your family against financial loss is called ___________',
    options: ['Investment', 'Insurance', 'Savings', 'Mortgage'],
    answer: 1,
  },
  {
    question: 'An activity in which money is paid or received for goods or services is called ___________',
    options: ['Audit', 'Transaction', 'Investment', 'Dividend'],
    answer: 1,
  },
  {
    question: 'A service that lets you use your bank account online through the internet is called ___________',
    options: ['E-commerce', 'Digital trading', 'Mobile insurance', 'Online banking'],
    answer: 3,
  },
  {
    question: 'How quickly and easily an asset can be turned into cash is called ___________',
    options: ['Liquidity', 'Depreciation', 'Profitability', 'Solvency'],
    answer: 0,
  },
  {
    question: 'In Islamic banking, a partnership where profits and losses are shared is called ___________',
    options: ['Murabaha', 'Riba', 'Musharakah', 'Sukuk'],
    answer: 2,
  },
  {
    question: 'Global hub for foreign exchange and international banking in the UK is ___________',
    options: ['London', 'Frankfurt', 'New York', 'Dubai'],
    answer: 0,
  },
  {
    question: 'Organizations that provide banking and money services are called ___________',
    options: ['Manufacturing companies', 'Government departments', 'Financial institutions', 'Retail businesses'],
    answer: 2,
  },
  {
    question: 'The activity of buying and selling goods or services to make a profit is called ___________',
    options: ['Trading', 'Manufacturing', 'Auditing', 'Forecasting'],
    answer: 0,
  },
  {
    question: 'Trading within one country is called ___________',
    options: ['Wholesale trading', 'International trading', 'Domestic trading', 'E-commerce'],
    answer: 2,
  },
  {
    question: 'Trading between different countries is called ___________',
    options: ['International trading', 'Street trading', 'Domestic trading', 'Local trading'],
    answer: 0,
  },
  {
    question: 'Who is a trader?',
    options: ['someone who only produces goods', 'someone who collects taxes', 'someone who manages a bank', 'someone who buys and sells goods or services for profit'],
    answer: 3,
  },
  {
    question: 'What is profit?',
    options: ['money earned after all costs and expenses are paid', 'total money received before expenses', 'money spent on running a business', 'money borrowed from a bank'],
    answer: 0,
  },
  {
    question: 'What is investment?',
    options: ['money spent on daily expenses', 'money put into a business or asset to earn future returns', 'money borrowed from a bank', 'money paid as salary to employees'],
    answer: 1,
  },
  {
    question: 'In Islamic banking, charging a fee for the use of money over time is called ___________',
    options: ['Zakat', 'Riba (interest / usury)', 'Musharakah', 'Sukuk'],
    answer: 1,
  },
  {
    question: 'What is inflation?',
    options: ['an increase in employment', 'a decrease in national debt', 'a fall in interest rates', 'a general rise in prices reducing purchasing power'],
    answer: 3,
  },
  {
    question: 'The main regulatory bank managing a country\'s currency and monetary policy is called ___________',
    options: ['Investment bank', 'Retail bank', 'Central bank', 'Commercial bank'],
    answer: 2,
  },
  {
    question: 'What is online trading?',
    options: ['buying and selling goods or investments through the internet', 'trading only within one country', 'trading only in physical markets', 'selling goods door-to-door'],
    answer: 0,
  },
];

module.exports = questions;
