'use client';

import { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'next/navigation';
import { trackContactEvent } from '@/lib/contact-analytics';
import { getServiceOffer } from '@/lib/service-offers';
import { submitLead, type LeadSubmissionPayload } from '@/lib/leads-api';
import WhatsAppTab, { WA_PROMPT_CHIPS, type PromptChip } from './components/WhatsAppTab';
import StrategyCallTab from './components/StrategyCallTab';
import DiagnosticTab from './components/DiagnosticTab';

type ContactTabKey = 'whatsapp' | 'calendar' | 'diagnostic';

export default function ContactClient() {
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState<ContactTabKey>('whatsapp');

  // Shared contact identity across forms
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');

  // Topic and messaging state
  const [discussionTopic, setDiscussionTopic] = useState('Website or digital marketing project');
  const [calendarTopic, setCalendarTopic] = useState('General Digital Strategy');
  const [customMessage, setCustomMessage] = useState(
    'Hi Malack, I would like to discuss a website or digital marketing project for my business.'
  );

  // Submission & feedback state
  const [lastRequestId, setLastRequestId] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionError, setSubmissionError] = useState('');
  const [whatsappUrl, setWhatsappUrl] = useState('');

  const feedbackRef = useRef<HTMLDivElement>(null);
  const isSubmittingRef = useRef(false);
  const trackedRequestsRef = useRef(new Set<string>());
  const cachedPayloadKeyRef = useRef({ payload: '', key: '' });

  // Pre-hydrate state from URL query parameters
  useEffect(() => {
    const tier = searchParams.get('tier');
    const topicParam = searchParams.get('topic');
    const messageParam = searchParams.get('message');
    const selectedServiceOffer = getServiceOffer(searchParams.get('service'));

    if (tier === 'tier-01') {
      const chip = WA_PROMPT_CHIPS[0];
      setDiscussionTopic(chip.label);
      setCustomMessage(chip.text);
      setCalendarTopic('High-Speed Web Replatforming');
    } else if (tier === 'tier-02') {
      const chip = WA_PROMPT_CHIPS[1];
      setDiscussionTopic(chip.label);
      setCustomMessage(chip.text);
      setCalendarTopic('General Digital Strategy');
    } else if (tier === 'tier-03') {
      const chip = WA_PROMPT_CHIPS[2];
      setDiscussionTopic(chip.label);
      setCustomMessage(chip.text);
      setCalendarTopic('WhatsApp AI Automation');
    }

    if (selectedServiceOffer) {
      setDiscussionTopic(selectedServiceOffer.title);
      setCustomMessage(selectedServiceOffer.message);
      setCalendarTopic(selectedServiceOffer.title);
    }
    if (topicParam) {
      setDiscussionTopic(topicParam);
    }
    if (messageParam) {
      setCustomMessage(messageParam);
    }
    const tabParam = searchParams.get('tab');
    if (tabParam === 'calendar' || tabParam === 'diagnostic') {
      setActiveTab(tabParam);
    }
  }, [searchParams]);

  // Accessibility: scroll and focus on feedback alerts/confirmations
  useEffect(() => {
    if (submissionError || whatsappUrl) {
      feedbackRef.current?.focus();
      feedbackRef.current?.scrollIntoView({ block: 'center' });
    }
  }, [submissionError, whatsappUrl]);

  const sendLeadToBackend = async (payload: LeadSubmissionPayload): Promise<string | null> => {
    if (isSubmittingRef.current) return null;

    isSubmittingRef.current = true;
    setIsSubmitting(true);
    setSubmissionError('');
    setWhatsappUrl('');
    setLastRequestId('');

    const serializedPayload = JSON.stringify(payload);
    if (cachedPayloadKeyRef.current.payload !== serializedPayload) {
      cachedPayloadKeyRef.current = { payload: serializedPayload, key: crypto.randomUUID() };
    }

    const result = await submitLead(payload, cachedPayloadKeyRef.current.key);

    if (result.success && result.requestId) {
      setLastRequestId(result.requestId);
      if (!trackedRequestsRef.current.has(result.requestId)) {
        trackContactEvent('lead_request_accepted', String(payload.intent));
        trackedRequestsRef.current.add(result.requestId);
      }
      isSubmittingRef.current = false;
      setIsSubmitting(false);
      return result.requestId;
    }

    setSubmissionError(
      'We could not confirm your email request. Your details are still here. Retry, or use the WhatsApp link below and press Send there.'
    );
    isSubmittingRef.current = false;
    setIsSubmitting(false);
    return null;
  };

  const handleChipSelect = (chip: PromptChip) => {
    setDiscussionTopic(chip.label);
    setCustomMessage(chip.text);
  };

  const currentServiceOffer = getServiceOffer(searchParams.get('service'));

  return (
    <div className="contact-intake max-w-5xl mx-auto w-full">
      {/* Feedback Banner */}
      <div ref={feedbackRef} tabIndex={-1} className="scroll-mt-24">
        {submissionError && (
          <p role="alert" className="p-4 mb-4 border border-red-500 rounded-lg">
            {submissionError}
          </p>
        )}
        {lastRequestId && (
          <p role="status" className="p-4 mb-4">
            Your request has been accepted by our email provider. Reference: {lastRequestId}. Delivery
            and appointment confirmation are still pending.
          </p>
        )}
        {whatsappUrl && (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary mb-6"
          >
            Continue in WhatsApp: press Send to send your message
          </a>
        )}
      </div>

      {/* Service Offer Banner */}
      {currentServiceOffer && (
        <div className="card-brand p-5 mb-6">
          <h2 className="text-lg font-bold">{currentServiceOffer.title}</h2>
          <p>
            {currentServiceOffer.price} ({currentServiceOffer.period})
          </p>
          <p className="text-sm mt-2">{currentServiceOffer.exclusions}</p>
        </div>
      )}

      {/* Tri-Modal Tab Switcher */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5 p-1.5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-sm mb-10 max-w-2xl mx-auto">
        <button
          onClick={() => setActiveTab('whatsapp')}
          className={`min-h-[44px] py-2.5 px-4 rounded-xl text-sm font-semibold transition-colors flex items-center justify-center gap-2 ${
            activeTab === 'whatsapp'
              ? 'bg-emerald-700 text-[var(--text-inverse)]'
              : 'text-[var(--text-muted)] hover:text-[var(--text-core)]'
          }`}
        >
          <svg aria-hidden="true" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
          <span>1-Tap WhatsApp</span>
        </button>

        <button
          onClick={() => setActiveTab('calendar')}
          className={`min-h-[44px] py-2.5 px-4 rounded-xl text-sm font-semibold transition-colors flex items-center justify-center gap-2 ${
            activeTab === 'calendar'
              ? 'bg-[var(--accent-gold)] text-[var(--ink-on-gold)]'
              : 'text-[var(--text-muted)] hover:text-[var(--text-core)]'
          }`}
        >
          <svg aria-hidden="true" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <span>15-Min Slot</span>
        </button>

        <button
          onClick={() => setActiveTab('diagnostic')}
          className={`min-h-[44px] py-2.5 px-4 rounded-xl text-sm font-semibold transition-colors flex items-center justify-center gap-2 ${
            activeTab === 'diagnostic'
              ? 'bg-[var(--accent-gold)] text-[var(--ink-on-gold)]'
              : 'text-[var(--text-muted)] hover:text-[var(--text-core)]'
          }`}
        >
          <svg aria-hidden="true" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <span>Project enquiry</span>
        </button>
      </div>

      {/* Tab 1: 1-Tap Direct WhatsApp */}
      <div className={activeTab === 'whatsapp' ? 'block' : 'hidden'}>
        <WhatsAppTab
          clientName={clientName}
          clientPhone={clientPhone}
          topic={discussionTopic}
          customMessage={customMessage}
          onNameChange={setClientName}
          onPhoneChange={setClientPhone}
          onChipSelect={handleChipSelect}
          onCustomMessageChange={setCustomMessage}
          sendLead={sendLeadToBackend}
          onWhatsAppUrlGenerated={setWhatsappUrl}
          isSubmitting={isSubmitting}
        />
      </div>

      {/* Tab 2: 15-Minute Strategy Slot */}
      <div className={activeTab === 'calendar' ? 'block' : 'hidden'}>
        <StrategyCallTab
          clientName={clientName}
          clientPhone={clientPhone}
          discussionTopic={calendarTopic}
          onNameChange={setClientName}
          onPhoneChange={setClientPhone}
          onTopicChange={setCalendarTopic}
          sendLead={sendLeadToBackend}
          onWhatsAppUrlGenerated={setWhatsappUrl}
          onSubmissionError={setSubmissionError}
          isSubmitting={isSubmitting}
          lastRequestId={lastRequestId}
        />
      </div>

      {/* Tab 3: 3-Step Confidential Project Enquiry */}
      <div className={activeTab === 'diagnostic' ? 'block' : 'hidden'}>
        <DiagnosticTab
          clientName={clientName}
          clientPhone={clientPhone}
          onNameChange={setClientName}
          onPhoneChange={setClientPhone}
          sendLead={sendLeadToBackend}
          onWhatsAppUrlGenerated={setWhatsappUrl}
          isSubmitting={isSubmitting}
          lastRequestId={lastRequestId}
        />
      </div>
    </div>
  );
}
