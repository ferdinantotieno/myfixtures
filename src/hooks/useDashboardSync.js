// src/hooks/useDashboardSync.js
// Lets each Dashboard (Admin/Customer/Delivery) receive tab-switch commands
// from the Sidebar (which lives in <SidebarLayout />) without prop plumbing.
import { useState, useEffect, useCallback } from 'react';
import { useLocation } from 'react-router-dom';
import { NAVIGATE_EVENT } from '../config/sidebarNav';

/**
 * @param {string} defaultTab  The tab shown when no ?tab= query is present.
 * @returns {{ activeTab: string, onTabChange: (t: string) => void, setActiveTab }}
 *
 * The returned `onTabChange` both updates internal state AND mirrors the
 * selection to the URL (?tab=...) so the choice survives a refresh, and
 * dispatches a `dashboard:navigate` event so the Sidebar highlight follows.
 *
 * The returned `setActiveTab` is a wrapped version for internal Dashboard
 * calls (e.g. editProduct → setActiveTab('products')) that also emits the
 * event so the sidebar highlight stays in sync.
 */
export const useDashboardSync = (defaultTab) => {
  const location = useLocation();
  const [activeTab, setActiveTabState] = useState(() => {
    const tab = new URLSearchParams(location.search).get('tab');
    return tab || defaultTab;
  });

  // Listen for the `dashboard:navigate` event dispatched by the Sidebar /
  // SidebarLayout (same-role tab changes) or by this hook's own setters.
  useEffect(() => {
    const handler = (e) => {
      const next = e.detail?.tab || e.detail?.id;
      if (next) setActiveTabState(next);
    };
    window.addEventListener(NAVIGATE_EVENT, handler);
    return () => window.removeEventListener(NAVIGATE_EVENT, handler);
  }, []);

  const emitAndSetUrl = useCallback(
    (tab) => {
      const search = new URLSearchParams(location.search);
      search.set('tab', tab);
      window.history.replaceState(null, '', `${location.pathname}?${search.toString()}`);
      window.dispatchEvent(new CustomEvent(NAVIGATE_EVENT, { detail: { tab } }));
    },
    [location.pathname, location.search]
  );

  // Called by the Sidebar (via onNavigate prop) or directly by the Dashboard.
  const onTabChange = useCallback(
    (nextTab) => {
      const tab = typeof nextTab === 'string' ? nextTab : nextTab?.tab || nextTab?.id;
      if (!tab) return;
      setActiveTabState(tab);
      emitAndSetUrl(tab);
    },
    [emitAndSetUrl]
  );

  // Wrapped setActiveTab so internal Dashboard calls stay in sync with the URL/sidebar.
  const setActiveTab = useCallback(
    (tab) => {
      const t = typeof tab === 'string' ? tab : tab?.tab || tab?.id;
      if (!t) return;
      setActiveTabState(t);
      emitAndSetUrl(t);
    },
    [emitAndSetUrl]
  );

  return { activeTab, onTabChange, setActiveTab };
};

export default useDashboardSync;

