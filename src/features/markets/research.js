/* 
================================================================
   TRADEXP RESEARCH TERMINAL LOGIC
   Features:
   - TradingView Lightweight Charts (Candlesticks, Line, Volume, 20 EMA)
   - Real-time Crosshair OHLC Tooltip Banner
   - Top 10 Indian Conglomerates with Vector Brand Logos & Ratios
   - Interactive Sector Filter Company Explorer
   - Side-by-Side Indian Bluechips Comparison Engine
   - SWOT Matrix, Financial Health Meters, AI Coach Summaries
   - Social Guild Battles & Private ROI Arena Engine
================================================================
*/

document.addEventListener('DOMContentLoaded', () => {

  // ================= 1. STATE & THEME SYNC =================
  const themeToggleBtn = document.getElementById('theme-toggle');
  
  if (window.TradeXPTheme) {
    window.addEventListener('tradexp:themechange', (e) => {
      if (researchTvChart && e.detail && e.detail.theme) {
        applyChartTheme(e.detail.theme);
      }
    });
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', (e) => {
      e.preventDefault();
      if (window.TradeXPTheme && typeof window.TradeXPTheme.toggleTheme === 'function') {
        const newTheme = window.TradeXPTheme.toggleTheme();
        if (researchTvChart) {
          applyChartTheme(newTheme);
        }
      } else {
        const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
        const targetTheme = currentTheme === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', targetTheme);
        localStorage.setItem('theme', targetTheme);
        localStorage.setItem('tradexp_theme', targetTheme);
        if (researchTvChart) {
          applyChartTheme(targetTheme);
        }
      }
    });
  }

  // ================= 2. RESEARCH DATABASE (10 INDIAN HEAVYWEIGHTS) =================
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
      return1Y: "+24.6%",
      logoSvg: `<svg viewBox="0 0 40 40" class="company-logo-svg"><circle cx="20" cy="20" r="18" fill="#003399"/><path d="M12 28 L20 12 L28 28 Z" fill="#E31837"/><circle cx="20" cy="22" r="4" fill="#FFFFFF"/></svg>`,
      ceo: "Mukesh Ambani (CMD)",
      chairman: "Mukesh Ambani",
      directors: "Nita Ambani, Isha Ambani, Akash Ambani, Anant Ambani",
      businessModel: "Reliance operates a highly diversified structure. Traditional petrochemicals and refining generate massive cash flows, strategically reinvested to build market dominance in 5G telecommunications (Jio) and organized retail (Reliance Retail).",
      drivers: [
        { icon: "⛽", label: "O2C Refining & Petrochemicals", share: "52% Revenue" },
        { icon: "📱", label: "Jio Infocomm (5G & Cloud)", share: "28% Revenue" },
        { icon: "🛒", label: "Reliance Retail Stores", share: "20% Revenue" }
      ],
      swot: {
        s: [
          "Dominant market position in telecom (Jio) with over 470M subscribers.",
          "World's largest, most complex refining hub in Jamnagar with high Gross Refining Margins.",
          "India's largest retail footprint spanning 18,500+ physical stores."
        ],
        w: [
          "High capital expenditures for 5G spectrum and retail store expansion.",
          "Significant sensitivity to global refining and petrochemical crack spreads.",
          "Conglomerate structure with minority holdings across multiple holding entities."
        ],
        o: [
          "Massive pivot to Green Energy via 4 Giga-factories in Gujarat (Solar & Hydrogen).",
          "Potential value-unlocking IPO listings for Jio and Retail subsidiaries.",
          "Expansion of enterprise AI compute and cloud services in India."
        ],
        t: [
          "Volatility in global crude oil prices impacting petrochemical spreads.",
          "Intense competition in renewable clean energy and retail e-commerce.",
          "Regulatory price caps or tariff intervention on telecom data services."
        ]
      },
      financials: {
        marketCap: "₹20.15L Cr",
        rank: "#1 in Indian Equities",
        pe: "26.8x",
        peSector: "29.4x (Fairly Valued)",
        pb: "2.35x",
        roe: "12.8%",
        roce: "14.6%",
        debt: "0.38",
        debtStatus: "🟢 Safe / Low Leverage",
        margin: "18.5%",
        eps: "₹94.20",
        divYield: "0.38% (Payout: 12.4%)",
        range52w: "₹2,220 - ₹3,024",
        rangeThumb: 72,
        moat: "Wide Moat ★★★★★",
        moatSub: "Refining Scale & Telecom Duopoly",
        years: ["2022", "2023", "2024", "2025"],
        revenue: [698000, 789000, 890000, 975000],
        profit: [61000, 67000, 73000, 81000]
      },
      aiSummary: {
        child: "Reliance is like a giant shopping basket filled with many items: gas stations, telecom networks, and supermarkets. If one item has a slow year, the others keep the family rich!",
        beginner: "Reliance is India's most valuable company. It reinvests profits from its oil refineries into high-growth consumer businesses like Jio 5G and supermarkets, providing steady cash flow.",
        advanced: "Reliance deploys a classic cash-cow to growth-engine capital allocation model. Strong GRMs fund massive CAPEX into Jio and Retail. Green energy transition offers long-term optionality."
      },
      competition: {
        summary: "Competes with Indian Oil in energy, Bharti Airtel in telecom, and DMart & Amazon in retail.",
        competitors: [
          { name: "Bharti Airtel (Telecom)", share: "34% Market Share" },
          { name: "Avenue Supermarts (Retail)", share: "Nearest Grocery Rival" },
          { name: "Indian Oil (O2C)", share: "Public Sector Energy Giant" }
        ]
      },
      risks: [
        "Slowing rural consumer spending impacting retail margins.",
        "Refining margins compression due to global economic slowdown.",
        "Delays in commercializing green hydrogen electrolyzer plants."
      ]
    },

    TCS: {
      symbol: "TCS",
      name: "Tata Consultancy Services Ltd.",
      sector: "IT",
      industry: "Software & Digital Transformation",
      hq: "Mumbai, Maharashtra",
      price: "₹3,940.00",
      change: "+0.85%",
      isGreen: true,
      return1Y: "+19.4%",
      logoSvg: `<svg viewBox="0 0 40 40" class="company-logo-svg"><rect width="40" height="40" rx="8" fill="#0F172A"/><path d="M10 14 H30 M20 14 V30" stroke="#0076CE" stroke-width="4.5" stroke-linecap="round"/><path d="M26 22 L32 28" stroke="#6956F5" stroke-width="3" stroke-linecap="round"/></svg>`,
      ceo: "K. Krithivasan",
      chairman: "N. Chandrasekaran",
      directors: "Aarthi Subramanian, Don Callahan, Rajesh Gopinathan",
      businessModel: "TCS is India's premier IT consulting giant. Operating on an asset-light, high-human-capital delivery model, it builds enterprise software, cloud migrations, and generative AI systems for Fortune 500 banks, airlines, and retailers.",
      drivers: [
        { icon: "🏦", label: "Banking, Financial & BFSI", share: "38% Revenue" },
        { icon: "☁️", label: "Cloud & Generative AI", share: "34% Revenue" },
        { icon: "🛍️", label: "Retail & Consumer Goods", share: "28% Revenue" }
      ],
      swot: {
        s: [
          "Global engineering workforce of 600,000+ top software developers.",
          "Tata Group heritage ensuring exemplary corporate governance and client trust.",
          "Industry-leading operational margins (24-26%) with near 100% free cash flow conversion."
        ],
        w: [
          "High geographical concentration, with 50%+ revenues originating in North America.",
          "Wage inflation and employee retention costs during tech hiring cycles.",
          "Slower decision-making cycles on multi-billion dollar mega-deals."
        ],
        o: [
          "Exploding enterprise demand for Generative AI and automated cybersecurity.",
          "Large consolidation deals as global enterprises cut legacy IT vendors.",
          "Rapid growth in European and Middle Eastern public cloud deployments."
        ],
        t: [
          "Recessionary headwinds in US & European banking institutions delaying IT spends.",
          "Protectionist visa policies (like US H-1B quotas) raising onshore billing costs.",
          "Fast-evolving autonomous coding AI replacing basic manual maintenance tasks."
        ]
      },
      financials: {
        marketCap: "₹14.25L Cr",
        rank: "#2 in Indian Equities",
        pe: "28.4x",
        peSector: "31.2x (Quality Leader)",
        pb: "13.2x",
        roe: "48.2%",
        roce: "56.4%",
        debt: "0.02",
        debtStatus: "🟢 Virtually Debt Free",
        margin: "25.8%",
        eps: "₹132.40",
        divYield: "1.45% (Payout: 48.0%)",
        range52w: "₹3,312 - ₹4,592",
        rangeThumb: 65,
        moat: "Wide Moat ★★★★★",
        moatSub: "High Switching Costs & Global Delivery",
        years: ["2022", "2023", "2024", "2025"],
        revenue: [191000, 225000, 240000, 260000],
        profit: [38000, 42000, 46000, 52000]
      },
      aiSummary: {
        child: "TCS is a team of brilliant computer wizards who build programs for banks and airlines around the globe. They don't need factories, just clever minds!",
        beginner: "TCS is India's top software exporter. It enjoys rock-solid profitability because it helps foreign companies modernize their software without taking debt.",
        advanced: "TCS boasts fortress balance-sheet characteristics with zero net debt, negative working capital, and unmatched client switching costs. Generative AI integration offers margin durability."
      },
      competition: {
        summary: "Competes globally with Accenture, and domestically with Infosys, Wipro, and HCLTech.",
        competitors: [
          { name: "Infosys", share: "Second Largest Indian IT" },
          { name: "Accenture", share: "Global Consulting Giant" },
          { name: "HCL Technologies", share: "Infrastructure Services Peer" }
        ]
      },
      risks: [
        "Delays in client discretionary IT budgets in North America.",
        "Foreign exchange currency fluctuations between USD, EUR, and INR.",
        "Rapid changes in enterprise software architectures."
      ]
    },

    INFY: {
      symbol: "INFY",
      name: "Infosys Limited",
      sector: "IT",
      industry: "Enterprise AI & Cloud Transformation",
      hq: "Bengaluru, Karnataka",
      price: "₹1,860.00",
      change: "+1.15%",
      isGreen: true,
      return1Y: "+28.4%",
      logoSvg: `<svg viewBox="0 0 40 40" class="company-logo-svg"><rect width="40" height="40" rx="8" fill="#007CC3"/><text x="20" y="26" font-family="'Outfit', sans-serif" font-weight="800" font-size="16" fill="#FFFFFF" text-anchor="middle">infy</text></svg>`,
      ceo: "Salil Parekh",
      chairman: "Nandan Nilekani",
      directors: "Kiran Mazumdar-Shaw, Bobby Parikh, D. Sundaram",
      businessModel: "Infosys provides digital transformation, enterprise software migration, and cloud AI architecture. It delivers high-margin services to Fortune 500 enterprises using automated delivery centers across India and on-site client consulting hubs.",
      drivers: [
        { icon: "💸", label: "Financial Services & Insurance", share: "30% Revenue" },
        { icon: "🌐", label: "Topaz AI & Cloud Solutions", share: "46% Revenue" },
        { icon: "🏭", label: "Manufacturing & Retail", share: "24% Revenue" }
      ],
      swot: {
        s: [
          "Pioneering brand equity with strong client loyalty in Europe and the Americas.",
          "High dividend and buyback payout track record (>85% free cash flow returned).",
          "Proprietary AI suite 'Infosys Topaz' driving premium billing realizations."
        ],
        w: [
          "Operating margins slightly lower than TCS due to higher sales and marketing overhead.",
          "Elevated talent attrition rates during software hiring booms.",
          "Discretionary consulting packages sensitive to quarterly macro shifts."
        ],
        o: [
          "Accelerating migration to cloud architectures among Fortune 500 banks.",
          "Targeted acquisitions of specialized domain consulting boutiques in Germany and US.",
          "Scaling AI campus recruitment hubs across Tier-2 Indian universities."
        ],
        t: [
          "Subcontractor cost inflation during strict offshore delivery periods.",
          "Geopolitical tensions and protectionist international outsourcing laws.",
          "Automated developer agent platforms lowering billable developer hours."
        ]
      },
      financials: {
        marketCap: "₹7.75L Cr",
        rank: "#4 in Indian Equities",
        pe: "26.4x",
        peSector: "31.2x (Attractive)",
        pb: "8.40x",
        roe: "31.8%",
        roce: "38.5%",
        debt: "0.04",
        debtStatus: "🟢 Virtually Debt Free",
        margin: "21.4%",
        eps: "₹68.50",
        divYield: "2.15% (Payout: 52.0%)",
        range52w: "₹1,350 - ₹1,950",
        rangeThumb: 80,
        moat: "Narrow Moat ★★★★☆",
        moatSub: "Brand Trust & Repeat Client Business",
        years: ["2022", "2023", "2024", "2025"],
        revenue: [121000, 146000, 153000, 168000],
        profit: [22100, 24000, 26200, 29800]
      },
      aiSummary: {
        child: "Infosys is like an architect for computers. If a foreign company wants a secure website or wants to store files safely in the cloud, Infosys builds it for them!",
        beginner: "Infosys is famous for pioneering India's tech revolution. It generates steady foreign currency profits and rewards investors with consistent cash dividends.",
        advanced: "Infosys trades at an attractive relative valuation discount to TCS. Its aggressive bet on the Topaz AI suite and strong margin defense through automation provides solid downside support."
      },
      competition: {
        summary: "Competes with TCS, Accenture, and Cognizant across US and European markets.",
        competitors: [
          { name: "TCS", share: "Market Leader in Indian IT" },
          { name: "Cognizant", share: "US-Listed Offshore Peer" },
          { name: "Wipro", share: "Tier-1 Domestic Competitor" }
        ]
      },
      risks: [
        "Slowdown in discretionary digital transformation contracts.",
        "Wage pressure in specialized AI and cybersecurity engineering.",
        "US cross-border travel and visa approval constraints."
      ]
    },

    HDFCBANK: {
      symbol: "HDFCBANK",
      name: "HDFC Bank Limited",
      sector: "Banking",
      industry: "Retail & Corporate Commercial Banking",
      hq: "Mumbai, Maharashtra",
      price: "₹1,645.00",
      change: "+1.20%",
      isGreen: true,
      return1Y: "+14.5%",
      logoSvg: `<svg viewBox="0 0 40 40" class="company-logo-svg"><rect width="40" height="40" rx="8" fill="#004C8F"/><rect x="14" y="14" width="12" height="12" fill="#ED1C24"/><rect x="18" y="8" width="4" height="24" fill="#FFFFFF"/><rect x="8" y="18" width="24" height="4" fill="#FFFFFF"/></svg>`,
      ceo: "Sashidhar Jagdishan",
      chairman: "Atanu Chakraborty",
      directors: "Kaizad Bharucha, Renu Karnad, Sandeep Singhal",
      businessModel: "HDFC Bank is India's largest private sector bank. It borrows low-cost deposits through savings and current accounts (CASA) and lends them as retail mortgages, auto loans, credit cards, and corporate credit at wider margins.",
      drivers: [
        { icon: "💳", label: "Retail & Consumer Lending", share: "45% Assets" },
        { icon: "🏢", label: "Corporate & Wholesale Banking", share: "40% Assets" },
        { icon: "🏛️", label: "Treasury & Transaction Fees", share: "15% Income" }
      ],
      swot: {
        s: [
          "Unmatched physical banking network of 8,500+ branches and 21,000+ ATMs across India.",
          "Lowest cost of funds supported by a deep retail CASA deposit base.",
          "Pristine asset quality with Gross NPAs consistently kept under 1.4%."
        ],
        w: [
          "Merger with parent HDFC Ltd temporarily compressed Net Interest Margins (NIM).",
          "High operational expenditure associated with rapid branch expansion.",
          "Deposit growth lag during monetary tightening cycles."
        ],
        o: [
          "Cross-selling banking products to legacy HDFC mortgage holders.",
          "Untapped market expansion into semi-urban and rural Indian districts.",
          "Monetization of digital payment flows through unified PayZapp ecosystem."
        ],
        t: [
          "Fierce private banking competition from ICICI Bank and Axis Bank.",
          "Regulatory tightening on credit card and unsecured personal loan risk weights.",
          "Retail deposits moving into mutual funds and direct equities."
        ]
      },
      financials: {
        marketCap: "₹12.50L Cr",
        rank: "#3 in Indian Equities",
        pe: "18.9x",
        peSector: "19.5x (Attractive P/B)",
        pb: "2.65x",
        roe: "16.8%",
        roce: "14.2%",
        debt: "7.80",
        debtStatus: "🔵 Capital Optimized (Bank Leverage)",
        margin: "17.2%",
        eps: "₹88.50",
        divYield: "1.25% (Payout: 22.0%)",
        range52w: "₹1,363 - ₹1,794",
        rangeThumb: 65,
        moat: "Wide Moat ★★★★★",
        moatSub: "Lowest Cost CASA & Branch Network",
        years: ["2022", "2023", "2024", "2025"],
        revenue: [157000, 192000, 235000, 290000],
        profit: [36900, 44100, 60800, 68500]
      },
      aiSummary: {
        child: "HDFC Bank is like India's biggest secure piggy bank. Millions of people keep their savings safe in it, and the bank lends that money to buy cars and homes, earning interest!",
        beginner: "HDFC Bank is the benchmark for private banking in India. It is famous for lending money very carefully so that it rarely suffers from bad loans.",
        advanced: "HDFC Bank represents a rare compounder trading at reasonable valuations following the mega-merger. NIM compression has troughed, and retail cross-selling will unlock operating leverage."
      },
      competition: {
        summary: "Competes with ICICI Bank, State Bank of India (SBI), and Axis Bank.",
        competitors: [
          { name: "ICICI Bank", share: "Closest Private Rival" },
          { name: "SBI", share: "Public Sector Market Leader" },
          { name: "Kotak Mahindra Bank", share: "Premium Retail Player" }
        ]
      },
      risks: [
        "Temporary compression of Net Interest Margins under tight liquidity.",
        "Increased cost of gathering retail deposits.",
        "Macro default risks if interest rates stay higher for longer."
      ]
    },

    ICICIBANK: {
      symbol: "ICICIBANK",
      name: "ICICI Bank Limited",
      sector: "Banking",
      industry: "Retail Banking & Wealth Management",
      hq: "Mumbai, Maharashtra",
      price: "₹1,235.00",
      change: "+1.95%",
      isGreen: true,
      return1Y: "+31.2%",
      logoSvg: `<svg viewBox="0 0 40 40" class="company-logo-svg"><circle cx="20" cy="20" r="18" fill="#B02A30"/><circle cx="20" cy="13" r="3.5" fill="#F58220"/><path d="M17 19 H23 V29 H17 Z" fill="#FFFFFF"/></svg>`,
      ceo: "Sandeep Bakhshi",
      chairman: "Girish Chandra Chaturvedi",
      directors: "Uday Chitale, Radhakrishnan Nair, Vibha Paul Rishi",
      businessModel: "ICICI Bank offers high-growth retail banking, corporate loans, and merchant finance. Driven by its flagship 'iMobile' platform, it generates high Net Interest Margins and substantial fee income from credit cards and wealth management.",
      drivers: [
        { icon: "🏠", label: "Retail Loans & Mortgages", share: "54% Assets" },
        { icon: "🏭", label: "Wholesale & Business Banking", share: "30% Assets" },
        { icon: "💸", label: "Wealth & Subsidiary Dividends", share: "16% Income" }
      ],
      swot: {
        s: [
          "Class-leading Return on Equity (ROE > 18%) driven by NIM expansion.",
          "Industry-leading digital banking stack with superior mobile UX.",
          "Disciplined underwriting strategy avoiding stressed corporate groups."
        ],
        w: [
          "Moderate sensitivity to corporate bond market yield movements.",
          "Higher fee structure compared to public sector state banks.",
          "Growing competition in prime credit card market share."
        ],
        o: [
          "Gaining market share in high-yield unsecured retail loans.",
          "Expanding corporate salary banking accounts through digital APIs.",
          "Monetizing leading insurance and asset management subsidiaries."
        ],
        t: [
          "RBI guidelines tightening liquidity ratios and unsecured lending capital buffers.",
          "Fintech disintermediation in retail credit and buy-now-pay-later services.",
          "Macroeconomic economic slowdown cooling private sector loan demand."
        ]
      },
      financials: {
        marketCap: "₹8.70L Cr",
        rank: "#5 in Indian Equities",
        pe: "17.4x",
        peSector: "19.5x (Industry Leader)",
        pb: "2.85x",
        roe: "18.4%",
        roce: "15.8%",
        debt: "7.20",
        debtStatus: "🔵 Capital Optimized (Bank Leverage)",
        margin: "18.9%",
        eps: "₹62.40",
        divYield: "0.85% (Payout: 18.0%)",
        range52w: "₹980 - ₹1,320",
        rangeThumb: 75,
        moat: "Wide Moat ★★★★★",
        moatSub: "Digital Leadership & Risk Underwriting",
        years: ["2022", "2023", "2024", "2025"],
        revenue: [121000, 158000, 186000, 210000],
        profit: [23300, 31900, 40900, 48500]
      },
      aiSummary: {
        child: "ICICI Bank is a super-smart digital helper. Its mobile app makes sending money, taking loans, and buying treats as smooth as playing a mobile game!",
        beginner: "ICICI Bank is the fastest-growing private bank in India. Under its current management, it delivers higher profits and better margins than its competitors.",
        advanced: "ICICI Bank is firing on all cylinders with ROE above 18% and expanding NIMs. Its focus on 'Risk-Calibrated Core Operating Profit' has structurally lowered credit costs."
      },
      competition: {
        summary: "Mainly competes with HDFC Bank and Axis Bank in private banking.",
        competitors: [
          { name: "HDFC Bank", share: "Private Sector Benchmark" },
          { name: "Axis Bank", share: "Key Private Challenger" },
          { name: "Kotak Mahindra Bank", share: "Wealth Banking Peer" }
        ]
      },
      risks: [
        "Unsecured retail loan defaults if macro interest rates spike.",
        "Intense deposit pricing wars lowering net interest spreads.",
        "Heightened cyber security and transaction volume pressures."
      ]
    },

    SBIN: {
      symbol: "SBIN",
      name: "State Bank of India",
      sector: "Banking",
      industry: "Public Sector Banking & National Finance",
      hq: "Mumbai, Maharashtra",
      price: "₹815.50",
      change: "+0.45%",
      isGreen: true,
      return1Y: "+42.8%",
      logoSvg: `<svg viewBox="0 0 40 40" class="company-logo-svg"><circle cx="20" cy="20" r="18" fill="#280071"/><circle cx="20" cy="18" r="9" fill="#00B1EB"/><rect x="18.5" y="18" width="3" height="15" fill="#280071"/></svg>`,
      ceo: "Dinesh Kumar Khara",
      chairman: "Dinesh Kumar Khara",
      directors: "Challa Sreenivasulu Setty, Alok Kumar Choudhary",
      businessModel: "SBI is the largest commercial bank in India with over 22% total banking asset market share. Sovereign-backed, it finances India's major infrastructure projects, agriculture, and government schemes, while holding 22,000+ branches.",
      drivers: [
        { icon: "🏛️", label: "Govt & Infrastructure Finance", share: "42% Assets" },
        { icon: "👥", label: "Retail & Agriculture Lending", share: "40% Assets" },
        { icon: "🪙", label: "Treasury & Subsidiary Dividends", share: "18% Assets" }
      ],
      swot: {
        s: [
          "Dominant network of 22,000+ branches reaching every corner of India.",
          "Implicit sovereign government backing ensuring absolute depositor trust.",
          "Enormous subsidiary value across SBI Mutual Fund, SBI Life, and SBI Cards."
        ],
        w: [
          "Higher proportion of priority sector and rural agricultural loans.",
          "Lower operational efficiency per employee compared to private sector peers.",
          "High wage revision and pension liability overheads."
        ],
        o: [
          "Rapid digital adoption via the YONO mobile platform (50M+ active users).",
          "Financing national highways, green energy corridors, and semiconductor hubs.",
          "Value unlocking through potential subsidiary IPOs and commercial real estate."
        ],
        t: [
          "Political pressures for agricultural loan waivers and restructured advances.",
          "Talent attrition of specialized digital professionals to private firms.",
          "Regulatory tightening on credit provisioning safety buffers."
        ]
      },
      financials: {
        marketCap: "₹7.45L Cr",
        rank: "#6 in Indian Equities",
        pe: "11.2x",
        peSector: "14.8x (Deep Value)",
        pb: "1.45x",
        roe: "16.1%",
        roce: "12.8%",
        debt: "14.20",
        debtStatus: "🔵 Public Sector Leverage",
        margin: "12.5%",
        eps: "₹72.80",
        divYield: "1.75% (Payout: 20.0%)",
        range52w: "₹555 - ₹898",
        rangeThumb: 84,
        moat: "Wide Moat ★★★★★",
        moatSub: "Sovereign Trust & 22,000 Branches",
        years: ["2022", "2023", "2024", "2025"],
        revenue: [305000, 350000, 395000, 440000],
        profit: [31600, 50200, 61000, 71500]
      },
      aiSummary: {
        child: "SBI is the grandfather of all banks in India. It is huge, has branches in nearly every village, and the government protects everyone's money inside it!",
        beginner: "SBI is India's government-backed banking giant. It holds almost a quarter of all deposits in the nation and is enjoying record profits as its bad loans have vanished.",
        advanced: "SBI represents the macroeconomic proxy of India. Its corporate credit cycle is pristine, ROE is holding above 16%, and it trades at a deep valuation discount to private peers."
      },
      competition: {
        summary: "Competes with HDFC Bank and major public sector institutions.",
        competitors: [
          { name: "HDFC Bank", share: "Private Banking Giant" },
          { name: "Punjab National Bank", share: "Second Largest Public Bank" },
          { name: "Bank of Baroda", share: "Key Public Sector Rival" }
        ]
      },
      risks: [
        "Sudden infrastructure loan default write-offs.",
        "Wage revision expenditures compressing operating margins.",
        "Asset quality pressure in personal loan portfolios."
      ]
    },

    TATAMOTORS: {
      symbol: "TATAMOTORS",
      name: "Tata Motors Limited",
      sector: "Automobile",
      industry: "Commercial Vehicles & Electric Cars",
      hq: "Mumbai, Maharashtra",
      price: "₹975.25",
      change: "+2.50%",
      isGreen: true,
      return1Y: "+48.5%",
      logoSvg: `<svg viewBox="0 0 40 40" class="company-logo-svg"><rect width="40" height="40" rx="8" fill="#1E293B"/><ellipse cx="20" cy="20" rx="16" ry="12" fill="none" stroke="#005A9C" stroke-width="2.5"/><path d="M14 15 Q20 25 26 15" fill="none" stroke="#38BDF8" stroke-width="3" stroke-linecap="round"/></svg>`,
      ceo: "Shailesh Chandra",
      chairman: "N. Chandrasekaran",
      directors: "Guenter Butschek, Om Prakash Bhatt, Hanne Birgitte Sorensen",
      businessModel: "Tata Motors manufactures passenger cars, trucks, and luxury SUVs. It operates three high-performing pillars: Jaguar Land Rover (JLR premium global cash cow), Commercial Vehicles (domestic truck leader), and Passenger Electric Vehicles (70%+ Indian EV market share).",
      drivers: [
        { icon: "🏎️", label: "Jaguar Land Rover (JLR)", share: "68% Revenue" },
        { icon: "🚚", label: "Commercial Trucks & Buses", share: "20% Revenue" },
        { icon: "⚡", label: "Electric Vehicles (EV Market Leader)", share: "12% Revenue" }
      ],
      swot: {
        s: [
          "Dominant pioneer in Indian Electric Vehicles (Nexon EV, Punch EV, Curvv).",
          "Exceptional turnaround at JLR driven by high-margin Defender and Range Rover sales.",
          "Highest safety ratings (5-star Bharat NCAP) creating strong consumer brand loyalty."
        ],
        w: [
          "Cyclical commercial truck sector sensitive to domestic freight volumes.",
          "High capital requirements to build battery localized giga-factories.",
          "Supply chain vulnerabilities in automotive microchips and battery minerals."
        ],
        o: [
          "Demerger into two listed entities unlocking separate commercial and passenger values.",
          "Setting up the Agratas battery gigafactory to drastically cut battery costs.",
          "Expanding commercial vehicle exports to Latin America and the Middle East."
        ],
        t: [
          "Aggressive price discounting by global EV giants entering India.",
          "Geopolitical slowdown in European and Chinese luxury vehicle shipments.",
          "Stricter vehicle emission and safety compliance mandates."
        ]
      },
      financials: {
        marketCap: "₹3.65L Cr",
        rank: "#11 in Indian Equities",
        pe: "15.8x",
        peSector: "22.4x (EV Growth Play)",
        pb: "3.85x",
        roe: "19.2%",
        roce: "18.5%",
        debt: "0.45",
        debtStatus: "🟢 Rapid Deleveraging Cycle",
        margin: "12.8%",
        eps: "₹61.50",
        divYield: "0.65% (Payout: 14.0%)",
        range52w: "₹620 - ₹1,179",
        rangeThumb: 76,
        moat: "Narrow Moat ★★★★☆",
        moatSub: "70%+ Indian Electric Car Market Share",
        years: ["2022", "2023", "2024", "2025"],
        revenue: [278000, 345000, 430000, 495000],
        profit: [-11000, 2400, 31000, 42000]
      },
      aiSummary: {
        child: "Tata Motors builds cool electric cars that charge from the wall, and big trucks that deliver supplies. They also own the famous luxury Range Rover cars!",
        beginner: "Tata Motors made an unbelievable comeback from heavy debt. Today, it rules the Indian electric car market and makes huge profits selling luxury Range Rovers.",
        advanced: "Tata Motors has successfully navigated a structural deleveraging cycle to reach near net-zero automotive debt. The upcoming demerger will unlock pure-play EV and CV multiples."
      },
      competition: {
        summary: "Competes with Maruti Suzuki in cars, and Mahindra & Mahindra in SUVs.",
        competitors: [
          { name: "Maruti Suzuki", share: "Petrol Car Leader" },
          { name: "Mahindra & Mahindra", share: "SUV and Farm Rival" },
          { name: "Ashok Leyland", share: "Heavy Commercial Peer" }
        ]
      },
      risks: [
        "Slowing global sales of JLR models in European and Chinese markets.",
        "Increased price competition from global electric car manufacturers.",
        "Raw material inflation in copper, lithium, and automotive steel."
      ]
    },

    LT: {
      symbol: "LT",
      name: "Larsen & Toubro Limited",
      sector: "Automobile", // Infra & Capital Goods
      industry: "EPC Infrastructure, Heavy Engineering & Defence",
      hq: "Mumbai, Maharashtra",
      price: "₹3,620.00",
      change: "+1.85%",
      isGreen: true,
      return1Y: "+32.4%",
      logoSvg: `<svg viewBox="0 0 40 40" class="company-logo-svg"><circle cx="20" cy="20" r="18" fill="#002B49"/><circle cx="20" cy="20" r="15" fill="none" stroke="#FFD100" stroke-width="2"/><text x="20" y="25" font-family="'Outfit', sans-serif" font-weight="900" font-size="14" fill="#FFFFFF" text-anchor="middle">L&T</text></svg>`,
      ceo: "S. N. Subrahmanyan",
      chairman: "S. N. Subrahmanyan",
      directors: "R. Shankar Raman, Subramanian Sarma, S. V. Desai",
      businessModel: "L&T is India's preeminent engineering and infrastructure builder. It designs and constructs complex national megaprojects: airports, bullet trains, green hydrogen plants, nuclear reactors, and defense missile systems, backed by its tech subsidiaries (LTIMindtree).",
      drivers: [
        { icon: "🏗️", label: "Infrastructure Megaprojects", share: "50% Revenue" },
        { icon: "💻", label: "IT & Technology Services", share: "32% Revenue" },
        { icon: "🚀", label: "Defence & Heavy Engineering", share: "18% Revenue" }
      ],
      swot: {
        s: [
          "Record order book of ₹4.75 Lakh Crore providing 3+ years of revenue predictability.",
          "Unrivaled technical execution capability across the Middle East and India.",
          "Sole domestic builder for critical defense systems and space launch platforms."
        ],
        w: [
          "High working capital requirements in complex government EPC projects.",
          "Sensitivity of fixed-price contracts to steel and cement raw material price spikes.",
          "Subcontractor labor dependencies on remote infrastructure sites."
        ],
        o: [
          "Massive allocations under India's National Infrastructure Pipeline (NIP).",
          "Building green hydrogen electrolyzers and domestic semiconductor testing hubs.",
          "High-margin international naval warship construction and export contracts."
        ],
        t: [
          "Geopolitical instability in Middle East EPC territories.",
          "Delays in government land acquisition stalling project billing cycles.",
          "Strict global carbon compliance mandates on thermal energy projects."
        ]
      },
      financials: {
        marketCap: "₹4.98L Cr",
        rank: "#8 in Indian Equities",
        pe: "33.5x",
        peSector: "35.2x (Quality Leader)",
        pb: "5.10x",
        roe: "16.8%",
        roce: "18.2%",
        debt: "0.85",
        debtStatus: "🟢 Safe Infrastructure Ratio",
        margin: "11.5%",
        eps: "₹108.20",
        divYield: "0.95% (Payout: 32.0%)",
        range52w: "₹2,840 - ₹3,948",
        rangeThumb: 70,
        moat: "Wide Moat ★★★★★",
        moatSub: "Unmatched Megaproject Execution Scale",
        years: ["2022", "2023", "2024", "2025"],
        revenue: [156500, 183300, 221100, 252000],
        profit: [8670, 10470, 13060, 15800]
      },
      aiSummary: {
        child: "L&T is India's master builder. If India wants a giant airport, a rocket launching pad, or a high-speed bullet train, L&T draws the plan and builds it!",
        beginner: "L&T is the backbone of India's infrastructure boom. Whenever the government spends billions building highways, ports, and defense weapons, L&T wins the work.",
        advanced: "L&T possesses an engineering monopoly in complex EPC execution. Its record order book provides multi-year revenue visibility, while non-core divestments steadily expand ROE."
      },
      competition: {
        summary: "Competes with BHEL, Tata Projects, and global EPC firms in the Middle East.",
        competitors: [
          { name: "Tata Projects", share: "Domestic EPC Peer" },
          { name: "BHEL", share: "Public Heavy Engineering Giant" },
          { name: "Afcons Infrastructure", share: "Civil Construction Rival" }
        ]
      },
      risks: [
        "Steel and raw material price spikes compressing contract margins.",
        "Delays in government client payments extending working capital cycles."
      ]
    },

    ITC: {
      symbol: "ITC",
      name: "ITC Limited",
      sector: "FMCG",
      industry: "FMCG, Foods, Cigarettes, Agri & Paperboards",
      hq: "Kolkata, West Bengal",
      price: "₹505.00",
      change: "+0.65%",
      isGreen: true,
      return1Y: "+18.2%",
      logoSvg: `<svg viewBox="0 0 40 40" class="company-logo-svg"><rect width="40" height="40" rx="8" fill="#8B0000"/><polygon points="20,8 32,32 8,32" fill="none" stroke="#FFD700" stroke-width="2.5"/><text x="20" y="27" font-family="'Outfit', sans-serif" font-weight="900" font-size="11" fill="#FFFFFF" text-anchor="middle">ITC</text></svg>`,
      ceo: "Sanjiv Puri",
      chairman: "Sanjiv Puri",
      directors: "Hemant Bhargava, David Robert Simpson, Supratim Dutta",
      businessModel: "ITC commands over 75% market share in India's legal cigarette industry. It reinvests its immense tobacco free cash flow to build leading consumer brands (Aashirvaad, Sunfeast, Bingo!), sustainable paperboards, and farm-to-table agri products.",
      drivers: [
        { icon: "🚬", label: "Cigarettes (High Margin Cash Cow)", share: "42% Revenue / 80% Profit" },
        { icon: "🌾", label: "FMCG Foods & Personal Care", share: "28% Revenue" },
        { icon: "📦", label: "Agri-Business & Paperboards", share: "30% Revenue" }
      ],
      swot: {
        s: [
          "Unrivaled cigarette pricing power and rural distribution covering 7M+ outlets.",
          "FMCG non-cigarette consumer spend exceeding ₹30,000 Crore annually.",
          "Fortress balance sheet with zero debt and a generous dividend yield (~3%)."
        ],
        w: [
          "Ongoing regulatory tax risk from annual excise and tobacco GST revisions.",
          "Lower operating margins in newer FMCG packaged food lines compared to tobacco.",
          "Capital allocation drag from luxury hotel properties (now demerged)."
        ],
        o: [
          "Direct-to-consumer digital commerce and premium organic packaged staples.",
          "Scaling global exports of certified spices, agricultural crops, and nicotine salts.",
          "Structural margin expansion in FMCG as national scale advantages kick in."
        ],
        t: [
          "Regulatory curbs on single-stick sales or public smoking bans.",
          "Intense competition from FMCG multinationals like Nestlé, HUL, and Britannia.",
          "Contraband illicit cigarettes eating into legitimate industry volume."
        ]
      },
      financials: {
        marketCap: "₹6.32L Cr",
        rank: "#7 in Indian Equities",
        pe: "28.1x",
        peSector: "42.5x (Deep Valuation Discount)",
        pb: "7.80x",
        roe: "29.4%",
        roce: "38.5%",
        debt: "0.01",
        debtStatus: "🟢 Virtually Debt Free",
        margin: "36.5%",
        eps: "₹16.40",
        divYield: "2.95% (Payout: 80.0%)",
        range52w: "₹399 - ₹528",
        rangeThumb: 82,
        moat: "Wide Moat ★★★★★",
        moatSub: "75%+ Cigarette Monopoly & FMCG Reach",
        years: ["2022", "2023", "2024", "2025"],
        revenue: [60600, 70900, 76800, 84500],
        profit: [15500, 19100, 20400, 22800]
      },
      aiSummary: {
        child: "ITC makes the biscuits, noodles, and notebooks you use at school! It also has a secret treasure chest that pays big cash gifts called dividends to its owners every year!",
        beginner: "ITC is India's dividend champion. It sells beloved staples like Aashirvaad flour and Sunfeast biscuits, funded by its highly profitable tobacco franchise.",
        advanced: "ITC offers an all-weather defensive profile with an ~80% dividend payout. Stable cigarette taxation combined with de-bottlenecked FMCG margins creates steady compounding."
      },
      competition: {
        summary: "Competes with Hindustan Unilever, Britannia, and Godfrey Phillips.",
        competitors: [
          { name: "Hindustan Unilever", share: "India's Largest FMCG Peer" },
          { name: "Britannia Industries", share: "Biscuits & Bakery Leader" },
          { name: "Godfrey Phillips", share: "Tobacco Competitor" }
        ]
      },
      risks: [
        "Unfavorable GST cigarette tax adjustments.",
        "Sharp spikes in agricultural wheat and palm oil input costs."
      ]
    },

    BHARTIARTL: {
      symbol: "BHARTIARTL",
      name: "Bharti Airtel Limited",
      sector: "FMCG", // Telecom
      industry: "5G Telecommunications, Cloud & B2B Data",
      hq: "New Delhi, India",
      price: "₹1,680.00",
      change: "+1.25%",
      isGreen: true,
      return1Y: "+65.8%",
      logoSvg: `<svg viewBox="0 0 40 40" class="company-logo-svg"><rect width="40" height="40" rx="8" fill="#ED1C24"/><path d="M12 28 C12 18, 20 12, 28 12 C28 20, 20 28, 12 28 Z" fill="#FFFFFF"/></svg>`,
      ceo: "Gopal Vittal",
      chairman: "Sunil Bharti Mittal",
      directors: "Chua Sock Koong, Douglas Anderson, Manish Kejriwal",
      businessModel: "Bharti Airtel is a premier global communications provider with 500M+ subscribers across India and 14 African nations. It monetizes mobile 4G/5G data, high-bandwidth home broadband (Xstream), enterprise cloud (Airtel Business), and digital payments.",
      drivers: [
        { icon: "📱", label: "India Mobile Telecom (5G)", share: "56% Revenue" },
        { icon: "🌍", label: "Airtel Africa Operations", share: "26% Revenue" },
        { icon: "🏢", label: "Enterprise B2B & Data Centers", share: "18% Revenue" }
      ],
      swot: {
        s: [
          "Industry-highest Average Revenue Per User (ARPU > ₹215) with premium post-paid loyalty.",
          "Rapidly growing enterprise business connectivity and Nxtra hyperscale data centers.",
          "Disciplined 5G capital allocation driving explosive free cash flow conversion."
        ],
        w: [
          "Significant balance sheet debt associated with 5G spectrum auctions.",
          "African currency foreign exchange volatility (Nigerian Naira devaluations).",
          "Continuous capital expenditure requirements to maintain wireless network quality."
        ],
        o: [
          "Industry-wide mobile tariff hikes flowing directly to bottom-line profitability.",
          "Rapid expansion of Airtel Payments Bank and digital financial distribution.",
          "Surging demand for enterprise cybersecurity and cloud edge computing."
        ],
        t: [
          "Predatory tariff wars from competitor Reliance Jio.",
          "Regulatory spectrum usage charge disputes and AGR dues.",
          "Satellite direct-to-device internet networks bypassing ground towers."
        ]
      },
      financials: {
        marketCap: "₹9.85L Cr",
        rank: "#4 in Indian Equities",
        pe: "54.2x",
        peSector: "48.0x",
        pb: "8.90x",
        roe: "18.5%",
        roce: "15.8%",
        debt: "1.20",
        debtStatus: "🟡 Moderate 5G Capex Leverage",
        margin: "52.8%",
        eps: "₹28.50",
        divYield: "0.55% (Payout: 18.0%)",
        range52w: "₹910 - ₹1,780",
        rangeThumb: 88,
        moat: "Wide Moat ★★★★★",
        moatSub: "Highest ARPU & Telecom Duopoly",
        years: ["2022", "2023", "2024", "2025"],
        revenue: [116500, 139100, 150000, 172000],
        profit: [4250, 8350, 11200, 17200]
      },
      aiSummary: {
        child: "Airtel sends the invisible waves through the air so your phone can stream videos, play games, and talk with friends anywhere in the country!",
        beginner: "Airtel is India's premium telecom provider. Because its customers consume massive amounts of data and pay higher bills, its profits are multiplying.",
        advanced: "Airtel is compounding on structural tariff expansion. High operating leverage ensures that every ₹10 bump in ARPU translates almost entirely into incremental free cash flow."
      },
      competition: {
        summary: "Operates in a domestic duopoly with Reliance Jio, and Vodafone Idea in voice.",
        competitors: [
          { name: "Reliance Jio", share: "Market Volume Leader (40% share)" },
          { name: "Vodafone Idea", share: "Struggling Third Player" }
        ]
      },
      risks: [
        "Foreign exchange depreciation in African subsidiary territories.",
        "Delays in industry-wide mobile tariff revisions."
      ]
    }
  };

  // ================= 3. TRADINGVIEW LIGHTWEIGHT CHARTS INTEGRATION =================
  let researchTvChart = null;
  let researchCandleSeries = null;
  let researchLineSeries = null;
  let researchVolumeSeries = null;
  let researchEmaSeries = null;
  let currentActiveStock = null;
  let currentActiveTimeframe = '1D';
  let activeChartType = 'candle';
  let isEmaVisible = true;
  let isVolVisible = true;
  let currentActiveMode = localStorage.getItem('ai_summary_mode') || 'beginner';

  const getChartColors = () => {
    const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
    return {
      bg: 'transparent',
      text: isDark ? '#94a3b8' : '#475569',
      grid: isDark ? 'rgba(255, 255, 255, 0.04)' : 'rgba(0, 0, 0, 0.05)',
      border: isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.08)',
      crosshair: 'rgba(105, 86, 245, 0.5)'
    };
  };

  const applyChartTheme = (theme) => {
    if (!researchTvChart) return;
    const colors = getChartColors();
    researchTvChart.applyOptions({
      layout: { textColor: colors.text },
      grid: { vertLines: { color: colors.grid }, horzLines: { color: colors.grid } },
      rightPriceScale: { borderColor: colors.border },
      timeScale: { borderColor: colors.border }
    });
  };

  const getResponsiveChartHeight = () => {
    const w = window.innerWidth;
    if (w <= 640) return 360;
    if (w <= 991) return 420;
    return 480;
  };

  const initResearchTvChart = () => {
    const container = document.getElementById('research-tvchart');
    if (!container || typeof LightweightCharts === 'undefined') {
      return;
    }

    if (researchTvChart) {
      researchTvChart.remove();
      researchTvChart = null;
    }

    const colors = getChartColors();
    const chartHeight = container.clientHeight || getResponsiveChartHeight();

    researchTvChart = LightweightCharts.createChart(container, {
      width: container.clientWidth || 800,
      height: chartHeight,
      layout: {
        background: { type: 'solid', color: colors.bg },
        textColor: colors.text,
        fontFamily: "'Inter', sans-serif",
        fontSize: 11,
      },
      grid: {
        vertLines: { color: colors.grid },
        horzLines: { color: colors.grid },
      },
      crosshair: {
        vertLine: { color: colors.crosshair, width: 1, style: 2 },
        horzLine: { color: colors.crosshair, width: 1, style: 2 },
      },
      rightPriceScale: {
        borderColor: colors.border,
        scaleMargins: { top: 0.1, bottom: 0.22 },
      },
      timeScale: {
        borderColor: colors.border,
        timeVisible: true,
        secondsVisible: false,
      },
      // Keep wheel event uncaptured so page vertical scrolling is smooth and unblocked on Mac trackpads & mice
      handleScroll: { mouseWheel: false, pressedMouseMove: true, horzTouchDrag: true, vertTouchDrag: false },
      handleScale: { axisPressedMouseMove: true, mouseWheel: true, pinch: true },
    });

    researchCandleSeries = researchTvChart.addCandlestickSeries({
      upColor: '#12BFA5',
      downColor: '#FF6B87',
      borderVisible: false,
      wickUpColor: '#12BFA5',
      wickDownColor: '#FF6B87',
    });

    researchLineSeries = researchTvChart.addAreaSeries({
      topColor: 'rgba(18, 191, 165, 0.35)',
      bottomColor: 'rgba(18, 191, 165, 0.0)',
      lineColor: '#12BFA5',
      lineWidth: 2,
      visible: false,
    });

    researchVolumeSeries = researchTvChart.addHistogramSeries({
      priceFormat: { type: 'volume' },
      priceScaleId: '',
      scaleMargins: { top: 0.82, bottom: 0 },
    });

    researchEmaSeries = researchTvChart.addLineSeries({
      color: '#6956F5',
      lineWidth: 2,
      title: 'EMA 20',
    });

    // Crosshair hover listener to update live OHLC tooltips
    researchTvChart.subscribeCrosshairMove(param => {
      if (!param || !param.time || !param.seriesData) return;
      const candleData = param.seriesData.get(researchCandleSeries) || param.seriesData.get(researchLineSeries);
      if (candleData) {
        const o = candleData.open !== undefined ? candleData.open : candleData.value;
        const h = candleData.high !== undefined ? candleData.high : candleData.value;
        const l = candleData.low !== undefined ? candleData.low : candleData.value;
        const c = candleData.close !== undefined ? candleData.close : candleData.value;
        const elO = document.getElementById('ohlc-open');
        const elH = document.getElementById('ohlc-high');
        const elL = document.getElementById('ohlc-low');
        const elC = document.getElementById('ohlc-close');
        if (elO) elO.textContent = `₹${o.toFixed(2)}`;
        if (elH) elH.textContent = `₹${h.toFixed(2)}`;
        if (elL) elL.textContent = `₹${l.toFixed(2)}`;
        if (elC) elC.textContent = `₹${c.toFixed(2)}`;
      }
      const volData = param.seriesData.get(researchVolumeSeries);
      if (volData) {
        const elV = document.getElementById('ohlc-vol');
        if (elV) {
          const v = volData.value;
          elV.textContent = v >= 1000000 ? `${(v / 1000000).toFixed(2)}M` : `${(v / 1000).toFixed(0)}K`;
        }
      }
    });

    if (window.ResizeObserver) {
      const ro = new ResizeObserver(entries => {
        if (!entries || entries.length === 0 || !entries[0].contentRect) return;
        const w = entries[0].contentRect.width;
        const h = getResponsiveChartHeight();
        if (w > 0 && researchTvChart) {
          researchTvChart.applyOptions({ width: w, height: h });
        }
      });
      ro.observe(container);
    }
  };

  // Generate realistic OHLC candles + Volume + 20 EMA
  const generateResearchCandles = (symbol, tf = '1D') => {
    const stock = STOCKS_DB[symbol] || STOCKS_DB.RELIANCE;
    const basePrice = parseFloat(stock.price.replace(/[^0-9.]/g, '')) || 2450.0;
    
    let intervalSecs = 300; // 5m for 1D
    let candleCount = 60;
    if (tf === '1W') { intervalSecs = 3600; candleCount = 70; }
    if (tf === '1M') { intervalSecs = 86400; candleCount = 30; }
    if (tf === '1Y') { intervalSecs = 86400 * 3; candleCount = 60; }

    const now = Math.floor(Date.now() / 1000);
    const candles = [];
    const volumes = [];
    const emas = [];
    let curPrice = basePrice * 0.95;

    // Seed variations per symbol
    const symCode = symbol.charCodeAt(0) + symbol.length;

    for (let i = candleCount; i >= 0; i--) {
      const time = now - (i * intervalSecs);
      const wave = Math.sin((i + symCode) * 0.28) * 0.008;
      const noise = (Math.random() - 0.48) * 0.009;
      const drift = wave + noise;

      const o = parseFloat(curPrice.toFixed(2));
      const c = parseFloat(Math.max(basePrice * 0.6, curPrice * (1 + drift)).toFixed(2));
      const spread = Math.abs(c - o);
      const h = parseFloat((Math.max(o, c) + Math.random() * (spread * 0.6 + basePrice * 0.002)).toFixed(2));
      const l = parseFloat((Math.min(o, c) - Math.random() * (spread * 0.6 + basePrice * 0.002)).toFixed(2));
      curPrice = c;

      candles.push({ time, open: o, high: h, low: l, close: c });

      // Volume histogram
      const volBase = Math.floor(1500000 + Math.random() * 2500000);
      volumes.push({
        time,
        value: volBase,
        color: c >= o ? 'rgba(18, 191, 165, 0.45)' : 'rgba(255, 107, 135, 0.45)'
      });
    }

    // Calculate 20 EMA
    const k = 2 / (20 + 1);
    let emaVal = candles[0].close;
    candles.forEach((candle, idx) => {
      emaVal = candle.close * k + emaVal * (1 - k);
      if (idx >= 15) {
        emas.push({ time: candle.time, value: parseFloat(emaVal.toFixed(2)) });
      }
    });

    return { candles, volumes, emas };
  };

  let chartAbortController = null;

  const renderResearchTvChart = async (symbol, tf = '1D') => {
    if (!researchTvChart) {
      initResearchTvChart();
    }
    if (!researchTvChart) return;

    const loadingOverlay = document.getElementById('chart-loading-overlay');
    const loadingText = document.getElementById('chart-loading-text');
    const statusBadge = document.getElementById('adv-chart-status-badge');

    if (loadingOverlay) {
      if (loadingText) loadingText.textContent = `Loading ${symbol} (${tf}) Candles...`;
      loadingOverlay.style.display = 'flex';
    }

    if (statusBadge) {
      statusBadge.innerHTML = `<span class="pulse-dot" style="background:#6956F5;"></span>FETCHING MARKET DATA...`;
    }

    if (chartAbortController) {
      chartAbortController.abort();
    }
    chartAbortController = new AbortController();

    let fetchedData = null;
    try {
      const resp = await fetch(`/api/chart-data?symbol=${encodeURIComponent(symbol)}&range=${tf}`, {
        signal: chartAbortController.signal
      });
      if (resp.ok) {
        const json = await resp.json();
        if (json && json.status === 'success' && Array.isArray(json.candles) && json.candles.length > 0) {
          fetchedData = json;
        }
      }
    } catch (e) {
      if (e.name !== 'AbortError') {
        console.log('Real-time API fallback to local simulation engine:', e.message);
      }
    }

    let candles = [];
    let volumes = [];
    let emas = [];

    if (fetchedData && !fetchedData.isDemo) {
      candles = fetchedData.candles;
      volumes = fetchedData.volumes || [];

      // Calculate 20 EMA on genuine candles
      const k = 2 / (20 + 1);
      let emaVal = candles[0].close;
      candles.forEach((c, idx) => {
        emaVal = c.close * k + emaVal * (1 - k);
        if (idx >= Math.min(15, candles.length - 1)) {
          emas.push({ time: c.time, value: parseFloat(emaVal.toFixed(2)) });
        }
      });

      if (statusBadge) {
        statusBadge.innerHTML = `<span class="pulse-dot" style="background:#10B981;"></span>${fetchedData.dataStatusLabel || '15-Min Delayed Exchange Feed'}`;
      }
    } else {
      // High-precision synthetic simulation with seed based on symbol
      const sim = generateResearchCandles(symbol, tf);
      candles = sim.candles;
      volumes = sim.volumes;
      emas = sim.emas;

      if (statusBadge) {
        statusBadge.innerHTML = `<span class="pulse-dot" style="background:#F59E0B;"></span>SIMULATED DATA (Educational)`;
      }
    }

    if (loadingOverlay) {
      loadingOverlay.style.display = 'none';
    }

    if (researchCandleSeries) {
      researchCandleSeries.setData(candles);
    }
    if (researchLineSeries) {
      const lineData = candles.map(c => ({ time: c.time, value: c.close }));
      researchLineSeries.setData(lineData);
    }
    if (researchVolumeSeries) {
      researchVolumeSeries.setData(isVolVisible ? volumes : []);
    }
    if (researchEmaSeries) {
      researchEmaSeries.setData(isEmaVisible ? emas : []);
    }

    researchTvChart.timeScale().fitContent();

    // Update banner initial OHLC values to the latest candle
    const last = candles[candles.length - 1];
    if (last) {
      const elO = document.getElementById('ohlc-open');
      const elH = document.getElementById('ohlc-high');
      const elL = document.getElementById('ohlc-low');
      const elC = document.getElementById('ohlc-close');
      const elV = document.getElementById('ohlc-vol');
      if (elO) elO.textContent = `₹${last.open.toFixed(2)}`;
      if (elH) elH.textContent = `₹${last.high.toFixed(2)}`;
      if (elL) elL.textContent = `₹${last.low.toFixed(2)}`;
      if (elC) elC.textContent = `₹${last.close.toFixed(2)}`;
      if (elV) {
        const lastVol = volumes.length > 0 ? (volumes[volumes.length - 1]?.value || 2400000) : 2400000;
        elV.textContent = lastVol >= 1000000 ? `${(lastVol / 1000000).toFixed(2)}M` : `${(lastVol / 1000).toFixed(0)}K`;
      }
    }
  };

  // Bind Chart Mode Controls
  const btnCandle = document.getElementById('chart-type-candle');
  const btnLine = document.getElementById('chart-type-line');
  if (btnCandle && btnLine) {
    btnCandle.addEventListener('click', () => {
      btnCandle.classList.add('active');
      btnLine.classList.remove('active');
      activeChartType = 'candle';
      if (researchCandleSeries && researchLineSeries) {
        researchCandleSeries.applyOptions({ visible: true });
        researchLineSeries.applyOptions({ visible: false });
      }
    });
    btnLine.addEventListener('click', () => {
      btnLine.classList.add('active');
      btnCandle.classList.remove('active');
      activeChartType = 'line';
      if (researchCandleSeries && researchLineSeries) {
        researchCandleSeries.applyOptions({ visible: false });
        researchLineSeries.applyOptions({ visible: true });
      }
    });
  }

  // Bind Indicator Toggles
  const btnToggleEma = document.getElementById('toggle-ema-btn');
  const btnToggleVol = document.getElementById('toggle-vol-btn');
  if (btnToggleEma) {
    btnToggleEma.addEventListener('click', () => {
      isEmaVisible = !isEmaVisible;
      btnToggleEma.classList.toggle('active', isEmaVisible);
      if (researchEmaSeries) {
        researchEmaSeries.applyOptions({ visible: isEmaVisible });
      }
    });
  }
  if (btnToggleVol) {
    btnToggleVol.addEventListener('click', () => {
      isVolVisible = !isVolVisible;
      btnToggleVol.classList.toggle('active', isVolVisible);
      if (researchVolumeSeries) {
        researchVolumeSeries.applyOptions({ visible: isVolVisible });
      }
    });
  }

  // Bind Timeframe selectors
  const tfButtons = document.querySelectorAll('#adv-timeframe-selector .tf-btn');
  tfButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      tfButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentActiveTimeframe = btn.getAttribute('data-tf');
      const activeSymbol = currentActiveStock ? currentActiveStock.symbol : 'RELIANCE';
      renderResearchTvChart(activeSymbol, currentActiveTimeframe);
    });
  });


  // ================= 4. INTERACTIVE INDIAN COMPANY EXPLORER =================
  const explorerGrid = document.getElementById('company-explorer-grid');
  const sectorTabs = document.querySelectorAll('#company-sector-filter-tabs .sector-tab-btn');

  const renderCompanyExplorer = (sectorFilter = 'ALL') => {
    if (!explorerGrid) return;
    explorerGrid.innerHTML = '';

    const symbols = Object.keys(STOCKS_DB);
    const filtered = symbols.filter(sym => {
      if (sectorFilter === 'ALL') return true;
      const stock = STOCKS_DB[sym];
      if (sectorFilter === 'Banking') return stock.sector === 'Banking';
      if (sectorFilter === 'IT') return stock.sector === 'IT';
      if (sectorFilter === 'Conglomerate') return stock.sector === 'Conglomerate';
      if (sectorFilter === 'Automobile') return stock.sector === 'Automobile' || stock.industry.includes('Engineering');
      if (sectorFilter === 'FMCG') return stock.sector === 'FMCG' || stock.industry.includes('Telecommunications');
      return true;
    });

    filtered.forEach(symbol => {
      const stock = STOCKS_DB[symbol];
      const card = document.createElement('div');
      card.className = 'explorer-company-card';
      card.setAttribute('data-symbol', symbol);

      card.innerHTML = `
        <div class="card-top-identity">
          <div class="card-logo-info">
            <div class="card-company-logo">
              ${stock.logoSvg}
            </div>
            <div class="card-name-sym">
              <h4>${stock.name.split(' ')[0]} ${stock.name.split(' ')[1] || ''}</h4>
              <span class="sym-pill">NSE: ${symbol}</span>
            </div>
          </div>
          <span class="card-sector-pill">${stock.sector}</span>
        </div>

        <div class="card-price-row">
          <div>
            <span class="card-price-main">${stock.price}</span>
            <span class="change green" style="font-size: 0.75rem; margin-left: 6px;">${stock.change}</span>
          </div>
          <span class="live-change badge-emerald" style="font-size: 0.72rem;">1Y: ${stock.return1Y}</span>
        </div>

        <div class="card-metrics-grid">
          <div class="card-m-item">
            <span class="lbl">Mkt Cap</span>
            <span class="val">${stock.financials.marketCap}</span>
          </div>
          <div class="card-m-item">
            <span class="lbl">P/E</span>
            <span class="val">${stock.financials.pe}</span>
          </div>
          <div class="card-m-item">
            <span class="lbl">ROE</span>
            <span class="val" style="color: var(--primary);">${stock.financials.roe}</span>
          </div>
        </div>

        <div class="card-action-btns">
          <button type="button" class="btn-card-analyze" data-sym="${symbol}">Analyze Stock →</button>
          <button type="button" class="btn-card-compare" data-sym="${symbol}" title="Add to Comparison Tool">⚖️ Compare</button>
        </div>
      `;

      // Click to analyze
      card.querySelector('.btn-card-analyze').addEventListener('click', (e) => {
        e.stopPropagation();
        selectStock(symbol);
      });

      // Click to compare
      card.querySelector('.btn-card-compare').addEventListener('click', (e) => {
        e.stopPropagation();
        openCompanyComparison(symbol);
      });

      // Entire card click fallback
      card.addEventListener('click', () => {
        selectStock(symbol);
      });

      explorerGrid.appendChild(card);
    });
  };

  sectorTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      sectorTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const sec = tab.getAttribute('data-sector');
      renderCompanyExplorer(sec);
    });
  });


  // ================= 5. SIDE-BY-SIDE COMPANY COMPARISON TOOL =================
  const compareModal = document.getElementById('compare-modal-backdrop');
  const btnOpenCompare = document.getElementById('open-compare-btn');
  const btnCloseCompare = document.getElementById('close-compare-modal-btn');
  const compareSelect1 = document.getElementById('compare-select-1');
  const compareSelect2 = document.getElementById('compare-select-2');
  const compareTbody = document.getElementById('compare-tbody');
  const thComp1 = document.getElementById('th-comp-1');
  const thComp2 = document.getElementById('th-comp-2');
  const btnAnalyzeLeader = document.getElementById('btn-analyze-leader');

  const populateCompareDropdowns = () => {
    if (!compareSelect1 || !compareSelect2) return;
    compareSelect1.innerHTML = '';
    compareSelect2.innerHTML = '';

    Object.keys(STOCKS_DB).forEach(sym => {
      const stock = STOCKS_DB[sym];
      const opt1 = document.createElement('option');
      opt1.value = sym;
      opt1.textContent = `${stock.name} (${sym})`;

      const opt2 = document.createElement('option');
      opt2.value = sym;
      opt2.textContent = `${stock.name} (${sym})`;

      compareSelect1.appendChild(opt1);
      compareSelect2.appendChild(opt2);
    });

    compareSelect1.value = 'RELIANCE';
    compareSelect2.value = 'TCS';
  };

  const renderComparisonMatrix = (sym1, sym2) => {
    const s1 = STOCKS_DB[sym1] || STOCKS_DB.RELIANCE;
    const s2 = STOCKS_DB[sym2] || STOCKS_DB.TCS;

    if (thComp1) thComp1.innerHTML = `<span style="display:inline-flex;align-items:center;gap:6px;">${s1.logoSvg} <strong>${s1.symbol}</strong></span>`;
    if (thComp2) thComp2.innerHTML = `<span style="display:inline-flex;align-items:center;gap:6px;">${s2.logoSvg} <strong>${s2.symbol}</strong></span>`;

    const pe1 = parseFloat(s1.financials.pe);
    const pe2 = parseFloat(s2.financials.pe);
    const roe1 = parseFloat(s1.financials.roe);
    const roe2 = parseFloat(s2.financials.roe);
    const margin1 = parseFloat(s1.financials.margin);
    const margin2 = parseFloat(s2.financials.margin);
    const debt1 = parseFloat(s1.financials.debt);
    const debt2 = parseFloat(s2.financials.debt);

    const rows = [
      { metric: "Company Name", v1: s1.name, v2: s2.name },
      { metric: "Primary Sector", v1: s1.sector, v2: s2.sector },
      { metric: "Market Capitalization", v1: s1.financials.marketCap, v2: s2.financials.marketCap, win: (sym1 === 'RELIANCE' ? 1 : 2) },
      { metric: "Current Stock Price", v1: s1.price, v2: s2.price },
      { metric: "1-Year Share Return", v1: s1.return1Y, v2: s2.return1Y, win: parseFloat(s1.return1Y) >= parseFloat(s2.return1Y) ? 1 : 2 },
      { metric: "P/E Ratio (Trailing)", v1: s1.financials.pe, v2: s2.financials.pe, win: pe1 <= pe2 ? 1 : 2 },
      { metric: "Price-to-Book (P/B)", v1: s1.financials.pb, v2: s2.financials.pb, win: parseFloat(s1.financials.pb) <= parseFloat(s2.financials.pb) ? 1 : 2 },
      { metric: "Return on Equity (ROE)", v1: s1.financials.roe, v2: s2.financials.roe, win: roe1 >= roe2 ? 1 : 2 },
      { metric: "Operating Margin", v1: s1.financials.margin, v2: s2.financials.margin, win: margin1 >= margin2 ? 1 : 2 },
      { metric: "Debt-to-Equity Leverage", v1: `${s1.financials.debt} (${s1.financials.debtStatus.split('/')[0]})`, v2: `${s2.financials.debt} (${s2.financials.debtStatus.split('/')[0]})`, win: debt1 <= debt2 ? 1 : 2 },
      { metric: "Competitive Moat Rating", v1: s1.financials.moat, v2: s2.financials.moat }
    ];

    if (!compareTbody) return;
    compareTbody.innerHTML = '';

    rows.forEach(r => {
      const tr = document.createElement('tr');
      const tdMetric = `<td><strong>${r.metric}</strong></td>`;
      const tdV1 = `<td class="${r.win === 1 ? 'winner-cell' : ''}">${r.v1}</td>`;
      const tdV2 = `<td class="${r.win === 2 ? 'winner-cell' : ''}">${r.v2}</td>`;
      tr.innerHTML = tdMetric + tdV1 + tdV2;
      compareTbody.appendChild(tr);
    });

    if (btnAnalyzeLeader) {
      const leaderSym = roe1 >= roe2 ? sym1 : sym2;
      btnAnalyzeLeader.textContent = `Open Detailed Analysis for ${leaderSym} →`;
      btnAnalyzeLeader.onclick = () => {
        closeCompanyComparison();
        selectStock(leaderSym);
      };
    }
  };

  const openCompanyComparison = (prefSym1 = null, prefSym2 = null) => {
    if (!compareModal) return;
    populateCompareDropdowns();
    if (prefSym1 && STOCKS_DB[prefSym1]) {
      compareSelect1.value = prefSym1;
      const other = Object.keys(STOCKS_DB).find(s => s !== prefSym1) || 'TCS';
      compareSelect2.value = prefSym2 || other;
    }
    renderComparisonMatrix(compareSelect1.value, compareSelect2.value);
    compareModal.style.display = 'flex';
  };

  const closeCompanyComparison = () => {
    if (compareModal) compareModal.style.display = 'none';
  };

  if (btnOpenCompare) btnOpenCompare.addEventListener('click', () => openCompanyComparison(currentActiveStock ? currentActiveStock.symbol : 'RELIANCE'));
  if (btnCloseCompare) btnCloseCompare.addEventListener('click', closeCompanyComparison);
  if (compareModal) {
    compareModal.addEventListener('click', (e) => {
      if (e.target === compareModal) closeCompanyComparison();
    });
  }

  if (compareSelect1 && compareSelect2) {
    compareSelect1.addEventListener('change', () => renderComparisonMatrix(compareSelect1.value, compareSelect2.value));
    compareSelect2.addEventListener('change', () => renderComparisonMatrix(compareSelect1.value, compareSelect2.value));
  }


  // ================= 6. SEARCH & AUTOCOMPLETE ENGINE =================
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
    if (!featuredStockList) return;
    featuredStockList.innerHTML = '';
    Object.keys(STOCKS_DB).forEach(symbol => {
      const stock = STOCKS_DB[symbol];
      const li = document.createElement('li');
      li.innerHTML = `
        <button class="stock-list-item-btn" data-symbol="${symbol}">
          <span style="display: flex; align-items: center; gap: 8px;">
            <span style="width: 22px; height: 22px; display: inline-flex; align-items: center; justify-content: center;">${stock.logoSvg}</span>
            <span>${stock.name.split(' ')[0]}</span>
          </span>
          <span class="symbol">${symbol}</span>
        </button>
      `;
      featuredStockList.appendChild(li);
    });

    document.querySelectorAll('.stock-list-item-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const symbol = btn.getAttribute('data-symbol');
        selectStock(symbol);
        closeMobileSidebar();
      });
    });
  };

  const getSearchHistory = () => {
    try {
      return JSON.parse(localStorage.getItem('term_search_history')) || [];
    } catch(e) {
      return [];
    }
  };

  const saveSearchHistory = (symbol) => {
    let history = getSearchHistory();
    history = history.filter(s => s !== symbol);
    history.unshift(symbol);
    history = history.slice(0, 5);
    localStorage.setItem('term_search_history', JSON.stringify(history));
    renderRecentPills();
  };

  const renderRecentPills = () => {
    if (!recentPillsContainer) return;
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

  const showAutocomplete = (query) => {
    if (!autocompleteBox) return;
    autocompleteBox.innerHTML = '';
    if (!query) {
      autocompleteBox.style.display = 'none';
      return;
    }

    const filtered = Object.keys(STOCKS_DB).filter(symbol => {
      const stock = STOCKS_DB[symbol];
      return symbol.toLowerCase().includes(query.toLowerCase()) || 
             stock.name.toLowerCase().includes(query.toLowerCase()) ||
             stock.sector.toLowerCase().includes(query.toLowerCase());
    });

    if (filtered.length === 0) {
      autocompleteBox.innerHTML = `
        <div class="search-empty-state" style="padding: 16px 20px; text-align: center;">
          <div style="font-size: 1.25rem; margin-bottom: 4px;">🔍</div>
          <div style="font-size: 0.86rem; font-weight: 600; color: var(--text-muted);">No Indian stocks found matching "${query}"</div>
          <div style="font-size: 0.74rem; margin-top: 4px; color: var(--text-dark);">Try: RELIANCE, TCS, INFY, HDFCBANK, ICICIBANK, SBIN, TATAMOTORS</div>
        </div>
      `;
      autocompleteBox.style.display = 'block';
      return;
    }

    filtered.forEach(symbol => {
      const stock = STOCKS_DB[symbol];
      const btn = document.createElement('button');
      btn.className = 'autocomplete-item';
      btn.innerHTML = `
        <span style="display: flex; align-items: center; gap: 8px;">
          <span style="width: 22px; height: 22px; display: inline-flex;">${stock.logoSvg}</span>
          <span>${stock.name}</span>
        </span>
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
      if (clearBtn) clearBtn.style.display = query ? 'block' : 'none';
      showAutocomplete(query);
    });

    searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        autocompleteBox.style.display = 'none';
      } else if (e.key === 'Enter') {
        const query = searchInput.value.trim().toUpperCase();
        if (STOCKS_DB[query]) {
          selectStock(query);
          searchInput.value = '';
          if (clearBtn) clearBtn.style.display = 'none';
          autocompleteBox.style.display = 'none';
        } else {
          const firstItem = autocompleteBox.querySelector('.autocomplete-item');
          if (firstItem) {
            firstItem.click();
          }
        }
      }
    });

    document.addEventListener('click', (e) => {
      if (!searchInput.contains(e.target) && !autocompleteBox.contains(e.target)) {
        autocompleteBox.style.display = 'none';
      }
    });

    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        searchInput.value = '';
        clearBtn.style.display = 'none';
        autocompleteBox.style.display = 'none';
        searchInput.focus();
      });
    }
  }

  quickPills.forEach(pill => {
    pill.addEventListener('click', () => {
      const symbol = pill.getAttribute('data-symbol');
      selectStock(symbol);
    });
  });


  // ================= 7. STOCK SELECT & DATA INJECTION ENGINE =================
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
    if (welcomeScreen) welcomeScreen.style.display = 'none';
    if (reportScreen) reportScreen.style.display = 'flex';

    // 3. Inject Logo & Header details
    const logoBadge = document.getElementById('chart-logo-badge');
    const reportLogo = document.getElementById('report-company-logo');
    if (logoBadge) logoBadge.innerHTML = stock.logoSvg;
    if (reportLogo) reportLogo.innerHTML = stock.logoSvg;

    const elCompName = document.getElementById('report-company-name');
    const elSymTag = document.getElementById('report-symbol-tag');
    const elSector = document.getElementById('report-sector');
    const elIndustry = document.getElementById('report-industry');
    const elHq = document.getElementById('report-hq');
    const elPrice = document.getElementById('report-price');
    const elChange = document.getElementById('report-change');

    if (elCompName) elCompName.textContent = stock.name;
    if (elSymTag) elSymTag.textContent = `NSE: ${symbol}`;
    if (elSector) elSector.textContent = stock.sector;
    if (elIndustry) elIndustry.textContent = stock.industry;
    if (elHq) elHq.textContent = stock.hq;
    if (elPrice) elPrice.textContent = stock.price;
    if (elChange) {
      elChange.textContent = stock.change;
      elChange.className = stock.isGreen ? 'change green' : 'change red';
    }

    // Chart header toolbar sync
    const elChartSym = document.getElementById('adv-chart-symbol');
    const elChartName = document.getElementById('adv-chart-name');
    const elChartPrice = document.getElementById('adv-chart-price');
    const elChartChange = document.getElementById('adv-chart-change');

    if (elChartSym) elChartSym.textContent = `NSE: ${symbol}`;
    if (elChartName) elChartName.textContent = stock.name;
    if (elChartPrice) elChartPrice.textContent = stock.price;
    if (elChartChange) {
      elChartChange.textContent = stock.change;
      elChartChange.className = stock.isGreen ? 'live-change badge-emerald' : 'live-change badge-coral';
    }

    // 4. Inject 8 Key Financial Ratio Cards
    const fin = stock.financials;
    const elCap = document.getElementById('adv-market-cap');
    const elRank = document.getElementById('adv-market-rank');
    const elPe = document.getElementById('adv-pe-ratio');
    const elPeSub = document.getElementById('adv-pe-sub');
    const elPb = document.getElementById('adv-pb-ratio');
    const elRoe = document.getElementById('adv-roe-ratio');
    const elRoce = document.getElementById('adv-roce-ratio');
    const elDebt = document.getElementById('adv-debt-ratio');
    const elDebtStatus = document.getElementById('adv-debt-status');
    const elOpMargin = document.getElementById('adv-op-margin');
    const el52w = document.getElementById('adv-52w-range');
    const el52wThumb = document.getElementById('adv-52w-thumb');
    const elDiv = document.getElementById('adv-div-yield');

    if (elCap) elCap.textContent = fin.marketCap;
    if (elRank) elRank.textContent = fin.rank;
    if (elPe) elPe.textContent = fin.pe;
    if (elPeSub) elPeSub.textContent = `Sector Median: ${fin.peSector}`;
    if (elPb) elPb.textContent = fin.pb;
    if (elRoe) elRoe.textContent = fin.roe;
    if (elRoce) elRoce.textContent = fin.roce;
    if (elDebt) elDebt.textContent = fin.debt;
    if (elDebtStatus) elDebtStatus.textContent = fin.debtStatus;
    if (elOpMargin) elOpMargin.textContent = fin.margin;
    if (el52w) el52w.textContent = fin.range52w;
    if (el52wThumb) el52wThumb.style.left = `${fin.rangeThumb}%`;
    if (elDiv) elDiv.textContent = `Div: ${fin.divYield}`;

    // 5. Inject Business Model & Drivers
    const elBizModel = document.getElementById('report-business-model');
    const elCeo = document.getElementById('report-ceo');
    const elDirectors = document.getElementById('report-directors');
    const elCompSummary = document.getElementById('report-competition-summary');
    const elDiscComp = document.getElementById('disclaimer-company-name');

    if (elBizModel) elBizModel.textContent = stock.businessModel;
    if (elCeo) elCeo.textContent = stock.ceo;
    if (elDirectors) elDirectors.textContent = stock.directors;
    if (elCompSummary) elCompSummary.textContent = stock.competition.summary;
    if (elDiscComp) elDiscComp.textContent = stock.name;

    const driversContainer = document.getElementById('report-drivers-list');
    if (driversContainer) {
      driversContainer.innerHTML = '';
      stock.drivers.forEach(d => {
        const div = document.createElement('div');
        div.className = 'driver-pill';
        div.innerHTML = `<span class="icon">${d.icon}</span><strong>${d.label}</strong><span>${d.share}</span>`;
        driversContainer.appendChild(div);
      });
    }

    // 6. Inject SWOT Bullets
    const injectSwot = (id, bullets) => {
      const container = document.getElementById(id);
      if (!container) return;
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

    // 7. Inject Report Financial Table
    const elRepMargin = document.getElementById('report-margin');
    const elRepRoe = document.getElementById('report-roe');
    const elRepDebt = document.getElementById('report-debt');
    const elRepEps = document.getElementById('report-eps');

    if (elRepMargin) elRepMargin.textContent = stock.financials.margin;
    if (elRepRoe) elRepRoe.textContent = stock.financials.roe;
    if (elRepDebt) elRepDebt.textContent = stock.financials.debt;
    if (elRepEps) elRepEps.textContent = stock.financials.eps;

    // 8. Render Multi-Year Financial Trend SVGs
    renderSVGBars('revenue-trend-svg', stock.financials.years, stock.financials.revenue, '#12BFA5');
    renderSVGBars('profit-trend-svg', stock.financials.years, stock.financials.profit, '#6956F5');

    // 9. Update AI Summary text
    updateAiSummaryText();

    // 10. Competitors List
    const compContainer = document.getElementById('report-competitors-list');
    if (compContainer) {
      compContainer.innerHTML = '';
      stock.competition.competitors.forEach(c => {
        const div = document.createElement('div');
        div.className = 'competitor-row';
        div.innerHTML = `<span class="c-name">${c.name}</span><span class="c-stat">${c.share}</span>`;
        compContainer.appendChild(div);
      });
    }

    // 11. Risks List
    const risksContainer = document.getElementById('report-risks-list');
    if (risksContainer) {
      risksContainer.innerHTML = '';
      stock.risks.forEach(r => {
        const li = document.createElement('li');
        li.textContent = r;
        risksContainer.appendChild(li);
      });
    }

    // 12. Render TradingView Candlestick Chart
    renderResearchTvChart(symbol, currentActiveTimeframe);

    // Scroll page smoothly so user sees the newly loaded stock and chart
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // SVG bar rendering helper
  const renderSVGBars = (svgId, years, values, color) => {
    const svg = document.getElementById(svgId);
    if (!svg) return;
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

      const yLabelVal = Math.round(maxVal - (maxVal / 2) * i);
      const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      text.setAttribute('x', paddingLeft - 6);
      text.setAttribute('y', yVal + 3);
      text.setAttribute('text-anchor', 'end');
      text.setAttribute('font-size', '7px');
      text.setAttribute('fill', 'var(--text-dark)');
      text.setAttribute('font-family', 'sans-serif');
      text.textContent = yLabelVal >= 1000 ? (yLabelVal / 1000).toFixed(0) + 'K' : yLabelVal;
      svg.appendChild(text);
    }

    years.forEach((year, index) => {
      const val = values[index];
      const barHeight = (val / maxVal) * chartHeight;
      const x = paddingLeft + index * (chartWidth / years.length) + 5;
      const y = height - paddingBottom - barHeight;

      const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
      rect.setAttribute('x', x);
      rect.setAttribute('y', y);
      rect.setAttribute('width', barWidth);
      rect.setAttribute('height', barHeight);
      rect.setAttribute('fill', color);
      rect.setAttribute('rx', '3');
      rect.setAttribute('opacity', '0.85');

      rect.addEventListener('mouseenter', () => rect.setAttribute('opacity', '1'));
      rect.addEventListener('mouseleave', () => rect.setAttribute('opacity', '0.85'));
      svg.appendChild(rect);

      const valText = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      valText.setAttribute('x', x + barWidth / 2);
      valText.setAttribute('y', y - 4);
      valText.setAttribute('text-anchor', 'middle');
      valText.setAttribute('font-size', '6.5px');
      valText.setAttribute('font-weight', '700');
      valText.setAttribute('fill', 'var(--text-main)');
      valText.textContent = val >= 1000 ? (val / 1000).toFixed(0) + 'K' : val;
      svg.appendChild(valText);

      const yearText = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      yearText.setAttribute('x', x + barWidth / 2);
      yearText.setAttribute('y', height - 8);
      yearText.setAttribute('text-anchor', 'middle');
      yearText.setAttribute('font-size', '8px');
      yearText.setAttribute('fill', 'var(--text-dark)');
      yearText.textContent = year;
      svg.appendChild(yearText);
    });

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
    const el = document.getElementById('report-ai-summary-text');
    if (el) el.textContent = summaryText;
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

  modeButtons.forEach(btn => {
    if (btn.getAttribute('data-mode') === currentActiveMode) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });


  // ================= 8. COLLAPSIBLE MOBILE SIDEBAR =================
  const sidebar = document.getElementById('terminal-sidebar');
  const sidebarToggle = document.getElementById('sidebar-toggle');
  const sidebarClose = document.getElementById('sidebar-close-btn');
  const sidebarOverlay = document.getElementById('sidebar-overlay');

  const openMobileSidebar = () => {
    if (sidebar) sidebar.classList.add('open');
    if (sidebarOverlay) sidebarOverlay.classList.add('active');
  };

  const closeMobileSidebar = () => {
    if (sidebar) sidebar.classList.remove('open');
    if (sidebarOverlay) sidebarOverlay.classList.remove('active');
  };

  if (sidebarToggle) sidebarToggle.addEventListener('click', openMobileSidebar);
  if (sidebarClose) sidebarClose.addEventListener('click', closeMobileSidebar);
  if (sidebarOverlay) sidebarOverlay.addEventListener('click', closeMobileSidebar);


  // ================= 9. SOCIAL GUILDS & PRIVATE ARENAS =================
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
      if (researchTvChart) {
        researchTvChart.timeScale().fitContent();
      }
    }
  };

  if (tabBtnResearch) tabBtnResearch.addEventListener('click', () => switchView('advanced-research-view'));
  if (tabBtnGuilds) tabBtnGuilds.addEventListener('click', () => switchView('guilds-arena-view'));

  let selectedCash = 500000;
  const cashBtns = document.querySelectorAll('#room-cash-selector .cash-pill-btn');
  cashBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      cashBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedCash = parseInt(btn.getAttribute('data-cash')) || 500000;
    });
  });

  const showToast = (message) => {
    let toast = document.getElementById('txp-global-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'txp-global-toast';
      toast.style.position = 'fixed';
      toast.style.bottom = '30px';
      toast.style.right = '30px';
      toast.style.background = 'rgba(17, 28, 68, 0.95)';
      toast.style.border = '1px solid #12BFA5';
      toast.style.color = '#ffffff';
      toast.style.padding = '12px 20px';
      toast.style.borderRadius = '12px';
      toast.style.boxShadow = '0 10px 30px rgba(0,0,0,0.5), 0 0 15px rgba(18,191,165,0.3)';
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

  const copyInviteToClipboard = (btn) => {
    const inviteText = `🔥 Join '${currentRoomName}' on TradeXP!\n💰 Base Virtual Capital: ₹${selectedCash.toLocaleString('en-IN')}\n🎟️ Room Code: ${currentRoomCode}\n👉 https://trade-xp.vercel.app/research.html?room=${currentRoomCode}`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(inviteText).then(() => {
        showToast(`📋 Invite code <strong>${currentRoomCode}</strong> copied!`);
        if (btn) {
          const orig = btn.innerHTML;
          btn.innerHTML = '✓ Copied!';
          setTimeout(() => btn.innerHTML = orig, 2500);
        }
      });
    }
  };

  const btnCopyInvite = document.getElementById('btn-copy-invite');
  const btnInviteBannerCopy = document.getElementById('btn-invite-banner-copy');
  if (btnCopyInvite) btnCopyInvite.addEventListener('click', () => copyInviteToClipboard(btnCopyInvite));
  if (btnInviteBannerCopy) btnInviteBannerCopy.addEventListener('click', () => copyInviteToClipboard(btnInviteBannerCopy));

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

  // Simulated Battle feed
  const getUserTickerName = () => (window.TradeXPAuth && window.TradeXPAuth.getCurrentUser()) ? window.TradeXPAuth.getCurrentUser().name : 'Top Trader';
  const simulatedFeedEvents = [
    { icon: '🟢', text: '<strong>Sneha Nair</strong> opened a swing position in INFY (+₹8,500 unrealized)' },
    { icon: '⚡', text: '<strong>Aarav Sharma</strong> triggered stop-loss discipline on SBIN (-0.8% loss cut)' },
    { icon: '🏆', text: () => `<strong>${getUserTickerName()}</strong> hit new personal high-water mark: +18.2% ROI!` },
    { icon: '🚀', text: '<strong>Rohan Mehta</strong> bought 50 lots of NIFTY Call Option' }
  ];
  let feedIndex = 0;
  setInterval(() => {
    if (!battleFeedList || (viewGuilds && viewGuilds.style.display === 'none')) return;
    const evt = simulatedFeedEvents[feedIndex % simulatedFeedEvents.length];
    feedIndex++;
    const textContent = typeof evt.text === 'function' ? evt.text() : evt.text;
    li.innerHTML = `<span>${evt.icon}</span><span>${textContent}</span>`;
    battleFeedList.insertBefore(li, battleFeedList.firstChild);
    if (battleFeedList.children.length > 5) {
      battleFeedList.removeChild(battleFeedList.lastChild);
    }
  }, 7000);


  // ================= 10. INITIALIZATION RUN =================
  loadFeaturedList();
  renderRecentPills();
  renderCompanyExplorer('ALL');
  populateCompareDropdowns();

  // Initial candlestick chart render for default stock (RELIANCE)
  initResearchTvChart();
  renderResearchTvChart('RELIANCE', '1D');

  // Check URL params (?symbol=TCS or ?room= or ?view=guilds)
  const urlParams = new URLSearchParams(window.location.search);
  const startSymbol = urlParams.get('symbol');
  if (startSymbol && STOCKS_DB[startSymbol.toUpperCase()]) {
    selectStock(startSymbol.toUpperCase());
  }

  const initialRoom = urlParams.get('room');
  const initialView = urlParams.get('view');
  if (initialView === 'guilds' || initialRoom) {
    switchView('guilds-arena-view');
    if (initialRoom && joinCodeInput) {
      joinCodeInput.value = initialRoom;
    }
  }

});
