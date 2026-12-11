// Deliberately excludes contact details, messages, budget, IDs and query strings.
export function trackContactEvent(event: 'lead_request_accepted' | 'contact_channel_click', channel: string) {
  if (typeof window === 'undefined') return;
  const allowed = ['whatsapp_quick_chat', 'strategy_call', 'diagnostic', 'whatsapp', 'phone', 'email'];
  if (!allowed.includes(channel)) return;

  const analyticsWindow = window as Window & { gtag?: (...args: unknown[]) => void };
  const pagePath = window.location.pathname;

  analyticsWindow.gtag?.('event', event, { contact_channel: channel, page_path: pagePath });

  if (event === 'lead_request_accepted') {
    analyticsWindow.gtag?.('event', 'generate_lead', { lead_source: channel, page_path: pagePath });
  } else if (event === 'contact_channel_click' && channel === 'whatsapp') {
    analyticsWindow.gtag?.('event', 'whatsapp_click', { page_path: pagePath });
  } else if (event === 'contact_channel_click' && channel === 'phone') {
    analyticsWindow.gtag?.('event', 'phone_click', { page_path: pagePath });
  }
}
