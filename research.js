/* 
================================================================
   TRADEXP RESEARCH TERMINAL LOGIC
   Features: Autocomplete, SWOT Grid Renderer, SVG Financial Bars, AI Modes
================================================================
*/

document.addEventListener('DOMContentLoaded', () => {

  // ================= 1. STATE & THEME SYNC =================
  const themeToggleBtn = document.getElementById('theme-toggle');
  
  const getThemePref = () => localStorage.getItem('theme') || 'dark';
  const applyTheme = (theme) => {
    document.documentElement.setAttribute('data-theme', theme);
  };
  
  applyTheme(getThemePref());

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme');
      const targetTheme = currentTheme === 'light' ? 'dark' : 'light';
      applyTheme(targetTheme);
      localStorage.setItem('theme', targetTheme);
    });
  }

  // ================= 2. RESEARCH DATABASE (7 FEATURED STOCKS) =================
  const STOCKS_DB = {
    RELIANCE: {
      symbol: "RELIANCE",
      name: "Reliance Industries Limited",
      sector: "Conglomerate",
      industry: "Oil & Gas, Telecom, Retail",
      hq: "Mumbai, Maharashtra",
      price: "₹2,450.60",
      change: "+1.42%",
      isGreen: true,
      ceo: "Mukesh Ambani (CMD)",
      chairman: "Mukesh Ambani",
      directors: "Nita Ambani, Isha Ambani, Akash Ambani, Anant Ambani",
      businessModel: "Reliance operates a highly diversified structure. Its traditional petrochemicals and refining divisions generate major cash flow, which is strategically reinvested to build dominant market positions in consumer retail and 5G digital telecommunications.",
      drivers: [
        { icon: "⛽", label: "O2C Refining", share: "52% Revenue" },
        { icon: "📱", label: "Jio Telecom", share: "28% Revenue" },
        { icon: "🛒", label: "Reliance Retail", share: "20% Revenue" }
      ],
      swot: {
        s: [
          "Dominant market position in telecom (Jio) with over 450M subscribers.",
          "Highly efficient refining infrastructure in Jamnagar (world's largest).",
          "Strong retail presence with 18,000+ stores across India."
        ],
        w: [
          "High debt capital expenditures associated with 5G rollout and retail expansion.",
          "Significant reliance on petrochemical refinery margins.",
          "Complex corporate structure with multiple subsidiaries."
        ],
        o: [
          "Massive pivot to Green Energy with Giga factories in Gujarat.",
          "Expansion of digital services (JioMart, JioFiber, AI products).",
          "Potential listing/IPO of retail and telecom units to unlock value."
        ],
        t: [
          "Fl波動/volatility in global crude oil prices impacting O2C margins.",
          "Intense competition from Adani Group in clean energy sectors.",
          "Regulatory pricing policies on telecom tariff hikes and retail FDI."
        ]
      },
      financials: {
        margin: "18.2%",
        roe: "12.5%",
        debt: "0.36",
        eps: "₹94.20",
        years: ["2022", "2023", "2024", "2025"],
        revenue: [698000, 789000, 890000, 975000], // in Cr
        profit: [61000, 67000, 73000, 81000] // in Cr
      },
      aiSummary: {
        child: "Reliance is like a giant shopping basket filled with many items: gas stations, telecom networks, and supermarkets. Just like a big family with multiple sources of income, if one segment faces a slow year, other segments keep the earnings steady!",
        beginner: "Reliance is India's largest company by market value. It transitioned from an oil refining business into a retail and telecom giant. This diversification protects its earnings from oil price shocks, as consumers continue buying groceries and internet data.",
        advanced: "Reliance utilizes a integrated cash-generator to growth-engine capital allocation model. Robust refining margins (GRMs) fund the capital-intensive rollout of Jio 5G and Retail infrastructure. Its transition toward solar and hydrogen projects positions it well for India's long-term energy transition."
      },
      competition: {
        summary: "Competes with public oil companies in energy, Airtel in telecom, and Amazon and DMart in retail.",
        competitors: [
          { name: "Bharti Airtel (Telecom)", share: "32% Market Share" },
          { name: "Avenue Supermarts (Retail)", share: "Second largest retailer" },
          { name: "Indian Oil (Energy)", share: "Largest fuel retailer" }
        ]
      },
      risks: [
        "Slowing consumer demand in rural retail segments.",
        "Refining margins falling due to global EV transitions.",
        "Execution risks in setting up gigawatt-scale hydrogen plants."
      ]
    },
    TCS: {
      symbol: "TCS",
      name: "Tata Consultancy Services Ltd.",
      sector: "Information Technology",
      industry: "Software & Consulting Services",
      hq: "Mumbai, Maharashtra",
      price: "₹3,780.20",
      change: "-0.65%",
      isGreen: false,
      ceo: "K. Krithivasan",
      chairman: "N. Chandrasekaran",
      directors: "Aarthi Subramanian, Rajesh Gopinathan, Don Callahan",
      businessModel: "TCS provides global information technology consulting and business solutions. Operating on a low-asset, high-human-capital consulting model, it generates revenue by billing global clients (mainly in US/Europe) for software development, maintenance, cloud migrations, and digital transformation.",
      drivers: [
        { icon: "🏦", label: "Banking & BFSI", share: "38% Revenue" },
        { icon: "🛍️", label: "Retail & CPG", share: "16% Revenue" },
        { icon: "☁️", label: "Cloud & Digital", share: "46% Revenue" }
      ],
      swot: {
        s: [
          "Massive global footprint with over 600,000 skilled software engineers.",
          "Strong backing of the Tata Group, ensuring high corporate governance standards.",
          "Industry-leading operational margins (approx 24-26%) and cash generation."
        ],
        w: [
          "High talent attrition rates that increase recruitment and retraining costs.",
          "Heavy geographic concentration, with 50%+ revenues sourced from North America.",
          "Legacy business segments experiencing price compression."
        ],
        o: [
          "Booming demand for enterprise Generative AI and automation integrations.",
          "Expansion in emerging markets in Europe, Middle East, and Asia-Pacific.",
          "Large multi-year consolidation deals as global companies cut IT budgets."
        ],
        t: [
          "Macroeconomic slowdown in the US/Europe leading to postponed IT spends.",
          "Changes in visa regulations (like US H-1B) raising offshore delivery costs.",
          "Rapid technological changes rendering older developer skillsets obsolete."
        ]
      },
      financials: {
        margin: "25.8%",
        roe: "39.1%",
        debt: "0.02",
        eps: "₹124.60",
        years: ["2022", "2023", "2024", "2025"],
        revenue: [191000, 225000, 240000, 260000],
        profit: [38000, 42000, 46000, 50000]
      },
      aiSummary: {
        child: "TCS is like a massive school of computer teachers. Instead of teaching, they write computer programs for big banks, airlines, and shops all over the world, charging them fees for keeping their computers running smoothly!",
        beginner: "TCS is India's largest IT exporter. It helps international businesses run their technology. It is highly profitable because it doesn't need to build heavy factories—its main assets are its computer engineers and office buildings, resulting in high return on equity.",
        advanced: "TCS is an enterprise services giant operating with an optimized global delivery model. It possesses a solid competitive moat built on client switching costs—replacing a core banking systems managed by TCS is extremely risky. It maintains fortress-like balance sheet dynamics with zero net debt and near 100% free cash flow conversion."
      },
      competition: {
        summary: "Competes with global consulting brands and major domestic IT peers.",
        competitors: [
          { name: "Infosys", share: "Second largest Indian IT" },
          { name: "Cognizant", share: "US-listed offshore peer" },
          { name: "Accenture", share: "Global consultancy leader" }
        ]
      },
      risks: [
        "Sudden reductions in software budgets by US banking clients.",
        "Disruption of coding services by advanced generative AI tools.",
        "Fluctuations in foreign exchange rates (USD/INR)."
      ]
    },
    INFY: {
      symbol: "INFY",
      name: "Infosys Limited",
      sector: "Information Technology",
      industry: "Software Solutions & Services",
      hq: "Bengaluru, Karnataka",
      price: "₹1,480.00",
      change: "+0.85%",
      isGreen: true,
      ceo: "Salil Parekh",
      chairman: "Nandan Nilekani",
      directors: "Kiran Mazumdar-Shaw, Bobby Parikh, D. Sundaram",
      businessModel: "Infosys operates a global software services model similar to TCS. It assists companies in digital transformation, cloud migrations, and artificial intelligence integration. It generates revenues by contracting offshore developers in India and onsite consultants globally.",
      drivers: [
        { icon: "💸", label: "Financial Services", share: "30% Revenue" },
        { icon: "🏭", label: "Mfg & Energy", share: "24% Revenue" },
        { icon: "🌐", label: "Digital & AI", share: "46% Revenue" }
      ],
      swot: {
        s: [
          "Strong brand equity, high premium pricing power in software architecture.",
          "Advanced client engagement model with high percentage of repeat business.",
          "Early mover in digital services, cloud solutions, and ESG parameters."
        ],
        w: [
          "Frequent leadership transitions and founder-management public disputes in the past.",
          "Margins are slightly lower than TCS due to higher sales commission payouts.",
          "Exposure to salary inflation pressures in Tier-1 Indian cities."
        ],
        o: [
          "Capitalizing on AI cloud migration demands via its Infosys Topaz suite.",
          "Strategic acquisitions in Europe and US to build localized domain expertise.",
          "Expanding digital training hubs for direct hiring from college campuses."
        ],
        t: [
          "High reliance on external sub-contractors when visa caps are hit.",
          "Geopolitical tensions and protectionist outsourcing laws.",
          "Intense wage war for artificial intelligence and cyber-security specialists."
        ]
      },
      financials: {
        margin: "21.1%",
        roe: "31.8%",
        debt: "0.05",
        eps: "₹57.80",
        years: ["2022", "2023", "2024", "2025"],
        revenue: [121000, 146000, 153000, 168000],
        profit: [22100, 24000, 26200, 29000]
      },
      aiSummary: {
        child: "Infosys is a team of digital architects. If a company in America wants a new mobile application or wants to store their files on the internet securely, Infosys builds it for them!",
        beginner: "Infosys is a global IT leader. It is famous for high corporate governance and returning profits to shareholders via consistent buybacks and dividends. It specializes in cloud consulting and automation platforms.",
        advanced: "Infosys operates with solid cash flow metrics and low capital intensity. Its strategic focus on the 'Infosys Topaz' AI platform enables premium billing rates. While it faces macro client caution, its high customer retention rates buffer operational cash flows."
      },
      competition: {
        summary: "Competes domestic-side with TCS and Wipro, and globally with Accenture.",
        competitors: [
          { name: "TCS", share: "Market leader in IT" },
          { name: "Wipro", share: "Domestic Tier-1 peer" },
          { name: "HCLTech", share: "Strong infrastructure player" }
        ]
      },
      risks: [
        "Slowing demand for discretionary software consulting packages.",
        "Talent attrition driving employee costs up.",
        "Regulatory friction on international visa applications."
      ]
    },
    HDFCBANK: {
      symbol: "HDFCBANK",
      name: "HDFC Bank Limited",
      sector: "Financial Services",
      industry: "Commercial Banking & Wealth Management",
      hq: "Mumbai, Maharashtra",
      price: "₹1,560.40",
      change: "+1.10%",
      isGreen: true,
      ceo: "Sashidhar Jagdishan",
      chairman: "Atanu Chakraborty",
      directors: "Kaizad Bharucha, Renu Karnad, Sandeep Singhal",
      businessModel: "HDFC Bank is India's largest private sector bank. It operates on a retail and wholesale banking model. It borrows funds from depositors at lower interest rates (Savings/Current accounts - CASA) and lends them to retail consumers (auto, housing, personal loans) and corporate borrowers at higher rates.",
      drivers: [
        { icon: "💳", label: "Retail Lending", share: "45% Assets" },
        { icon: "🏢", label: "Corporate Finance", share: "40% Assets" },
        { icon: "🏛️", label: "Treasury & Fees", share: "15% Income" }
      ],
      swot: {
        s: [
          "Unparalleled retail network with 8,000+ branches and 20,000+ ATMs in India.",
          "Exceptional track record of asset quality with Gross NPAs consistently under 1.4%.",
          "Low cost of funds driven by high current and savings account (CASA) ratio."
        ],
        w: [
          "Recent merger with parent HDFC Ltd has temporarily compressed Net Interest Margins (NIM).",
          "High operational overheads due to rapid branch expansion and digital upgrades.",
          "Occasional technology glitches in digital banking app leading to regulatory warnings."
        ],
        o: [
          "Cross-selling banking products (credit cards, insurance, auto loans) to the legacy HDFC mortgage customer base.",
          "Deepening rural market penetration where bank access is low.",
          "Integrating blockchain and digital payments to cut transaction costs."
        ],
        t: [
          "Severe competition from other private banks (ICICI, Axis) and digital fintech apps.",
          "Macroeconomic spikes in default rates (bad loans) if interest rates rise too fast.",
          "Strict SEBI and RBI regulations regarding loan-to-deposit ratios and liquidity limits."
        ]
      },
      financials: {
        margin: "16.8%",
        roe: "17.2%",
        debt: "7.80", // standard leverage for banks
        eps: "₹78.50",
        years: ["2022", "2023", "2024", "2025"],
        revenue: [157000, 192000, 235000, 290000],
        profit: [36900, 44100, 60800, 68000]
      },
      aiSummary: {
        child: "HDFC Bank is like a giant piggy bank. Millions of people put their pocket money inside it to keep it safe. Then, the bank lends that money to builders, car buyers, and shopkeepers, charging them interest, which is how it grows!",
        beginner: "HDFC Bank is the king of private banking in India. It is famous for lending money very carefully, which means it rarely loses money to bad borrowers. Its recent merger makes it one of the largest banks globally.",
        advanced: "HDFC Bank maintains a dominant franchise. While the merger with HDFC Ltd temporarily impacted NIMs due to higher statutory liquidity requirements, the long-term cross-sell potential of mortgages to retail depositors acts as a powerful compounding catalyst. Asset quality remains institutional-grade."
      },
      competition: {
        summary: "Mainly competes with ICICI Bank, State Bank of India (SBI), and Axis Bank.",
        competitors: [
          { name: "State Bank of India (SBI)", share: "Largest public sector bank" },
          { name: "ICICI Bank", share: "Closest private sector rival" },
          { name: "Axis Bank", share: "Third largest private player" }
        ]
      },
      risks: [
        "Compression of Net Interest Margins (NIM) under tight liquidity.",
        "Tech system overloads as daily UPI transactions spike.",
        "Increasing cost of retail deposits as customers pivot to mutual funds."
      ]
    },
    ICICIBANK: {
      symbol: "ICICIBANK",
      name: "ICICI Bank Limited",
      sector: "Financial Services",
      industry: "Commercial Banking & Financial Services",
      hq: "Mumbai, Maharashtra",
      price: "₹1,120.00",
      change: "+1.95%",
      isGreen: true,
      ceo: "Sandeep Bakhshi",
      chairman: "Girish Chandra Chaturvedi",
      directors: "Uday Chitale, Radhakrishnan Nair, Vibha Paul Rishi",
      businessModel: "ICICI Bank offers a wide array of banking services to retail and corporate clients. It generates interest income by lending capital and earns non-interest fee income via wealth management, credit cards, digital payment handling, and insurance distribution.",
      drivers: [
        { icon: "🏠", label: "Retail Loans", share: "54% Assets" },
        { icon: "🏭", label: "Wholesale Banking", share: "30% Assets" },
        { icon: "💸", label: "Wealth & Insurance", share: "16% Income" }
      ],
      swot: {
        s: [
          "Industry-leading digital banking interface ('iMobile' app) with high adoption.",
          "Strong credit underwriting process leading to expanding Net Interest Margins (NIM).",
          "Balanced loan book with minimal exposure to highly risky corporate groups."
        ],
        w: [
          "Legacy association with older corporate governance issues (since resolved).",
          "Moderate dependence on corporate bond market fluctuations for treasury income.",
          "Higher pricing of customer services compared to public sector banks."
        ],
        o: [
          "Rapid growth of retail credit card market share and merchant ecosystem loans.",
          "Expanding market share in high-yield personal loans and vehicle loans.",
          "Cross-selling to corporate clients' entire employee bases via salary accounts."
        ],
        t: [
          "Changes in RBI cash reserve ratio guidelines tightening liquidity.",
          "Fintech disintermediation where apps bypass banks for consumer credit.",
          "Slowing macro economic growth cooling corporate loan requests."
        ]
      },
      financials: {
        margin: "17.9%",
        roe: "18.4%",
        debt: "7.20",
        eps: "₹59.20",
        years: ["2022", "2023", "2024", "2025"],
        revenue: [121000, 158000, 186000, 210000],
        profit: [23300, 31900, 40900, 47000]
      },
      aiSummary: {
        child: "ICICI Bank is a smart banking helper. It has a very popular mobile app that makes sending money, buying tickets, or taking loans as easy as playing a mobile game!",
        beginner: "ICICI Bank is the second-largest private bank in India. It is currently growing faster and earning higher profit margins than HDFC Bank due to its superior digital platform and aggressive retail loan growth.",
        advanced: "ICICI Bank displays class-leading return metrics (ROE > 18%) driven by NIM expansion. Its 'Risk-Calibrated Core Operating Profit' strategy has successfully limited credit costs. Tech leadership via API integrations provides a strong customer retention moat."
      },
      competition: {
        summary: "Competes with HDFC Bank and Axis Bank in the private sector.",
        competitors: [
          { name: "HDFC Bank", share: "Market leader in private sector" },
          { name: "Axis Bank", share: "Key competitor in corporate and retail" },
          { name: "Kotak Mahindra Bank", share: "Premium retail banking rival" }
        ]
      },
      risks: [
        "Unsecured retail loan segment defaults during economic stress.",
        "Fierce deposit pricing wars lowering net interest spreads.",
        "Increased cyber security and operational tech risks."
      ]
    },
    SBIN: {
      symbol: "SBIN",
      name: "State Bank of India",
      sector: "Financial Services",
      industry: "Public Sector Banking & Treasury",
      hq: "Mumbai, Maharashtra",
      price: "₹810.00",
      change: "+0.45%",
      isGreen: true,
      ceo: "Dinesh Kumar Khara (Chairman)",
      chairman: "Dinesh Kumar Khara",
      directors: "Challa Sreenivasulu Setty, Alok Kumar Choudhary",
      businessModel: "SBI is the largest commercial bank in India. Backed by the Government of India, it holds over 22% asset market share. It generates interest income from retail and massive government infrastructure loans, alongside fee income from its mutual fund, life insurance, and card subsidiaries.",
      drivers: [
        { icon: "🏛️", label: "Govt & Infra Loans", share: "42% Assets" },
        { icon: "👥", label: "Retail & Agri Lending", share: "40% Assets" },
        { icon: "🪙", label: "Treasury & Subsidiaries", share: "18% Assets" }
      ],
      swot: {
        s: [
          "Dominant network of 22,000+ branches spanning the remote corners of India.",
          "Implicit sovereign government backing, ensuring absolute depositor trust.",
          "Huge subsidiary values (SBI Cards, SBI Mutual Fund, SBI Life Insurance)."
        ],
        w: [
          "Higher percentage of agricultural and rural loans prone to crop holiday write-offs.",
          "Lower operational efficiency per employee compared to private sector banks.",
          "Legacy technology infrastructure requiring constant costly maintenance."
        ],
        o: [
          "Aggressive digital onboarding via the 'YONO' app (50M+ active users).",
          "Financing India's national highway, green corridor, and solar infrastructure projects.",
          "Monetizing massive land assets and commercial real estate holdings."
        ],
        t: [
          "Political pressures to restructure loans for stressed sectors.",
          "Talent drain of skilled managerial staff to higher-paying private competitors.",
          "Increasing capital requirements to maintain regulatory safety buffers."
        ]
      },
      financials: {
        margin: "11.2%",
        roe: "16.1%",
        debt: "14.20", // Public sector banks utilize higher leverage
        eps: "₹68.40",
        years: ["2022", "2023", "2024", "2025"],
        revenue: [305000, 350000, 395000, 440000],
        profit: [31600, 50200, 61000, 69000]
      },
      aiSummary: {
        child: "SBI is the grandfather of all banks in India. It is huge, has a branch in almost every single village, and is trusted by almost every household because the government protects it!",
        beginner: "SBI is a government-owned giant. It holds nearly a quarter of all deposits in India. While its service is sometimes seen as slow, its massive size and government backing make it a safe anchor for the financial system.",
        advanced: "SBI represents the macroeconomic proxy of India. Its corporate credit cycle has turned highly positive with clean balance sheets. Valuation discounts relative to private banks persist, but are closing due to strong ROE performance and YONO's digital adoption."
      },
      competition: {
        summary: "Mainly competes with major public and private commercial banks.",
        competitors: [
          { name: "HDFC Bank", share: "Private sector giant" },
          { name: "Punjab National Bank", share: "Second largest public bank" },
          { name: "Bank of Baroda", share: "Key public sector rival" }
        ]
      },
      risks: [
        "Sudden corporate default write-offs in infrastructural loans.",
        "Wage revision expenditures compressing operating income.",
        "Asset quality pressures in personal and rural credit portfolios."
      ]
    },
    TATAMOTORS: {
      symbol: "TATAMOTORS",
      name: "Tata Motors Limited",
      sector: "Automobile",
      industry: "Automotive, Commercial & EV manufacturing",
      hq: "Mumbai, Maharashtra",
      price: "₹960.00",
      change: "+2.50%",
      isGreen: true,
      ceo: "Shailesh Chandra (EV MD)",
      chairman: "N. Chandrasekaran",
      directors: "Guenter Butschek, Om Prakash Bhatt, Hanne Birgitte Sorensen",
      businessModel: "Tata Motors manufactures cars, trucks, and military vehicles. It operates three distinct divisions: JLR (Jaguar Land Rover in UK - premium cash flow), Commercial Vehicles (trucks/buses in India - cyclical), and Passenger Vehicles (featuring over 70% share of India's Electric Vehicle market).",
      drivers: [
        { icon: "🏎️", label: "Jaguar Land Rover", share: "68% Revenue" },
        { icon: "🚚", label: "Commercial Trucks", share: "20% Revenue" },
        { icon: "⚡", label: "Electric Vehicles (EV)", share: "12% Revenue" }
      ],
      swot: {
        s: [
          "Absolute pioneer in Indian Electric Vehicles (Nexon EV, Tiago EV).",
          "Strong turnaround in global Jaguar Land Rover (JLR) sales, particularly Defender and Range Rover.",
          "High safety ratings (5-star Global NCAP) for passenger vehicle platforms."
        ],
        w: [
          "Cyclical nature of the commercial vehicle market impacting domestic profitability.",
          "Historically lower margins in the passenger car division compared to Maruti Suzuki.",
          "High capital expenditures needed to establish EV charging battery plants."
        ],
        o: [
          "Establishing 'Agratas' battery manufacturing factories to localize EV cell costs.",
          "Launching premium luxury electric SUVs under JLR's upcoming electric brand roadmap.",
          "Increasing commercial truck exports to Middle East, Africa, and Southeast Asia."
        ],
        t: [
          "Supply chain vulnerabilities in semiconductor microchips and battery minerals.",
          "Intense pricing wars from global EV makers (Hyundai, BYD) entering India.",
          "Fossil fuel phase-out policies raising R&D compliance costs rapidly."
        ]
      },
      financials: {
        margin: "8.5%",
        roe: "15.2%",
        debt: "0.82",
        eps: "₹48.90",
        years: ["2022", "2023", "2024", "2025"],
        revenue: [278000, 345000, 430000, 480000],
        profit: [-11000, 2400, 31000, 39000] // Shows turnaround from losses to heavy profits
      },
      aiSummary: {
        child: "Tata Motors is a toy maker for grown-ups! They make cool electric cars that plug into the wall to charge, and huge trucks that transport building blocks across the country. They also own the famous Jaguar and Land Rover luxury cars!",
        beginner: "Tata Motors is a major automaker. After struggling with debt and losses, it made a massive comeback by buying JLR and betting early on Electric Vehicles. It now controls the majority of India's electric car sales.",
        advanced: "Tata Motors is in the middle of a massive structural deleveraging cycle. The passenger vehicle EV segment operates as a high-growth startup, while the JLR division generates strong free cash flow due to demand for high-margin Range Rover models. Battery localization will expand margins."
      },
      competition: {
        summary: "Mainly competes with Maruti Suzuki, Hyundai in cars, and Mahindra & Mahindra in SUVs/commercials.",
        competitors: [
          { name: "Maruti Suzuki", share: "Market leader in petrol cars" },
          { name: "Mahindra & Mahindra", share: "SUV and tractor rival" },
          { name: "Ashok Leyland", share: "Main competitor in heavy trucks" }
        ]
      },
      risks: [
        "Slowing global sales of JLR vehicles in China/Europe.",
        "Increased price discounting by passenger vehicle competitors.",
        "Delays in setting up charging grids slowing mass EV adoption."
      ]
    }
  };

  // ================= 3. SEARCH & AUTOCOMPLETE ENGINE =================
  const searchInput = document.getElementById('terminal-search-input');
  const clearBtn = document.getElementById('search-clear-btn');
  const autocompleteBox = document.getElementById('search-autocomplete-box');
  const quickPills = document.querySelectorAll('.suggest-pill');
  const welcomeScreen = document.getElementById('welcome-screen');
  const reportScreen = document.getElementById('stock-report-screen');
  const featuredStockList = document.getElementById('featured-stock-list');
  const recentPillsContainer = document.getElementById('recent-pills-container');

  // Load featured stock list in sidebar
  const loadFeaturedList = () => {
    featuredStockList.innerHTML = '';
    Object.keys(STOCKS_DB).forEach(symbol => {
      const stock = STOCKS_DB[symbol];
      const li = document.createElement('li');
      li.innerHTML = `
        <button class="stock-list-item-btn" data-symbol="${symbol}">
          <span>${stock.name.split(' ')[0]}</span>
          <span class="symbol">${symbol}</span>
        </button>
      `;
      featuredStockList.appendChild(li);
    });

    // Add click listeners to sidebar buttons
    document.querySelectorAll('.stock-list-item-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const symbol = btn.getAttribute('data-symbol');
        selectStock(symbol);
        closeMobileSidebar();
      });
    });
  };

  // Load search history from localStorage
  const getSearchHistory = () => {
    try {
      return JSON.parse(localStorage.getItem('term_search_history')) || [];
    } catch(e) {
      return [];
    }
  };

  const saveSearchHistory = (symbol) => {
    let history = getSearchHistory();
    history = history.filter(s => s !== symbol); // remove duplicate
    history.unshift(symbol); // add to front
    history = history.slice(0, 5); // limit to 5
    localStorage.setItem('term_search_history', JSON.stringify(history));
    renderRecentPills();
  };

  const renderRecentPills = () => {
    recentPillsContainer.innerHTML = '';
    const history = getSearchHistory();
    
    if (history.length === 0) {
      recentPillsContainer.innerHTML = '<span class="no-history-text">No recent searches</span>';
      return;
    }

    history.forEach(symbol => {
      if (STOCKS_DB[symbol]) {
        const span = document.createElement('span');
        span.className = 'history-pill';
        span.textContent = symbol;
        span.addEventListener('click', () => {
          selectStock(symbol);
        });
        recentPillsContainer.appendChild(span);
      }
    });
  };

  // Render suggestion autocomplete list
  const showAutocomplete = (query) => {
    autocompleteBox.innerHTML = '';
    if (!query) {
      autocompleteBox.style.display = 'none';
      return;
    }

    const filtered = Object.keys(STOCKS_DB).filter(symbol => {
      const stock = STOCKS_DB[symbol];
      return symbol.toLowerCase().includes(query.toLowerCase()) || 
             stock.name.toLowerCase().includes(query.toLowerCase());
    });

    if (filtered.length === 0) {
      autocompleteBox.innerHTML = '<div style="padding: 12px 18px; font-size: 0.8rem; color: var(--text-dark);">No stocks found</div>';
      autocompleteBox.style.display = 'block';
      return;
    }

    filtered.forEach(symbol => {
      const stock = STOCKS_DB[symbol];
      const btn = document.createElement('button');
      btn.className = 'autocomplete-item';
      btn.innerHTML = `
        <span>${stock.name}</span>
        <span class="item-sym">${symbol}</span>
      `;
      btn.addEventListener('click', () => {
        selectStock(symbol);
        searchInput.value = '';
        clearBtn.style.display = 'none';
        autocompleteBox.style.display = 'none';
      });
      autocompleteBox.appendChild(btn);
    });

    autocompleteBox.style.display = 'block';
  };

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const query = e.target.value.trim();
      if (query) {
        clearBtn.style.display = 'block';
      } else {
        clearBtn.style.display = 'none';
      }
      showAutocomplete(query);
    });

    // Close autocomplete on click outside
    document.addEventListener('click', (e) => {
      if (!searchInput.contains(e.target) && !autocompleteBox.contains(e.target)) {
        autocompleteBox.style.display = 'none';
      }
    });

    clearBtn.addEventListener('click', () => {
      searchInput.value = '';
      clearBtn.style.display = 'none';
      autocompleteBox.style.display = 'none';
      searchInput.focus();
    });
  }

  // Bind hot pills click
  quickPills.forEach(pill => {
    pill.addEventListener('click', () => {
      const symbol = pill.getAttribute('data-symbol');
      selectStock(symbol);
    });
  });

  // Bind welcome screen stock triggers
  document.querySelectorAll('.stock-trigger').forEach(trigger => {
    trigger.addEventListener('click', () => {
      const symbol = trigger.getAttribute('data-symbol');
      selectStock(symbol);
    });
  });


  // ================= 4. STOCK SELECT & DETAILS INJECTOR =================
  let currentActiveStock = null;
  let currentActiveMode = localStorage.getItem('ai_summary_mode') || 'child';

  const selectStock = (symbol) => {
    const stock = STOCKS_DB[symbol];
    if (!stock) return;

    currentActiveStock = stock;
    saveSearchHistory(symbol);

    // 1. Highlight in sidebar list
    document.querySelectorAll('.stock-list-item-btn').forEach(btn => {
      if (btn.getAttribute('data-symbol') === symbol) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    // 2. Hide welcome, show report screen
    welcomeScreen.style.display = 'none';
    reportScreen.style.display = 'flex';

    // 3. Inject basic data
    document.getElementById('report-logo-char').textContent = symbol.charAt(0);
    document.getElementById('report-company-name').textContent = stock.name;
    document.getElementById('report-symbol-tag').textContent = `NSE: ${symbol}`;
    document.getElementById('report-sector').textContent = stock.sector;
    document.getElementById('report-industry').textContent = stock.industry;
    document.getElementById('report-hq').textContent = stock.hq;
    document.getElementById('report-price').textContent = stock.price;
    document.getElementById('report-change').textContent = stock.change;
    
    // Set change color
    const changeEl = document.getElementById('report-change');
    if (stock.isGreen) {
      changeEl.className = 'change green';
    } else {
      changeEl.className = 'change red';
    }

    document.getElementById('report-business-model').textContent = stock.businessModel;
    document.getElementById('report-ceo').textContent = stock.ceo;
    document.getElementById('report-directors').textContent = stock.directors;
    document.getElementById('report-competition-summary').textContent = stock.competition.summary;
    document.getElementById('disclaimer-company-name').textContent = stock.name;

    // 4. Inject Revenue Drivers
    const driversContainer = document.getElementById('report-drivers-list');
    driversContainer.innerHTML = '';
    stock.drivers.forEach(d => {
      const div = document.createElement('div');
      div.className = 'driver-pill';
      div.innerHTML = `
        <span class="icon">${d.icon}</span>
        <strong>${d.label}</strong>
        <span>${d.share}</span>
      `;
      driversContainer.appendChild(div);
    });

    // 5. Inject SWOT bullets
    const injectSwot = (id, bullets) => {
      const container = document.getElementById(id);
      container.innerHTML = '';
      bullets.forEach(b => {
        const li = document.createElement('li');
        li.textContent = b;
        container.appendChild(li);
      });
    };
    injectSwot('report-swot-s', stock.swot.s);
    injectSwot('report-swot-w', stock.swot.w);
    injectSwot('report-swot-o', stock.swot.o);
    injectSwot('report-swot-t', stock.swot.t);

    // 6. Inject Financial Stats
    document.getElementById('report-margin').textContent = stock.financials.margin;
    document.getElementById('report-roe').textContent = stock.financials.roe;
    document.getElementById('report-debt').textContent = stock.financials.debt;
    document.getElementById('report-eps').textContent = stock.financials.eps;

    // 7. Render SVGs Revenue & Profit bars
    renderSVGBars('revenue-trend-svg', stock.financials.years, stock.financials.revenue, '#10b981');
    renderSVGBars('profit-trend-svg', stock.financials.years, stock.financials.profit, '#8b5cf6');

    // 8. Inject AI Summary text based on current active mode
    updateAiSummaryText();

    // 9. Inject Competitors list
    const competitorsContainer = document.getElementById('report-competitors-list');
    competitorsContainer.innerHTML = '';
    stock.competition.competitors.forEach(c => {
      const div = document.createElement('div');
      div.className = 'competitor-row';
      div.innerHTML = `
        <span class="c-name">${c.name}</span>
        <span class="c-stat">${c.share}</span>
      `;
      competitorsContainer.appendChild(div);
    });

    // 10. Inject Risks list
    const risksContainer = document.getElementById('report-risks-list');
    risksContainer.innerHTML = '';
    stock.risks.forEach(r => {
      const li = document.createElement('li');
      li.textContent = r;
      risksContainer.appendChild(li);
    });

    // 11. Update MacBook Terminal Metrics & Interactive Timeframe Chart
    if (typeof updateMacBookMetrics === 'function') {
      updateMacBookMetrics(stock, symbol);
    }
    if (typeof renderAdvChart === 'function') {
      renderAdvChart(symbol, currentActiveTimeframe);
    }

    // Scroll main panel to top
    document.getElementById('terminal-screen-content').scrollTop = 0;
  };

  // SVG bar rendering helper
  const renderSVGBars = (svgId, years, values, color) => {
    const svg = document.getElementById(svgId);
    svg.innerHTML = '';

    const maxVal = Math.max(...values);
    const width = 240;
    const height = 120;
    const paddingLeft = 35;
    const paddingTop = 15;
    const paddingBottom = 20;

    const chartHeight = height - paddingTop - paddingBottom;
    const chartWidth = width - paddingLeft - 10;
    
    const barWidth = chartWidth / years.length - 10;

    // Draw Y-axis grid ticks (3 horizontal lines)
    for (let i = 0; i <= 2; i++) {
      const yVal = paddingTop + (chartHeight / 2) * i;
      const tickLine = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      tickLine.setAttribute('x1', paddingLeft);
      tickLine.setAttribute('y1', yVal);
      tickLine.setAttribute('x2', width - 10);
      tickLine.setAttribute('y2', yVal);
      tickLine.setAttribute('stroke', 'rgba(255, 255, 255, 0.05)');
      tickLine.setAttribute('stroke-dasharray', '3,3');
      svg.appendChild(tickLine);

      // Y-axis label text
      const yLabelVal = Math.round(maxVal - (maxVal / 2) * i);
      const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      text.setAttribute('x', paddingLeft - 6);
      text.setAttribute('y', yVal + 3);
      text.setAttribute('text-anchor', 'end');
      text.setAttribute('font-size', '7px');
      text.setAttribute('fill', 'var(--text-dark)');
      text.setAttribute('font-family', 'sans-serif');
      // format to K if too big
      text.textContent = yLabelVal >= 1000 ? (yLabelVal / 1000).toFixed(0) + 'K' : yLabelVal;
      svg.appendChild(text);
    }

    // Draw bars
    years.forEach((year, index) => {
      const val = values[index];
      const barHeight = (val / maxVal) * chartHeight;
      const x = paddingLeft + index * (chartWidth / years.length) + 5;
      const y = height - paddingBottom - barHeight;

      // Create rect element
      const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
      rect.setAttribute('x', x);
      rect.setAttribute('y', y);
      rect.setAttribute('width', barWidth);
      rect.setAttribute('height', barHeight);
      rect.setAttribute('fill', color);
      rect.setAttribute('rx', '2');
      rect.setAttribute('opacity', '0.8');

      // Add simple hover scale animation
      rect.addEventListener('mouseenter', () => rect.setAttribute('opacity', '1'));
      rect.addEventListener('mouseleave', () => rect.setAttribute('opacity', '0.8'));
      svg.appendChild(rect);

      // Label value on top of bar
      const valText = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      valText.setAttribute('x', x + barWidth / 2);
      valText.setAttribute('y', y - 4);
      valText.setAttribute('text-anchor', 'middle');
      valText.setAttribute('font-size', '6.5px');
      valText.setAttribute('font-weight', '700');
      valText.setAttribute('fill', 'var(--text-main)');
      valText.textContent = val >= 1000 ? (val / 1000).toFixed(0) + 'K' : val;
      svg.appendChild(valText);

      // X-axis label year
      const yearText = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      yearText.setAttribute('x', x + barWidth / 2);
      yearText.setAttribute('y', height - 8);
      yearText.setAttribute('text-anchor', 'middle');
      yearText.setAttribute('font-size', '8px');
      yearText.setAttribute('fill', 'var(--text-dark)');
      yearText.textContent = year;
      svg.appendChild(yearText);
    });

    // Base axes line
    const baseLine = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    baseLine.setAttribute('x1', paddingLeft);
    baseLine.setAttribute('y1', height - paddingBottom);
    baseLine.setAttribute('x2', width - 10);
    baseLine.setAttribute('y2', height - paddingBottom);
    baseLine.setAttribute('stroke', 'var(--border-glass-bright)');
    svg.appendChild(baseLine);
  };

  // AI Summary Switcher
  const updateAiSummaryText = () => {
    if (!currentActiveStock) return;
    const summaryText = currentActiveStock.aiSummary[currentActiveMode];
    document.getElementById('report-ai-summary-text').textContent = summaryText;
  };

  const modeButtons = document.querySelectorAll('#ai-mode-toggle-group .mode-toggle-btn');
  modeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      modeButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const mode = btn.getAttribute('data-mode');
      currentActiveMode = mode;
      localStorage.setItem('ai_summary_mode', mode);
      updateAiSummaryText();
    });
  });

  // Sync mode toggle active button state on launch
  modeButtons.forEach(btn => {
    if (btn.getAttribute('data-mode') === currentActiveMode) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });


  // ================= 5. COLLAPSIBLE MOBILE SIDEBAR =================
  const sidebar = document.getElementById('terminal-sidebar');
  const sidebarToggle = document.getElementById('sidebar-toggle');
  const sidebarClose = document.getElementById('sidebar-close-btn');
  const sidebarOverlay = document.getElementById('sidebar-overlay');

  const openMobileSidebar = () => {
    sidebar.classList.add('open');
    sidebarOverlay.classList.add('active');
  };

  const closeMobileSidebar = () => {
    sidebar.classList.remove('open');
    sidebarOverlay.classList.remove('active');
  };

  if (sidebarToggle) sidebarToggle.addEventListener('click', openMobileSidebar);
  if (sidebarClose) sidebarClose.addEventListener('click', closeMobileSidebar);
  if (sidebarOverlay) sidebarOverlay.addEventListener('click', closeMobileSidebar);


  // ================= 7. MACBOOK TERMINAL & GUILD ARENA ENGINE =================

  // --- A. Tab Switching (MacBook Terminal vs Guilds Arena) ---
  const tabBtnResearch = document.getElementById('tab-btn-research');
  const tabBtnGuilds = document.getElementById('tab-btn-guilds');
  const viewResearch = document.getElementById('advanced-research-view');
  const viewGuilds = document.getElementById('guilds-arena-view');

  const switchView = (targetView) => {
    if (targetView === 'guilds-arena-view') {
      if (tabBtnGuilds) tabBtnGuilds.classList.add('active');
      if (tabBtnResearch) tabBtnResearch.classList.remove('active');
      if (viewResearch) viewResearch.style.display = 'none';
      if (viewGuilds) viewGuilds.style.display = 'block';
    } else {
      if (tabBtnResearch) tabBtnResearch.classList.add('active');
      if (tabBtnGuilds) tabBtnGuilds.classList.remove('active');
      if (viewGuilds) viewGuilds.style.display = 'none';
      if (viewResearch) viewResearch.style.display = 'block';
    }
  };

  if (tabBtnResearch) {
    tabBtnResearch.addEventListener('click', () => switchView('advanced-research-view'));
  }
  if (tabBtnGuilds) {
    tabBtnGuilds.addEventListener('click', () => switchView('guilds-arena-view'));
  }

  // --- B. MacBook Financial Metrics & Interactive Timeframe Chart ---
  const METRICS_ENRICHMENT = {
    RELIANCE: {
      marketCap: "₹20.15L Cr", rank: "#1 in Indian Equities",
      pe: "26.8x", peSub: "Sector Median: 29.4x (Fairly Valued)",
      range52w: "₹2,220 - ₹3,024", rangeThumb: 72,
      divYield: "0.38%", divSub: "Payout Ratio: 12.4%",
      moat: "Wide Moat ★★★★★", moatSub: "Cost Advantage & Scale"
    },
    TCS: {
      marketCap: "₹14.85L Cr", rank: "#2 in Indian Equities",
      pe: "28.4x", peSub: "Sector Median: 31.2x (Quality Leader)",
      range52w: "₹3,312 - ₹4,592", rangeThumb: 65,
      divYield: "1.42%", divSub: "Payout Ratio: 44.5% (High Dividend)",
      moat: "Wide Moat ★★★★★", moatSub: "High Switching Costs & Global Scale"
    },
    INFY: {
      marketCap: "₹7.82L Cr", rank: "#4 in Indian Equities",
      pe: "24.6x", peSub: "Sector Median: 31.2x (Attractive)",
      range52w: "₹1,350 - ₹1,950", rangeThumb: 80,
      divYield: "2.15%", divSub: "Payout Ratio: 52.0%",
      moat: "Narrow Moat ★★★★☆", moatSub: "Digital Cloud Capabilities"
    },
    HDFCBANK: {
      marketCap: "₹12.40L Cr", rank: "#3 in Indian Equities",
      pe: "18.9x", peSub: "Sector Median: 19.5x (Attractive P/B)",
      range52w: "₹1,363 - ₹1,794", rangeThumb: 60,
      divYield: "1.18%", divSub: "Payout Ratio: 22.0%",
      moat: "Wide Moat ★★★★★", moatSub: "Lowest Cost of CASA Capital"
    },
    SBIN: {
      marketCap: "₹7.45L Cr", rank: "#5 in Indian Equities",
      pe: "11.2x", peSub: "Sector Median: 14.8x (Deep Value)",
      range52w: "₹555 - ₹898", rangeThumb: 84,
      divYield: "1.75%", divSub: "Government Backed & High Dividend",
      moat: "Wide Moat ★★★★★", moatSub: "Largest Branch & Deposit Network"
    },
    TATAMOTORS: {
      marketCap: "₹3.65L Cr", rank: "#11 in Indian Equities",
      pe: "15.8x", peSub: "Sector Median: 22.4x (EV Growth Play)",
      range52w: "₹620 - ₹1,179", rangeThumb: 76,
      divYield: "0.62%", divSub: "Reinvesting Free Cash Flow in EV",
      moat: "Narrow Moat ★★★★☆", moatSub: "70%+ Indian Electric Car Share"
    }
  };

  let currentActiveTimeframe = '1D';

  const updateMacBookMetrics = (stock, symbol) => {
    const data = METRICS_ENRICHMENT[symbol] || {
      marketCap: "₹1.50L Cr", rank: "Top 50 NSE",
      pe: "22.5x", peSub: "Sector Median: 25.0x",
      range52w: "₹450 - ₹780", rangeThumb: 55,
      divYield: "1.10%", divSub: "Healthy Payout",
      moat: "Narrow Moat ★★★★☆", moatSub: "Established Brand"
    };

    const elCap = document.getElementById('adv-market-cap');
    const elRank = document.getElementById('adv-market-rank');
    const elPe = document.getElementById('adv-pe-ratio');
    const elPeSub = document.getElementById('adv-pe-sub');
    const el52w = document.getElementById('adv-52w-range');
    const el52wThumb = document.getElementById('adv-52w-thumb');
    const elDiv = document.getElementById('adv-div-yield');
    const elDivSub = document.getElementById('adv-div-sub');
    const elMoat = document.getElementById('adv-moat-rating');
    const elMoatSub = document.getElementById('adv-moat-sub');
    const elChartSymbol = document.getElementById('adv-chart-symbol');

    if (elCap) elCap.textContent = data.marketCap;
    if (elRank) elRank.textContent = data.rank;
    if (elPe) elPe.textContent = data.pe;
    if (elPeSub) elPeSub.textContent = data.peSub;
    if (el52w) el52w.textContent = data.range52w;
    if (el52wThumb) el52wThumb.style.left = `${data.rangeThumb}%`;
    if (elDiv) elDiv.textContent = data.divYield;
    if (elDivSub) elDivSub.textContent = data.divSub;
    if (elMoat) elMoat.textContent = data.moat;
    if (elMoatSub) elMoatSub.textContent = data.moatSub;
    if (elChartSymbol) elChartSymbol.textContent = `NSE: ${symbol}`;
  };

  // Render Interactive Price SVG Chart
  const renderAdvChart = (symbol, tf = '1D') => {
    const chartPath = document.getElementById('adv-chart-path');
    const chartArea = document.getElementById('adv-chart-area');
    if (!chartPath) return;

    // Seeded coordinate simulation based on symbol + timeframe
    const symCode = (symbol || 'RELIANCE').charCodeAt(0);
    const tfCode = (tf || '1D').charCodeAt(0);
    const seed = (symCode * 13 + tfCode * 17) % 90;

    const basePrices = [
      { x: 0, y: 120 + (seed % 15) },
      { x: 100, y: 110 - (seed % 12) },
      { x: 200, y: 125 - (seed % 20) },
      { x: 300, y: 95 + (seed % 16) },
      { x: 400, y: 85 - (seed % 14) },
      { x: 500, y: 70 + (seed % 18) },
      { x: 600, y: 65 - (seed % 10) },
      { x: 700, y: 50 + (seed % 12) },
      { x: 800, y: 35 + (seed % 10) }
    ];

    let d = `M ${basePrices[0].x} ${basePrices[0].y}`;
    for (let i = 1; i < basePrices.length; i++) {
      const prev = basePrices[i - 1];
      const curr = basePrices[i];
      const cp1x = prev.x + (curr.x - prev.x) / 2;
      const cp1y = prev.y;
      const cp2x = prev.x + (curr.x - prev.x) / 2;
      const cp2y = curr.y;
      d += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${curr.x} ${curr.y}`;
    }

    chartPath.setAttribute('d', d);
    if (chartArea) {
      chartArea.setAttribute('d', `${d} L 800 180 L 0 180 Z`);
    }
  };

  // Timeframe selector buttons
  const tfBtns = document.querySelectorAll('#adv-timeframe-selector .tf-btn');
  tfBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tfBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentActiveTimeframe = btn.getAttribute('data-tf');
      const activeSymbol = currentActiveStock ? currentActiveStock.symbol : 'RELIANCE';
      renderAdvChart(activeSymbol, currentActiveTimeframe);
    });
  });

  // --- C. Social Guilds & Private ROI Battle Rooms ---
  let selectedCash = 500000;
  const cashBtns = document.querySelectorAll('#room-cash-selector .cash-pill-btn');
  cashBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      cashBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedCash = parseInt(btn.getAttribute('data-cash')) || 500000;
    });
  });

  // Toast Notification Helper
  const showToast = (message) => {
    let toast = document.getElementById('txp-global-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'txp-global-toast';
      toast.style.position = 'fixed';
      toast.style.bottom = '30px';
      toast.style.right = '30px';
      toast.style.background = 'rgba(15, 23, 42, 0.95)';
      toast.style.border = '1px solid #10b981';
      toast.style.color = '#ffffff';
      toast.style.padding = '12px 20px';
      toast.style.borderRadius = '12px';
      toast.style.boxShadow = '0 10px 30px rgba(0,0,0,0.5), 0 0 15px rgba(16,185,129,0.3)';
      toast.style.fontFamily = 'var(--font-body)';
      toast.style.fontSize = '0.85rem';
      toast.style.fontWeight = '600';
      toast.style.zIndex = '99999';
      toast.style.display = 'flex';
      toast.style.alignItems = 'center';
      toast.style.gap = '8px';
      toast.style.transition = 'all 0.3s ease';
      document.body.appendChild(toast);
    }
    toast.innerHTML = message;
    toast.style.opacity = '1';
    toast.style.transform = 'translateY(0)';
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(20px)';
    }, 3500);
  };

  // Feature A: Create Room Form
  const createRoomForm = document.getElementById('create-room-form');
  const roomGeneratedBox = document.getElementById('room-generated-box');
  const displayRoomCode = document.getElementById('display-room-code');
  const activeRoomTitle = document.getElementById('active-room-title');
  const activeRoomBase = document.getElementById('active-room-base');
  let currentRoomCode = 'TXP-TITANS-8842';
  let currentRoomName = 'College Titans';

  if (createRoomForm) {
    createRoomForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameInput = document.getElementById('room-name-input');
      currentRoomName = (nameInput && nameInput.value.trim()) || 'Alpha Arena';
      
      const cleanSlug = currentRoomName.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6) || 'ROOM';
      const randomCode = Math.floor(1000 + Math.random() * 9000);
      currentRoomCode = `TXP-${cleanSlug}-${randomCode}`;

      if (displayRoomCode) displayRoomCode.textContent = currentRoomCode;
      if (roomGeneratedBox) roomGeneratedBox.style.display = 'block';
      if (activeRoomTitle) activeRoomTitle.textContent = currentRoomName;
      if (activeRoomBase) activeRoomBase.textContent = `₹${selectedCash.toLocaleString('en-IN')}`;

      showToast(`🎉 Room <strong>${currentRoomName}</strong> created! Code: <strong>${currentRoomCode}</strong>`);
    });
  }

  // Feature C: Copy Invite Action
  const copyInviteToClipboard = (btn) => {
    const inviteText = `🔥 You've been invited to battle in '${currentRoomName}' on TradeXP!\n💰 Base Virtual Capital: ₹${selectedCash.toLocaleString('en-IN')}\n🎟️ Join with Room Code: ${currentRoomCode}\n👉 https://trade-xp.vercel.app/research?room=${currentRoomCode}`;

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(inviteText).then(() => {
        showToast(`📋 Invite code <strong>${currentRoomCode}</strong> copied to clipboard!`);
        if (btn) {
          const originalText = btn.innerHTML;
          btn.innerHTML = '✓ Copied to Clipboard!';
          setTimeout(() => btn.innerHTML = originalText, 2500);
        }
      }).catch(() => {
        prompt('Copy your battle invite code:', currentRoomCode);
      });
    } else {
      prompt('Copy your battle invite code:', currentRoomCode);
    }
  };

  const btnCopyInvite = document.getElementById('btn-copy-invite');
  const btnInviteBannerCopy = document.getElementById('btn-invite-banner-copy');
  if (btnCopyInvite) btnCopyInvite.addEventListener('click', () => copyInviteToClipboard(btnCopyInvite));
  if (btnInviteBannerCopy) btnInviteBannerCopy.addEventListener('click', () => copyInviteToClipboard(btnInviteBannerCopy));

  // Join Room button
  const btnJoinRoom = document.getElementById('btn-join-room');
  const joinCodeInput = document.getElementById('join-code-input');
  if (btnJoinRoom && joinCodeInput) {
    btnJoinRoom.addEventListener('click', () => {
      const code = joinCodeInput.value.trim();
      if (!code) {
        showToast('⚠️ Please enter a valid room code!');
        return;
      }
      showToast(`⚔️ Connected to Room <strong>${code}</strong>! Syncing leaderboard...`);
      if (activeRoomTitle) activeRoomTitle.textContent = `Arena: ${code}`;
    });
  }

  // Live Activity Feed simulated rotation
  const battleFeedList = document.getElementById('battle-feed-list');
  const simulatedFeedEvents = [
    { icon: '🟢', text: '<strong>Sneha Nair</strong> opened a swing position in INFY (+₹8,500 unrealized)' },
    { icon: '⚡', text: '<strong>Aarav Sharma</strong> triggered stop-loss discipline on SBIN (-0.8% loss cut)' },
    { icon: '🏆', text: '<strong>Vansh Pratap</strong> hit new personal high-water mark: +18.2% ROI!' },
    { icon: '🚀', text: '<strong>Rohan Mehta</strong> bought 50 lots of NIFTY Call Option' }
  ];
  let feedIndex = 0;
  setInterval(() => {
    if (!battleFeedList || (viewGuilds && viewGuilds.style.display === 'none')) return;
    const evt = simulatedFeedEvents[feedIndex % simulatedFeedEvents.length];
    feedIndex++;
    const li = document.createElement('li');
    li.className = 'battle-feed-item';
    li.style.animation = 'fadeInDown 0.3s ease';
    li.innerHTML = `<span>${evt.icon}</span><span>${evt.text}</span>`;
    battleFeedList.insertBefore(li, battleFeedList.firstChild);
    if (battleFeedList.children.length > 5) {
      battleFeedList.removeChild(battleFeedList.lastChild);
    }
  }, 7000);


  // ================= 6. INITIALIZATION RUN =================
  loadFeaturedList();
  renderRecentPills();

  // Initial chart & metrics render for default stock
  updateMacBookMetrics(STOCKS_DB.RELIANCE, 'RELIANCE');
  renderAdvChart('RELIANCE', '1D');

  // If initial search parameter in URL, parse it (e.g. ?symbol=TCS)
  const urlParams = new URLSearchParams(window.location.search);
  const startSymbol = urlParams.get('symbol');
  if (startSymbol && STOCKS_DB[startSymbol.toUpperCase()]) {
    selectStock(startSymbol.toUpperCase());
  }

  // Check if URL has ?view=guilds or ?room=
  const initialRoom = urlParams.get('room');
  const initialView = urlParams.get('view');
  if (initialView === 'guilds' || initialRoom) {
    switchView('guilds-arena-view');
    if (initialRoom && joinCodeInput) {
      joinCodeInput.value = initialRoom;
    }
  }

});
