const questions = [
  {
    question: "The process of converting analog information into digital format",
    options: ["Automation", "Digitization", "Encoding", "Digitalization"],
    answer: 1,
  },
  {
    question: "What does 'Productivity' mean?",
    options: ["Amount of profit earned", "Time spent working", "Number of employees hired", "Efficiency in producing results"],
    answer: 3,
  },
  {
    question: "High productivity usually helps ______________",
    options: ["save time and achieve goals", "increase product prices", "reduce staff numbers", "limit customer access"],
    answer: 0,
  },
  {
    question: "Delaying tasks intentionally is ______________",
    options: ["motivation", "multitasking", "procrastination", "delegation"],
    answer: 2,
  },
  {
    question: "Time management is important for:",
    options: ["hiring more staff", "working efficiently and meeting deadlines", "spending more money", "avoiding teamwork"],
    answer: 1,
  },
  {
    question: "Petty corruption involves:",
    options: ["international trade deals", "government policy changes", "small bribes and misuse of power in daily situations", "large-scale financial fraud"],
    answer: 2,
  },
  {
    question: "Grand corruption usually involves:",
    options: ["high-level officials and large amounts of money", "local street vendors", "low-level employees", "small business owners"],
    answer: 0,
  },
  {
    question: "Bribery means _____________",
    options: ["paying taxes on time", "giving or receiving money or gifts for unfair advantage", "signing a legal contract", "reporting illegal activity"],
    answer: 1,
  },
  {
    question: "Cheating someone to get money illegally",
    options: ["auditing", "taxation", "fraud", "investment"],
    answer: 2,
  },
  {
    question: "What does health insurance cover?",
    options: ["food and clothing", "medical expenses and treatment costs", "car repairs and fuel", "house rent and utilities"],
    answer: 1,
  },
  {
    question: "A person who reports corruption is called:",
    options: ["a lobbyist", "a mediator", "an auditor", "a whistleblower"],
    answer: 3,
  },
  {
    question: "Life insurance supports _____________",
    options: ["company expansion", "family after death", "stock investments", "government programs"],
    answer: 1,
  },
  {
    question: "What does 'claim' mean?",
    options: ["a request for compensation from an insurance company", "a bank transfer request", "a payment for advertising", "a type of business license"],
    answer: 0,
  },
  {
    question: "Hiring external companies from other countries is called _____________",
    options: ["franchising", "outsourcing", "importing", "subcontracting locally"],
    answer: 1,
  },
  {
    question: "Insurance companies mainly ______________",
    options: ["train company employees", "sell products to retailers", "provide financial protection against risks", "manage government budgets"],
    answer: 2,
  },
  {
    question: '"Deadline" means _____________',
    options: ["the budget of a task", "the start date of a project", "the team responsible for a task", "the final date or time to complete something"],
    answer: 3,
  },
  {
    question: "What does 'Deal with complaints' mean?",
    options: ["handle or solve customer complaints and problems", "ignore negative feedback", "advertise new products", "increase product prices"],
    answer: 0,
  },
  {
    question: '"Customer satisfaction" is important because:',
    options: ["it increases taxes", "it decreases employee salaries", "it helps keep customers loyal and improves business success", "it reduces the number of products"],
    answer: 2,
  },
  {
    question: "What does 'Revenue' mean?",
    options: ["total number of employees", "income earned by a business", "money spent on advertising", "amount of goods produced"],
    answer: 1,
  },
  {
    question: "What does 'Loss' mean?",
    options: ["investment in new equipment", "money saved in a bank", "money lost when expenses are greater than income", "profit gained from sales"],
    answer: 2,
  },
  {
    question: '"Entrepreneur" is _____________',
    options: ["a government official", "a customer service agent", "a bank employee", "a person who starts a business"],
    answer: 3,
  },
  {
    question: '"Startup" usually means ___________',
    options: ["a new business with a new idea", "a non-profit organization", "an established corporation", "a government department"],
    answer: 0,
  },
  {
    question: '"Target market" means _____________',
    options: ["the number of employees", "the location of a factory", "the group of customers a business wants to sell to", "the price of a product"],
    answer: 2,
  },
  {
    question: 'What does "unemployment" refer to?',
    options: ["taking a vacation from work", "not having jobs but looking for work", "retiring from a job", "working part-time by choice"],
    answer: 1,
  },
  {
    question: "What does GDP measure?",
    options: ["the rate of population growth", "the amount of money in circulation", "the number of people living in a country", "the total value of goods and services produced in a country"],
    answer: 3,
  },
  {
    question: 'What does "Import" mean?',
    options: ["buying goods or services from another country", "exporting raw materials", "producing goods domestically", "selling products to local markets"],
    answer: 0,
  },
  {
    question: 'What does "Export" mean?',
    options: ["storing goods in warehouses", "manufacturing goods locally", "selling goods or services to another country", "buying goods from abroad"],
    answer: 2,
  },
  {
    question: "What does economic growth usually increase?",
    options: ["corruption and crime", "poverty and debt", "employment and income", "inflation and unemployment"],
    answer: 2,
  },
  {
    question: "What is GNP?",
    options: ["Government National Plan", "Gross National Product", "Global Net Payment", "General Net Profit"],
    answer: 1,
  },
  {
    question: "A logo is ______________",
    options: ["a product warranty", "a marketing budget", "a symbol or design representing a company or brand", "a type of financial report"],
    answer: 2,
  },
  {
    question: "_________________ is selling products or services in other countries",
    options: ["Outsourcing", "Exporting", "Importing", "Franchising"],
    answer: 1,
  },
  {
    question: "Shows the percentage of the labor force that is jobless",
    options: ["Interest rate", "Exchange rate", "Unemployment rate", "Inflation rate"],
    answer: 2,
  },
  {
    question: 'What is "Discount"?',
    options: ["a delivery charge", "a reduction in price", "a type of loan", "an increase in tax"],
    answer: 1,
  },
  {
    question: "Which situation shows inflation?",
    options: ["prices fall rapidly", "goods become more available", "prices stay the same for years", "prices of goods and services increase over time"],
    answer: 3,
  },
  {
    question: "Which action increases customer satisfaction MOST?",
    options: ["reducing product quality", "providing excellent customer service", "increasing product prices", "limiting store hours"],
    answer: 1,
  },
  {
    question: "The contract between the insurer and the customer",
    options: ["a tax document", "an insurance policy", "a trade agreement", "a purchase receipt"],
    answer: 1,
  },
  {
    question: "A refund means ____________",
    options: ["a delivery confirmation", "a loyalty reward point", "money returned to a customer after purchase", "a discount on future purchases"],
    answer: 2,
  },
  {
    question: "When a country imports more than it exports, it has a __________",
    options: ["budget balance", "trade surplus", "trade deficit", "positive GDP"],
    answer: 2,
  },
  {
    question: "The difference between the money coming into and going out of the country",
    options: ["fiscal policy", "national debt", "trade surplus", "balance of payments"],
    answer: 3,
  },
  {
    question: "Measures inequality between men and women",
    options: ["Consumer Price Index", "Human Development Index", "Gender inequality index", "GDP per capita"],
    answer: 2,
  },
  {
    question: 'What is "Multitasking"?',
    options: ["completing tasks one by one slowly", "doing several tasks at the same time", "delegating work to others", "focusing on one task only"],
    answer: 1,
  },
  {
    question: "How does 'Creativity' help businesses?",
    options: ["reducing working hours", "avoiding market competition", "developing new ideas and solving problems", "increasing employee salaries"],
    answer: 2,
  },
  {
    question: "The gross __________ product is at an all-time high",
    options: ["foreign", "industrial", "national", "domestic"],
    answer: 3,
  },
  {
    question: "Cybersecurity protects ____________",
    options: ["company finances and budgets", "employee health and safety", "computer systems, networks, and data", "physical buildings and offices"],
    answer: 2,
  },
  {
    question: "Digital marketing uses ______________",
    options: ["door-to-door sales", "the internet and digital technologies", "traditional TV and radio only", "printed newspapers and magazines"],
    answer: 1,
  },
  {
    question: "A warning sign of a possible problem or danger",
    options: ["red flag", "white noise", "blue chip", "green light"],
    answer: 0,
  },
  {
    question: "Give some examples for digital platforms",
    options: ["Courts, police, fire stations", "YouTube, Facebook, Amazon, Uber", "Factories, farms, warehouses", "Banks, hospitals, schools"],
    answer: 1,
  },
  {
    question: "Give some examples for Digital Services Economy",
    options: ["retail shops, restaurants, hotels", "farming, mining, fishing", "online banking, e-commerce, streaming services", "construction, manufacturing, transport"],
    answer: 2,
  },
  {
    question: 'What is the opposite of "living abroad"?',
    options: ["traveling frequently", "studying overseas", "living in one\'s home country", "working internationally"],
    answer: 2,
  },
  {
    question: "Someone living abroad for work is called ___________",
    options: ["a tourist", "an expatriate (expat)", "a refugee", "an immigrant (permanent)"],
    answer: 1,
  },
  {
    question: "What is Brain drain?",
    options: ["reducing university enrollment", "the emigration of skilled and educated people to another country", "importing foreign workers", "training local employees"],
    answer: 1,
  },
  {
    question: "Reaction or opinion about something",
    options: ["invoice", "proposal", "feedback", "contract"],
    answer: 2,
  },
  {
    question: 'Give the definition to "Global trade"',
    options: ["setting prices for local products", "buying goods from local markets only", "international exchange of goods and services", "producing goods for domestic use"],
    answer: 2,
  },
  {
    question: 'What does "Just-in-time" mean?',
    options: ["producing as much as possible", "receiving materials or producing goods only when needed", "ordering goods months in advance", "storing large amounts of stock"],
    answer: 1,
  },
  {
    question: "What is Kaizen?",
    options: ["increasing product prices", "rapid large-scale change", "continuous improvement", "reducing employee numbers"],
    answer: 2,
  },
  {
    question: "What is Lean manufacturing?",
    options: ["hiring more workers to speed up production", "reducing waste and increasing efficiency", "using only expensive raw materials", "producing as much as possible regardless of waste"],
    answer: 1,
  },
  {
    question: "What is the use of smart machines and digital systems in production called?",
    options: ["labor-intensive processing", "traditional craftsmanship", "manual production", "intelligent manufacturing / automation"],
    answer: 3,
  },
  {
    question: 'What does "Manufacturing" mean?',
    options: ["providing services to customers", "managing financial accounts", "the process of making goods or products", "buying and selling finished goods"],
    answer: 2,
  },
  {
    question: "What manufacturing method creates products layer by layer?",
    options: ["3D printing", "assembly line production", "injection molding", "hand crafting"],
    answer: 0,
  },
  {
    question: 'What does "Value for money" mean?',
    options: ["paying more for premium brands", "good quality for the price paid", "buying the cheapest product available", "getting the most expensive item"],
    answer: 1,
  },
  {
    question: "What is upsell?",
    options: ["giving a free sample to customers", "reducing the price of a product", "offering a refund to a customer", "encouraging customers to buy a more expensive product"],
    answer: 3,
  },
  {
    question: '"Characteristics of a product"',
    options: ["discounts", "features", "prices", "benefits"],
    answer: 1,
  },
  {
    question: "What the buyer wants or expects is _______________",
    options: ["market trends", "sales targets", "customer needs", "product features"],
    answer: 2,
  },
  {
    question: '"Who the product is for"',
    options: ["target market", "supply chain", "brand identity", "profit margin"],
    answer: 0,
  },
  {
    question: '"Buy one, get one free" is a type of ________',
    options: ["insurance", "promotion", "investment", "taxation"],
    answer: 1,
  },
  {
    question: "The iPhone has many useful ________ such as high-quality camera",
    options: ["warranties", "discounts", "features", "prices"],
    answer: 2,
  },
  {
    question: "What type of business model gives permission to use a brand?",
    options: ["sole proprietorship", "joint venture", "franchising", "partnership"],
    answer: 2,
  },
  {
    question: "What does a franchisee pay to the franchisor?",
    options: ["government taxes only", "royalties and franchise fees", "monthly salaries", "only a one-time purchase price"],
    answer: 1,
  },
  {
    question: "What is the initial cost for starting a franchise?",
    options: ["annual dividend", "franchise fee", "monthly royalty", "operating budget"],
    answer: 1,
  },
  {
    question: "A financial protection against possible future losses or risks",
    options: ["tax exemption", "bank loan", "insurance", "investment fund"],
    answer: 2,
  },
  {
    question: "Who is an end-user?",
    options: ["the investor in a company", "the distributor of goods", "the manufacturer of a product", "the final person who uses a product or service"],
    answer: 3,
  },
  {
    question: "A person who buys goods or services for their own use",
    options: ["a wholesaler", "a consumer", "a producer", "a supplier"],
    answer: 1,
  },
  {
    question: "Someone who sells things from a small stall or cart in the street",
    options: ["an online seller", "a street vendor", "a retail store manager", "a wholesale distributor"],
    answer: 1,
  },
  {
    question: "A person or company that provides goods or materials to another business is a _______________",
    options: ["retailer", "distributor", "supplier", "consumer"],
    answer: 2,
  },
  {
    question: 'What is a "loss leader"?',
    options: ["a luxury item for wealthy customers", "a defective product sold cheaply", "a product sold at a very low price to attract customers", "a product with the highest profit margin"],
    answer: 2,
  },
  {
    question: 'What does "at a loss" mean?',
    options: ["making a large profit on a sale", "giving products away for free", "selling at full market price", "selling something for less than it cost"],
    answer: 3,
  },
  {
    question: 'What does "at cost" mean?',
    options: ["selling at the original cost price without profit", "selling with added profit margin", "selling above market value", "selling at a discounted price"],
    answer: 0,
  },
  {
    question: "Someone who buys and sells goods in large amounts to shops or businesses",
    options: ["a street vendor", "a consumer", "a wholesaler", "a retailer"],
    answer: 2,
  },
  {
    question: "The supermarket offered sugar as a __________ to attract more customers",
    options: ["premium brand", "loss leader", "seasonal product", "luxury item"],
    answer: 1,
  },
  {
    question: "A business owned and managed by a single individual",
    options: ["corporation", "franchise", "partnership", "sole proprietorship"],
    answer: 3,
  },
  {
    question: "A business owned and managed by two or more owners",
    options: ["cooperative", "sole proprietorship", "partnership", "corporation"],
    answer: 2,
  },
  {
    question: "A place where people buy and sell shares",
    options: ["real estate agency", "stock exchange", "insurance company", "commercial bank"],
    answer: 1,
  },
  {
    question: "A small part of a company that can be bought",
    options: ["a dividend", "a share (stock)", "a loan", "a bond"],
    answer: 1,
  },
  {
    question: "A person who owns shares in a company",
    options: ["a debtor", "a creditor", "a shareholder", "a supplier"],
    answer: 2,
  },
  {
    question: "A person who buys/sells stocks for others",
    options: ["a stockbroker (broker)", "a financial analyst", "an accountant", "an auditor"],
    answer: 0,
  },
  {
    question: "Part of the company's profit paid to shareholders",
    options: ["salary", "royalty", "dividend", "interest"],
    answer: 2,
  },
  {
    question: "A person who puts money into a business",
    options: ["a supplier", "an investor", "an employee", "a customer"],
    answer: 1,
  },
  {
    question: "When prices are rising",
    options: ["recession", "stagnation", "bear market / deflation", "bull market / inflation"],
    answer: 3,
  },
  {
    question: "When prices are falling",
    options: ["economic boom", "bull market / inflation", "bear market / deflation", "market expansion"],
    answer: 2,
  },
  {
    question: "The chance of losing money",
    options: ["capital", "risk", "profit", "dividend"],
    answer: 1,
  },
  {
    question: "The percentage charged or paid for borrowing or saving money",
    options: ["tax rate", "interest rate", "exchange rate", "inflation rate"],
    answer: 1,
  },
  {
    question: "The request to receive money after a loss",
    options: ["claim", "receipt", "quotation", "invoice"],
    answer: 0,
  },
  {
    question: "The money that a company uses to operate and develop",
    options: ["dividend", "capital", "revenue", "interest"],
    answer: 1,
  },
  {
    question: "What is loan capital?",
    options: ["money borrowed by a business that must be repaid with interest", "government grants to businesses", "profit kept in the company", "money given by shareholders"],
    answer: 0,
  },
  {
    question: "The stock ________ is a place where people buy and sell company shares",
    options: ["bureau", "exchange (market)", "agency", "bank"],
    answer: 1,
  },
  {
    question: "There is always a ________ in investing",
    options: ["bonus", "guarantee", "risk", "profit"],
    answer: 2,
  },
  {
    question: "Many people buy ________ in big companies like Apple or Google",
    options: ["policies", "bonds", "loans", "shares"],
    answer: 3,
  },
  {
    question: 'What happens in a "bull market"?',
    options: ["companies are closing", "interest rates are fixed", "stock prices are rising", "stock prices are falling"],
    answer: 2,
  },
  {
    question: "If the ________ grows, your shares become more valuable",
    options: ["interest", "market", "dividend", "company"],
    answer: 3,
  },
  {
    question: "What are indicators?",
    options: ["prices set by companies", "laws passed by government", "statistics or signs that show economic or business conditions", "products sold in stores"],
    answer: 2,
  },
];

module.exports = questions;
