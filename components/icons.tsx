import React from 'react';

export const LogoIcon = ({ className = 'w-16 h-16' }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const MetaMaskIcon = ({ className = 'w-8 h-8' }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2.69l5.44 3.14v6.34L12 15.31l-5.44-3.14V5.83L12 2.69zM5.12 6.38l6.88-3.97 6.88 3.97v7.24l-6.88 3.97-6.88-3.97V6.38z" fill="#E2761B"/>
    <path d="M12 15.31l-3.44-1.98v-3.97L12 11.34l3.44-1.98v3.97L12 15.31z" fill="#E2761B"/>
    <path d="M12 22l-5.44-3.14v-6.34L12 15.31l5.44-3.14v6.34L12 22z" fill="#D85C27"/>
    <path d="M12 15.31l-1.72-1v-1.98l1.72-1 1.72 1v1.98l-1.72 1z" fill="#233447"/>
    <path d="M8.56 9.35l3.44-1.98 1.72-1-1.72-1L8.56 7.37v1.98z" fill="#F6851B"/>
    <path d="M15.44 9.35l-3.44-1.98-1.72-1 1.72-1 3.44 1.98v1.98z" fill="#F6851B"/>
  </svg>
);

export const WalletConnectIcon = ({ className = 'w-8 h-8' }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M5.161 7.161a8.495 8.495 0 0113.678 0M12 13.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" fill="#3B99FC"/>
    <path d="M18.839 7.161A8.495 8.495 0 005.16 7.16a.75.75 0 001.12.99A6.995 6.995 0 0117.72 8.15a.75.75 0 001.12-.99z" fill="#3B99FC"/>
    <path d="M8.284 4.515a12.5 12.5 0 017.432 0M15.716 4.515a12.5 12.5 0 00-7.432 0 .75.75 0 00.99 1.12 11 11 0 015.452 0 .75.75 0 00.99-1.12z" fill="#3B99FC"/>
  </svg>
);

export const ArrowLeftIcon = ({ className = 'w-6 h-6' }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 12H5" />
    <path d="M12 19l-7-7 7-7" />
  </svg>
);

export const SettingsIcon = ({ className = 'w-6 h-6' }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 0 2.82l-.15.08a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.38a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1 0-2.82l.15-.08a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

export const ChevronRightIcon = ({ className = 'w-6 h-6' }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m9 18 6-6-6-6" />
  </svg>
);

export const TrendingUpIcon = ({ className = 'w-5 h-5' }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 7 13.5 15.5 8.5 10.5 2 17" />
    <path d="M16 7h6v6" />
  </svg>
);

export const TrendingDownIcon = ({ className = 'w-5 h-5' }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 17 13.5 8.5 8.5 13.5 2 7" />
    <path d="M16 17h6v-6" />
  </svg>
);

export const WalletIcon = ({ className = 'w-6 h-6' }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 12V7H5a2 2 0 0 1 0-4h14v4" />
        <path d="M3 5v14a2 2 0 0 0 2 2h16v-5" />
        <path d="M18 12a2 2 0 0 0 0 4h4v-4h-4z" />
    </svg>
);

export const SparklesIcon = ({ className = 'w-6 h-6' }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2.25a.75.75 0 01.75.75v3a.75.75 0 01-1.5 0v-3a.75.75 0 01.75-.75zM17.697 4.563a.75.75 0 10-1.06 1.06l2.122 2.121a.75.75 0 001.06-1.06l-2.121-2.121zM21 11.25a.75.75 0 01.75.75v1.5a.75.75 0 01-1.5 0v-1.5a.75.75 0 01.75-.75zM17.697 18.377a.75.75 0 101.06-1.06l-2.121-2.122a.75.75 0 00-1.06 1.06l2.121 2.121zM12 17.25a.75.75 0 01.75.75v3a.75.75 0 01-1.5 0v-3a.75.75 0 01.75-.75zM5.242 18.377a.75.75 0 10-1.06-1.06l-2.121 2.122a.75.75 0 001.06 1.06l2.121-2.121zM3 12a.75.75 0 01-.75-.75v-1.5a.75.75 0 011.5 0v1.5A.75.75 0 013 12zM5.242 5.623a.75.75 0 101.06 1.06l2.121-2.121a.75.75 0 00-1.06-1.06L5.242 5.623z" />
  </svg>
);