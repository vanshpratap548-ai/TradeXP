/* 
================================================================
   TRADEXP GAMIFIED TRADING ARENA & SKILL TREE INTERACTIVE ENGINE
   Handles: 
   1. 2008 Crash Simulator (Time Machine Animation & Drawdown)
   2. Options Strategy Builder (Real-time Slider & Payoff Math)
   3. Trading Psychology & Mental Models (Dawkins, Naval, Kahneman)
   4. Skill-Gated Progression (Interactive Unlock Sequence)
================================================================
*/

document.addEventListener('DOMContentLoaded', () => {

  // ================================================================
  // 1. HISTORICAL CRASH SIMULATOR (TIME MACHINE MODE)
  // ================================================================
  const crashCard = document.getElementById('card-crash-sim');
  const crashPortVal = document.getElementById('crash-portfolio-val');
  const crashDrawdownVal = document.getElementById('crash-drawdown-val');
  const crashIndexVal = document.getElementById('crash-index-val');
  const crashPath = document.getElementById('crash-line-path');
  const crashArea = document.getElementById('crash-area-path');
  const btnCrashInvest = document.getElementById('btn-crash-invest');
  const btnCrashHold = document.getElementById('btn-crash-hold');
  const btnCrashReset = document.getElementById('btn-crash-reset');
  const modalCrash = document.getElementById('modal-crash-debrief');
  const modalCrashClose = document.getElementById('modal-crash-close');
  const modalCrashContent = document.getElementById('modal-crash-content');

  let crashAnimFrame = null;
  let isSimulating = false;

  // Initial Pre-Crash Baseline Points
  const preCrashPoints = [
    { x: 10, y: 35 }, { x: 50, y: 32 }, { x: 90, y: 38 },
    { x: 130, y: 30 }, { x: 170, y: 34 }, { x: 210, y: 28 }, { x: 250, y: 32 }
  ];

  const renderSvgPath = (points, color = '#f59e0b', areaGradientId = 'crash-grad-amber') => {
    if (!crashPath || points.length === 0) return;
    let d = `M ${points[0].x} ${points[0].y}`;
    for (let i = 1; i < points.length; i++) {
      d += ` L ${points[i].x} ${points[i].y}`;
    }
    crashPath.setAttribute('d', d);
    crashPath.setAttribute('stroke', color);

    if (crashArea) {
      let areaD = `${d} L ${points[points.length - 1].x} 140 L ${points[0].x} 140 Z`;
      crashArea.setAttribute('d', areaD);
      crashArea.setAttribute('fill', `url(#${areaGradientId})`);
    }
  };

  // Render initial pre-crash chart
  renderSvgPath(preCrashPoints);

  // Crash Simulation Run (When Invest is clicked)
  if (btnCrashInvest) {
    btnCrashInvest.addEventListener('click', () => {
      if (isSimulating) return;
      isSimulating = true;
      btnCrashInvest.disabled = true;
      btnCrashHold.disabled = true;
      crashCard.classList.add('card-crash-active');

      const startBalance = 100000;
      const targetBalance = 45200; // -54.8% drop
      const startIndex = 6350;
      const targetIndex = 2520;

      const crashDropPoints = [
        { x: 280, y: 45 }, { x: 310, y: 65 }, { x: 340, y: 92 },
        { x: 370, y: 110 }, { x: 400, y: 118 }, { x: 440, y: 125 }
      ];

      const allPoints = [...preCrashPoints];
      let dropIndex = 0;
      let startTime = performance.now();
      const duration = 2400; // 2.4 seconds dramatic drop

      const step = (now) => {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / duration);
        const easeProgress = 1 - Math.pow(1 - progress, 3); // ease-out cubic

        // Update financial values
        const currentBal = Math.round(startBalance - ((startBalance - targetBalance) * easeProgress));
        const currentIdx = Math.round(startIndex - ((startIndex - targetIndex) * easeProgress));
        const drawdown = ((currentBal - startBalance) / startBalance) * 100;

        crashPortVal.textContent = `₹${currentBal.toLocaleString('en-IN')}`;
        crashPortVal.style.color = '#ef4444';
        crashDrawdownVal.textContent = `${drawdown.toFixed(1)}%`;
        crashDrawdownVal.style.color = '#ef4444';
        crashIndexVal.textContent = currentIdx.toLocaleString();

        // Add crash points progressively
        const targetPointCount = Math.floor(progress * crashDropPoints.length);
        while (dropIndex < targetPointCount) {
          allPoints.push(crashDropPoints[dropIndex]);
          dropIndex++;
        }
        renderSvgPath(allPoints, '#ef4444', 'crash-grad-red');

        if (progress < 1) {
          crashAnimFrame = requestAnimationFrame(step);
        } else {
          isSimulating = false;
          if (btnCrashReset) btnCrashReset.style.display = 'inline-flex';
          
          // Open Drawdown Debrief Modal
          setTimeout(() => {
            showCrashModal('invest');
          }, 500);
        }
      };

      crashAnimFrame = requestAnimationFrame(step);
    });
  }

  // Hold Cash decision (Risk Off)
  if (btnCrashHold) {
    btnCrashHold.addEventListener('click', () => {
      if (isSimulating) return;
      btnCrashInvest.disabled = true;
      btnCrashHold.disabled = true;

      // Flat preserved cash line + background crash
      const holdPoints = [...preCrashPoints, { x: 300, y: 32 }, { x: 380, y: 32 }, { x: 440, y: 32 }];
      renderSvgPath(holdPoints, '#10b981', 'crash-grad-green');

      crashPortVal.textContent = `₹1,00,000`;
      crashPortVal.style.color = '#10b981';
      crashDrawdownVal.textContent = `0.0% (Protected)`;
      crashDrawdownVal.style.color = '#10b981';
      crashIndexVal.textContent = `2,520 (-60% Index)`;

      if (btnCrashReset) btnCrashReset.style.display = 'inline-flex';

      setTimeout(() => {
        showCrashModal('hold');
      }, 400);
    });
  }

  // Reset Crash Simulator
  if (btnCrashReset) {
    btnCrashReset.addEventListener('click', () => {
      cancelAnimationFrame(crashAnimFrame);
      isSimulating = false;
      btnCrashInvest.disabled = false;
      btnCrashHold.disabled = false;
      btnCrashReset.style.display = 'none';
      crashCard.classList.remove('card-crash-active');

      crashPortVal.textContent = `₹1,00,000`;
      crashPortVal.style.color = 'var(--text-main)';
      crashDrawdownVal.textContent = `0.0%`;
      crashDrawdownVal.style.color = 'var(--text-main)';
      crashIndexVal.textContent = `6,350`;

      renderSvgPath(preCrashPoints, '#f59e0b', 'crash-grad-amber');
    });
  }

  const showCrashModal = (type) => {
    if (!modalCrash) return;
    if (type === 'invest') {
      modalCrashContent.innerHTML = `
        <h3 class="modal-title-bold" style="color: #ef4444;">🚨 Drawdown Survival: Psychological Reality</h3>
        <p>In 2008, when Lehman collapsed, portfolios fell <strong>-54.8%</strong>. Retail investors who panicked and liquidated at the bottom suffered permanent capital impairment.</p>
        <div class="takeaways-pill-box">
          <h4>💡 Professional Survival Axioms:</h4>
          <ul>
            <li><strong>The 50% Rule:</strong> A 50% loss requires a 100% gain just to break even.</li>
            <li><strong>Position Sizing:</strong> Never invest capital needed within 3 years in high-beta equities.</li>
            <li><strong>Dry Powder:</strong> Holding 15-20% in liquid cash gives you the psychological calm to buy generational bottoms.</li>
          </ul>
        </div>
      `;
    } else {
      modalCrashContent.innerHTML = `
        <h3 class="modal-title-bold" style="color: #10b981;">🛡️ Fortress Balance Sheet: Perfect Capital Preservation</h3>
        <p>By resisting FOMO and holding cash during irrational euphoria, your ₹1,00,000 remained 100% intact while the broader index plunged 60%.</p>
        <div class="takeaways-pill-box">
          <h4>💡 Wealth Compounding Reality:</h4>
          <ul>
            <li><strong>Opportunity of a Lifetime:</strong> Deploying ₹1,00,000 at the March 2009 bottom yielded over <strong>+350%</strong> returns over the next 5 years.</li>
            <li><strong>Patience is Leverage:</strong> Naval Ravikant calls this "specific judgment over hyper-activity".</li>
          </ul>
        </div>
      `;
    }
    modalCrash.classList.add('open');
  };

  if (modalCrashClose) {
    modalCrashClose.addEventListener('click', () => {
      modalCrash.classList.remove('open');
    });
  }


  // ================================================================
  // 2. VISUAL OPTIONS STRATEGY BUILDER
  // ================================================================
  const strikeSlider = document.getElementById('options-strike-slider');
  const strikeVal = document.getElementById('options-strike-val');
  const maxProfitEl = document.getElementById('options-max-profit');
  const maxLossEl = document.getElementById('options-max-loss');
  const breakevenEl = document.getElementById('options-breakeven');
  const popEl = document.getElementById('options-pop');
  const payoffGainFill = document.getElementById('payoff-gain-fill');
  const payoffLossFill = document.getElementById('payoff-loss-fill');
  const stratBtns = document.querySelectorAll('.opt-strat-btn');

  let activeStrategy = 'call'; // 'call', 'put', 'spread'
  const spotPrice = 25000;
  const lotSize = 50;
  const basePremium = 180;

  const updateOptionsPayoff = () => {
    if (!strikeSlider) return;
    const strike = parseInt(strikeSlider.value) || 25000;
    if (strikeVal) strikeVal.textContent = strike.toLocaleString('en-IN');

    const totalPremiumCost = basePremium * lotSize; // ₹9,000

    if (activeStrategy === 'call') {
      const be = strike + basePremium;
      if (breakevenEl) breakevenEl.textContent = `₹${be.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`;
      if (maxProfitEl) {
        maxProfitEl.textContent = 'Unlimited 🚀';
        maxProfitEl.className = 'pnl-gradient-green';
      }
      if (maxLossEl) {
        maxLossEl.textContent = `-₹${totalPremiumCost.toLocaleString('en-IN')} (100% Premium)`;
        maxLossEl.className = 'pnl-gradient-red';
      }

      // Probability of profit based on distance from spot
      const dist = (be - spotPrice) / spotPrice;
      const pop = Math.max(15, Math.min(85, Math.round((0.5 - dist * 2) * 100)));
      if (popEl) popEl.textContent = `${pop}%`;

      if (payoffGainFill) payoffGainFill.style.width = `${Math.max(20, 60 - (strike - 24000) / 50)}%`;
      if (payoffLossFill) payoffLossFill.style.width = `${Math.min(50, 25 + (strike - 24000) / 75)}%`;

    } else if (activeStrategy === 'put') {
      const be = strike - basePremium;
      if (breakevenEl) breakevenEl.textContent = `₹${be.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`;
      if (maxProfitEl) {
        const maxGain = (be * lotSize);
        maxProfitEl.textContent = `₹${maxGain.toLocaleString('en-IN')} (High)`;
        maxProfitEl.className = 'pnl-gradient-green';
      }
      if (maxLossEl) {
        maxLossEl.textContent = `-₹${totalPremiumCost.toLocaleString('en-IN')} (100% Premium)`;
        maxLossEl.className = 'pnl-gradient-red';
      }

      const dist = (spotPrice - be) / spotPrice;
      const pop = Math.max(15, Math.min(85, Math.round((0.5 - dist * 2) * 100)));
      if (popEl) popEl.textContent = `${pop}%`;

      if (payoffGainFill) payoffGainFill.style.width = `${Math.min(65, 25 + (26000 - strike) / 60)}%`;
      if (payoffLossFill) payoffLossFill.style.width = `${Math.min(45, 20 + (strike - 24000) / 70)}%`;

    } else if (activeStrategy === 'spread') {
      // Bull Call Spread
      const spreadWidth = 300;
      const netDebit = 85;
      const maxGain = (spreadWidth - netDebit) * lotSize; // ₹10,750
      const maxLoss = netDebit * lotSize; // ₹4,250
      const be = strike + netDebit;

      if (breakevenEl) breakevenEl.textContent = `₹${be.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`;
      if (maxProfitEl) {
        maxProfitEl.textContent = `Capped: +₹${maxGain.toLocaleString('en-IN')}`;
        maxProfitEl.className = 'pnl-gradient-green';
      }
      if (maxLossEl) {
        maxLossEl.textContent = `Capped: -₹${maxLoss.toLocaleString('en-IN')}`;
        maxLossEl.className = 'pnl-gradient-red';
      }
      if (popEl) popEl.textContent = `54% (Defensive)`;

      if (payoffGainFill) payoffGainFill.style.width = `50%`;
      if (payoffLossFill) payoffLossFill.style.width = `30%`;
    }
  };

  if (strikeSlider) {
    strikeSlider.addEventListener('input', updateOptionsPayoff);
  }

  stratBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      stratBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeStrategy = btn.getAttribute('data-strat');
      updateOptionsPayoff();
    });
  });

  // Initial calculation
  updateOptionsPayoff();


  // ================================================================
  // 3. TRADING PSYCHOLOGY & MENTAL MODELS MODULE
  // ================================================================
  const modelTabs = document.querySelectorAll('.model-tab-chip');
  const modelQuoteText = document.getElementById('model-quote-text');
  const modelAuthorText = document.getElementById('model-author-text');
  const modelProgressRing = document.getElementById('model-progress-ring');
  const modelProgressLabel = document.getElementById('model-progress-label');
  const btnReadModel = document.getElementById('btn-read-model');
  const modalModel = document.getElementById('modal-mental-model');
  const modalModelClose = document.getElementById('modal-model-close');
  const modalModelBody = document.getElementById('modal-model-body');

  const mentalModelsData = {
    dawkins: {
      author: 'Richard Dawkins (The Selfish Gene)',
      quote: '"Markets are relentless evolutionary selection chambers. Trading setups and behavioral memes that fail to adapt to regime shifts face certain extinction. Survival always precedes capital compounding."',
      axiom: 'Evolutionary Adaptation: Cut non-viable trades mercilessly.',
      read: false,
      deepDive: `
        <h3 class="modal-title-bold" style="color: #8b5cf6;">🧬 Dawkins: Natural Selection & Market Adaptation</h3>
        <p>In biological evolution, organisms that refuse to adapt to temperature or predator shifts die off. In financial markets, <strong>regime shifts</strong> (e.g., from low-volatility bull runs to high-volatility inflationary chop) are the selection pressure.</p>
        <div class="takeaways-pill-box">
          <h4>Key Application for Traders:</h4>
          <ul>
            <li><strong>Adaptive Fitness:</strong> Don't marry your bias. If market structure breaks your thesis, your trade is an evolutionary dead end—exit instantly.</li>
            <li><strong>Eliminate Ego:</strong> Markets don't care what price you bought at. Your stop loss is your survival gene.</li>
          </ul>
        </div>
      `
    },
    naval: {
      author: 'Naval Ravikant (The Almanack of Naval)',
      quote: '"Earn with your mind, not your time. In financial markets, judgment is the ultimate leverage. 99% of hyper-active trading is wasted effort if directional judgment is flawed. Infinite patience yields asymmetric payoffs."',
      axiom: 'Asymmetric Leverage: Wait for high-conviction Fat Pitches.',
      read: true,
      deepDive: `
        <h3 class="modal-title-bold" style="color: #a78bfa;">⚡ Naval: Specific Knowledge & Extreme Leverage</h3>
        <p>Most retail traders treat the market like a video game arcade, clicking buttons 50 times a day. Naval's framework teaches that <strong>high judgment applied with high leverage</strong> creates non-linear wealth.</p>
        <div class="takeaways-pill-box">
          <h4>Key Application for Traders:</h4>
          <ul>
            <li><strong>The Fat Pitch:</strong> Warren Buffett and Naval agree—sit on your hands until an asymmetric setup presents itself where downside is 1R and upside is 5R+.</li>
            <li><strong>Judgment over Hustle:</strong> Over-trading generates broker fees, not alpha.</li>
          </ul>
        </div>
      `
    },
    kahneman: {
      author: 'Daniel Kahneman (Thinking, Fast and Slow)',
      quote: '"The psychological agony of losing ₹10,000 is twice as intense as the pleasure of gaining ₹10,000. Loss aversion causes traders to cut winners prematurely and hold catastrophic losers."',
      axiom: 'Prospect Theory: Invert your natural emotional instincts.',
      read: false,
      deepDive: `
        <h3 class="modal-title-bold" style="color: #f59e0b;">🧠 Kahneman: Overcoming Loss Aversion</h3>
        <p>Daniel Kahneman proved that humans are inherently irrational with probability when money is at risk. We become risk-seeking when holding losers (hoping they bounce back) and risk-averse when holding winners (locking in tiny profits).</p>
        <div class="takeaways-pill-box">
          <h4>Key Application for Traders:</h4>
          <ul>
            <li><strong>Invert Instinct:</strong> Let winners run, cut losers aggressively at your pre-defined risk point.</li>
            <li><strong>Systematize:</strong> Use hard stop-loss orders so your emotional amygdala cannot intervene.</li>
          </ul>
        </div>
      `
    }
  };

  let activeModelKey = 'naval';

  const updateMentalModelView = () => {
    const data = mentalModelsData[activeModelKey];
    if (!data) return;

    if (modelQuoteText) modelQuoteText.textContent = data.quote;
    if (modelAuthorText) modelAuthorText.textContent = `— ${data.author}`;

    // Update Progress Ring
    const totalModels = Object.keys(mentalModelsData).length;
    const completedModels = Object.values(mentalModelsData).filter(m => m.read).length;
    const pct = (completedModels / totalModels);
    const offset = 100 - (pct * 100);

    if (modelProgressRing) {
      modelProgressRing.style.strokeDashoffset = offset;
    }
    if (modelProgressLabel) {
      modelProgressLabel.textContent = `${completedModels}/${totalModels} Models`;
    }
  };

  modelTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      modelTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      activeModelKey = tab.getAttribute('data-model');
      updateMentalModelView();
    });
  });

  if (btnReadModel) {
    btnReadModel.addEventListener('click', () => {
      const data = mentalModelsData[activeModelKey];
      if (!data || !modalModel) return;

      modalModelBody.innerHTML = data.deepDive;
      modalModel.classList.add('open');

      // Mark model as read and award XP
      if (!data.read) {
        data.read = true;
        updateMentalModelView();

        // Trigger confetti & toast
        if (typeof window.createConfettiParticle === 'function') {
          window.createConfettiParticle();
        }
      }
    });
  }

  if (modalModelClose) {
    modalModelClose.addEventListener('click', () => {
      modalModel.classList.remove('open');
    });
  }

  updateMentalModelView();


  // ================================================================
  // 4. SKILL-GATED PROGRESSION (SKILL TREE & UNLOCK LOGIC)
  // ================================================================
  const btnCompleteRisk = document.getElementById('btn-complete-risk');
  const nodeRiskStatus = document.getElementById('node-risk-status');
  const connectorFo = document.getElementById('connector-fo');
  const nodeFo = document.getElementById('node-fo-sandbox');
  const lockBadgeFo = document.getElementById('lock-badge-fo');
  const foActionSlot = document.getElementById('fo-action-slot');

  if (btnCompleteRisk) {
    btnCompleteRisk.addEventListener('click', () => {
      btnCompleteRisk.disabled = true;
      btnCompleteRisk.textContent = '✓ Completed (+150 XP)';
      btnCompleteRisk.style.background = 'rgba(16, 185, 129, 0.2)';
      btnCompleteRisk.style.color = '#10b981';
      btnCompleteRisk.style.border = '1px solid #10b981';

      if (nodeRiskStatus) {
        nodeRiskStatus.innerHTML = '✓';
        nodeRiskStatus.parentElement.classList.remove('node-active');
        nodeRiskStatus.parentElement.classList.add('node-completed');
      }

      // Illuminate connector line
      if (connectorFo) {
        connectorFo.classList.remove('connector-locked');
        connectorFo.style.background = 'linear-gradient(180deg, #10b981, #8b5cf6)';
        connectorFo.style.boxShadow = '0 0 10px #8b5cf6';
      }

      // Animate padlock unlock
      if (lockBadgeFo) {
        lockBadgeFo.style.animation = 'lockShake 0.6s ease';
        setTimeout(() => {
          lockBadgeFo.innerHTML = '🔓 Unlocked';
          lockBadgeFo.style.color = '#10b981';
          lockBadgeFo.style.borderColor = '#10b981';
          lockBadgeFo.style.background = 'rgba(16, 185, 129, 0.15)';
        }, 600);
      }

      // Unlock F&O Node with burst effect
      setTimeout(() => {
        if (nodeFo) {
          nodeFo.classList.remove('node-locked-card');
          nodeFo.classList.add('node-just-unlocked');
        }

        if (foActionSlot) {
          foActionSlot.innerHTML = `
            <a href="paper-trading.html" class="btn-fo-launch">
              🚀 Launch F&O Terminal
            </a>
          `;
        }

        // Trigger celebratory confetti
        if (typeof window.triggerCelebration === 'function') {
          window.triggerCelebration();
        } else {
          // Fallback confetti burst
          for (let i = 0; i < 30; i++) {
            const conf = document.createElement('div');
            conf.className = 'confetti-piece';
            conf.style.left = `${50 + (Math.random() - 0.5) * 40}%`;
            conf.style.top = `60%`;
            conf.style.backgroundColor = ['#10b981', '#8b5cf6', '#ec4899', '#f59e0b'][Math.floor(Math.random() * 4)];
            conf.style.position = 'fixed';
            conf.style.width = '8px';
            conf.style.height = '8px';
            conf.style.zIndex = '99999';
            conf.style.borderRadius = '50%';
            conf.style.pointerEvents = 'none';
            document.body.appendChild(conf);

            const dx = (Math.random() - 0.5) * 200;
            const dy = -Math.random() * 150 - 50;
            conf.animate([
              { transform: 'translate(0, 0) scale(1)', opacity: 1 },
              { transform: `translate(${dx}px, ${dy + 300}px) scale(0)`, opacity: 0 }
            ], { duration: 1500, easing: 'ease-out' }).onfinish = () => conf.remove();
          }
        }
      }, 700);
    });
  }

});
