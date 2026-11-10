/* 
================================================================
   TRADEXP AI RESEARCH AGENT LOGIC
   Features: Persistent Chat History, Auto-suggest, Research Outputs
================================================================
*/

document.addEventListener('DOMContentLoaded', () => {

  // ================= 1. THEME MANAGEMENT & SYNC =================
  const themeToggleBtn = document.getElementById('theme-toggle');
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', (e) => {
      e.preventDefault();
      if (window.TradeXPTheme && typeof window.TradeXPTheme.toggleTheme === 'function') {
        window.TradeXPTheme.toggleTheme();
      } else {
        const cur = document.documentElement.getAttribute('data-theme') || 'light';
        const targetTheme = cur === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', targetTheme);
        localStorage.setItem('theme', targetTheme);
        localStorage.setItem('tradexp_theme', targetTheme);
      }
    });
  }


  // ================= 2. AGENT SESSIONS DATABASE & CACHE =================
  const DEFAULT_HISTORY = [
    {
      id: "agent_1",
      title: "Reliance Valuation Audit",
      messages: [
        { sender: "bot", text: "Hello! How can I help you analyze the Indian stock market today?" },
        { sender: "user", text: "Analyze Reliance." },
        { sender: "bot", text: "📈 **AI Research Audit: RELIANCE INDUSTRIES**\n\n### 1. Simple Explanation\nReliance is like a big shopping basket. It sells petrol, runs the Jio mobile network, and operates thousands of retail grocery and fashion stores across India.\n\n### 2. Detailed Explanation\nReliance Industries Ltd (RIL) is India's largest conglomerate. Its legacy oil-to-chemicals (O2C) refining division generates robust cash flow, which Mukesh Ambani has leveraged to establish dominant positions in telecommunications (Jio) and organized retail (Reliance Retail). RIL is currently pivoting to clean energy by constructing gigafactories in Jamnagar.\n\n### 3. Key Takeaways\n* O2C remains the primary cash generator, funding retail and telecom expansions.\n* Jio represents a massive digital ecosystem with 450M+ subscribers.\n* The retail division operates 18,000+ stores, capturing rural and urban consumption.\n\n### 4. Risks\n* High capital expenditure requirements for 5G integrations and hydrogen/solar grids.\n* Vulnerability to global crude oil spreads and petroleum export taxes.\n\n### 5. Opportunities\n* Potential IPO/listing of retail and telecom units to unlock shareholder value.\n* Green energy expansion targeting absolute net-carbon neutrality by 2035.\n\n### 6. Learning Recommendation\nTo understand business structures and shares, complete this course module:\n<a href='lesson.html?id=stock_basics_1' class='rec-link'>Learn Stock Basics &bull; Lesson 1</a>" }
      ]
    },
    {
      id: "agent_2",
      title: "Infosys vs TCS Comparison",
      messages: [
        { sender: "bot", text: "Welcome. Ask me to compare tech companies or analyze indices." },
        { sender: "user", text: "Compare Infosys and TCS." },
        { sender: "bot", text: "⚔️ **AI Comparative Analysis: TCS vs INFOSYS**\n\n### 1. Simple Explanation\nTCS and Infosys are like two giant coding schools. They hire thousands of smart engineers in India to write computer programs and manage databases for international banks and airlines, earning profit in US dollars.\n\n### 2. Detailed Explanation\nBoth TCS (Tata Consultancy Services) and Infosys are Tier-1 Indian IT exporters. TCS is the market leader with higher operational margins (25-26%) and absolute backing from the Tata parent group, which ensures excellent governance. Infosys is slightly smaller but operates aggressively in cloud migrations and AI consulting (Infosys Topaz platform), offering high returns on equity.\n\n### 3. Key Takeaways\n* TCS has superior scale (600K+ employees) and historically lower attrition.\n* Infosys is highly agile, bidding competitively for large digital transformation deals.\n* Both banks are debt-free and distribute over 80% of net profits as dividends.\n\n### 4. Risks\n* Slowdown in IT budgets by US and European banking clients due to high inflation.\n* GenAI automation tools potentially replacing standard coding billing hours.\n\n### 5. Opportunities\n* Consolidating legacy cloud systems into integrated cloud setups.\n* Localized tech acquisitions in Germany, France, and Japan.\n\n### 6. Learning Recommendation\nTo understand competitive advantages and fundamental ratios, take this module:\n<a href='lesson.html?id=technical_analysis_1' class='rec-link'>Fundamental & Moats &bull; Lesson 3</a>" }
      ]
    }
  ];

  let sessions = [];
  try {
    sessions = JSON.parse(localStorage.getItem('ai_agent_sessions'));
    if (!sessions || sessions.length === 0) {
      sessions = DEFAULT_HISTORY;
      localStorage.setItem('ai_agent_sessions', JSON.stringify(sessions));
    }
  } catch(e) {
    sessions = DEFAULT_HISTORY;
  }

  let activeSessionId = sessions[0]?.id || "agent_1";


  // ================= 3. DOM SELECTION =================
  const listContainer = document.getElementById('history-list-container');
  const chatMessagesContainer = document.getElementById('chat-messages-container');
  const activeChatTitle = document.getElementById('active-chat-title');
  const chatInputForm = document.getElementById('chat-input-form');
  const chatTextarea = document.getElementById('chat-textarea');
  const newChatBtn = document.getElementById('new-chat-btn');
  const suggestedWrapper = document.getElementById('suggested-prompts-wrapper');
  
  const sidebar = document.getElementById('agent-sidebar');
  const sidebarToggle = document.getElementById('sidebar-toggle');
  const sidebarCloseBtn = document.getElementById('sidebar-close-btn');
  const sidebarOverlay = document.getElementById('sidebar-overlay');


  // ================= 4. SIDEBAR RENDERING =================
  const renderHistoryList = () => {
    listContainer.innerHTML = '';
    sessions.forEach(session => {
      const li = document.createElement('li');
      li.className = `history-item ${session.id === activeSessionId ? 'active' : ''}`;
      li.setAttribute('data-id', session.id);
      
      li.innerHTML = `
        <span class="history-title-text">${session.title}</span>
        <button class="history-delete-btn" aria-label="Delete session">&times;</button>
      `;

      li.addEventListener('click', (e) => {
        if (e.target.classList.contains('history-delete-btn')) {
          e.stopPropagation();
          deleteSession(session.id);
          return;
        }
        loadSession(session.id);
        closeMobileSidebar();
      });

      listContainer.appendChild(li);
    });
  };


  // ================= 5. LOAD, DELETE & NEW SESSION =================
  const loadSession = (sessionId) => {
    activeSessionId = sessionId;
    const session = sessions.find(s => s.id === sessionId);
    if (!session) return;

    renderHistoryList();
    activeChatTitle.textContent = session.title;

    chatMessagesContainer.innerHTML = '';
    
    if (session.messages.length === 0) {
      chatMessagesContainer.innerHTML = `
        <div class="chat-bubble-row bot">
          <div class="chat-bubble-avatar">🤖</div>
          <div class="chat-bubble-content">
            <div class="bubble-header">AI Research Agent &bull; Just now</div>
            <div class="bubble-text">
              Let's start a new research run! Ask me to analyze a company or compare tech giants.
            </div>
          </div>
        </div>
      `;
      suggestedWrapper.style.display = 'block';
    } else {
      session.messages.forEach(msg => {
        appendMsgToUI(msg.text, msg.sender, false);
      });
      suggestedWrapper.style.display = 'none';
    }

    chatMessagesContainer.scrollTop = chatMessagesContainer.scrollHeight;
  };

  const deleteSession = (sessionId) => {
    const idx = sessions.findIndex(s => s.id === sessionId);
    if (idx === -1) return;

    sessions.splice(idx, 1);
    localStorage.setItem('ai_agent_sessions', JSON.stringify(sessions));

    if (activeSessionId === sessionId) {
      if (sessions.length > 0) {
        loadSession(sessions[0].id);
      } else {
        startNewSession();
      }
    } else {
      renderHistoryList();
    }
  };

  const startNewSession = () => {
    const newId = "agent_" + Date.now();
    const newSession = {
      id: newId,
      title: "New Agent Run",
      messages: []
    };

    sessions.unshift(newSession);
    localStorage.setItem('ai_agent_sessions', JSON.stringify(sessions));
    
    loadSession(newId);
    chatTextarea.focus();
  };

  newChatBtn.addEventListener('click', startNewSession);


  // ================= 6. CHAT ACTIONS & SEND =================
  const appendMsgToUI = (text, sender, animate = true) => {
    const row = document.createElement('div');
    row.className = `chat-bubble-row ${sender}`;
    if (animate) {
      row.style.opacity = '0';
      row.style.transform = 'translateY(10px)';
      row.style.transition = 'all 0.3s ease';
    }

    const currentUser = window.TradeXPAuth ? window.TradeXPAuth.getCurrentUser() : null;
    const currentName = currentUser ? currentUser.name : 'Trader';
    const avatarText = sender === 'user' ? (currentUser ? (currentUser.initials || currentName.charAt(0).toUpperCase()) : 'GT') : '🤖';
    const senderName = sender === 'user' ? `${currentName} (You)` : 'AI Research Agent';

    row.innerHTML = `
      <div class="chat-bubble-avatar">${avatarText}</div>
      <div class="chat-bubble-content">
        <div class="bubble-header">${senderName} &bull; Just now</div>
        <div class="bubble-text">${formatMarkdown(text)}</div>
      </div>
    `;

    chatMessagesContainer.appendChild(row);
    chatMessagesContainer.scrollTop = chatMessagesContainer.scrollHeight;

    if (animate) {
      setTimeout(() => {
        row.style.opacity = '1';
        row.style.transform = 'translateY(0)';
      }, 50);
    }
  };

  const showTypingIndicator = () => {
    const row = document.createElement('div');
    row.className = 'chat-bubble-row bot typing-row';
    row.innerHTML = `
      <div class="chat-bubble-avatar">🤖</div>
      <div class="chat-bubble-content">
        <div class="bubble-header">AI Research Agent &bull; Computing...</div>
        <div class="bubble-text" style="padding: 12px 20px;">
          <div class="typing-dots">
            <span class="typing-dot"></span>
            <span class="typing-dot"></span>
            <span class="typing-dot"></span>
          </div>
        </div>
      </div>
    `;
    chatMessagesContainer.appendChild(row);
    chatMessagesContainer.scrollTop = chatMessagesContainer.scrollHeight;
    return row;
  };

  const handleUserMessage = (text) => {
    if (!text.trim()) return;

    const session = sessions.find(s => s.id === activeSessionId);
    if (!session) return;

    // Rename title on first query
    if (session.title === "New Agent Run") {
      let words = text.split(' ').slice(0, 3).join(' ');
      if (words.length > 25) words = words.substring(0, 22) + "...";
      session.title = words || "Research Query";
      activeChatTitle.textContent = session.title;
      renderHistoryList();
    }

    // Hide suggestions
    suggestedWrapper.style.display = 'none';

    // Append user query
    session.messages.push({ sender: "user", text: text });
    appendMsgToUI(text, "user");
    localStorage.setItem('ai_agent_sessions', JSON.stringify(sessions));

    // Show indicator
    const typingIndicator = showTypingIndicator();

    // Generate output
    setTimeout(() => {
      typingIndicator.remove();
      const responseText = getAgentIntelResponse(text);
      
      session.messages.push({ sender: "bot", text: responseText });
      appendMsgToUI(responseText, "bot");
      localStorage.setItem('ai_agent_sessions', JSON.stringify(sessions));
    }, 1200);
  };

  // Bind forms
  if (chatInputForm) {
    chatInputForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const text = chatTextarea.value.trim();
      if (text) {
        handleUserMessage(text);
        chatTextarea.value = '';
        chatTextarea.style.height = 'auto';
      }
    });

    chatTextarea.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        chatInputForm.dispatchEvent(new Event('submit'));
      }
    });

    chatTextarea.addEventListener('input', () => {
      chatTextarea.style.height = 'auto';
      chatTextarea.style.height = (chatTextarea.scrollHeight - 8) + 'px';
    });
  }

  // Bind suggested prompts
  document.querySelectorAll('.prompt-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      const q = pill.getAttribute('data-q');
      handleUserMessage(q);
    });
  });


  // ================= 7. AI INTEL GENERATOR =================
  const getAgentIntelResponse = (query) => {
    const q = query.toLowerCase();

    // 1. Analyze Reliance
    if (q.includes('reliance')) {
      return `📈 **AI Research Audit: RELIANCE INDUSTRIES**\n\n### 1. Simple Explanation\nReliance is like a big shopping basket. It sells petrol, runs the Jio mobile network, and operates thousands of retail grocery and fashion stores across India.\n\n### 2. Detailed Explanation\nReliance Industries Ltd (RIL) is India's largest conglomerate. Its legacy oil-to-chemicals (O2C) refining division generates robust cash flow, which Mukesh Ambani has leveraged to establish dominant positions in telecommunications (Jio) and organized retail (Reliance Retail). RIL is currently pivoting to clean energy by constructing gigafactories in Jamnagar.\n\n### 3. Key Takeaways\n* O2C remains the primary cash generator, funding retail and telecom expansions.\n* Jio represents a massive digital ecosystem with 450M+ subscribers.\n* The retail division operates 18,000+ stores, capturing rural and urban consumption.\n\n### 4. Risks\n* High capital expenditure requirements for 5G integrations and hydrogen/solar grids.\n* Vulnerability to global crude oil spreads and petroleum export taxes.\n\n### 5. Opportunities\n* Potential IPO/listing of retail and telecom units to unlock shareholder value.\n* Green energy expansion targeting absolute net-carbon neutrality by 2035.\n\n### 6. Learning Recommendation\nTo understand business structures and shares, complete this course module:\n<a href='lesson.html?id=stock_basics_1' class='rec-link'>Learn Stock Basics &bull; Lesson 1</a>`;
    }

    // 2. Compare Infosys and TCS
    if (q.includes('infosys') || q.includes('tcs') || q.includes('compare')) {
      return `⚔️ **AI Comparative Analysis: TCS vs INFOSYS**\n\n### 1. Simple Explanation\nTCS and Infosys are like two giant coding schools. They hire thousands of smart engineers in India to write computer programs and manage databases for international banks and airlines, earning profit in US dollars.\n\n### 2. Detailed Explanation\nBoth TCS (Tata Consultancy Services) and Infosys are Tier-1 Indian IT exporters. TCS is the market leader with higher operational margins (25-26%) and absolute backing from the Tata parent group, which ensures excellent governance. Infosys is slightly smaller but operates aggressively in cloud migrations and AI consulting (Infosys Topaz platform), offering high returns on equity.\n\n### 3. Key Takeaways\n* TCS has superior scale (600K+ employees) and historically lower attrition.\n* Infosys is highly agile, bidding competitively for large digital transformation deals.\n* Both banks are debt-free and distribute over 80% of net profits as dividends.\n\n### 4. Risks\n* Slowdown in IT budgets by US and European banking clients due to high inflation.\n* GenAI automation tools potentially replacing standard coding billing hours.\n\n### 5. Opportunities\n* Consolidating legacy cloud systems into integrated cloud setups.\n* Localized tech acquisitions in Germany, France, and Japan.\n\n### 6. Learning Recommendation\nTo understand competitive advantages and fundamental ratios, take this module:\n<a href='lesson.html?id=technical_analysis_1' class='rec-link'>Fundamental & Moats &bull; Lesson 3</a>`;
    }

    // 3. Risks in HDFC Bank
    if (q.includes('hdfc') || q.includes('risk')) {
      return `⚠️ **AI Risk Audit: HDFC BANK**\n\n### 1. Simple Explanation\nHDFC Bank is India's biggest private bank, acting like a giant, super-secure piggy bank. The main risk is that because it recently merged with its parent company (which gives out housing loans), it has to spend extra money meeting government banking rules, which makes its profits grow slightly slower right now.\n\n### 2. Detailed Explanation\nHDFC Bank is an absolute gold standard in credit underwriting with Gross NPAs under 1.4%. However, the mega-merger with HDFC Ltd has compressed its Net Interest Margins (NIM) temporarily because it has to raise a large amount of low-yield liquid reserves to satisfy RBI capital requirements. \n\n### 3. Key Takeaways\n* Systemic risk is extremely low due to its retail deposit network.\n* The bank faces asset-liability mismatch risk post-merger, which is stabilizing.\n* CASA (current/savings deposit ratio) remains high, keeping borrowing costs cheap.\n\n### 4. Risks\n* Short-term margin compression as high-cost liabilities are retired.\n* Intense competition from ICICI Bank and retail digital payment applications.\n\n### 5. Opportunities\n* Cross-selling mortgage accounts to its existing 80M+ banking customers.\n* Rural branch expansion capture deposits from under-banked regions.\n\n### 6. Learning Recommendation\nTo understand banking margins and risk ratios, study this module:\n<a href='lesson.html?id=technical_analysis_1' class='rec-link'>Risk & Ratios &bull; Lesson 4</a>`;
    }

    // 4. Options trading
    if (q.includes('option')) {
      return `🔄 **AI Educational Guide: OPTIONS TRADING**\n\n### 1. Simple Explanation\nOptions are like paying a small, non-refundable deposit to lock in the price of a house. If house prices rise, you buy at the cheap locked price and profit! If house prices fall, you just throw away your deposit. In trading, this deposit is called a **premium**.\n\n### 2. Detailed Explanation\nOptions are derivatives that derive value from an underlying index or stock. Buyers pay a premium to secure the right (not obligation) to buy (Call - CE) or sell (Put - PE) at a fixed Strike Price before expiration. Sellers (Writers) collect this premium but face unlimited risk if the trade goes against them. Daily time decay (Theta) works against buyers.\n\n### 3. Key Takeaways\n* **Call Option (CE):** Bullish bet. You profit if the underlying asset rises.\n* **Put Option (PE):** Bearish bet. You profit if the underlying asset falls.\n* **Premium:** The price of the contract. Buyers can only lose this premium.\n\n### 4. Risks\n* High leverage means option premiums can go to zero very fast on expiry day.\n* 90% of retail options traders lose money due to emotional trading and theta decay.\n\n### 5. Opportunities\n* Hedging stock portfolios against downward market corrections using Puts.\n* Generating income by writing conservative options contracts (for advanced traders).\n\n### 6. Learning Recommendation\nTo master call and put options risk-free, play our Sandbox module:\n<a href='lesson.html?id=stock_basics_1' class='rec-link'>Options Basics &bull; Lesson 6</a>`;
    }

    // 5. General / Default response
    return `💡 **AI Research Agent Response**\n\n### 1. Simple Explanation\nI am analyzing your question about the Indian stock markets. In general, successful traders focus on analyzing company management, moats, and charts before putting in real capital.\n\n### 2. Detailed Explanation\nYour query falls under fundamental and qualitative research parameters. Whether analyzing NSE stock structures or looking at derivative margins, evaluating the risk-to-reward ratio and keeping position sizes small is the primary key to survival in the markets.\n\n### 3. Key Takeaways\n* Always check the company's SWOT matrix before buying long term.\n* Limit risk exposure to 1% of total trading capital per position.\n* Practice in paper trading sandboxes before trading real money.\n\n### 4. Risks & Opportunities\n* **Risk:** Emotional trading and FOMO can destroy portfolio capital.\n* **Opportunity:** Diversifying into Nifty index funds provides instant compounding.\n* **SEBI Note:** All data is simulated for educational mock runs.\n\n### 5. Learning Recommendation\nStart from Level 1 of our curriculum to build your trading foundation:\n<a href='lesson.html?id=stock_basics_1' class='rec-link'>Launch Trading Path &bull; Level 1</a>`;
  };

  // Simple Markdown Formatter Helper
  const formatMarkdown = (text) => {
    let html = text;
    html = html.replace(/\n/g, '<br>');
    html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    html = html.replace(/###\s(.*?)(?=<br>|$)/g, '<h4 style="margin: 14px 0 6px; font-family: var(--font-display); font-weight: 700; color: var(--primary); font-size: 0.95rem;">$1</h4>');
    html = html.replace(/<br>\*\s(.*?)(?=<br>|$)/g, '<br>&bull; $1');
    return html;
  };


  // ================= 8. COLLAPSIBLE MOBILE SIDEBAR =================
  const openMobileSidebar = () => {
    sidebar.classList.add('open');
    sidebarOverlay.classList.add('active');
  };

  const closeMobileSidebar = () => {
    sidebar.classList.remove('open');
    sidebarOverlay.classList.remove('active');
  };

  if (sidebarToggle) sidebarToggle.addEventListener('click', openMobileSidebar);
  if (sidebarCloseBtn) sidebarCloseBtn.addEventListener('click', closeMobileSidebar);
  if (sidebarOverlay) sidebarOverlay.addEventListener('click', closeMobileSidebar);


  // ================= 9. INITIALIZATION =================
  loadSession(activeSessionId);

});
