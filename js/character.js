// ============================================
// KEN BEAUTY - CAMPAIGN GUIDE (No Avatar)
// ============================================
// Text-to-speech guide system without visual avatar

class CampaignGuide {
  constructor() {
    this.widget = null;
    this.isOpen = false;
    this.isMinimized = false;
    this.synth = null;
    this.currentUtterance = null;
    this.isPlaying = false;
    this.subtitleArea = null;
    this.scripts = {};
    
    this.init();
  }

  init() {
    // Check for Web Speech API support
    if ('speechSynthesis' in window) {
      this.synth = window.speechSynthesis;
      this.createToggleButton();
      this.loadScripts();
    } else {
      console.warn('Web Speech API not supported in this browser');
    }
  }

  createToggleButton() {
    // Create floating toggle button
    if (!document.querySelector('.guide-toggle-btn')) {
      const toggleBtn = document.createElement('button');
      toggleBtn.className = 'guide-toggle-btn';
      toggleBtn.setAttribute('aria-label', 'Open Campaign Guide');
      toggleBtn.innerHTML = '💬';
      toggleBtn.type = 'button'; // Prevent form submission
      document.body.appendChild(toggleBtn);
      
      // Attach click handler immediately
      const self = this;
      toggleBtn.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        self.toggleWidget();
      });
      
      console.log('Campaign Guide button created and ready');
    }
  }

  createWidget() {
    // Create main widget container (no avatar)
    this.widget = document.createElement('div');
    this.widget.className = 'guide-widget';
    this.widget.setAttribute('aria-label', 'Campaign Guide');
    this.widget.innerHTML = `
      <div class="guide-widget-header">
        <h3>Campaign Guide</h3>
        <div class="guide-widget-controls">
          <button class="guide-btn-minimize" aria-label="Minimize">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
          </button>
          <button class="guide-btn-close" aria-label="Close">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>
      </div>
      
      <div class="guide-container">
        <div class="guide-content">
          <p class="guide-intro">Select a topic to learn more about the campaign:</p>
        </div>
        
        <div class="guide-subtitle" id="guideSubtitle" aria-live="polite">
          <!-- Subtitles will appear here -->
        </div>
      </div>
      
      <div class="guide-controls">
        <button class="guide-btn-play" aria-label="Play">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polygon points="5 3 19 12 5 21 5 3"></polygon>
          </svg>
        </button>
        <button class="guide-btn-pause" aria-label="Pause" style="display: none;">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="6" y="4" width="4" height="16"></rect>
            <rect x="14" y="4" width="4" height="16"></rect>
          </svg>
        </button>
        <button class="guide-btn-stop" aria-label="Stop">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="6" y="6" width="12" height="12"></rect>
          </svg>
        </button>
      </div>
      
      <div class="guide-topics">
        <button class="topic-btn" data-topic="welcome">Welcome</button>
        <button class="topic-btn" data-topic="overview">Campaign Overview</button>
        <button class="topic-btn" data-topic="how-it-works">How It Works</button>
        <button class="topic-btn" data-topic="rewards">Rewards</button>
        <button class="topic-btn" data-topic="timeline">Timeline</button>
        <button class="topic-btn" data-topic="participate">How to Participate</button>
      </div>
    `;
    
    document.body.appendChild(this.widget);
    
    // Cache references
    this.subtitleArea = this.widget.querySelector('#guideSubtitle');
    this.controls = this.widget.querySelector('.guide-controls');
  }

  loadScripts() {
    // Campaign explanation scripts
    this.scripts = {
      welcome: {
        text: "Hello! Welcome to Ken Beauty's Model of the Month Campaign for 2026. I'm your personal guide here to help you understand this amazing opportunity. Whether you're a client looking to transform your look, or you're the salon owner wanting to showcase this campaign, I'll walk you through everything you need to know. Ready to discover how real clients become celebrated ambassadors? Let's begin!",
        duration: 12000
      },
      overview: {
        text: "The Model of the Month Campaign is Ken Beauty's premium brand experience that transforms everyday clients into celebrated ambassadors. Here's what makes it special: Each month, we select one winner based on their incredible transformation and community engagement. This isn't just a contest - it's a celebration of real clients, professional transformations, and the beauty in every individual. We showcase authentic stories, professional photography, and create content that inspires others. It's designed to elevate your brand while giving clients an unforgettable experience.",
        duration: 20000
      },
      'how-it-works': {
        text: "Let me break down exactly how this works. The process is designed to be flexible and client-friendly. During the first three weeks of each month, clients can join the challenge by booking their transformation session at Ken Beauty. Our professional team handles everything - from the initial consultation, to the transformation service, to creating a stunning video. Once your video is ready after the three-week period, voting begins. The beauty of this system is flexibility - voting starts whenever your video is ready, not on a rigid schedule. This prioritizes client acquisition and ensures everyone gets the attention they deserve. Our team manages shooting, editing, and all the technical aspects, so clients just need to show up and enjoy their transformation.",
        duration: 28000
      },
      rewards: {
        text: "The rewards are absolutely incredible! Each monthly winner receives exclusive prizes that make this truly special. Winners get professional photo shoots with our team, featured posts on Ken Beauty's social media channels reaching thousands of followers, premium beauty products, and the prestigious title of Model of the Month. But here's the best part - even participants who don't win receive special discounts, recognition in our community, and the opportunity to be part of something amazing. It's a win-win for everyone involved, creating excitement, engagement, and beautiful content for your salon.",
        duration: 22000
      },
      participate: {
        text: "Participating is incredibly easy and flexible! Here's the simple process: First, clients visit Ken Beauty salon and book their transformation session. This can be done anytime during the first three weeks of the month. Our team then creates a professional video showcasing their transformation - we handle all the shooting, editing, and production. Once the video is ready after three weeks, voting begins. There are no strict deadlines or pressure - the system is designed to prioritize client experience. Clients simply enjoy their transformation, and we take care of the rest. It's a seamless, professional experience that creates excitement and engagement for your salon.",
        duration: 22000
      },
      timeline: {
        text: "Here's the monthly timeline: During weeks one through three, clients can join the challenge by booking their transformation session. Our team handles all the professional shooting and video creation. After three weeks, once videos are ready, voting begins. The voting period is flexible - it starts when videos are ready, not on a fixed date. This ensures every client gets proper attention. At the end of the month, we announce the winner, deliver rewards, update the website with the new Model of the Month, and archive the previous month's content. Then we start fresh for the next month! It's a smooth, organized cycle that keeps the campaign exciting and engaging.",
        duration: 25000
      }
    };
  }

  setupEventListeners() {
    // Toggle widget - attach to button
    const toggleBtn = document.querySelector('.guide-toggle-btn');
    if (toggleBtn) {
      // Remove existing listeners by cloning
      const newToggleBtn = toggleBtn.cloneNode(true);
      toggleBtn.parentNode.replaceChild(newToggleBtn, toggleBtn);
      newToggleBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        this.toggleWidget();
      });
      console.log('Campaign Guide button listener attached');
    } else {
      console.error('Campaign Guide toggle button not found');
    }

    // Widget controls
    this.widget.querySelector('.guide-btn-minimize').addEventListener('click', () => this.minimize());
    this.widget.querySelector('.guide-btn-close').addEventListener('click', () => this.close());
    this.widget.querySelector('.guide-btn-play').addEventListener('click', () => this.play());
    this.widget.querySelector('.guide-btn-pause').addEventListener('click', () => this.pause());
    this.widget.querySelector('.guide-btn-stop').addEventListener('click', () => this.stop());

    // Topic buttons
    this.widget.querySelectorAll('.topic-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const topic = e.target.getAttribute('data-topic');
        this.speak(topic);
      });
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.isOpen && !this.isMinimized) {
        this.close();
        const toggleBtn = document.querySelector('.guide-toggle-btn');
        if (toggleBtn) {
          toggleBtn.focus();
        }
      }
    });
  }

  toggleWidget() {
    if (!this.widget) {
      this.createWidget();
      this.setupEventListeners();
    }
    
    if (this.isOpen) {
      this.close();
    } else {
      this.open();
    }
  }

  open() {
    if (!this.widget) {
      this.createWidget();
      this.setupEventListeners();
    }
    
    this.widget.classList.add('active');
    this.isOpen = true;
    this.isMinimized = false;
    
    // Show welcome on first open
    const hasSeenWelcome = sessionStorage.getItem('guideWelcomeSeen');
    if (!hasSeenWelcome) {
      setTimeout(() => {
        this.speak('welcome');
        sessionStorage.setItem('guideWelcomeSeen', 'true');
      }, 500);
    }
  }

  close() {
    if (this.widget) {
      this.widget.classList.remove('active');
      this.isOpen = false;
      this.stop();
    }
  }

  minimize() {
    if (this.widget) {
      this.widget.classList.toggle('minimized');
      this.isMinimized = !this.isMinimized;
    }
  }

  speak(topic) {
    if (!this.scripts[topic]) {
      console.warn(`Script not found for topic: ${topic}`);
      return;
    }

    // Stop any current speech
    this.stop();

    const script = this.scripts[topic];
    
    // Update subtitle
    if (this.subtitleArea) {
      this.subtitleArea.textContent = script.text;
      this.subtitleArea.style.display = 'block';
    }

    // Create utterance
    this.currentUtterance = new SpeechSynthesisUtterance(script.text);
    
    // Configure voice
    const voices = this.synth.getVoices();
    const femaleVoice = voices.find(voice => 
      voice.name.toLowerCase().includes('female') ||
      voice.name.toLowerCase().includes('zira') ||
      voice.name.toLowerCase().includes('samantha') ||
      (voice.lang.startsWith('en') && voice.name.toLowerCase().includes('us'))
    ) || voices.find(voice => voice.lang.startsWith('en')) || voices[0];
    
    if (femaleVoice) {
      this.currentUtterance.voice = femaleVoice;
    }
    
    this.currentUtterance.rate = 0.95;
    this.currentUtterance.pitch = 1.1;
    this.currentUtterance.volume = 1.0;

    // Event handlers
    this.currentUtterance.onstart = () => {
      this.isPlaying = true;
      this.widget.querySelector('.guide-btn-play').style.display = 'none';
      this.widget.querySelector('.guide-btn-pause').style.display = 'inline-flex';
    };

    this.currentUtterance.onend = () => {
      this.isPlaying = false;
      this.widget.querySelector('.guide-btn-play').style.display = 'inline-flex';
      this.widget.querySelector('.guide-btn-pause').style.display = 'none';
    };

    this.currentUtterance.onerror = (e) => {
      console.error('Speech synthesis error:', e);
      this.isPlaying = false;
      this.widget.querySelector('.guide-btn-play').style.display = 'inline-flex';
      this.widget.querySelector('.guide-btn-pause').style.display = 'none';
    };

    // Speak
    this.synth.speak(this.currentUtterance);
  }

  play() {
    if (this.currentUtterance && !this.isPlaying) {
      this.synth.resume();
      this.isPlaying = true;
      this.widget.querySelector('.guide-btn-play').style.display = 'none';
      this.widget.querySelector('.guide-btn-pause').style.display = 'inline-flex';
    }
  }

  pause() {
    if (this.isPlaying) {
      this.synth.pause();
      this.isPlaying = false;
      this.widget.querySelector('.guide-btn-play').style.display = 'inline-flex';
      this.widget.querySelector('.guide-btn-pause').style.display = 'none';
    }
  }

  stop() {
    if (this.synth) {
      this.synth.cancel();
    }
    this.isPlaying = false;
    this.currentUtterance = null;
    
    if (this.widget) {
      this.widget.querySelector('.guide-btn-play').style.display = 'inline-flex';
      this.widget.querySelector('.guide-btn-pause').style.display = 'none';
      
      if (this.subtitleArea) {
        this.subtitleArea.textContent = '';
        this.subtitleArea.style.display = 'none';
      }
    }
  }
}

// Initialize when DOM is ready
function initCampaignGuide() {
  // Wait for voices to load
  if ('speechSynthesis' in window) {
    let voicesLoaded = false;
    const loadVoices = () => {
      if (speechSynthesis.getVoices().length > 0) {
        voicesLoaded = true;
        if (!window.campaignGuide) {
          window.campaignGuide = new CampaignGuide();
        }
      }
    };
    
    speechSynthesis.onvoiceschanged = loadVoices;
    loadVoices(); // Try immediately
    
    // Fallback timeout
    setTimeout(() => {
      if (!voicesLoaded && !window.campaignGuide) {
        window.campaignGuide = new CampaignGuide();
      }
    }, 1000);
  } else {
    console.warn('Web Speech API not supported');
  }
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initCampaignGuide);
} else {
  // DOM already loaded
  initCampaignGuide();
}

