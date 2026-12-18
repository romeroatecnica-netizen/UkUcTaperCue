import React, {useEffect, useState} from 'react';
import {PRIVACY_POLICY_URL} from '../config/seo';
import {TranslationPack} from '../utils/i18n';

const CONSENT_STORAGE_KEY = 'bastelar_privacy_consent_v1';

interface ConditionalPrivacyBannerProps {
  copy: TranslationPack;
  hasActiveAnalytics?: boolean;
  hasNonTechnicalStorage?: boolean;
}

declare global {
  interface Window {
    googlefc?: unknown;
    __tcfapi?: unknown;
  }
}

/**
 * Conditional privacy banner:
 * - Never renders when no analytics or non-technical cookies/storage are active.
 * - Waits 1300ms to check for external CMP globals (window.googlefc / window.__tcfapi)
 *   and yields control if present to prevent duplicate banners.
 * - Only renders if non-technical technologies are enabled and no prior consent is stored.
 */
export const ConditionalPrivacyBanner: React.FC<ConditionalPrivacyBannerProps> = ({
  copy,
  hasActiveAnalytics = false,
  hasNonTechnicalStorage = false,
}) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (!hasActiveAnalytics && !hasNonTechnicalStorage) {
      setVisible(false);
      return;
    }

    try {
      const existing = window.localStorage.getItem(CONSENT_STORAGE_KEY);
      if (existing === 'accepted' || existing === 'technical_only') {
        setVisible(false);
        return;
      }
    } catch {
      // Ignore storage access restrictions
    }

    const timer = window.setTimeout(() => {
      const hasExternalCmp =
        typeof window.googlefc !== 'undefined' ||
        typeof window.__tcfapi !== 'undefined';
      if (hasExternalCmp) {
        setVisible(false);
        return;
      }
      setVisible(true);
    }, 1300);

    return () => window.clearTimeout(timer);
  }, [hasActiveAnalytics, hasNonTechnicalStorage]);

  if (!visible) return null;

  const handleChoice = (choice: 'accepted' | 'technical_only') => {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, choice);
    } catch {
      // Ignore storage failures
    }
    setVisible(false);
  };

  return (
    <aside
      aria-label={copy.privacyTitle}
      className="no-print fixed bottom-4 inset-x-4 sm:inset-x-auto sm:right-6 sm:max-w-md z-40 bg-white border border-slate-300 rounded-xl p-4 shadow-lg text-xs text-slate-700 space-y-3"
    >
      <p className="leading-relaxed">
        {copy.bannerText}{' '}
        <a
          href={PRIVACY_POLICY_URL}
          className="text-[#1E40AF] font-semibold hover:underline"
        >
          {copy.privacyPolicyLinkLabel}
        </a>
        .
      </p>
      <div className="flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => handleChoice('technical_only')}
          className="px-3 py-1.5 font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
        >
          {copy.bannerDecline}
        </button>
        <button
          type="button"
          onClick={() => handleChoice('accepted')}
          className="px-3 py-1.5 font-semibold text-white bg-[#1E40AF] hover:bg-blue-900 rounded-lg transition-colors"
        >
          {copy.bannerAccept}
        </button>
      </div>
    </aside>
  );
};
