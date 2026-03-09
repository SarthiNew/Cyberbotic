/**
 * config/siteData.js – Centralised content data
 * Edit this file to update all page content at once.
 */

const siteData = {
  brand: {
    name:       'Cyberbotic',
    company:    'Cyberbotic Private Limited',
    tagline:    "India's First AI-Powered Crypto Wallet",
    year:       2026,
    email:      'hello@cyberbotic.in',
    twitter:    'https://twitter.com/cyberbotic',
    telegram:   'https://t.me/CyberboticWallet',
    discord:    'https://discord.gg/cyberbotic',
    github:     'https://github.com/cyberbotic',
    linkedin:   'https://linkedin.com/company/cyberbotic',
    youtube:    'https://youtube.com/@cyberbotic',
  },

  stats: [
    { value: '99.99%', label: 'Hack Resistance' },
    { value: '8+',     label: 'Blockchains'     },
    { value: 'AI',     label: 'Real-time Guard' },
    { value: '24/7',   label: 'Monitoring'      },
  ],

  features: [
    { icon: '🤖', title: 'AI Security Engine',       desc: 'Real-time AI monitoring continuously protects against suspicious activity, wallet attacks, and emerging crypto threats.'             },
    { icon: '🛡️', title: '99.99% Hack Protection',   desc: 'Advanced encryption combined with AI behavioral analysis ensures maximum protection against unauthorized access.'                    },
    { icon: '🔗', title: 'Multi-Chain Support',      desc: 'Supports Bitcoin, Ethereum, BNB Chain, Polygon, Solana, Avalanche, Arbitrum, Optimism and more — all in one place.'                 },
    { icon: '⚡', title: 'Smart Transaction Alerts', desc: 'AI automatically detects risky transactions before confirmation, warning you of phishing, rug pulls, and suspicious contracts.'      },
    { icon: '🔑', title: 'Private Key Ownership',    desc: 'You have complete, sovereign control of your private keys. Your wallet, your rules — non-custodial by design.'                       },
    { icon: '🖼️', title: 'NFT & Web3 Integration',  desc: 'Access NFTs, DeFi applications, and Web3 services directly from the wallet with a seamless, intuitive interface.'                    },
    { icon: '🚀', title: 'Lightning Fast Transfers', desc: 'Optimized blockchain connections and intelligent gas management ensure faster, cheaper transfers every time.'                          },
    { icon: '🌐', title: 'DeFi & Staking',           desc: 'Stake, lend, earn yield and access hundreds of DeFi protocols directly within the Cyberbotic wallet ecosystem.'                      },
  ],

  securityFeatures: [
    { icon: '🧠', title: 'AI Threat Detection',        desc: 'Machine learning models analyze every transaction in real-time'              },
    { icon: '🔐', title: 'End-to-End Encryption',      desc: 'AES-256 encryption protects all wallet data and communications'             },
    { icon: '👆', title: 'Biometric Authentication',   desc: 'Fingerprint and Face ID support for frictionless secure access'            },
    { icon: '🏗️', title: 'Multi-layer Protection',    desc: 'Defense-in-depth architecture with multiple security layers'                },
    { icon: '🗝️', title: 'Private Key Self Custody',  desc: "Keys never leave your device — true decentralized ownership"               },
    { icon: '☁️', title: 'Secure Backup & Recovery',  desc: 'Encrypted seed phrase backup with multi-factor recovery'                    },
  ],

  chains: [
    { icon: '₿',  name: 'Bitcoin',    symbol: 'BTC',   tag: 'Layer 1' },
    { icon: 'Ξ',  name: 'Ethereum',   symbol: 'ETH',   tag: 'EVM'     },
    { icon: '🟡', name: 'BNB Chain',  symbol: 'BNB',   tag: 'EVM'     },
    { icon: '🟣', name: 'Polygon',    symbol: 'MATIC', tag: 'L2'      },
    { icon: '◎',  name: 'Solana',     symbol: 'SOL',   tag: 'Layer 1' },
    { icon: '🔺', name: 'Avalanche',  symbol: 'AVAX',  tag: 'Layer 1' },
    { icon: '🔵', name: 'Arbitrum',   symbol: 'ARB',   tag: 'L2'      },
    { icon: '🔴', name: 'Optimism',   symbol: 'OP',    tag: 'L2'      },
  ],

  steps: [
    { icon: '⬇️', title: 'Download Wallet',          desc: 'Get Cyberbotic from the App Store or Google Play. Available on iOS and Android.'           },
    { icon: '🆕', title: 'Create or Import Wallet',  desc: 'Create a new wallet with a secure seed phrase, or import your existing wallet in seconds.' },
    { icon: '🤖', title: 'Secure with AI',            desc: 'Activate AI Protection — your wallet is now monitored 24/7 against threats and attacks.'  },
    { icon: '🚀', title: 'Trade, Stake & Web3',       desc: 'Buy, sell, swap, stake, earn yield, explore NFTs, and access the entire DeFi ecosystem.'  },
  ],

  whyPoints: [
    { icon: '🤖', title: 'AI-Powered Security',        desc: 'Industry-first AI engine that learns and adapts to protect your assets in real-time, 24/7.', badge: '★ Exclusive' },
    { icon: '🇮🇳', title: "India's First AI Wallet",   desc: "Built by Indian engineers with deep understanding of the local crypto market.", badge: '🏆 Pioneer' },
    { icon: '🛡️', title: '99.99% Hack Resistance',    desc: 'Multi-layered security architecture that has successfully resisted every known attack vector.', badge: '✓ Verified' },
    { icon: '🔗', title: 'Multi-Chain Ecosystem',      desc: '8+ major blockchains supported. Trade, stake, and explore DeFi without switching apps.', badge: '' },
    { icon: '⚡', title: 'Ultra-Fast Transactions',    desc: 'Intelligent routing selects the fastest, cheapest path for every transaction automatically.', badge: '' },
    { icon: '🗝️', title: 'User-Controlled Keys',      desc: 'True self-custody — your keys never leave your device. No third party ever touches your funds.', badge: '' },
    { icon: '🌐', title: 'Web3 & DeFi Ready',          desc: 'Built-in dApp browser, DeFi aggregator, and NFT marketplace for the full Web3 experience.', badge: '' },
    { icon: '📱', title: 'Intuitive UI/UX',            desc: 'Designed for both crypto beginners and advanced traders — powerful yet beautifully simple.', badge: '' },
  ],

  socials: [
    { icon: '✈️', platform: 'Telegram', handle: '@CyberboticWallet', href: 'https://t.me/CyberboticWallet',      cls: 'tg' },
    { icon: '🐦', platform: 'Twitter',  handle: '@Cyberbotic',       href: 'https://twitter.com/cyberbotic',      cls: 'tw' },
    { icon: '💬', platform: 'Discord',  handle: 'discord.gg/cyberbotic', href: 'https://discord.gg/cyberbotic',  cls: 'dc' },
    { icon: '⚙️', platform: 'GitHub',   handle: 'github.com/cyberbotic',  href: 'https://github.com/cyberbotic', cls: 'gh' },
  ],

  ticker: [
    { symbol: 'BTC',   icon: '🟡', basePrice: 67412, change: '+3.2%', up: true  },
    { symbol: 'ETH',   icon: '🔵', basePrice: 3542,  change: '+1.8%', up: true  },
    { symbol: 'BNB',   icon: '🟢', basePrice: 421,   change: '+2.1%', up: true  },
    { symbol: 'SOL',   icon: '🟣', basePrice: 168,   change: '+4.5%', up: true  },
    { symbol: 'MATIC', icon: '🔴', basePrice: 0.89,  change: '-0.5%', up: false },
    { symbol: 'AVAX',  icon: '🔵', basePrice: 38.2,  change: '+2.9%', up: true  },
    { symbol: 'ARB',   icon: '🟠', basePrice: 1.12,  change: '+1.3%', up: true  },
    { symbol: 'OP',    icon: '🔴', basePrice: 2.43,  change: '+0.7%', up: true  },
  ],

  navLinks: [
    { label: 'About',       href: '/about'       },
    { label: 'Features',    href: '/#features'   },
    { label: 'Security',    href: '/security'    },
    { label: 'Blockchains', href: '/#blockchains'},
    { label: 'Developers',  href: '/developers'  },
    { label: 'Community',   href: '/#community'  },
  ],

  footerLinks: {
    Company: [
      { label: 'About',      href: '/about'      },
      { label: 'Team',       href: '#'           },
      { label: 'Blog',       href: '#'           },
      { label: 'Careers',    href: '#'           },
      { label: 'Press Kit',  href: '#'           },
    ],
    Product: [
      { label: 'Security',    href: '/security'    },
      { label: 'Features',    href: '/#features'   },
      { label: 'Developers',  href: '/developers'  },
      { label: 'Whitepaper',  href: '/whitepaper'  },
      { label: 'Roadmap',     href: '#'            },
    ],
    Legal: [
      { label: 'Privacy Policy',    href: '/privacy-policy' },
      { label: 'Terms of Service',  href: '/terms'          },
      { label: 'Cookie Policy',     href: '#'               },
      { label: 'Disclaimers',       href: '#'               },
      { label: 'Compliance',        href: '#'               },
    ],
  },
};

module.exports = { siteData };
