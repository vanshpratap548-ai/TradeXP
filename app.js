/* 
================================================================
   TRADEXP PREMIUM FINTECH LANDING PAGE SCRIPT
   Interactivity: Theme Switcher, Hero Tabs, Live Simulator, Quiz Engine
================================================================
*/

document.addEventListener('DOMContentLoaded', () => {

  // ================= 1. THEME SWITCHER (DARK MODE DEFAULT) =================
  const themeToggle = document.getElementById('theme-toggle');
  
  // Fetch initial theme preference
  const savedTheme = localStorage.getItem('theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);

  themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const targetTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    document.documentElement.setAttribute('data-theme', targetTheme);
    localStorage.setItem('theme', targetTheme);
  });


  // ================= 2. NAVBAR SCROLL EFFECT & MOBILE MENU =================
  const navbar = document.getElementById('navbar');
  const hamburgerToggle = document.getElementById('hamburger-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  // Add background blur/color on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    
    // Highlight active link based on scroll position
    let current = '';
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      if (window.pageYOffset >= sectionTop) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });

  // Mobile menu toggle
  hamburgerToggle.addEventListener('click', () => {
    hamburgerToggle.classList.toggle('active');
    navMenu.classList.toggle('mobile-open');
  });

  // Close mobile menu when links are clicked
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburgerToggle.classList.remove('active');
      navMenu.classList.remove('mobile-open');
    });
  });


  // ================= 3. SCROLL REVEAL (INTERSECTION OBSERVER) =================
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));


  // ================= 4. STATS COUNT-UP ANIMATION =================
  const statsSection = document.getElementById('stats');
  const statNumbers = document.querySelectorAll('.stat-number');
  let statsAnimated = false;

  const formatStatNumber = (num, target) => {
    if (target === 50000) {
      return num.toLocaleString() + '+';
    } else if (target === 1000000) {
      return (num / 1000000).toFixed(0) + 'M+';
    } else if (target === 500) {
      return num + '+';
    } else if (target === 95) {
      return num + '%';
    }
    return num.toLocaleString();
  };

  const animateStats = () => {
    statNumbers.forEach(stat => {
      const target = parseInt(stat.getAttribute('data-target'), 10);
      const duration = 2000; // ms
      const startTime = performance.now();

      const updateNumber = (currentTime) => {
        const elapsedTime = currentTime - startTime;
        const progress = Math.min(elapsedTime / duration, 1);
        
        // Easing out function
        const easeProgress = 1 - Math.pow(1 - progress, 3);
        const currentValue = Math.floor(easeProgress * target);

        stat.textContent = formatStatNumber(currentValue, target);

        if (progress < 1) {
          requestAnimationFrame(updateNumber);
        } else {
          stat.textContent = formatStatNumber(target, target);
        }
      };

      requestAnimationFrame(updateNumber);
    });
  };

  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !statsAnimated) {
        animateStats();
        statsAnimated = true;
        statsObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  if (statsSection) {
    statsObserver.observe(statsSection);
  }


  // ================= 5. INTERACTIVE TRADING SIMULATOR =================
  // Initial Simulation parameters
  let wallet = 1000000;
  let streak = 5;
  let xp = 450;
  let currentLevel = 2;
  const xpNeeded = 1000;
  let simulatorTradesCount = 0; // count user actions for Daily Mission check
  
  // Stock price simulation state (Last 8 coordinates for Reliance)
  let prices = [2410.50, 2420.20, 2415.90, 2435.10, 2422.20, 2458.90, 2432.40, 2450.00];
  let currentPrice = prices[prices.length - 1];
  let prevPrice = prices[prices.length - 2];

  // DOM elements
  const walletVal = document.getElementById('wallet-val');
  const streakVal = document.getElementById('streak-val');
  const streakBadge = document.getElementById('streak-badge');
  const xpVal = document.getElementById('xp-val');
  const xpProgressBar = document.getElementById('xp-progress-bar');
  const simPriceVal = document.getElementById('sim-price-val');
  const simChangeVal = document.getElementById('sim-change-val');
  const btnBuy = document.getElementById('btn-sim-buy');
  const btnSell = document.getElementById('btn-sim-sell');
  const chartLinePath = document.getElementById('chart-line-path');
  const chartFillPath = document.getElementById('chart-fill-path');
  const chartPriceDot = document.getElementById('chart-price-dot');
  const simCard = document.getElementById('trading-simulator');

  // Draw simulated SVG chart
  const drawChart = () => {
    const width = 300;
    const height = 130;
    const pointsCount = prices.length;
    
    // Scale prices to fit chart height bounds [20px to 110px]
    const minPrice = Math.min(...prices);
    const maxPrice = Math.max(...prices);
    const range = maxPrice - minPrice || 1;

    const coords = prices.map((price, i) => {
      const x = i * (width / (pointsCount - 1));
      // Invert Y because SVG coordinates start from top left
      const y = 110 - ((price - minPrice) / range) * 85;
      return { x, y };
    });

    // Generate path lines
    let lineD = `M ${coords[0].x} ${coords[0].y}`;
    for (let i = 1; i < coords.length; i++) {
      lineD += ` L ${coords[i].x} ${coords[i].y}`;
    }

    // Generate filled polygon path
    const fillD = `${lineD} L ${width} ${height} L 0 ${height} Z`;

    // Apply paths
    chartLinePath.setAttribute('d', lineD);
    chartFillPath.setAttribute('d', fillD);

    // Position indicator dot on last point
    const lastCoord = coords[coords.length - 1];
    chartPriceDot.setAttribute('cx', lastCoord.x);
    chartPriceDot.setAttribute('cy', lastCoord.y);

    // Update line colors based on upward/downward direction
    const color = currentPrice >= prevPrice ? 'var(--primary)' : 'var(--danger)';
    chartLinePath.style.stroke = color;
    chartPriceDot.style.fill = color;
    
    // Gradient stop color adjustment
    const stopGrad = document.querySelector('#chart-gradient stop');
    if (stopGrad) {
      stopGrad.setAttribute('stop-color', currentPrice >= prevPrice ? 'rgba(16, 185, 129, 0.25)' : 'rgba(239, 68, 68, 0.25)');
    }
  };

  // Price Tick generator
  const priceTick = () => {
    prevPrice = currentPrice;
    
    // Random fluctuation percentage between -0.6% and +0.8%
    const changePct = (Math.random() * 0.014 - 0.006);
    currentPrice = parseFloat((currentPrice * (1 + changePct)).toFixed(2));
    
    prices.shift();
    prices.push(currentPrice);
    
    // Update tickers
    simPriceVal.textContent = `₹${currentPrice.toFixed(2)}`;
    
    // Calculate total net change from first element in array
    const startPrice = prices[0];
    const totalChangePct = ((currentPrice - startPrice) / startPrice) * 100;
    const sign = totalChangePct >= 0 ? '+' : '';
    
    simChangeVal.textContent = `${sign}${totalChangePct.toFixed(2)}%`;
    simChangeVal.style.color = totalChangePct >= 0 ? 'var(--primary)' : 'var(--danger)';
    
    drawChart();
  };

  // Start pricing intervals
  let tickInterval = setInterval(priceTick, 1800);

  // Add XP function
  const addXP = (amount, clickEvent) => {
    xp += amount;
    if (xp >= xpNeeded) {
      xp = xp - xpNeeded;
      currentLevel++;
      
      const levelLabel = document.querySelector('.sim-level');
      if (levelLabel) {
        levelLabel.textContent = `LEVEL ${currentLevel} (${currentLevel === 3 ? 'ELITE' : 'LEGEND'})`;
        levelLabel.style.color = 'var(--primary)';
        setTimeout(() => levelLabel.style.color = 'var(--secondary)', 1500);
      }
    }
    
    // Update text and progress bar
    xpVal.textContent = xp;
    xpProgressBar.style.width = `${(xp / xpNeeded) * 100}%`;

    // Create floating XP element at action point
    createXpPopup(amount, clickEvent);

    // Bump streak animation
    bumpStreak();

    // If Student Dashboard is currently visible, sync it instantly
    if (document.getElementById('hub-view').style.display === 'block') {
      syncHubData();
    }
  };

  const createXpPopup = (amount, event) => {
    const popup = document.createElement('div');
    popup.className = 'xp-popup';
    popup.textContent = `+${amount} XP`;
    
    // Calculate relative click inside simulator card
    const rect = simCard.getBoundingClientRect();
    let x, y;
    
    if (event) {
      x = event.clientX - rect.left;
      y = event.clientY - rect.top - 20;
    } else {
      x = rect.width / 2;
      y = rect.height / 2;
    }

    popup.style.left = `${x}px`;
    popup.style.top = `${y}px`;
    
    simCard.appendChild(popup);
    
    setTimeout(() => {
      popup.remove();
    }, 800);
  };

  const bumpStreak = () => {
    streakVal.textContent = streak;
    streakBadge.classList.add('streak-bump');
    setTimeout(() => {
      streakBadge.classList.remove('streak-bump');
    }, 300);
  };

  // Simulation transactions
  btnBuy.addEventListener('click', (e) => {
    if (wallet >= currentPrice) {
      wallet = parseFloat((wallet - currentPrice).toFixed(2));
      walletVal.textContent = `₹${wallet.toLocaleString('en-IN')}`;
      
      streak += 1;
      simulatorTradesCount++;
      addXP(10, e);
    }
  });

  btnSell.addEventListener('click', (e) => {
    wallet = parseFloat((wallet + currentPrice).toFixed(2));
    walletVal.textContent = `₹${wallet.toLocaleString('en-IN')}`;
    
    streak += 1;
    simulatorTradesCount++;
    addXP(10, e);
  });

  // Initial draw
  drawChart();


  // ================= 6. HERO TABS: SIMULATOR VS STUDENT DASHBOARD =================
  const tabBtnSim = document.getElementById('tab-btn-sim');
  const tabBtnHub = document.getElementById('tab-btn-hub');
  const simView = document.getElementById('sim-view');
  const hubView = document.getElementById('hub-view');

  tabBtnSim.addEventListener('click', () => {
    tabBtnSim.classList.add('active');
    tabBtnHub.classList.remove('active');
    simView.style.display = 'block';
    hubView.style.display = 'none';
  });

  tabBtnHub.addEventListener('click', () => {
    tabBtnHub.classList.add('active');
    tabBtnSim.classList.remove('active');
    hubView.style.display = 'block';
    simView.style.display = 'none';
    syncHubData();
  });

  // Sync Simulator variables with Dashboard Widgets
  const syncHubData = () => {
    // 1. Level text
    const hubLevelTitle = document.querySelector('.hub-level-title');
    if (hubLevelTitle) {
      hubLevelTitle.textContent = document.querySelector('.sim-level').textContent;
    }
    
    // 2. XP Count text
    const hubXpVal = document.querySelector('.hub-xp-val');
    if (hubXpVal) {
      hubXpVal.textContent = xp;
    }
    
    // 3. Progress bar width
    const hubXpBar = document.querySelector('.hub-xp-bar');
    if (hubXpBar) {
      hubXpBar.style.width = `${(xp / xpNeeded) * 100}%`;
    }
    
    // 4. Daily Streak count
    const streakDaysVal = document.querySelector('.streak-days-val');
    if (streakDaysVal) {
      streakDaysVal.textContent = streak;
    }

    // Adjust streak calendar highlights
    const calendarDays = document.querySelectorAll('.streak-calendar-grid .streak-day');
    if (calendarDays.length > 4) {
      // Fridays is index 4 (M, T, W, T, F)
      const currentDayVal = calendarDays[4].querySelector('.streak-days-val');
      // If streak exceeds default 5, update current day label to highlight progress
      calendarDays[4].querySelector('span').textContent = `F (${streak})`;
    }

    // 5. Daily Mission trades count
    const missionTradeCheck = document.getElementById('mission-trade-check');
    const missionProgressText = document.querySelector('.mission-progress-text');
    if (simulatorTradesCount >= 2) {
      if (missionTradeCheck) {
        missionTradeCheck.textContent = '✓';
        missionTradeCheck.className = 'mission-checkbox checked';
      }
      if (missionProgressText) {
        missionProgressText.textContent = '2 / 2 Completed';
      }
    } else {
      if (missionTradeCheck) {
        missionTradeCheck.textContent = `${simulatorTradesCount}/2`;
        missionTradeCheck.className = 'mission-checkbox';
      }
      if (missionProgressText) {
        missionProgressText.textContent = '1 / 2 Completed';
      }
    }

    // 6. Cumulative Gold League Rank Standings
    const leaderboardUserXp = document.querySelector('.leaderboard-user-xp');
    if (leaderboardUserXp) {
      const cumulativeXp = (currentLevel - 1) * xpNeeded + xp;
      leaderboardUserXp.textContent = cumulativeXp.toLocaleString();
    }
  };


  // ================= 7. CURRICULUM TIMELINE & QUIZ PLAYER =================
  const timelineSteps = document.querySelectorAll('.timeline-step');
  const quizTopicBadge = document.getElementById('quiz-topic-badge');
  const quizQText = document.getElementById('quiz-q-text');
  const quizOptionsBox = document.getElementById('quiz-options-box');
  const quizResultMsg = document.getElementById('quiz-result');

  let activeQuizIndex = 0;

  // Render active level quiz content
  const loadTimelineQuiz = (stepEl) => {
    // Clear previous states
    quizResultMsg.style.display = 'none';
    quizResultMsg.textContent = '';
    quizResultMsg.className = 'quiz-result-msg';

    const topic = stepEl.getAttribute('data-level');
    const qText = stepEl.getAttribute('data-q');
    const correctIdx = parseInt(stepEl.getAttribute('data-correct'), 10);
    
    quizTopicBadge.textContent = topic;
    quizQText.textContent = qText;

    // Clear options
    quizOptionsBox.innerHTML = '';

    // Create 4 option buttons
    for (let i = 1; i <= 4; i++) {
      const optText = stepEl.getAttribute(`data-a${i}`);
      const btn = document.createElement('button');
      btn.className = 'quiz-option';
      btn.setAttribute('data-opt', i - 1);
      btn.textContent = optText;

      // Handle Option Selection Click
      btn.addEventListener('click', (e) => {
        const selectedIdx = parseInt(btn.getAttribute('data-opt'), 10);
        const allOptions = quizOptionsBox.querySelectorAll('.quiz-option');
        
        // Disable options
        allOptions.forEach(opt => opt.classList.add('disabled'));

        if (selectedIdx === correctIdx) {
          // Success
          btn.classList.add('correct');
          quizResultMsg.textContent = 'Correct! Awesome job! +100 XP';
          quizResultMsg.classList.add('success');
          quizResultMsg.style.display = 'flex';
          
          // Reward Main Profile XP
          addXP(100, e);
        } else {
          // Error
          btn.classList.add('incorrect');
          allOptions[correctIdx].classList.add('correct');
          
          quizResultMsg.textContent = 'Incorrect! Try reviewing the lesson details.';
          quizResultMsg.classList.add('error');
          quizResultMsg.style.display = 'flex';
        }
      });

      quizOptionsBox.appendChild(btn);
    }
  };

  // Timeline Step Clicks
  timelineSteps.forEach(step => {
    step.addEventListener('click', () => {
      // Deactivate all steps
      timelineSteps.forEach(s => s.classList.remove('active'));
      
      // Activate clicked step
      step.classList.add('active');
      activeQuizIndex = parseInt(step.getAttribute('data-index'), 10);
      
      // Load corresponding quiz details
      loadTimelineQuiz(step);
    });
  });

  // Initial load of first timeline index quiz
  if (timelineSteps.length > 0) {
    loadTimelineQuiz(timelineSteps[0]);
  }


  // ================= 8. PRICING PERIOD TOGGLE =================
  const billingToggle = document.getElementById('billing-toggle');
  const labelMonthly = document.getElementById('label-monthly');
  const labelYearly = document.getElementById('label-yearly');
  const proPriceVal = document.getElementById('pro-price-val');
  const proPricePeriod = document.getElementById('pro-price-period');

  let billingCycleYearly = false;

  billingToggle.addEventListener('click', () => {
    billingCycleYearly = !billingCycleYearly;
    billingToggle.classList.toggle('toggle-active');

    if (billingCycleYearly) {
      labelMonthly.classList.remove('active');
      labelYearly.classList.add('active');
      proPriceVal.textContent = '15';
      proPricePeriod.textContent = '/ month, billed yearly';
    } else {
      labelMonthly.classList.add('active');
      labelYearly.classList.remove('active');
      proPriceVal.textContent = '19';
      proPricePeriod.textContent = '/ month';
    }
  });


  // ================= 9. FAQ ACCORDION =================
  const faqQuestions = document.querySelectorAll('.faq-question');

  faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
      const parent = question.parentElement;
      const answer = parent.querySelector('.faq-answer');
      const isActive = parent.classList.contains('active');

      // Close all other FAQs first
      document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
        item.querySelector('.faq-answer').style.maxHeight = null;
      });

      // Toggle current FAQ
      if (!isActive) {
        parent.classList.add('active');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      } else {
        parent.classList.remove('active');
        answer.style.maxHeight = null;
      }
    });
  });

  // ================= 10. DEMO TRIGGER WATCH =================
  const watchDemoBtn = document.getElementById('btn-watch-demo');
  watchDemoBtn.addEventListener('click', () => {
    alert("TradeXP Demo video coming soon! Check out the interactive paper trading simulator on the right to see how it works.");
  });

  // ================= 11. AI MENTOR DRAWER LOGIC =================
  const aiMentorContainer = document.getElementById('ai-mentor-container');
  const aiMentorLauncher = document.getElementById('ai-mentor-launcher');
  const aiChatDrawer = document.getElementById('ai-chat-drawer');
  const aiChatClose = document.getElementById('ai-chat-close');
  const aiChatMessages = document.getElementById('ai-chat-messages');
  const aiChatForm = document.getElementById('ai-chat-form');
  const aiChatInput = document.getElementById('ai-chat-input');
  const bnavMentor = document.getElementById('bnav-mentor');
  const footerMentorLink = document.getElementById('footer-mentor-link');
  const promptPills = document.querySelectorAll('.prompt-pill');

  const toggleAiChat = (state) => {
    if (state === undefined) {
      aiChatDrawer.classList.toggle('open');
    } else if (state) {
      aiChatDrawer.classList.add('open');
    } else {
      aiChatDrawer.classList.remove('open');
    }
  };

  if (aiMentorLauncher) aiMentorLauncher.addEventListener('click', () => toggleAiChat());
  if (aiChatClose) aiChatClose.addEventListener('click', () => toggleAiChat(false));
  if (bnavMentor) bnavMentor.addEventListener('click', () => toggleAiChat());
  if (footerMentorLink) {
    footerMentorLink.addEventListener('click', (e) => {
      e.preventDefault();
      toggleAiChat(true);
      aiMentorContainer.scrollIntoView({ behavior: 'smooth' });
    });
  }

  // Handle prompt pills
  promptPills.forEach(pill => {
    pill.addEventListener('click', () => {
      const question = pill.getAttribute('data-q');
      handleUserMsg(question);
    });
  });

  // Handle form submission
  if (aiChatForm) {
    aiChatForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const question = aiChatInput.value.trim();
      if (question) {
        handleUserMsg(question);
        aiChatInput.value = '';
      }
    });
  }

  const handleUserMsg = (text) => {
    // Append User message
    appendMsg(text, 'user');
    
    // Hide prompt pills after first question to save space
    const quickPrompts = document.getElementById('ai-quick-prompts');
    if (quickPrompts) quickPrompts.style.display = 'none';

    // Show Typing indicator
    const typingIndicator = showTypingIndicator();

    // Generate response
    setTimeout(() => {
      typingIndicator.remove();
      const responseText = getAiResponse(text);
      appendMsg(responseText, 'bot');
    }, 1500);
  };

  const appendMsg = (text, sender) => {
    const msgDiv = document.createElement('div');
    msgDiv.className = `chat-message ${sender}`;
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    contentDiv.innerHTML = text.replace(/\n/g, '<br>');
    
    msgDiv.appendChild(contentDiv);
    aiChatMessages.appendChild(msgDiv);
    
    // Auto scroll to bottom
    aiChatMessages.scrollTop = aiChatMessages.scrollHeight;
  };

  const showTypingIndicator = () => {
    const indicatorDiv = document.createElement('div');
    indicatorDiv.className = 'chat-message bot typing';
    indicatorDiv.innerHTML = `
      <div class="message-content">
        <span class="typing-dot"></span>
        <span class="typing-dot"></span>
        <span class="typing-dot"></span>
      </div>
    `;
    aiChatMessages.appendChild(indicatorDiv);
    aiChatMessages.scrollTop = aiChatMessages.scrollHeight;
    return indicatorDiv;
  };

  const getAiResponse = (query) => {
    const q = query.toLowerCase();
    
    if (q.includes('stock')) {
      return `📊 **What is a Stock?**\n\nA stock represents fractional ownership in a business. \n\n*Example:* If a company like **Reliance Industries** divides its ownership into 10 Lakh shares and you buy 1,000 shares, you own 0.1% of Reliance! As the company makes profits and expands, your share value grows, and you may receive cash payouts called **dividends**.`;
    }
    if (q.includes('option') || q.includes('call') || q.includes('put')) {
      return `🔄 **Options Trading Explained**\n\nOptions are derivatives that give you the *right* (but not obligation) to buy or sell a stock/index at a fixed price in the future.\n\n* **Call Option (CE):** You buy this if you expect the price to rise (e.g., NIFTY going up).\n* **Put Option (PE):** You buy this if you expect the price to fall (e.g., NIFTY going down).\n\nThink of it like paying a small deposit (premium) to lock the price of a house before it goes up!`;
    }
    if (q.includes('support') || q.includes('resistance')) {
      return `📈 **Support & Resistance**\n\n* **Support (Floor):** A price level where buying demand is strong enough to stop the price from falling further. E.g., NIFTY bouncing back every time it touches 22,800.\n* **Resistance (Ceiling):** A price level where selling pressure overcomes buying interest, stopping the price from rising higher. E.g., NIFTY reversing down whenever it hits 23,500.\n\n*Pro Tip:* A breakout happens when the price pushes past these boundaries with high volume!`;
    }
    if (q.includes('nifty') || q.includes('index') || q.includes('sensex')) {
      return `🇮🇳 **How NIFTY & SENSEX Work**\n\nThese are the benchmark indexes representing the health of the Indian economy:\n\n* **NIFTY 50:** Tracks the weighted performance of the top 50 largest companies listed on the National Stock Exchange (NSE), like Reliance, TCS, HDFC.\n* **SENSEX:** Tracks the top 30 companies on the Bombay Stock Exchange (BSE).\n\nIf NIFTY goes up, it means the top Indian businesses are doing well.`;
    }
    if (q.includes('invest') || q.includes('start')) {
      return `💰 **How to Start Investing in India**\n\n1. **Open Demat & Trading Account:** You need this to buy shares (via brokers like Zerodha, Groww, AngelOne).\n2. **Start Small (SIP):** Invest ₹500 or ₹1,00,00 monthly in a NIFTY 50 Index Mutual Fund. This spreads your money across India's top 50 companies.\n3. **Learn First:** Practice using the TradeXP Paper Trading Simulator before putting in real capital!`;
    }
    if (q.includes('future')) {
      return `⏳ **Futures Trading**\n\nFutures are contract agreements to buy or sell an asset (like NIFTY index or Reliance stock) at a predetermined price on a specified future date.\n\nUnlike options, futures are an *obligation* for both buyers and sellers. Traders use them to hedge risk or trade with high leverage (borrowed money).`;
    }
    if (q.includes('risk') || q.includes('stop loss') || q.includes('loss')) {
      return `🛡️ **Risk Management Rules**\n\n* **1% Rule:** Never risk more than 1% of your total capital on a single trade. E.g., if your account has ₹1,00,000, your maximum loss on a trade should be ₹1,000.\n* **Stop Loss (SL):** A pre-set order that automatically sells your stock if the price falls below a threshold, protecting you from huge losses.`;
    }
    
    return `💡 **TradeXP AI Mentor**\n\nThat's a great question! In the Indian markets (NSE/BSE), it is crucial to understand the basics before entering. \n\nFeel free to ask about:\n* **Nifty 50 & Bank Nifty**\n* **Support and Resistance levels**\n* **Options (Call/Put CE & PE) & Futures**\n* **SEBI regulations & risk management**\n\nOr click one of the quick prompts above!`;
  };

  // ================= 12. MOBILE STICKY BOTTOM NAV ACTIONS & ACTIVE LINK HIGHLIGHTS =================
  const bottomNavItems = document.querySelectorAll('.bottom-nav-bar .bottom-nav-item');
  
  // Update active status in bottom nav on click
  bottomNavItems.forEach(item => {
    item.addEventListener('click', (e) => {
      if (item.id === 'bnav-mentor') {
        e.preventDefault();
        return; // Handled by AI Mentor drawer toggle
      }
      bottomNavItems.forEach(i => i.classList.remove('active'));
      item.classList.add('active');
    });
  });

  // Highlight bottom nav items based on page scroll
  window.addEventListener('scroll', () => {
    let currentSection = '';
    const sections = document.querySelectorAll('section');
    sections.forEach(sec => {
      if (!sec) return;
      const secTop = sec.offsetTop - 150;
      if (window.pageYOffset >= secTop) {
        currentSection = sec.getAttribute('id');
      }
    });

    const bnavHome = document.getElementById('bnav-home');
    const bnavFeatures = document.getElementById('bnav-features');

    if (bnavHome && bnavFeatures) {
      if (currentSection === 'home' || currentSection === 'stats') {
        bnavHome.classList.add('active');
        bnavFeatures.classList.remove('active');
      } else if (currentSection === 'features' || currentSection === 'journey' || currentSection === 'why') {
        bnavHome.classList.remove('active');
        bnavFeatures.classList.add('active');
      }
    }
  });

  // ================= 13. BROWSER HISTORY & BACK BUTTON NAV FIXES =================
  // Smooth scroll with URL hash support
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#' || targetId === '#ai-mentor-container') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        
        // Push state to browser history
        history.pushState({ target: targetId }, "", targetId);
        
        targetElement.scrollIntoView({
          behavior: 'smooth'
        });

        // Close mobile hamburger menu
        if (hamburgerToggle && hamburgerToggle.classList.contains('active')) {
          hamburgerToggle.classList.remove('active');
          navMenu.classList.remove('mobile-open');
        }
      }
    });
  });

  // Handle browser back/forward buttons
  window.addEventListener('popstate', (event) => {
    const hash = window.location.hash;
    if (hash) {
      const targetElement = document.querySelector(hash);
      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: 'smooth'
        });
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });
});
