import { useState } from 'react';
// useState used by CallbackMiniForm below
import { Phone, PhoneCall } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { trackFormSubmit, trackGenerateLead, trackPhoneClick } from '@/utils/analytics';

const validatePhone = (v: string) => /^[\d\s\-+()]{7,20}$/.test(v);

const CallbackMiniForm = () => {
  const [phone, setPhone] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot) return;
    if (!validatePhone(phone)) { setError('Podaj poprawny numer'); return; }
    setError('');
    setStatus('loading');
    try {
      const { error: err } = await supabase.from('leads').insert({
        phone,
        message: 'Klient prosi o oddzwonienie (formularz w sekcji „Nie wiesz od czego zacząć").',
        source: 'callback_card',
        page_url: window.location.href,
        user_agent: navigator.userAgent,
        rodo_accepted: true,
      });
      if (err) throw err;
      // notify-lead is triggered automatically by DB trigger on leads INSERT
      trackFormSubmit('contact_callback_card');
      trackGenerateLead(crypto.randomUUID(), 'callback_card');
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return <div className="text-sm text-green-700 bg-green-50 border border-green-200 rounded-lg px-3 py-2.5 text-center font-medium">✓ Zapisaliśmy! Oddzwonimy wkrótce.</div>;
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-2">
      <input
        type="text"
        name="website"
        value={honeypot}
        onChange={e => setHoneypot(e.target.value)}
        style={{ display: 'none', position: 'absolute', left: '-9999px' }}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />
      <div className="flex gap-2">
        <input
          type="tel"
          placeholder="Twój telefon"
          value={phone}
          onChange={e => setPhone(e.target.value)}
          maxLength={20}
          className="flex-1 min-w-0 px-3 py-2.5 text-sm rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-stakerpol-orange/40 focus:border-stakerpol-orange"
        />
        <button
          type="submit"
          disabled={status === 'loading'}
          style={{ backgroundColor: '#F97316', color: '#ffffff' }}
          className="px-5 py-2.5 rounded-lg text-sm font-semibold hover:opacity-90 transition-opacity disabled:opacity-60 shadow-sm"
        >
          {status === 'loading' ? '...' : 'Wyślij'}
        </button>
      </div>
      {error && <p className="text-xs text-red-500 text-left">{error}</p>}
      {status === 'error' && <p className="text-xs text-red-500 text-left">Błąd. Spróbuj ponownie.</p>}
    </form>
  );
};

interface ContactConversionCardsProps {
  formHref?: string;
}

const ContactConversionCards = ({ formHref = '#form' }: ContactConversionCardsProps) => {
  return (
    <section className="bg-gray-50 py-8 border-t border-gray-200">
      <div className="container-custom">
        <div className="text-center mb-6">
          <h2 className="text-xl md:text-2xl font-bold text-stakerpol-navy">
            Nie wiesz od czego zacząć? Pomożemy.
          </h2>
          <p className="text-sm text-gray-600 mt-1">
            Dobieramy wózek do konkretnych warunków magazynu — bez zobowiązań.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-4 items-stretch">
              {/* Card A */}
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5 flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-stakerpol-navy/10 flex items-center justify-center mb-3 mx-auto">
                  <Phone className="text-stakerpol-navy" size={22} />
                </div>
                <h3 className="font-bold text-base text-gray-900 mb-2 text-center">Nie wiesz, który model wybrać?</h3>
                <p className="text-sm text-gray-600 mb-4 flex-1 text-center">
                  Zadzwoń — w 10 minut powiemy Ci, który wózek sprawdzi się w Twoim magazynie.
                </p>
                <a
                  href="tel:+48694133592"
                  onClick={() => trackPhoneClick('conversion_card_call')}
                  style={{ backgroundColor: '#F97316', color: '#ffffff' }}
                  className="inline-flex items-center justify-center gap-2 w-full py-2.5 rounded-lg text-sm font-semibold min-h-[44px] hover:opacity-90 transition-opacity shadow-sm"
                >
                  <Phone size={16} />
                  Zadzwoń: 694 133 592
                </a>
              </div>

              {/* Card C */}
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5 flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-stakerpol-navy/10 flex items-center justify-center mb-3 mx-auto">
                  <PhoneCall className="text-stakerpol-navy" size={22} />
                </div>
                <h3 className="font-bold text-base text-gray-900 mb-2 text-center">Zostaw numer — oddzwonimy</h3>
                <p className="text-sm text-gray-600 mb-4 flex-1 text-center">
                  Wpisz numer, oddzwonimy w ciągu 2h w godzinach pracy.
                </p>
                <div className="w-full">
                  <CallbackMiniForm />
                </div>
              </div>
        </div>
      </div>
    </section>
  );
};

export default ContactConversionCards;
