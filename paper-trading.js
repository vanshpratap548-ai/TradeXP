/*
================================================================
   TRADEXP PAPER TRADING TERMINAL JAVASCRIPT
   Core features:
   - Real-time stock ticker and SVG chart simulator
   - Market, Limit, and Stop Loss order execution
   - Active position and pending order management
   - Live P&L tracking and margin utilization math
   - LocalStorage persistence for cash, positions, pending, and logs
   - Toast alerts and theme toggle sync
================================================================
*/

document.addEventListener('DOMContentLoaded', () => {
  // --- STATE VARIABLES ---
  let userXp = parseInt(localStorage.getItem('xp')) || 350;
  let cashBalance = parseFloat(localStorage.getItem('paper_cash'));
  if (isNaN(cashBalance)) {
    cashBalance = 1000000.00;
    localStorage.setItem('paper_cash', cashBalance);
  }

  let positions = [];
  try {
    positions = JSON.parse(localStorage.getItem('paper_positions')) || [];
  } catch (e) {
    positions = [];
  }

  let pendingOrders = [];
  try {
    pendingOrders = JSON.parse(localStorage.getItem('paper_pending')) || [];
  } catch (e) {
    pendingOrders = [];
  }

  let tradeLogs = [];
  try {
    tradeLogs = JSON.parse(localStorage.getItem('paper_history')) || [];
  } catch (e) {
    tradeLogs = [];
  }

  // Stock configuration database
  const stocks = {
    NIFTY: {
      name: 'NIFTY 50 INDEX',
      basePrice: 23356.20,
      currentPrice: 23356.20,
      high: 23480.00,
      low: 23110.00,
      history: [],
      tickSize: 1.5,
      decimals: 2
    },
    RELIANCE: {
      name: 'RELIANCE INDUSTRIES',
      basePrice: 2950.50,
      currentPrice: 2950.50,
      high: 3015.00,
      low: 2910.00,
      history: [],
      tickSize: 0.35,
      decimals: 2
    },
    TCS: {
      name: 'TATA CONSULTANCY SERVICES',
      basePrice: 3850.75,
      currentPrice: 3850.75,
      high: 3930.00,
      low: 3805.00,
      history: [],
      tickSize: 0.50,
      decimals: 2
    },
    SBIN: {
      name: 'STATE BANK OF INDIA',
      basePrice: 830.40,
      currentPrice: 830.40,
      high: 848.00,
      low: 818.00,
      history: [],
      tickSize: 0.15,
      decimals: 2
    },
    TATAMOTORS: {
      name: 'TATA MOTORS',
      basePrice: 960.15,
      currentPrice: 960.15,
      high: 985.00,
      low: 940.00,
      history: [],
      tickSize: 0.20,
      decimals: 2
    }
  };

  let activeStockId = 'NIFTY';
  let activeOrderTab = 'buy'; // 'buy' or 'sell'
  let activeOrderStyle = 'market'; // 'market', 'limit', 'sl'
  let activePositionTab = 'active'; // 'active' or 'pending'

  // Initialize stock histories with random walks
  const initStockHistories = () => {
    Object.keys(stocks).forEach(key => {
      const stock = stocks[key];
      let price = stock.basePrice;
      stock.history = [];
      for (let i = 0; i < 40; i++) {
        const change = (Math.random() - 0.5) * stock.tickSize * 4;
        price = Math.max(stock.low, Math.min(stock.high, price + change));
        stock.history.push(price);
      }
      stock.currentPrice = price;
    });
  };
  initStockHistories();

  // --- DOM ELEMENTS ---
  const xpIndicator = document.getElementById('top-xp-val');
  const themeToggleBtn = document.getElementById('theme-toggle');
  const stockSelect = document.getElementById('paper-stock-select');
  
  const tickerPriceVal = document.getElementById('ticker-price-val');
  const tickerChangeVal = document.getElementById('ticker-change-val');
  const tickerHighVal = document.getElementById('ticker-high-val');
  const tickerLowVal = document.getElementById('ticker-low-val');
  
  const chartSvg = document.getElementById('paper-chart-svg');
  const chartIntervalBtns = document.querySelectorAll('.interval-btn');
  
  const posTabActive = document.querySelector('[data-tab="active"]');
  const posTabPending = document.querySelector('[data-tab="pending"]');
  const activePositionsCount = document.getElementById('active-positions-count');
  const pendingOrdersCount = document.getElementById('pending-orders-count');
  
  const tableActivePositions = document.getElementById('table-active-positions');
  const tablePendingOrders = document.getElementById('table-pending-orders');
  const positionsTbody = document.getElementById('positions-tbody');
  const pendingTbody = document.getElementById('pending-tbody');
  
  const balanceCashVal = document.getElementById('balance-cash-val');
  const balanceWorthVal = document.getElementById('balance-worth-val');
  const balancePnlVal = document.getElementById('balance-pnl-val');
  const balanceMarginVal = document.getElementById('balance-margin-val');
  
  const orderTabBuy = document.getElementById('order-tab-buy');
  const orderTabSell = document.getElementById('order-tab-sell');
  const styleBtns = document.querySelectorAll('.style-btn');
  const limitPriceGroup = document.getElementById('limit-price-group');
  const orderPriceInput = document.getElementById('order-price-input');
  const orderQtyInput = document.getElementById('order-qty-input');
  
  const estLtpVal = document.getElementById('est-ltp-val');
  const estMarginVal = document.getElementById('est-margin-val');
  const estBalanceVal = document.getElementById('est-balance-val');
  const orderExecuteBtn = document.getElementById('order-execute-btn');
  
  const tradeHistoryList = document.getElementById('trade-history-list');
  const toastContainer = document.getElementById('toast-container');

  // --- TOAST SYSTEM ---
  const showToast = (message, type = 'info') => {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    let icon = 'ℹ️';
    if (type === 'success') icon = '✅';
    if (type === 'error') icon = '❌';
    if (type === 'warning') icon = '⚠️';
    
    toast.innerHTML = `
      <span class="toast-icon">${icon}</span>
      <span class="toast-message">${message}</span>
    `;
    
    toastContainer.appendChild(toast);
    
    // Animate in
    setTimeout(() => toast.classList.add('show'), 10);
    
    // Animate out and remove
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 300);
    }, 4000);
  };

  // --- XP & NAVIGATION UTILS ---
  const updateXpHeader = () => {
    if (xpIndicator) {
      xpIndicator.textContent = `${userXp} XP`;
    }
  };
  updateXpHeader();

  // --- THEME SWITCHER ---
  const getThemePref = () => localStorage.getItem('theme') || 'dark';
  
  const applyTheme = (theme) => {
    document.documentElement.setAttribute('data-theme', theme);
  };

  applyTheme(getThemePref());

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const currentTheme = getThemePref();
      const targetTheme = currentTheme === 'light' ? 'dark' : 'light';
      localStorage.setItem('theme', targetTheme);
      applyTheme(targetTheme);
    });
  }

  // --- CHART RENDERING ---
  const drawChart = () => {
    const stock = stocks[activeStockId];
    const history = stock.history;
    if (history.length === 0) return;

    const width = 550;
    const height = 250;
    const padding = 20;

    const minPrice = Math.min(...history);
    const maxPrice = Math.max(...history);
    const priceRange = maxPrice - minPrice || 1;
    
    // Padding prices slightly
    const yMin = minPrice - priceRange * 0.05;
    const yMax = maxPrice + priceRange * 0.05;
    const yRange = yMax - yMin;

    chartSvg.innerHTML = '';

    // Create defs for gradients
    const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
    
    const linearGrad = document.createElementNS('http://www.w3.org/2000/svg', 'linearGradient');
    linearGrad.setAttribute('id', 'chart-fill-gradient');
    linearGrad.setAttribute('x1', '0');
    linearGrad.setAttribute('y1', '0');
    linearGrad.setAttribute('x2', '0');
    linearGrad.setAttribute('y2', '1');
    
    const stop1 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
    stop1.setAttribute('offset', '0%');
    stop1.setAttribute('stop-color', '#10b981');
    stop1.setAttribute('stop-opacity', '0.25');
    
    const stop2 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
    stop2.setAttribute('offset', '100%');
    stop2.setAttribute('stop-color', '#10b981');
    stop2.setAttribute('stop-opacity', '0.0');
    
    linearGrad.appendChild(stop1);
    linearGrad.appendChild(stop2);
    defs.appendChild(linearGrad);
    chartSvg.appendChild(defs);

    // Draw Grid Lines (Horizontal and Vertical)
    const gridCount = 4;
    for (let i = 0; i <= gridCount; i++) {
      const y = padding + (height - 2 * padding) * (i / gridCount);
      const gridPrice = yMax - yRange * (i / gridCount);
      
      // Line
      const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      line.setAttribute('x1', padding.toString());
      line.setAttribute('y1', y.toString());
      line.setAttribute('x2', (width - padding).toString());
      line.setAttribute('y2', y.toString());
      line.setAttribute('stroke', 'rgba(255, 255, 255, 0.06)');
      line.setAttribute('stroke-width', '1');
      chartSvg.appendChild(line);

      // Price labels
      const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      text.setAttribute('x', (width - padding - 65).toString());
      text.setAttribute('y', (y - 4).toString());
      text.setAttribute('fill', 'var(--text-dark)');
      text.setAttribute('font-size', '9');
      text.setAttribute('font-weight', '600');
      text.textContent = `₹${gridPrice.toFixed(stock.decimals)}`;
      chartSvg.appendChild(text);
    }

    // Map history points to coordinates
    const points = [];
    const stepX = (width - 2 * padding) / (history.length - 1);
    history.forEach((val, index) => {
      const x = padding + index * stepX;
      const y = height - padding - ((val - yMin) / yRange) * (height - 2 * padding);
      points.push({ x, y });
    });

    // Generate Path descriptions
    let pathD = '';
    points.forEach((pt, idx) => {
      if (idx === 0) {
        pathD += `M ${pt.x} ${pt.y}`;
      } else {
        pathD += ` L ${pt.x} ${pt.y}`;
      }
    });

    // Render line path
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', pathD);
    path.setAttribute('fill', 'none');
    
    // Check trend to color line (compare first and last visible prices)
    const isUp = history[history.length - 1] >= history[0];
    const strokeColor = isUp ? 'var(--primary)' : 'var(--danger)';
    path.setAttribute('stroke', strokeColor);
    path.setAttribute('stroke-width', '2.5');
    path.setAttribute('stroke-linecap', 'round');
    chartSvg.appendChild(path);

    // Gradient fill below path
    if (points.length > 0) {
      const first = points[0];
      const last = points[points.length - 1];
      let areaD = pathD;
      areaD += ` L ${last.x} ${height - padding}`;
      areaD += ` L ${first.x} ${height - padding} Z`;

      const area = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      area.setAttribute('d', areaD);
      // dynamically update stop colors to fit red/green
      const gradientStop1 = chartSvg.querySelector('#chart-fill-gradient stop');
      if (gradientStop1) {
        gradientStop1.setAttribute('stop-color', isUp ? '#10b981' : '#ef4444');
      }
      area.setAttribute('fill', 'url(#chart-fill-gradient)');
      chartSvg.appendChild(area);
    }

    // Glow dot on the last price point
    if (points.length > 0) {
      const last = points[points.length - 1];
      const circleOuter = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      circleOuter.setAttribute('cx', last.x.toString());
      circleOuter.setAttribute('cy', last.y.toString());
      circleOuter.setAttribute('r', '7');
      circleOuter.setAttribute('fill', isUp ? 'rgba(16, 185, 129, 0.4)' : 'rgba(239, 68, 68, 0.4)');
      chartSvg.appendChild(circleOuter);

      const circleInner = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      circleInner.setAttribute('cx', last.x.toString());
      circleInner.setAttribute('cy', last.y.toString());
      circleInner.setAttribute('r', '3');
      circleInner.setAttribute('fill', isUp ? 'var(--primary)' : 'var(--danger)');
      chartSvg.appendChild(circleInner);
    }
  };

  // --- UPDATE VIEW AND METRICS ---
  const updateTicker = () => {
    const stock = stocks[activeStockId];
    const currentPrice = stock.currentPrice;
    
    // Calculate percentage change from first historical point
    const firstPrice = stock.history[0] || stock.basePrice;
    const changePct = ((currentPrice - firstPrice) / firstPrice) * 100;
    
    tickerPriceVal.textContent = `₹${currentPrice.toLocaleString('en-IN', { minimumFractionDigits: stock.decimals, maximumFractionDigits: stock.decimals })}`;
    
    const sign = changePct >= 0 ? '+' : '';
    tickerChangeVal.textContent = `${sign}${changePct.toFixed(2)}%`;
    
    if (changePct >= 0) {
      tickerChangeVal.className = 'change green';
    } else {
      tickerChangeVal.className = 'change red';
    }

    // Adjust high and low based on ticks
    if (currentPrice > stock.high) stock.high = currentPrice;
    if (currentPrice < stock.low) stock.low = currentPrice;

    tickerHighVal.textContent = `₹${stock.high.toLocaleString('en-IN', { minimumFractionDigits: stock.decimals })}`;
    tickerLowVal.textContent = `₹${stock.low.toLocaleString('en-IN', { minimumFractionDigits: stock.decimals })}`;

    // Order Desk estimation sync
    estLtpVal.textContent = `₹${currentPrice.toLocaleString('en-IN', { minimumFractionDigits: stock.decimals })}`;
    updateOrderEstimate();
  };

  const updatePortfolioSummary = () => {
    let totalPositionsCost = 0;
    let totalPositionsValue = 0;

    positions.forEach(pos => {
      const stock = stocks[pos.assetId];
      if (stock) {
        pos.marketPrice = stock.currentPrice;
        pos.currentValue = pos.marketPrice * pos.quantity;
        pos.totalCost = pos.avgPrice * pos.quantity;
        
        // P&L calculation
        if (pos.type === 'BUY') {
          pos.pnl = pos.currentValue - pos.totalCost;
        } else { // SHORT SELL position P&L
          pos.pnl = pos.totalCost - pos.currentValue;
        }
        
        totalPositionsCost += pos.totalCost;
        totalPositionsValue += pos.currentValue;
      }
    });

    const netWorth = cashBalance + positions.reduce((acc, pos) => acc + (pos.type === 'BUY' ? pos.currentValue : (pos.totalCost + pos.pnl)), 0);
    const totalPnl = positions.reduce((acc, pos) => acc + pos.pnl, 0);
    const totalPnlPct = netWorth > 0 ? (totalPnl / netWorth) * 100 : 0;

    balanceCashVal.textContent = `₹${cashBalance.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    balanceWorthVal.textContent = `₹${netWorth.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    
    const sign = totalPnl >= 0 ? '+' : '';
    balancePnlVal.textContent = `₹${totalPnl.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} (${sign}${totalPnlPct.toFixed(2)}%)`;
    if (totalPnl >= 0) {
      balancePnlVal.className = 'value green';
    } else {
      balancePnlVal.className = 'value red';
    }

    // Margin utilised is the total cost base of open positions
    balanceMarginVal.textContent = `₹${totalPositionsCost.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`;

    localStorage.setItem('paper_positions', JSON.stringify(positions));
    localStorage.setItem('paper_cash', cashBalance);

    renderTables();
  };

  const renderTables = () => {
    activePositionsCount.textContent = positions.length;
    pendingOrdersCount.textContent = pendingOrders.length;

    // 1. Render Active Positions
    if (positions.length === 0) {
      positionsTbody.innerHTML = `
        <tr>
          <td colspan="9" class="empty-table-text">No active positions open. Place an order on the right to start trading!</td>
        </tr>
      `;
    } else {
      positionsTbody.innerHTML = '';
      positions.forEach((pos, index) => {
        const tr = document.createElement('tr');
        const pnlSign = pos.pnl >= 0 ? '+' : '';
        const pnlClass = pos.pnl >= 0 ? 'green' : 'red';
        const costBasisVal = pos.type === 'BUY' ? pos.totalCost : pos.totalCost;
        const currentBasisVal = pos.type === 'BUY' ? pos.currentValue : (pos.totalCost + pos.pnl);

        tr.innerHTML = `
          <td><strong>${pos.assetId}</strong></td>
          <td><span class="type-badge ${pos.type.toLowerCase()}">${pos.type}</span></td>
          <td>${pos.quantity}</td>
          <td>₹${pos.avgPrice.toFixed(2)}</td>
          <td>₹${pos.marketPrice.toFixed(2)}</td>
          <td>₹${costBasisVal.toFixed(2)}</td>
          <td>₹${currentBasisVal.toFixed(2)}</td>
          <td class="${pnlClass}">${pnlSign}₹${pos.pnl.toFixed(2)}</td>
          <td><button class="pos-close-btn" data-idx="${index}">Close</button></td>
        `;
        positionsTbody.appendChild(tr);
      });

      // Bind close button actions
      document.querySelectorAll('.pos-close-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
          const index = parseInt(e.target.getAttribute('data-idx'));
          closePosition(index);
        });
      });
    }

    // 2. Render Pending Orders
    if (pendingOrders.length === 0) {
      pendingTbody.innerHTML = `
        <tr>
          <td colspan="8" class="empty-table-text">No pending limit or stop loss orders.</td>
        </tr>
      `;
    } else {
      pendingTbody.innerHTML = '';
      pendingOrders.forEach((ord, index) => {
        const stock = stocks[ord.assetId];
        const ltp = stock ? stock.currentPrice : 0;
        const tr = document.createElement('tr');
        const estTotal = ord.price * ord.quantity;
        
        tr.innerHTML = `
          <td><strong>${ord.assetId}</strong></td>
          <td><span class="type-badge style">${ord.style.toUpperCase()}</span></td>
          <td><span class="type-badge ${ord.action.toLowerCase()}">${ord.action}</span></td>
          <td>₹${ord.price.toFixed(2)}</td>
          <td>${ord.quantity}</td>
          <td>₹${ltp.toFixed(2)}</td>
          <td>₹${estTotal.toFixed(2)}</td>
          <td><button class="pos-close-btn pending" data-idx="${index}">Cancel</button></td>
        `;
        pendingTbody.appendChild(tr);
      });

      // Bind cancel button actions
      document.querySelectorAll('.pos-close-btn.pending').forEach(btn => {
        btn.addEventListener('click', (e) => {
          const index = parseInt(e.target.getAttribute('data-idx'));
          cancelPendingOrder(index);
        });
      });
    }
  };

  const renderLogs = () => {
    if (tradeLogs.length === 0) {
      tradeHistoryList.innerHTML = `<span class="no-logs-text">No executed trades in this session.</span>`;
    } else {
      tradeHistoryList.innerHTML = '';
      // Show latest logs first
      [...tradeLogs].reverse().forEach(log => {
        const li = document.createElement('li');
        li.className = 'log-item';
        
        const timestamp = new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        
        li.innerHTML = `
          <div class="log-item-left">
            <strong>${log.assetId} (${log.style})</strong>
            <span class="type-badge ${log.action.toLowerCase()}">${log.action}</span>
            <span style="font-size:0.6rem; color:var(--text-muted);">Qty: ${log.quantity} @ ₹${log.price.toFixed(2)}</span>
          </div>
          <div class="log-item-right">
            <span class="value">₹${(log.price * log.quantity).toFixed(2)}</span>
            <span class="time">${timestamp}</span>
          </div>
        `;
        tradeHistoryList.appendChild(li);
      });
    }
  };
  renderLogs();

  // --- ORDER PLACEMENT AND TRIGGERS ---
  const updateOrderEstimate = () => {
    const stock = stocks[activeStockId];
    const qty = parseInt(orderQtyInput.value) || 0;
    let price = stock.currentPrice;

    if ((activeOrderStyle === 'limit' || activeOrderStyle === 'sl') && orderPriceInput.value) {
      price = parseFloat(orderPriceInput.value) || 0;
    }

    const marginRequired = price * qty;
    estMarginVal.textContent = `₹${marginRequired.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`;
    estBalanceVal.textContent = `₹${cashBalance.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`;

    if (marginRequired > cashBalance && activeOrderTab === 'buy') {
      estMarginVal.style.color = 'var(--danger)';
    } else {
      estMarginVal.style.color = 'var(--text-main)';
    }
  };

  orderQtyInput.addEventListener('input', updateOrderEstimate);
  orderPriceInput.addEventListener('input', updateOrderEstimate);

  const executeMarketOrder = (action, assetId, quantity, currentPrice) => {
    const stock = stocks[assetId];
    const totalCost = currentPrice * quantity;

    if (action === 'BUY') {
      if (totalCost > cashBalance) {
        showToast('Insufficient cash balance to execute Buy Order!', 'error');
        return;
      }
      cashBalance -= totalCost;
      
      // Update or create active position
      const existingPos = positions.find(p => p.assetId === assetId && p.type === 'BUY');
      if (existingPos) {
        const totalQty = existingPos.quantity + quantity;
        existingPos.avgPrice = ((existingPos.avgPrice * existingPos.quantity) + totalCost) / totalQty;
        existingPos.quantity = totalQty;
      } else {
        positions.push({
          assetId,
          type: 'BUY',
          quantity,
          avgPrice: currentPrice,
          marketPrice: currentPrice,
          totalCost,
          currentValue: totalCost,
          pnl: 0
        });
      }
      showToast(`Market BUY of ${quantity} shares of ${assetId} executed @ ₹${currentPrice.toFixed(2)}`, 'success');
    } else { // SELL
      // Standard paper trading: allow both closing an existing buy position and short selling
      const existingBuyPos = positions.find(p => p.assetId === assetId && p.type === 'BUY');
      
      if (existingBuyPos) {
        if (quantity > existingBuyPos.quantity) {
          // Close buy position and open short position for the remainder
          const closeQty = existingBuyPos.quantity;
          const shortQty = quantity - closeQty;
          
          cashBalance += closeQty * currentPrice;
          positions = positions.filter(p => !(p.assetId === assetId && p.type === 'BUY'));
          
          // Short sell remainder
          cashBalance += shortQty * currentPrice; // add cash from short sale
          positions.push({
            assetId,
            type: 'SELL',
            quantity: shortQty,
            avgPrice: currentPrice,
            marketPrice: currentPrice,
            totalCost: shortQty * currentPrice,
            currentValue: shortQty * currentPrice,
            pnl: 0
          });
          showToast(`Market SELL of ${quantity} shares of ${assetId} executed (Closed Buy & Shorted ${shortQty})`, 'success');
        } else {
          // Just partial/full close of buy position
          cashBalance += quantity * currentPrice;
          existingBuyPos.quantity -= quantity;
          if (existingBuyPos.quantity === 0) {
            positions = positions.filter(p => !(p.assetId === assetId && p.type === 'BUY'));
          } else {
            existingBuyPos.totalCost = existingBuyPos.avgPrice * existingBuyPos.quantity;
          }
          showToast(`Closed ${quantity} shares of ${assetId} @ ₹${currentPrice.toFixed(2)}`, 'success');
        }
      } else {
        // Open a pure short position
        cashBalance += totalCost; // Short sale adds cash base
        const existingShortPos = positions.find(p => p.assetId === assetId && p.type === 'SELL');
        if (existingShortPos) {
          const totalQty = existingShortPos.quantity + quantity;
          existingShortPos.avgPrice = ((existingShortPos.avgPrice * existingShortPos.quantity) + totalCost) / totalQty;
          existingShortPos.quantity = totalQty;
        } else {
          positions.push({
            assetId,
            type: 'SELL',
            quantity,
            avgPrice: currentPrice,
            marketPrice: currentPrice,
            totalCost,
            currentValue: totalCost,
            pnl: 0
          });
        }
        showToast(`Market SHORT SELL of ${quantity} shares of ${assetId} executed @ ₹${currentPrice.toFixed(2)}`, 'success');
      }
    }

    // Add to logs
    const newLog = {
      assetId,
      action,
      style: 'Market',
      quantity,
      price: currentPrice,
      timestamp: Date.now()
    };
    tradeLogs.push(newLog);
    localStorage.setItem('paper_history', JSON.stringify(tradeLogs));

    updatePortfolioSummary();
    renderLogs();
    
    // Add XP reward for executing orders to incentivize learning
    awardTradeXp(10);
  };

  const addPendingOrder = (action, assetId, quantity, price, style) => {
    pendingOrders.push({
      assetId,
      action,
      quantity,
      price,
      style,
      timestamp: Date.now()
    });
    localStorage.setItem('paper_pending', JSON.stringify(pendingOrders));
    
    showToast(`Pending ${style.toUpperCase()} ${action} order placed for ${quantity} shares of ${assetId} @ ₹${price.toFixed(2)}`, 'info');
    
    updatePortfolioSummary();
  };

  const cancelPendingOrder = (index) => {
    const order = pendingOrders[index];
    if (order) {
      showToast(`Cancelled pending ${order.style} ${order.action} order for ${order.quantity} shares of ${order.assetId}`, 'warning');
      pendingOrders.splice(index, 1);
      localStorage.setItem('paper_pending', JSON.stringify(pendingOrders));
      updatePortfolioSummary();
    }
  };

  const closePosition = (index) => {
    const pos = positions[index];
    if (pos) {
      const stock = stocks[pos.assetId];
      const exitPrice = stock ? stock.currentPrice : pos.avgPrice;
      const oppAction = pos.type === 'BUY' ? 'SELL' : 'BUY';
      
      if (pos.type === 'BUY') {
        cashBalance += pos.quantity * exitPrice;
        showToast(`Closed long position in ${pos.assetId}: sold ${pos.quantity} shares @ ₹${exitPrice.toFixed(2)}. P&L: ₹${pos.pnl.toFixed(2)}`, pos.pnl >= 0 ? 'success' : 'warning');
      } else { // SHORT position
        const coverCost = pos.quantity * exitPrice;
        if (coverCost > cashBalance) {
          showToast(`Insufficient balance to cover short position cost of ₹${coverCost.toFixed(2)}!`, 'error');
          return;
        }
        cashBalance -= coverCost;
        showToast(`Covered short position in ${pos.assetId}: bought ${pos.quantity} shares @ ₹${exitPrice.toFixed(2)}. P&L: ₹${pos.pnl.toFixed(2)}`, pos.pnl >= 0 ? 'success' : 'warning');
      }

      // Add to logs
      tradeLogs.push({
        assetId: pos.assetId,
        action: oppAction,
        style: 'Cover/Exit',
        quantity: pos.quantity,
        price: exitPrice,
        timestamp: Date.now()
      });
      localStorage.setItem('paper_history', JSON.stringify(tradeLogs));

      positions.splice(index, 1);
      updatePortfolioSummary();
      renderLogs();
      awardTradeXp(15);
    }
  };

  const awardTradeXp = (amount) => {
    userXp += amount;
    localStorage.setItem('xp', userXp);
    updateXpHeader();
  };

  // Check pending limit / stop loss triggers on every price tick
  const checkPendingOrderTriggers = () => {
    let triggeredAny = false;
    const remainingPending = [];

    pendingOrders.forEach(ord => {
      const stock = stocks[ord.assetId];
      if (!stock) {
        remainingPending.push(ord);
        return;
      }
      const ltp = stock.currentPrice;
      let triggerCondition = false;

      if (ord.style === 'limit') {
        if (ord.action === 'BUY' && ltp <= ord.price) {
          triggerCondition = true;
        } else if (ord.action === 'SELL' && ltp >= ord.price) {
          triggerCondition = true;
        }
      } else if (ord.style === 'sl') {
        if (ord.action === 'BUY' && ltp >= ord.price) {
          triggerCondition = true;
        } else if (ord.action === 'SELL' && ltp <= ord.price) {
          triggerCondition = true;
        }
      }

      if (triggerCondition) {
        triggeredAny = true;
        // Execute the trade
        executeMarketOrder(ord.action, ord.assetId, ord.quantity, ord.price);
        showToast(`Pending ${ord.style.toUpperCase()} order triggered for ${ord.assetId}!`, 'success');
      } else {
        remainingPending.push(ord);
      }
    });

    if (triggeredAny) {
      pendingOrders = remainingPending;
      localStorage.setItem('paper_pending', JSON.stringify(pendingOrders));
      updatePortfolioSummary();
    }
  };

  // --- SUBMIT ORDER FORM ---
  const orderForm = document.getElementById('paper-order-form');
  orderForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const qty = parseInt(orderQtyInput.value);
    if (isNaN(qty) || qty <= 0) {
      showToast('Please enter a valid quantity!', 'error');
      return;
    }

    const action = activeOrderTab.toUpperCase(); // BUY or SELL
    const assetId = activeStockId;
    const stock = stocks[assetId];
    const ltp = stock.currentPrice;

    if (activeOrderStyle === 'market') {
      executeMarketOrder(action, assetId, qty, ltp);
    } else {
      // Limit or SL
      const triggerPrice = parseFloat(orderPriceInput.value);
      if (isNaN(triggerPrice) || triggerPrice <= 0) {
        showToast('Please enter a valid price trigger!', 'error');
        return;
      }
      addPendingOrder(action, assetId, qty, triggerPrice, activeOrderStyle);
    }

    orderQtyInput.value = '';
    orderPriceInput.value = '';
    updateOrderEstimate();
  });

  // --- EVENT LISTENERS FOR CONTROLS ---

  // Stock selector
  stockSelect.addEventListener('change', (e) => {
    activeStockId = e.target.value;
    updateTicker();
    drawChart();
  });

  // Order tabs (BUY vs SELL)
  orderTabBuy.addEventListener('click', () => {
    activeOrderTab = 'buy';
    orderTabBuy.classList.add('active');
    orderTabSell.classList.remove('active');
    orderExecuteBtn.className = 'order-execute-btn btn-buy-mode';
    orderExecuteBtn.textContent = `EXECUTE BUY ORDER`;
    updateOrderEstimate();
  });

  orderTabSell.addEventListener('click', () => {
    activeOrderTab = 'sell';
    orderTabSell.classList.add('active');
    orderTabBuy.classList.remove('active');
    orderExecuteBtn.className = 'order-execute-btn btn-sell-mode';
    orderExecuteBtn.textContent = `EXECUTE SELL ORDER`;
    updateOrderEstimate();
  });

  // Order style buttons (Market, Limit, Stop Loss)
  styleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      styleBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeOrderStyle = btn.getAttribute('data-style');

      if (activeOrderStyle === 'market') {
        limitPriceGroup.style.display = 'none';
        orderPriceInput.removeAttribute('required');
      } else {
        limitPriceGroup.style.display = 'flex';
        orderPriceInput.setAttribute('required', 'true');
        if (activeOrderStyle === 'limit') {
          limitPriceGroup.querySelector('label').textContent = 'Limit Price (₹)';
        } else {
          limitPriceGroup.querySelector('label').textContent = 'Stop Loss Trigger (₹)';
        }
      }
      updateOrderEstimate();
    });
  });

  // Positions tab selector
  posTabActive.addEventListener('click', () => {
    activePositionTab = 'active';
    posTabActive.classList.add('active');
    posTabPending.classList.remove('active');
    tableActivePositions.style.display = 'table';
    tablePendingOrders.style.display = 'none';
  });

  posTabPending.addEventListener('click', () => {
    activePositionTab = 'pending';
    posTabPending.classList.add('active');
    posTabActive.classList.remove('active');
    tableActivePositions.style.display = 'none';
    tablePendingOrders.style.display = 'table';
  });

  // Chart intervals toggles
  chartIntervalBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      chartIntervalBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      // Simulated interval change: recreate history path with different variance
      const interval = btn.textContent;
      showToast(`Switched chart view to ${interval} interval`, 'info');
      
      const stock = stocks[activeStockId];
      let multiplier = 1;
      if (interval === '5m') multiplier = 2;
      if (interval === '15m') multiplier = 4;
      
      // Update history with new scale variance
      let price = stock.currentPrice;
      stock.history = [];
      for (let i = 0; i < 40; i++) {
        const change = (Math.random() - 0.5) * stock.tickSize * multiplier * 3;
        price = Math.max(stock.low, Math.min(stock.high, price + change));
        stock.history.push(price);
      }
      stock.currentPrice = price;
      updateTicker();
      drawChart();
    });
  });

  // --- LIVE TICKS SIMULATOR LOOP ---
  const tickPriceSimulator = () => {
    Object.keys(stocks).forEach(key => {
      const stock = stocks[key];
      // Slightly bias Nifty upwards (bullish sentiment)
      const bias = key === 'NIFTY' ? 0.05 : 0;
      const change = ((Math.random() - 0.48) + bias) * stock.tickSize;
      
      // Keep price within low/high bands
      const newPrice = Math.max(stock.low, Math.min(stock.high, stock.currentPrice + change));
      stock.currentPrice = newPrice;
      
      // Update historical timeline (keep array capped at 45 items)
      stock.history.push(newPrice);
      if (stock.history.length > 45) {
        stock.history.shift();
      }
    });

    // Update active UI elements
    updateTicker();
    drawChart();
    
    // Check pending trigger conditions
    checkPendingOrderTriggers();
    
    // Recalculate portfolio worth & open positions values
    updatePortfolioSummary();
  };

  // Run price updates every 2 seconds
  setInterval(tickPriceSimulator, 2000);

  // Initialize display
  updateTicker();
  drawChart();
  updatePortfolioSummary();
});
