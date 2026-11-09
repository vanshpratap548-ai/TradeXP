/* 
================================================================
   TRADEXP DEDICATED AI MENTOR LOGIC
   Features: Persistent Chat History, Category Prompts, Bot Simulator
================================================================
*/

document.addEventListener('DOMContentLoaded', () => {

  // ================= 1. THEME & COMPLEXITY MANAGEMENT & SYNC =================
  const themeToggleBtn = document.getElementById('theme-toggle');
  const complexitySelect = document.getElementById('complexity-select');
  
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

  // Complexity Mode Init
  let currentComplexity = localStorage.getItem('ai_mentor_complexity') || 'beginner';
  if (complexitySelect) {
    complexitySelect.value = currentComplexity;
    complexitySelect.addEventListener('change', (e) => {
      currentComplexity = e.target.value;
      localStorage.setItem('ai_mentor_complexity', currentComplexity);
      
      // Notify user visually in the chat log
      const chat = chats.find(c => c.id === activeChatId);
      if (chat) {
        const selectedText = complexitySelect.options[complexitySelect.selectedIndex].text;
        const alertMsg = `🔧 *AI Mentor response mode changed to:* **${selectedText}**`;
        chat.messages.push({ sender: "bot", text: alertMsg });
        appendMsgToUI(alertMsg, "bot");
        localStorage.setItem('ai_mentor_chats', JSON.stringify(chats));
      }
    });
  }


  // ================= 2. SUGGESTED PROMPTS DATABASE =================
  const PROMPTS_DB = {
    general: [
      { text: "What is a stock? 📈", q: "What is a stock?" },
      { text: "How does NIFTY work? 🇮🇳", q: "How does NIFTY work?" },
      { text: "What is the NSE and BSE? 🏢", q: "What is the National Stock Exchange (NSE) and Bombay Stock Exchange (BSE)?" },
      { text: "What are dividends? 💰", q: "What are corporate dividends and how do they work?" }
    ],
    technical: [
      { text: "Support & Resistance 📊", q: "What is support and resistance?" },
      { text: "Explain candlestick patterns 🕯️", q: "Explain candlestick patterns." },
      { text: "How do I use the RSI? 📈", q: "How do I use the Relative Strength Index (RSI) indicator?" },
      { text: "What is a moving average? 📉", q: "What is a moving average and how do traders use it?" }
    ],
    options: [
      { text: "Explain options trading 🔄", q: "Explain options trading." },
      { text: "What is a Call Option (CE)? 📞", q: "What is a Call Option (CE)?" },
      { text: "What is a Put Option (PE)? 📉", q: "What is a Put Option (PE)?" },
      { text: "What is options premium? 💵", q: "What is an options premium?" }
    ],
    futures: [
      { text: "What is futures trading? ⏳", q: "What is futures trading?" },
      { text: "What is margin and leverage? ⚙️", q: "What is margin and leverage in futures trading?" },
      { text: "How do futures contracts expire? 🗓️", q: "How do futures contracts expire on the NSE?" },
      { text: "Explain hedging with futures 🛡️", q: "Explain how to hedge a portfolio using stock futures." }
    ],
    investing: [
      { text: "How do I start investing? 💰", q: "How do I start investing?" },
      { text: "What is a SIP? 🗓️", q: "What is a Systematic Investment Plan (SIP)?" },
      { text: "What is fundamental analysis? 🔍", q: "What is fundamental analysis?" },
      { text: "Explain index funds 📦", q: "Explain index funds and why they are good for beginners." }
    ],
    risk: [
      { text: "What is the 1% risk rule? 🛡️", q: "What is the 1% risk rule?" },
      { text: "How do I set a stop loss? 🛑", q: "How do I set a stop loss?" },
      { text: "What is risk-to-reward ratio? ⚖️", q: "What is risk-to-reward ratio and how do I calculate it?" },
      { text: "How to handle FOMO in trading? 🧠", q: "How do I control my emotions and handle FOMO in trading?" }
    ],
    remediation: [
      { text: "Why did I fail 2% Risk Rule? 🛡️", q: "Why did I fail the 2% Risk Rule question in the assessment? Please explain position sizing." },
      { text: "Why high P/E is not always bad? 📊", q: "Why does a high P/E ratio not always mean a company is a bad investment?" },
      { text: "How to spot Bullish Hammer? 🕯️", q: "How do I identify a Bullish Hammer candlestick versus a Shooting Star?" },
      { text: "Operating Margin vs Net Margin 💰", q: "What is the difference between Operating Profit Margin and Net Profit Margin?" },
      { text: "What lesson should I study next? 🎓", q: "Based on my learning, what lesson or course should I study next on TradeXP?" }
    ]
  };


  // ================= 3. CHAT DATABASE & LOCAL STORAGE CORE =================
  const DEFAULT_HISTORY = [
    {
      id: "chat_1",
      title: "Nifty 50 Index Basics",
      category: "general",
      group: "today",
      messages: [
        { sender: "bot", text: "Namaste! Let's talk about the Nifty 50. Ask me anything." },
        { sender: "user", text: "How does Nifty 50 work?" },
        { sender: "bot", text: "🇮🇳 **How NIFTY 50 Works**\n\nThe NIFTY 50 is the benchmark stock index of the National Stock Exchange of India (NSE). It tracks the performance of the top 50 largest, most liquid companies across diverse sectors listed in India (like Reliance, TCS, HDFC, Infosys).\n\nIf Nifty goes up, it means the top Indian businesses are expanding. If it falls, it represents general market correction." }
      ]
    },
    {
      id: "chat_2",
      title: "Support and Resistance Setup",
      category: "technical",
      group: "today",
      messages: [
        { sender: "bot", text: "Hello! Let's look at Technical Analysis indicators today." },
        { sender: "user", text: "What is support and resistance?" },
        { sender: "bot", text: "📈 **Support & Resistance**\n\n* **Support (Floor):** A price level where buying demand is strong enough to stop the price from falling further. E.g., NIFTY bouncing back every time it touches 22,800.\n* **Resistance (Ceiling):** A price level where selling pressure overcomes buying interest, stopping the price from rising higher. E.g., NIFTY reversing down whenever it hits 23,500." }
      ]
    },
    {
      id: "chat_3",
      title: "Options Calls CE & Puts PE",
      category: "options",
      group: "yesterday",
      messages: [
        { sender: "bot", text: "Welcome! Options can seem complex, but they are great for leverage. Let's simplify them." },
        { sender: "user", text: "Explain CE and PE options." },
        { sender: "bot", text: "🔄 **Options Trading: CE & PE**\n\nOptions contracts in India are classified into CE (Call European) and PE (Put European):\n\n* **CE (Call Option):** Buy this if you expect the stock or index to go *up*. E.g., if you think Reliance is going from ₹2,450 to ₹2,500.\n* **PE (Put Option):** Buy this if you expect the stock or index to go *down*. E.g., if you think Nifty will drop from 23,300 to 23,100." }
      ]
    },
    {
      id: "chat_4",
      title: "1% Risk Management Rule",
      category: "risk",
      group: "older",
      messages: [
        { sender: "bot", text: "Protecting your capital is rule number one. Let's talk about Risk Management." },
        { sender: "user", text: "What is the 1% risk rule?" },
        { sender: "bot", text: "🛡️ **The 1% Risk Management Rule**\n\nThis rule states that you should **never risk more than 1% of your total trading capital on any single trade**.\n\n*Example:* If your trading account size is ₹1,00,000, your maximum allowed loss on a single trade should be ₹1,000.\n\nIf you buy 100 shares of a stock at ₹200, your total value is ₹20,000. To limit risk to ₹1,000, your Stop Loss must be placed at ₹190 (₹10 loss per share × 100 shares = ₹1,000 risk). This protects you from catastrophic portfolio failures!" }
      ]
    }
  ];

  let chats = [];
  try {
    chats = JSON.parse(localStorage.getItem('ai_mentor_chats'));
    if (!chats || chats.length === 0) {
      chats = DEFAULT_HISTORY;
      localStorage.setItem('ai_mentor_chats', JSON.stringify(chats));
    }
  } catch(e) {
    chats = DEFAULT_HISTORY;
  }

  let activeChatId = chats[0]?.id || "chat_1";
  let activeCategory = "general";


  // ================= 4. DOM ELEMENT SELECTION =================
  const listToday = document.getElementById('history-list-today');
  const listYesterday = document.getElementById('history-list-yesterday');
  const listOlder = document.getElementById('history-list-older');
  
  const chatMessagesContainer = document.getElementById('chat-messages-container');
  const promptsGridContainer = document.getElementById('prompts-grid-container');
  const activeChatTitle = document.getElementById('active-chat-title');
  const tabButtons = document.querySelectorAll('.category-tabs-container .tab-btn');
  
  const chatInputForm = document.getElementById('chat-input-form');
  const chatTextarea = document.getElementById('chat-textarea');
  const newChatBtn = document.getElementById('new-chat-btn');
  
  const sidebar = document.getElementById('ai-sidebar');
  const sidebarToggle = document.getElementById('sidebar-toggle');
  const sidebarCloseBtn = document.getElementById('sidebar-close-btn');
  const sidebarOverlay = document.getElementById('sidebar-overlay');


  // ================= 5. HISTORY RENDERING ENGINE =================
  const renderSidebarHistory = () => {
    // Clear previous items
    listToday.innerHTML = '';
    listYesterday.innerHTML = '';
    listOlder.innerHTML = '';

    chats.forEach(chat => {
      const li = document.createElement('li');
      li.className = `history-item ${chat.id === activeChatId ? 'active' : ''}`;
      li.setAttribute('data-id', chat.id);
      
      li.innerHTML = `
        <span class="history-title-text">${chat.title}</span>
        <button class="history-delete-btn" aria-label="Delete chat">&times;</button>
      `;

      // Click event for loading the chat
      li.addEventListener('click', (e) => {
        if (e.target.classList.contains('history-delete-btn')) {
          e.stopPropagation();
          deleteChat(chat.id);
          return;
        }
        loadChat(chat.id);
        closeMobileSidebar();
      });

      // Append to the correct group list
      if (chat.group === 'today') {
        listToday.appendChild(li);
      } else if (chat.group === 'yesterday') {
        listYesterday.appendChild(li);
      } else {
        listOlder.appendChild(li);
      }
    });
  };


  // ================= 6. LOAD & NEW CHAT UTILITIES =================
  const loadChat = (chatId) => {
    activeChatId = chatId;
    const chat = chats.find(c => c.id === chatId);
    if (!chat) return;

    // Highlight active item
    renderSidebarHistory();

    // Set Header Title
    activeChatTitle.textContent = chat.title;

    // Sync Category Tab
    activeCategory = chat.category || "general";
    tabButtons.forEach(btn => {
      if (btn.getAttribute('data-category') === activeCategory) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    // Populate suggested prompts for category
    renderSuggestedPrompts(activeCategory);

    // Render Chat Messages
    chatMessagesContainer.innerHTML = '';
    
    if (chat.messages.length === 0) {
      // Show default coach intro
      chatMessagesContainer.innerHTML = `
        <div class="chat-bubble-row bot">
          <div class="chat-bubble-avatar">🤖</div>
          <div class="chat-bubble-content">
            <div class="bubble-header">AI Mentor &bull; Just now</div>
            <div class="bubble-text">
              Let's explore **${getCategoryFriendlyName(activeCategory)}**! Ask me a question, or click one of the suggested prompts below to start learning.
            </div>
          </div>
        </div>
      `;
      document.querySelector('.suggested-prompts-wrapper').style.display = 'block';
    } else {
      chat.messages.forEach(msg => {
        appendMsgToUI(msg.text, msg.sender, false);
      });
      // Hide prompts if there are active questions in the chat
      document.querySelector('.suggested-prompts-wrapper').style.display = 'none';
    }

    // Scroll to bottom
    chatMessagesContainer.scrollTop = chatMessagesContainer.scrollHeight;
  };

  const deleteChat = (chatId) => {
    const chatIndex = chats.findIndex(c => c.id === chatId);
    if (chatIndex === -1) return;

    chats.splice(chatIndex, 1);
    localStorage.setItem('ai_mentor_chats', JSON.stringify(chats));

    if (activeChatId === chatId) {
      // Load next available or start new
      if (chats.length > 0) {
        loadChat(chats[0].id);
      } else {
        startNewChat();
      }
    } else {
      renderSidebarHistory();
    }
  };

  const startNewChat = () => {
    const newId = "chat_" + Date.now();
    const newChat = {
      id: newId,
      title: "New Chat",
      category: activeCategory,
      group: "today",
      messages: []
    };

    // Prepend to chats array
    chats.unshift(newChat);
    localStorage.setItem('ai_mentor_chats', JSON.stringify(chats));
    
    loadChat(newId);
    chatTextarea.focus();
  };

  newChatBtn.addEventListener('click', startNewChat);


  // ================= 7. CATEGORY TABS & PROMPTS ENGINE =================
  const getCategoryFriendlyName = (cat) => {
    const mapping = {
      general: "General Market Help",
      remediation: "Assessment & Quiz Remediation",
      technical: "Technical Analysis",
      options: "Options Trading",
      futures: "Futures Trading",
      investing: "Investing Basics",
      risk: "Risk Management"
    };
    return mapping[cat] || "General Market";
  };

  const renderSuggestedPrompts = (category) => {
    promptsGridContainer.innerHTML = '';
    const prompts = PROMPTS_DB[category] || PROMPTS_DB.general;

    prompts.forEach(p => {
      const btn = document.createElement('button');
      btn.className = 'prompt-pill';
      btn.textContent = p.text;
      btn.setAttribute('data-q', p.q);
      
      btn.addEventListener('click', () => {
        handleUserMessage(p.q);
      });
      promptsGridContainer.appendChild(btn);
    });
  };

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      tabButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const cat = btn.getAttribute('data-category');
      activeCategory = cat;

      // Update active category on active chat if it is empty
      const chat = chats.find(c => c.id === activeChatId);
      if (chat && chat.messages.length === 0) {
        chat.category = cat;
        localStorage.setItem('ai_mentor_chats', JSON.stringify(chats));
        loadChat(activeChatId);
      } else {
        renderSuggestedPrompts(cat);
      }
    });
  });


  // ================= 8. CHAT ENGINE & RESPONSE GENERATION =================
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
    const senderName = sender === 'user' ? `${currentName} (You)` : 'AI Mentor';

    row.innerHTML = `
      <div class="chat-bubble-avatar">${avatarText}</div>
      <div class="chat-bubble-content">
        <div class="bubble-header-row" style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">
          <div class="bubble-header">${senderName} &bull; Just now</div>
          ${sender === 'bot' ? '<button type="button" class="bubble-copy-btn" title="Copy response to clipboard">📋 Copy</button>' : ''}
        </div>
        <div class="bubble-text">${formatMarkdown(text)}</div>
      </div>
    `;

    const copyBtn = row.querySelector('.bubble-copy-btn');
    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        navigator.clipboard.writeText(text).then(() => {
          copyBtn.textContent = '✓ Copied!';
          setTimeout(() => { copyBtn.textContent = '📋 Copy'; }, 2000);
        }).catch(() => {
          copyBtn.textContent = '✓ Copied!';
          setTimeout(() => { copyBtn.textContent = '📋 Copy'; }, 2000);
        });
      });
    }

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
        <div class="bubble-header">AI Mentor &bull; Analyzing...</div>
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

  let activeLessonContext = null;

  const handleUserMessage = async (text) => {
    if (!text.trim()) return;

    const chat = chats.find(c => c.id === activeChatId);
    if (!chat) return;

    // 1. Rename default "New Chat" title on first message
    if (chat.title === "New Chat") {
      let words = text.split(' ').slice(0, 4).join(' ');
      if (words.length > 25) words = words.substring(0, 22) + "...";
      chat.title = words || "Trading Query";
      activeChatTitle.textContent = chat.title;
      renderSidebarHistory();
    }

    // 2. Hide prompt suggestions once a message is active
    const promptsWrap = document.querySelector('.suggested-prompts-wrapper');
    if (promptsWrap) promptsWrap.style.display = 'none';

    // 3. Append User Message
    chat.messages.push({ sender: "user", text: text });
    appendMsgToUI(text, "user");
    localStorage.setItem('ai_mentor_chats', JSON.stringify(chats));

    // 4. Show Typing Indicator
    const typingIndicator = showTypingIndicator();

    try {
      // 5. Attempt secure server-side AI Mentor API (/api/ai-chat)
      const res = await fetch('/api/ai-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          history: chat.messages.slice(-6).map(m => ({
            role: m.sender === 'user' ? 'user' : 'model',
            content: m.text
          })),
          lessonContext: activeLessonContext
        })
      });

      typingIndicator.remove();

      if (res.ok) {
        const data = await res.json();
        if (data.success && data.reply) {
          chat.messages.push({ sender: "bot", text: data.reply });
          appendMsgToUI(data.reply, "bot");
          localStorage.setItem('ai_mentor_chats', JSON.stringify(chats));
          return;
        } else if (data.code === 'AI_KEY_NOT_CONFIGURED') {
          // Transparent reporting per Phase 7.2 & 7.8
          const notice = `> [!NOTE]\n> **Live Generative AI Notice:** \`GEMINI_API_KEY\` is not configured in Vercel project settings. Providing verified educational response grounded in TradeXP curriculum.\n\n`;
          const fallbackText = getMentorResponse(text, activeCategory);
          const fullResponse = notice + fallbackText;
          chat.messages.push({ sender: "bot", text: fullResponse });
          appendMsgToUI(fullResponse, "bot");
          localStorage.setItem('ai_mentor_chats', JSON.stringify(chats));
          return;
        }
      }

      // If server returned non-OK or fallback flag
      const fallbackText = getMentorResponse(text, activeCategory);
      chat.messages.push({ sender: "bot", text: fallbackText });
      appendMsgToUI(fallbackText, "bot");
      localStorage.setItem('ai_mentor_chats', JSON.stringify(chats));

    } catch (err) {
      typingIndicator.remove();
      console.warn('[TradeXP AI Mentor] Falling back to curriculum knowledge base:', err.message);
      const fallbackText = getMentorResponse(text, activeCategory);
      chat.messages.push({ sender: "bot", text: fallbackText });
      appendMsgToUI(fallbackText, "bot");
      localStorage.setItem('ai_mentor_chats', JSON.stringify(chats));
    }
  };

  // Chat Form Submission
  if (chatInputForm) {
    chatInputForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const text = chatTextarea.value.trim();
      if (text) {
        handleUserMessage(text);
        chatTextarea.value = '';
        chatTextarea.style.height = 'auto'; // Reset textarea height
      }
    });

    // Handle Enter Key inside textarea (Shift+Enter for newlines)
    chatTextarea.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        chatInputForm.dispatchEvent(new Event('submit'));
      }
    });

    // Auto grow textarea height
    chatTextarea.addEventListener('input', () => {
      chatTextarea.style.height = 'auto';
      chatTextarea.style.height = (chatTextarea.scrollHeight - 8) + 'px';
    });
  }

  // ================= 9. AI RESPONSE ALIGNMENT ENGINE =================
  const getMentorResponse = (query, cat) => {
    const q = query.toLowerCase();

    // 0. ASSESSMENT & QUIZ REMEDIATION RESPONSES
    if (cat === 'remediation' || q.includes('2%') || (q.includes('risk') && q.includes('fail')) || q.includes('position size') || q.includes('high p/e') || (q.includes('p/e') && q.includes('bad')) || q.includes('hammer') || (q.includes('candlestick') && q.includes('spot')) || q.includes('operating margin') || (q.includes('margin') && q.includes('net')) || q.includes('next lesson') || q.includes('what should i study')) {
      
      if (q.includes('2%') || (q.includes('risk') && q.includes('fail')) || q.includes('position size')) {
        if (currentComplexity === 'child') {
          return `🛡️ **The 2% Rule in Simple Words**\n\nIf you have 100 candies, you never bet more than 2 candies on one game! That way, even if you lose the game, you still have 98 candies left. The common mistake is confusing how much money you spend vs how much you can lose if your stop-loss hits!`;
        }
        return `🛡️ **Assessment Remediation: The 2% Capital Risk Rule**\n\nA very common trap in trading assessments is confusing **Capital Allocation (Position Size)** with **Maximum Capital at Risk**:\n\n* **The 2% Rule:** You must never risk more than 2% of your total account equity on any single trade.\n* **The Formula:** \n  \`Risk Amount = Total Capital × 0.02\`\n  \`Shares to Buy = Risk Amount / (Entry Price - Stop Loss Price)\`\n\n* **Concrete Example:**\n  Suppose your account has **₹1,00,000**. Your 2% risk limit is **₹2,000**.\n  If you buy Reliance at ₹2,500 with a Stop Loss at ₹2,450 (Risk per share = ₹50):\n  \`Quantity = ₹2,000 / ₹50 = 40 shares\`.\n  Your total trade value is ₹1,00,000 (40 × ₹2,500), but your **downside risk is exactly ₹2,000 (2%)**!\n\n*(TradeXP Educational Guidance &bull; Strictly for financial literacy; not personalized investment advice.)*`;
      }

      if (q.includes('high p/e') || (q.includes('p/e') && (q.includes('bad') || q.includes('always') || q.includes('investment')))) {
        return `📊 **Assessment Remediation: Why High P/E Isn't Always Bad**\n\nThe Price-to-Earnings (P/E) ratio measures how much market participants are paying for each ₹1 of net profit:\n\n* **Growth Premium:** High-growth leaders (like Trent, Titan, or specialized tech firms) often trade at 60x–90x P/E because their profits are expanding at 25–40% annually. The market is pricing in future explosive earnings.\n* **Cyclical Value Traps:** Stagnant companies or commodities (steel, oil) may trade at low 6x P/E at the top of the economic cycle when earnings peak, only to collapse later.\n* **Best Practice:** Never look at P/E alone. Always compare against:\n  1. **5-Year Historical Average P/E**\n  2. **Sector Peer Median**\n  3. **PEG Ratio** (P/E divided by Earnings Growth Rate). A PEG under 1.0 often indicates fair value despite high P/E.\n\n*(TradeXP Educational Guidance &bull; Strictly for financial literacy; not personalized investment advice.)*`;
      }

      if (q.includes('hammer') || (q.includes('candlestick') && (q.includes('spot') || q.includes('identify')))) {
        return `🕯️ **Assessment Remediation: Bullish Hammer vs Shooting Star**\n\nRecognizing reversal wicks at key chart pivot levels is a core technical skill:\n\n* **Bullish Hammer (Demand Surge):**\n  - **Location:** Occurs at the bottom of a downtrend or key **Support Floor**.\n  - **Anatomy:** Small real body at the upper end with a **lower shadow at least 2x the body height**.\n  - **Psychology:** Bears aggressively pushed prices to new lows, but buyers absorbed all supply and drove price back up before market close. Bullish reversal signal!\n\n* **Bearish Shooting Star (Supply Surge):**\n  - **Location:** Occurs at the top of an uptrend or key **Resistance Ceiling**.\n  - **Anatomy:** Small body at the bottom with a **long upper wick**.\n  - **Psychology:** Buyers tried to break out, but aggressive institutional sellers rejected higher prices.\n\n*(TradeXP Educational Guidance &bull; Strictly for financial literacy; not personalized investment advice.)*`;
      }

      if (q.includes('operating margin') || (q.includes('margin') && q.includes('net'))) {
        return `💰 **Assessment Remediation: Operating Margin vs Net Profit Margin**\n\nUnderstanding where profit leaks between revenue and net earnings is key to balance sheet analysis:\n\n* **Operating Profit Margin (OPM):**\n  - \`OPM = (Operating Profit / Total Revenue) × 100\`\n  - Measures core business operational efficiency before paying interest on loans and government taxes.\n\n* **Net Profit Margin (PAT Margin):**\n  - \`Net Margin = (Profit After Tax / Total Revenue) × 100\`\n  - The actual 'bottom line' cash left over for equity shareholders.\n\n* **Key Takeaway:** If a company has a 28% Operating Margin but only a 3% Net Margin, it means heavy debt interest or non-operating tax expenses are consuming shareholder value.\n\n*(TradeXP Educational Guidance &bull; Strictly for financial literacy; not personalized investment advice.)*`;
      }

      if (q.includes('next lesson') || q.includes('what should i study')) {
        return `🎓 **TradeXP Recommended Curriculum Roadmap**\n\nBased on your current learning progression on TradeXP:\n\n1. **Core Priority:** Complete **Module 1: Stock Market Fundamentals** (Lesson 1: *What is a Share?*).\n2. **Financial Literacy:** Move to **Module 2: Understanding Financial Statements** to practice reading Balance Sheets, P/E ratios, and ROE of Reliance, TCS, and HDFC Bank.\n3. **Practical Application:** Open the **TradeXP Paper Trading Simulator** to execute simulated trades with ₹10,00,000 virtual capital with zero financial risk!\n\n*(TradeXP Educational Guidance &bull; Strictly for financial literacy; not personalized investment advice.)*`;
      }
    }

    // 1. OPTIONS CATEGORY RESPONSES
    if (cat === 'options' || q.includes('option') || q.includes('call') || q.includes('put') || q.includes('ce') || q.includes('pe')) {
      if (q.includes('call') || q.includes('ce')) {
        if (currentComplexity === 'child') {
          return `📞 **Call Options (CE)**\n\nImagine a toy is launching next week. A Call Option is like paying ₹5 to lock in the toy's price at ₹100. If the toy price jumps to ₹150, you still get to buy it for only ₹100! But if the toy turns out to be boring and stays cheap, you just lose your ₹5.`;
        }
        if (currentComplexity === 'beginner') {
          return `📞 **Call Options (CE - Call European)**\n\nA Call Option gives you the right, but not the obligation, to buy a stock or index at a set price (strike price) within a specific timeframe.\n\n* **When to buy CE:** When you are **Bullish** (expect prices to rise).\n* **Example:** If Reliance is trading at ₹2,450 and you buy a ₹2,500 CE contract for a premium of ₹30. If Reliance rises to ₹2,550 on expiry, your contract is in-the-money! You can buy Reliance at the locked price of ₹2,500 and sell at ₹2,550, earning ₹50 profit per share (minus the ₹30 premium paid).`;
        }
        if (currentComplexity === 'intermediate') {
          return `📞 **CE Option Mechanics**\n\nCall options represent buy contracts. The premium of a CE moves direct-proportionally to the underlying asset price. \n\n* **Moneyness:** In-the-money (ITM) when Spot > Strike. At-the-money (ATM) when Spot = Strike. Out-of-the-money (OTM) when Spot < Strike.\n* **Time Decay:** Theta ($\Theta$) decays the premium daily. Buying OTM calls results in complete premium loss if the spot price does not rise past the strike + premium cost before expiration.`;
        }
        // Advanced
        return `📞 **Advanced Call Option Pricing & Greeks**\n\nUnder the Black-Scholes-Merton model, a Call Option (CE) represents a leveraged, non-linear long position. \n\n* **Delta ($\Delta$):** Ranges from 0 to +1.0. Measures sensitivity to spot changes. ATM options have a delta of ~0.50.\n* **Gamma ($\Gamma$):** Represents the acceleration of delta. Peaks ATM and is key for directional momentum trading.\n* **Greeks Trading:** Professional options traders evaluate implied volatility (IV) ranks to choose between buying debit spreads or selling covered calls, mitigating delta exposure while capturing theta decay.`;
      }
      
      if (q.includes('put') || q.includes('pe')) {
        if (currentComplexity === 'child') {
          return `📉 **Put Options (PE)**\n\nA Put Option is like insurance for your phone. If your phone gets damaged or falls in price, the insurance pays you a fixed cash value. You buy this when you expect a stock's price to crash!`;
        }
        if (currentComplexity === 'beginner') {
          return `📉 **Put Options (PE - Put European)**\n\nA Put Option gives you the right, but not the obligation, to sell a stock or index at a set price (strike price) within a specific timeframe.\n\n* **When to buy PE:** When you are **Bearish** (expect prices to fall).\n* **Example:** If NIFTY is trading at 23,300 and you buy a 23,200 PE for a premium of ₹50. If NIFTY falls to 23,000 on expiry, your PE is worth at least ₹200 (strike 23,200 - market 23,000). Your net profit is ₹150 per unit (₹200 value - ₹50 premium).`;
        }
        if (currentComplexity === 'intermediate') {
          return `📉 **PE Option Mechanics**\n\nPut options represent sell contracts. The premium of a PE option moves inversely to the underlying asset price.\n\n* **Risk hedging:** Institutional accounts buy PE contracts as insurance to hedge physical holdings during market corrections.\n* **Lot size multiplier:** In index trading (e.g. NIFTY lot is 25), buying 2 lots of 23,000 PE at ₹40 costs ₹2,000 in premium, which represents your maximum absolute downside.`;
        }
        // Advanced
        return `📉 **Put Option Portfolio Dynamics**\n\nPut options (PE) carry negative delta ($\Delta$ ranges from -1.0 to 0). They are the primary tool for portfolio delta-hedging.\n\n* **Volatility Smile:** Out-of-the-money puts generally command higher implied volatility (IV skew) due to market participants hedging downside risk.\n* **Hedging Ratio:** Calculated as $\Delta_{portfolio} / \Delta_{option}$. Writing puts (short PE) collects premium but exposes traders to uncapped tail risk, making stop-loss execution or protective spreads mandatory.`;
      }
      
      if (q.includes('premium')) {
        if (currentComplexity === 'child') {
          return `💵 **Options Premium**\n\nThe premium is simply the ticket price you pay to play the options game. Once you pay it, that is the most money you can lose!`;
        }
        if (currentComplexity === 'beginner') {
          return `💵 **What is Options Premium?**\n\nThe premium is the price the option buyer pays to the option seller (writer) to buy the contract. It represents the maximum risk for option buyers and maximum reward for option sellers.\n\nPremium is made of two components:\n1. **Intrinsic Value:** The actual profit built into the option right now.\n2. **Time Value:** The extra amount buyers pay for the time left until contract expiration. This decays daily (**theta decay**), working against option buyers!`;
        }
        if (currentComplexity === 'intermediate') {
          return `💵 **Premium Breakdown & Decay**\n\nOption Premium = Intrinsic Value + Extrinsic (Time) Value.\n\n* **Intrinsic Value:** Only exists for In-the-Money options (Spot - Strike for Calls; Strike - Spot for Puts). OTM and ATM options have zero intrinsic value.\n* **Extrinsic Value:** Driven by volatility and time remaining. **Theta decay ($\Theta$)** is non-linear; it accelerates during the last 7 days of the contract, meaning long option buyers face heavy headwinds.`;
        }
        // Advanced
        return `💵 **Non-Linear Premium Valuation & Vega**\n\nOptions premium is determined by the Black-Scholes PDE, which accounts for spot price, strike, time to expiry ($t$), risk-free rate ($r$), and implied volatility ($\sigma$).\n\n* **Vega ($\nu$):** Measures premium sensitivity to changes in IV. A drop in IV (volatility crush) will rapidly shrink option premiums even if the underlying price remains unchanged.\n* **Theta Decay Curve:** Proportional to $\sqrt{t}$. Intraday decay rates surge exponentially on weekly expiry days, presenting major opportunities for premium-selling strategies (short straddles/strangles).`;
      }

      // Default Options Overview
      if (currentComplexity === 'child') {
        return `🔄 **Options in Simple Words**\n\nOptions are special stock market tickets. Call tickets (CE) win if a stock goes up. Put tickets (PE) win if a stock falls down. You pay a small price (premium) to buy these tickets!`;
      }
      if (currentComplexity === 'beginner') {
        return `🔄 **Options Trading Basics**\n\nOptions are contracts that derive value from an underlying asset (like NIFTY or Reliance shares). They are traded in fixed lot sizes (e.g. NIFTY lot is 25 units) and expire weekly (Thursdays) or monthly.\n\n* **Call Options (CE):** Bullish bets.\n* **Put Options (PE):** Bearish bets.\n* **Premium:** The deposit you pay to enter the contract. Max loss is limited to this premium for buyers.`;
      }
      if (currentComplexity === 'intermediate') {
        return `🔄 **Derivatives: Options Basics**\n\nOptions are leveraged financial contracts. Instead of buying 100 shares of a stock, you purchase a contract representing 100 shares. This provides huge leverage but carries expiration risk. Every contract has a strike price, expiry date, and premium value. Option buyers have limited risk, whereas option sellers (writers) face unlimited risk for a capped premium reward.`;
      }
      return `🔄 **Derivative Derivatives Architecture**\n\nOptions are asymmetric derivatives providing non-linear payouts. They are characterized by leverage and decaying time structures. Traders use them to structure risk profiles:\n\n* **Long Options:** Long Vega, Long Gamma, Short Theta. Negative carry trades.\n* **Short Options:** Short Vega, Short Gamma, Long Theta. Income-generating credit trades.\n* **Delta-Neutral Strategies:** Portfolios adjusted dynamically to neutralize directional risk, harvesting purely theta decay and volatility differentials.`;
    }

    // 2. TECHNICAL ANALYSIS CATEGORY RESPONSES
    if (cat === 'technical' || q.includes('support') || q.includes('resistance') || q.includes('rsi') || q.includes('average') || q.includes('candle')) {
      if (q.includes('support') || q.includes('resistance')) {
        if (currentComplexity === 'child') {
          return `📈 **Support & Resistance**\n\n* **Support:** Think of it like a bouncy trampoline floor. When the price falls and hits the floor, it bounces back up!\n* **Resistance:** Think of it like a hard wooden ceiling. When the price climbs up and hits the ceiling, it bumps its head and falls back down!`;
        }
        if (currentComplexity === 'beginner') {
          return `📈 **Support & Resistance Levels**\n\n* **Support (Floor):** A price level where buying interest is strong enough to overcome selling pressure. When prices fall to support, buyers enter, causing a bounce. E.g. Reliance bouncing back every time it touches ₹2,400.\n* **Resistance (Ceiling):** A price level where selling interest overcomes buying interest, stopping the price from rising. When prices rise to resistance, sellers enter, causing a reversal.\n\n*Breakouts:* If volume is high and the price breaks above resistance, that level often becomes the new support!`;
        }
        if (currentComplexity === 'intermediate') {
          return `📈 **Horizontal Zones & Role Reversal**\n\nSupport and resistance are not exact lines; they are horizontal congestion zones. \n\n* **Role Reversal:** When the price breaks out above resistance with high volume, that resistance level flips and becomes support on subsequent pullbacks.\n* **Verification:** The more times a level is tested and holds, the stronger it is considered. However, each test also consumes liquidity, making a eventual breakout more likely.`;
        }
        // Advanced
        return `📈 **Order Book Liquidity & Volume Profile**\n\nSupport and resistance represent clusters of institutional order blocks and resting limit orders.\n\n* **Volume Profile (POC):** The Point of Control represents the price level where the highest volume was traded. It acts as a powerful support/resistance anchor.\n* **Liquidity Sweeps:** Smart money often drives prices slightly past support (stop-hunting) to trigger retail sell stops, filling their own large buy orders before reversing the trend. Always wait for a candle close confirmation to avoid false breakouts.`;
      }
      
      if (q.includes('rsi')) {
        if (currentComplexity === 'child') {
          return `📊 **RSI Speedometer**\n\nRSI is a speedometer from 0 to 100. If it climbs above 70, the stock is running too fast (overbought) and might slow down. If it goes below 30, it is moving too slow (oversold) and might bounce up!`;
        }
        if (currentComplexity === 'beginner') {
          return `📊 **Relative Strength Index (RSI)**\n\nThe RSI is a momentum oscillator that measures the speed and change of price movements, ranging from 0 to 100.\n\n* **Overbought (>= 70):** Indicates the asset has risen too fast and may be due for a downward correction or pullback.\n* **Oversold (<= 30):** Indicates the asset has fallen too fast and may be due for a bounce or upward reversal.\n\n*Pro Tip:* Don't buy blindly just because RSI is 25. Look for support levels or bullish candlestick confirmations!`;
        }
        if (currentComplexity === 'intermediate') {
          return `📊 **RSI Momentum & Divergence**\n\nRSI is a momentum indicator. Standard parameters are a 14-period lookback with 70/30 thresholds.\n\n* **Divergence:** The most reliable signal. If the price makes a higher high but the RSI makes a lower high, it is a **bearish divergence** signaling momentum loss.\n* **Trend Ranges:** In a strong bull market, RSI values often shift upward, finding support at 40 instead of 30, and resisting at 80.`;
        }
        // Advanced
        return `📊 **RSI Formulaic Nuances & Failure Swings**\n\nRSI is calculated as: $RSI = 100 - [100 / (1 + RS)]$, where $RS = Average Gain / Average Loss$.\n\n* **Failure Swings:** Occur when the RSI enters overbought/oversold territory, pulls back, and then fails to exceed the previous swing peak before reversing, signaling a structural trend shift.\n* **Hidden Divergence:** Occurs when price makes a higher low but RSI makes a lower low. This indicates continuation of the primary trend, serving as a high-probability pullback entry filter.`;
      }
      
      if (q.includes('candle') || q.includes('pattern')) {
        if (currentComplexity === 'child') {
          return `🕯️ **Candlesticks**\n\nEach candle tells a story. Green means buyers won. Red means sellers won. \n\n* **Hammer:** Looks like a hammer. It shows that sellers tried to push prices down, but buyers hit them back up! It is a sign the price might go up next.`;
        }
        if (currentComplexity === 'beginner') {
          return `🕯️ **Candlestick Patterns**\n\nCandlesticks tell a story about buyer-seller battle within a timeframe (Open, High, Low, Close):\n\n* **Doji:** Open and Close are identical. Indicates complete market indecision.\n* **Hammer:** Long lower wick with a small body at the top. Shows sellers pushed prices down, but buyers rejected the low and closed high. Bullish reversal pattern when found at support!\n* **Bullish Engulfing:** A large green candle that completely overrides/covers the previous red candle's body, indicating a strong momentum shift.`;
        }
        if (currentComplexity === 'intermediate') {
          return `🕯️ **Candlestick Structures & Confirmation**\n\nCandlestick charts capture price action and sentiment over fixed intervals.\n\n* **Rejection Wicks:** A long upper wick indicates selling pressure (supply) at highs. A long lower wick indicates buying interest (demand).\n* **Patterns:** Bullish Morning Star, Shooting Star (bearish at resistance), and Engulfing. Patterns must never be traded in isolation; they require structural location context (e.g. hammer forming at a historical daily support level).`;
        }
        // Advanced
        return `🕯️ **Price Action, Candle Body Math & Order Flow**\n\nCandlesticks reflect the order execution delta during a specific period.\n\n* **Marubozu:** A candle with no wicks, showing absolute control from open to close.\n* **Volume Spread Analysis (VSA):** Analyzing the relationship between candle spread, volume size, and close position. A narrow spread candle on massive volume at resistance indicates institutional absorption, which often precedes a major distribution phase.\n* **Dojs & Equilibrium:** Represents zero net auction delta, indicating market transition to balance before a breakout.`;
      }

      // Default Technical Overview
      if (currentComplexity === 'child') {
        return `📊 **Chart Reading**\n\nChart reading is like detective work. We look at past prices to guess where the price will go next, using indicators and drawings.`;
      }
      if (currentComplexity === 'beginner') {
        return `📊 **Technical Analysis Guide**\n\nTechnical analysis involves reading historical price charts, patterns, and indicators to forecast future direction. Core concepts include:\n\n1. **Trend Lines:** Drawing lines connecting highs (downtrend) or lows (uptrend).\n2. **Moving Averages (EMA/SMA):** Smoothing price data to identify primary trend lines.\n3. **Volume:** Verifying trend strength. High volume on up-days confirms buying interest.`;
      }
      if (currentComplexity === 'intermediate') {
        return `📊 **Trend Identification & Indicators**\n\nTechnical analysis studies momentum, trends, and support zones. Use the 200 EMA to identify the primary long-term trend (above is bullish, below is bearish). Combine price action patterns with indicators like MACD or Bollinger Bands to optimize entry triggers and confirm strength.`;
      }
      return `📊 **Quantitative Technical Modeling**\n\nTechnical analysis is the study of market sentiment, auction theory, and mathematical indicators. Practitioners utilize structural frameworks:\n\n* **Dow Theory & Market Structure:** Tracking Higher Highs/Lows to establish trend persistence.\n* **Moving Average Convergence Divergence (MACD):** Calculating difference between the 12 and 26 EMAs. Signal lines identify shifts in momentum.\n* **Mean Reversion vs. Momentum:** Calibrating indicators to exploit overextensions (Bollinger Bands, Average True Range) or trade breakouts based on market cycle dynamics.`;
    }

    // 3. FUTURES CATEGORY RESPONSES
    if (cat === 'futures' || q.includes('future') || q.includes('leverage') || q.includes('margin') || q.includes('expire') || q.includes('hedge')) {
      if (q.includes('margin') || q.includes('leverage')) {
        if (currentComplexity === 'child') {
          return `⚙️ **Margin & Leverage**\n\nLeverage is like a superpower. It lets you control ₹100 worth of toys using only ₹10! But watch out—if the toy price drops even a little bit, you can lose all your ₹10 very quickly!`;
        }
        if (currentComplexity === 'beginner') {
          return `⚙️ **Margin & Leverage in Futures**\n\nFutures let you trade large contract values using a fraction of the capital. This is called **Leverage**:\n\n* **Lot Size:** Stock futures are traded in fixed lots (e.g. 250 shares of Reliance).\n* **Contract Value:** 250 shares × ₹2,400 = ₹6,00,000.\n* **Initial Margin:** Instead of paying ₹6 Lakhs, the exchange asks for a deposit (e.g. 20% = ₹1,20,000) to trade the lot.\n* **Risk Warning:** Leverage is a double-edged sword. A 5% rise in Reliance earns you ₹30,000 (25% gain on your ₹1,20,000 margin), but a 5% drop loses you ₹30,000. Trade with caution!`;
        }
        if (currentComplexity === 'intermediate') {
          return `⚙️ **SPAN & Exposure Margin Math**\n\nTrading futures requires deposit balances called margins, regulated by SEBI:\n\n* **SPAN Margin:** The minimum margin required by the exchange to cover worst-case daily stock moves.\n* **Exposure Margin:** Additional margin to cover broker risk.\n* **Leverage Ratio:** Calculated as Contract Value / Total Margin. A margin requirement of 15% equates to ~6.6x leverage. Daily price swings are multiplied by this leverage factor on your account equity.`;
        }
        // Advanced
        return `⚙️ **Leverage Margin Risks & Capital Efficiency**\n\nFutures contracts expose traders to linear leverage. Margin requirements are dynamically updated using SPAN (Standard Portfolio Analysis of Risk) algorithms.\n\n* **M2M Margin Calls:** If your account balance drops below the maintenance margin threshold due to adverse price action, you must immediately deposit cash (margin call) or face automated liquidation.\n* **Kelly Criterion:** Professional asset managers utilize risk-budgeting equations to size futures positions, ensuring leverage does not lead to capital ruin during consecutive losing streaks.`;
      }
      
      if (currentComplexity === 'child') {
        return `⏳ **Futures**\n\nFutures are agreements to buy something next month at a price we lock in today. It's like pre-ordering a video game, but you are legally forced to pay for it when the day comes!`;
      }
      if (currentComplexity === 'beginner') {
        return `⏳ **Futures Trading Basics**\n\nFutures are contract agreements to buy or sell a stock or index at a predetermined price on a future date. Unlike options, futures are binding commitments for both parties.\n\n* **Go Long:** Buy futures if you expect index/stock to rise.\n* **Go Short:** Sell futures if you expect index/stock to fall.\n* **M2M (Mark-to-Market):** Profits and losses are settled daily in your trading account.`;
      }
      if (currentComplexity === 'intermediate') {
        return `⏳ **Futures Pricing & Rollover**\n\nFutures contracts trade at a premium or discount to spot prices.\n\n* **Cost of Carry:** Represents interest costs minus dividends. Futures Price = Spot Price + Cost of Carry.\n* **Rollover:** Since futures expire monthly, traders close their current month contract and open a next month contract to maintain their long-term positions (Rollover Rate).`;
      }
      return `⏳ **Futures Derivative Markets & Cost of Carry**\n\nFutures contracts are standardized forward agreements. Pricing is modeled as: $F_t = S_t \times e^{(r-d)(T-t)}$, where $r$ is risk-free rate and $d$ is dividend yield.\n\n* **Contango vs Backwardation:** Contango occurs when futures trade higher than spot (normal carrying cost). Backwardation occurs when futures trade below spot (scarcity of underlying asset).\n* **Arbitrage Trading:** Quantitative trading desks exploit pricing inefficiencies between cash (spot) and futures markets using basis trading strategies.`;
    }

    // 4. INVESTING & FUNDAMENTAL CATEGORY RESPONSES
    if (cat === 'investing' || q.includes('invest') || q.includes('sip') || q.includes('mutual') || q.includes('fundamental') || q.includes('compound')) {
      if (q.includes('sip')) {
        if (currentComplexity === 'child') {
          return `🗓️ **SIP (Systematic Investment Plan)**\n\nSIP is like dropping ₹20 into your piggy bank every single Monday. Instead of trying to guess when the stock market is cheap or expensive, you just buy a little bit every month. Over many years, those tiny drops turn into a huge lake!`;
        }
        if (currentComplexity === 'beginner') {
          return `🗓️ **Systematic Investment Plan (SIP)**\n\nA SIP is a method of investing a fixed sum of money regularly (weekly, monthly, or quarterly) into a mutual fund or stock index.\n\n* **Rupee Cost Averaging:** When markets fall, your SIP buys more units; when markets rise, it buys fewer. Over time, this averages your purchase cost.\n* **Discipline:** It removes emotional timing from the market. E.g. investing ₹2,000 on the 5th of every month into a NIFTY 50 Index Fund.`;
        }
        if (currentComplexity === 'intermediate') {
          return `🗓️ **Compounding & Rupee Cost Averaging**\n\nSIPs are the most effective tool for building long-term wealth through Rupee Cost Averaging:\n\n* **Averaging Effect:** Volatility becomes your friend. During market dips, your fixed monthly payment automatically acquires more mutual fund units at lower NAVs.\n* **Compounding:** Reinvesting annual returns generates exponential growth over 10-20 year horizons. A monthly SIP of ₹5,000 at 12% CAGR grow to ~₹50 Lakhs in 20 years.`;
        }
        // Advanced
        return `🗓️ **SIP Cash Flow Modeling & Dollar Cost Averaging**\n\nSIP represents a continuous cash-flow investment model that averages volatility risk (DCA).\n\n* **Mathematical Advantage:** SIP performance is determined by the harmonic mean of purchase prices, which is mathematically lower than the arithmetic mean of market prices during volatile periods.\n* **Tactical SIP Asset Allocation:** Advanced systems dynamically scale SIP installments based on valuation metrics (e.g. increasing SIP amount when Nifty PE drops below 20, and reducing it when Nifty PE exceeds 26) to boost alpha.`;
      }
      
      if (q.includes('fundamental')) {
        if (currentComplexity === 'child') {
          return `🔍 **Checking a Business (Fundamental Analysis)**\n\nBefore you buy shares in a business, you check if they are making money. It's like checking if a toy store is actually selling toys or just sitting empty. We look at profits, debt, and management!`;
        }
        if (currentComplexity === 'beginner') {
          return `🔍 **What is Fundamental Analysis?**\n\nFundamental analysis determines the intrinsic value of a company by analyzing its financial metrics and business health. Key indicators include:\n\n* **P/E Ratio (Price-to-Earnings):** Shares price divided by EPS. Helps determine if a stock is overvalued or undervalued.\n* **Debt-to-Equity:** Measures leverage. Low debt is generally safer for beginners.\n* **ROE (Return on Equity):** How efficiently a company generates profits from shareholder capital. Look for ROE > 15%.`;
        }
        if (currentComplexity === 'intermediate') {
          return `🔍 **Core Ratios & Valuation**\n\nFundamental analysis evaluates a company's balance sheet, income statement, and competitive moat:\n\n* **Valuation Multiples:** P/E, Price-to-Book (P/B), and EV/EBITDA compared against industry averages.\n* **Efficiency Metrics:** Return on Capital Employed (ROCE) and Operating Profit Margin (OPM). Look for stable or increasing margins over 5 years.\n* **Balance Sheet Health:** Current ratio (>1.5) and low Debt-to-Equity (<0.5) to ensure solvency.`;
        }
        // Advanced
        return `🔍 **Intrinsic Value, DCF & Financial Statement Analysis**\n\nFundamental analysis evaluates absolute and relative company value:\n\n* **Discounted Cash Flow (DCF):** Calculating intrinsic value by projecting Future Free Cash Flows (FCFF) and discounting them using the WACC (Weighted Average Cost of Capital).\n* **DuPont Analysis:** Deconstructing Return on Equity (ROE) into: Profit Margin (operating efficiency) × Asset Turnover (asset efficiency) × Equity Multiplier (financial leverage).\n* **Earnings Quality:** Checking the ratio of Cash Flow from Operations (CFO) to Net Income. Divergence suggests aggressive revenue recognition policies.`;
      }

      // Default Investing
      if (currentComplexity === 'child') {
        return `💰 **What is Investing?**\n\nInvesting means putting your money to work in great businesses. Instead of spending ₹100 on a toy, you buy a tiny slice of a company. As they build and grow, your money grows with them!`;
      }
      if (currentComplexity === 'beginner') {
        return `💰 **Investing for Beginners**\n\nInvesting is the act of putting money into assets (stocks, mutual funds, gold) to grow wealth over the long term. \n\n1. **Index Funds:** Easiest entry point. Invests in NIFTY 50 (top 50 Indian companies), providing instant diversification.\n2. **Compounding Power:** Reinvesting dividends and returns allows your wealth to grow exponentially. Start early!`;
      }
      if (currentComplexity === 'intermediate') {
        return `💰 **Asset Allocation & Portfolio Theory**\n\nInvesting requires diversifying your capital across asset classes (Equity, Debt, Gold) based on risk tolerance. Focus on mutual funds or direct stock portfolios. Core holdings should consist of blue-chip large-caps with strong cash flows, while satellite holdings can target high-growth mid/small-caps to boost overall returns.`;
      }
      return `💰 **Modern Portfolio Theory (MPT) & Alpha Generation**\n\nInvesting aims to maximize risk-adjusted returns (Sharpe Ratio) along the efficient frontier.\n\n* **Systematic vs. Unsystematic Risk:** Unsystematic risk is mitigated through diversification (holding 15-20 uncorrelated assets). Systematic risk (market beta) is managed through hedging or cash allocation.\n* **Factor Investing:** Selecting stocks based on quantifiable traits like value, momentum, low volatility, or quality to consistently beat the benchmark index (alpha generation).`;
    }

    // 5. RISK MANAGEMENT CATEGORY RESPONSES
    if (cat === 'risk' || q.includes('risk') || q.includes('loss') || q.includes('ratio') || q.includes('emotion') || q.includes('fomo')) {
      if (q.includes('stop loss') || q.includes('sl')) {
        if (currentComplexity === 'child') {
          return `🛑 **Stop Loss**\n\nStop Loss is like a seatbelt in a fast car. If the car starts sliding, the seatbelt locks and keeps you safe. If your stock starts crashing, a Stop Loss automatically sells it to save your money!`;
        }
        if (currentComplexity === 'beginner') {
          return `🛑 **Setting a Stop Loss (SL)**\n\nA Stop Loss is an automated order placed with your broker to sell a stock if the price drops below a pre-set threshold. It limits your downside.\n\n* **Why use SL:** It prevents a small mistake from turning into a portfolio-killing 50% loss.\n* **Example:** If you buy ITC at ₹430 and place an SL at ₹420, your maximum loss is capped at ₹10 per share. If bad news hits and the stock drops to ₹390, your position is already closed, saving you ₹30 per share!`;
        }
        if (currentComplexity === 'intermediate') {
          return `🛑 **Technical & Percent Stop Losses**\n\nA Stop Loss is a non-negotiable exit point. Set it based on structural chart support rather than arbitrary percentages:\n\n* **Support Placement:** Place your SL 2-3 Rupees below the recent swing low or support line to avoid getting stopped out by random market noise.\n* **Trailing Stop Loss:** As the trade moves in your profit direction, adjust your SL upward to lock in profits while letting the position run.`;
        }
        // Advanced
        return `🛑 **Dynamic Stop Placement & ATR Volatility Bounds**\n\nAdvanced traders avoid static stop-losses, which are vulnerable to stop-hunting algorithms near key support levels.\n\n* **ATR Stop Loss:** Calculated using Average True Range (e.g. entry price minus 2x ATR). This adjusts stop distances dynamically based on market volatility.\n* **Time Stops:** Exiting positions if they remain sideways for a set period, releasing capital from unproductive assets.`;
      }
      
      if (q.includes('ratio')) {
        if (currentComplexity === 'child') {
          return `⚖️ **Risk and Reward**\n\nAlways play games where you can win a lot but lose only a little. If you risk losing 1 candy to win 3 candies, that's a great game! Never risk 5 candies just to win 1 candy.`;
        }
        if (currentComplexity === 'beginner') {
          return `⚖️ **Risk-to-Reward Ratio (R:R)**\n\nThe Risk-to-Reward ratio compares the amount you risk on a trade to the potential profit.\n\n* **Formula:** R:R = (Entry Price - Stop Loss) : (Target Price - Entry Price).\n* **Ideal Ratio:** Always target at least **1:2** or higher. E.g. risking ₹10 to earn ₹20.\n* **Mathematical Edge:** With a 1:2 ratio, you only need to win 35% of your trades to stay net profitable over time!`;
        }
        if (currentComplexity === 'intermediate') {
          return `⚖️ **Risk-to-Reward Math & Position Sizing**\n\nManaging R:R is the key to trading survival. \n\n* **Win Rate vs R:R:** If your R:R is 1:3, your breakeven win rate is only 25%. If your R:R is 1:1, you must win over 50% to cover trading fees and stay profitable.\n* **Position Sizing:** Calculate shares to buy based on risk: $Qty = Risk Capital (1\%) / (Entry Price - Stop Loss)$. This ensures no single trade exceeds your risk limit.`;
        }
        // Advanced
        return `⚖️ **Mathematical Expectancy & Risk-to-Reward Optimization**\n\nSystem expectancy ($E$) is modeled as: $E = (1 + R) \times P - 1$, where $R$ is the risk-to-reward ratio and $P$ is the probability of winning.\n\n* **Expectancy:** Trading systems must yield a positive expectancy value to be viable. \n* **Drawdown Mitigation:** Maintaining an R:R above 1:2 ensures that even during a standard 10-trade losing streak (common in probability distributions), the drawdown remains manageable and can be recovered with a few winning trades.`;
      }

      // Default Risk Overview
      if (currentComplexity === 'child') {
        return `🛡️ **Safety Rules**\n\nRule number one of the stock market: Don't lose all your coins! Protect your pocket money, use safety nets (stops), and never bet everything on one play.`;
      }
      if (currentComplexity === 'beginner') {
        return `🛡️ **Risk Management Principles**\n\nSuccessful trading is not about having a 90% win rate; it is about risk management. The golden rules:\n\n1. **Position Sizing:** Never risk more than 1% of capital per trade.\n2. **Pre-set exits:** Define your Stop Loss and Profit Target before entering the trade.\n3. **No Emotional Averaging:** Never add capital to a losing trade to average down!`;
      }
      if (currentComplexity === 'intermediate') {
        return `🛡️ **Capital Preservation & Drawdown Rules**\n\nRisk management determines if you survive in the market. Never risk more than 1-2% of account balance on a single trade. Implement a maximum daily loss limit (e.g. if you lose 3% of capital in a day, close your terminal and walk away). This prevents revenge trading and emotional capital destruction.`;
      }
      return `🛡️ **Portfolio Volatility Risk & Correlation Modeling**\n\nRisk management governs portfolio capital preservation:\n\n* **Correlation Matrix:** Ensure holdings are not highly correlated (e.g. holding 5 different IT stocks increases sector risk). Diversification across sectors reduces systemic drawdowns.\n* **Value at Risk (VaR):** Quantitative measurement of potential portfolio loss over a set timeframe at a specific confidence level, enabling traders to hedge exposure dynamically using index futures or puts.`;
    }

    // 6. DEFAULT GENERAL TOPIC RESPONSES (STOCK/NIFTY/ETC)
    if (q.includes('stock') || q.includes('share') || q.includes('equity')) {
      if (currentComplexity === 'child') {
        return `📊 **What is a Stock?**\n\nImagine your friend starts a lemonade stand. They divide ownership of the stand into 10 paper tickets. If you buy 1 ticket, you own 10% of the stand! As they make profits selling lemonade, they share the coins (dividends) with you. That's a stock!`;
      }
      if (currentComplexity === 'beginner') {
        return `📊 **What is a Stock?**\n\nA stock represents fractional ownership in a business. \n\n*Example:* If a company like **Reliance Industries** divides its ownership into 10 Lakh shares and you buy 1,00,000 shares, you own 10% of Reliance! As the company makes profits and expands, your share value grows, and you may receive cash payouts called **dividends**.`;
      }
      if (currentComplexity === 'intermediate') {
        return `📊 **Equity Shares & Corporate Actions**\n\nStocks (or equity shares) represent partial ownership of a joint-stock company. Shareholders have a claim on residual assets and earnings:\n\n* **Capital Appreciation:** As company earnings expand, the share price tends to rise.\n* **Dividends:** Direct cash distributions paid out to shareholders from company net profits.\n* **Corporate Actions:** Splits, bonus issues, and mergers that affect share counts and base prices.`;
      }
      return `📊 **Equity Valuation & Share Capital Structures**\n\nShares represent fractional ownership of a corporation's equity capital. \n\n* **Valuation Multiples:** Investors analyze Enterprise Value (EV), Price-to-Earnings (P/E), EV/EBITDA, and Price-to-Sales (P/S) ratios compared to WACC and growth rates.\n* **Capital Structure Hierarchy:** Equity is the junior-most asset class in the capital structure. Shareholders absorb maximum risk during insolvency but hold unlimited upside potential during corporate expansions.`;
    }

    if (q.includes('nifty') || q.includes('sensex') || q.includes('index')) {
      if (currentComplexity === 'child') {
        return `🇮🇳 **NIFTY and SENSEX**\n\nNIFTY is like the average report card score of the 50 biggest and strongest companies in India (like Tata, Reliance, and HDFC). If the score goes up, India is doing great. If it goes down, they are having a rough day!`;
      }
      if (currentComplexity === 'beginner') {
        return `🇮🇳 **How NIFTY & SENSEX Work**\n\nThese are the benchmark indexes representing the health of the Indian economy:\n\n* **NIFTY 50:** Tracks the weighted performance of the top 50 largest companies listed on the National Stock Exchange (NSE), like Reliance, TCS, HDFC.\n* **SENSEX:** Tracks the top 30 companies on the Bombay Stock Exchange (BSE).\n\nIf NIFTY goes up, it means the top Indian businesses are doing well.`;
      }
      if (currentComplexity === 'intermediate') {
        return `🇮🇳 **Nifty 50 Weighting & Sector Indices**\n\nNifty 50 is a free-float market cap-weighted index tracking 50 premier stocks listed on the NSE, representing about 13-15 sectors of the Indian economy.\n\n* **Weighting:** Financial services (banks) make up the largest sector weight (~33%), followed by IT and Oil & Gas. Moves in HDFC Bank or Reliance heavily impact the index level.\n* **Sector Indices:** Nifty Bank, Nifty IT, and Nifty Pharma track specific industry trends.`;
      }
      return `🇮🇳 **Index Calculation & Passive Fund Flows**\n\nThe Nifty 50 Index is managed by NSE Indices Ltd. and calculated using a free-float market capitalization methodology:\n\n* **Index Formula:** $Index Level = (Current Market Value / Base Market Capitalization) \times Base Value (1000)$.\n* **Systemic Flows:** Rebalancing occurs semi-annually. Inclusion in Nifty triggers massive passive buying from domestic mutual funds and global exchange-traded funds (ETFs) tracking the index, creating localized liquidity spikes.`;
    }

    if (q.includes('broker') || q.includes('demat') || q.includes('zerodha') || q.includes('groww')) {
      return `🏢 **Demat and Trading Accounts**\n\nTo trade shares in India, you need two accounts (usually opened together via discount brokers like Zerodha, Groww, or AngelOne):\n\n1. **Trading Account:** Used to buy and sell securities on the exchange (NSE/BSE).\n2. **Demat Account:** A digital vault (managed by CDSL/NSDL depositories) where your purchased shares are securely stored in electronic format.`;
    }

    // Default response
    if (currentComplexity === 'child') {
      return `💡 **TradeXP Coach**\n\nThat's a fun question! The stock market is like a big supermarket where people buy and sell tiny pieces of companies. Ask me more details or click one of the tags above to learn more!`;
    }
    if (currentComplexity === 'intermediate') {
      return `💡 **TradeXP AI Mentor**\n\nThat is a solid market query. In the Indian stock market (NSE/BSE), managing risk parameters and fundamental metrics is essential. Please clarify if you want to detail:\n\n* **Options Premiums, Theta Decay & Strikes (CE/PE)**\n* **Support/Resistance Zones & Volume Breakouts**\n* **Futures Leverage & Margin Requirements**\n* **SIP and Index Fund Long-Term Investing**`;
    }
    if (currentComplexity === 'advanced') {
      return `💡 **TradeXP Quant Research Mode**\n\nQuery processed. Under current Indian market structural rules (NSE equity/derivatives segments):\n\n* Please specify if you want a mathematical review of **Options pricing models (Greeks, IV skews)**, **Volume profile anomalies (POC levels)**, **Futures pricing arbitrage**, or **DuPont ROE balance sheet decomposition**.`;
    }
    return `💡 **TradeXP AI Mentor**\n\nThat's a great question! In the Indian markets (NSE/BSE), understanding the fundamentals and risk parameters is crucial.\n\nLet me know if you would like me to clarify:\n* **Strike prices & options premiums (CE/PE)**\n* **Support/Resistance breakouts**\n* **Futures lot sizes & margin leverage**\n* **Index investing and SIP setups**\n\nYou can also click any of the category pills above to explore!`;
  };

  // Simple Markdown Formatter Helper
  const formatMarkdown = (text) => {
    let html = text;
    // Replace newlines with breaks
    html = html.replace(/\n/g, '<br>');
    // Bold formatting **text** -> <strong>text</strong>
    html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    // Bullet lists * item -> <li>item</li>
    html = html.replace(/<br>\*\s(.*?)(?=<br>|$)/g, '<br>&bull; $1');
    return html;
  };


  // ================= 10. COLLAPSIBLE MOBILE SIDEBAR CONTROLS =================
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


  // ================= 11. INITIALIZATION RUN =================
  loadChat(activeChatId);

  // Handle Incoming URL Query Parameters (e.g. from Lesson Mistakes / Dashboard)
  const urlParams = new URLSearchParams(window.location.search);
  const topicParam = urlParams.get('topic') || urlParams.get('q');
  const lessonParam = urlParams.get('lesson');

  if (lessonParam) {
    activeLessonContext = decodeURIComponent(lessonParam);
    // Custom contextual prompts for the active lesson (Phase 7.5)
    const contextualPrompts = [
      { text: "Explain ownership with another example 🍕", q: `Explain ownership from lesson "${activeLessonContext}" with another real-world business example.` },
      { text: "Quiz me on this lesson 📝", q: `Quiz me on lesson "${activeLessonContext}" with 3 quick multiple-choice questions.` },
      { text: "Explain in Hindi / Hinglish 🇮🇳", q: `Explain lesson "${activeLessonContext}" in simple Hindi/Hinglish.` },
      { text: "How to practice in the simulator? 🎮", q: `How do I apply what I learned in lesson "${activeLessonContext}" inside the TradeXP paper trading simulator?` }
    ];

    if (promptsGridContainer) {
      promptsGridContainer.innerHTML = '';
      contextualPrompts.forEach(p => {
        const btn = document.createElement('button');
        btn.className = 'prompt-pill';
        btn.textContent = p.text;
        btn.addEventListener('click', () => handleUserMessage(p.q));
        promptsGridContainer.appendChild(btn);
      });
    }

    const promptsTitle = document.querySelector('.prompts-title-row span:last-child');
    if (promptsTitle) {
      promptsTitle.textContent = `Lesson Assistant: "${activeLessonContext}"`;
    }
  }

  if (topicParam) {
    if (topicParam === 'assessment_mistake' || topicParam === 'remediation') {
      activeCategory = 'remediation';
      tabButtons.forEach(b => {
        if (b.getAttribute('data-category') === 'remediation') b.classList.add('active');
        else b.classList.remove('active');
      });
      renderSuggestedPrompts('remediation');
      handleUserMessage("Why did I fail the 2% Risk Rule question in the assessment? Please explain position sizing.");
    } else {
      handleUserMessage(decodeURIComponent(topicParam));
    }
  }

});
