import { useEffect, useRef, useState } from 'react';
import { Cloud, CloudRain, CloudSun, Droplets, Loader2, MonitorSmartphone, Search, Server, Sun, TriangleAlert, Utensils, Wind } from 'lucide-react';
import { SlideFrame } from '../components/slide/SlideFrame';
import { CodeLines } from '../components/visuals/CodeWindow';
import type { SlideProps } from './types';

interface Weather { city: string; country: string; temp: number; condition: string; humidity: number; wind: number; forecast: [string, number, string][] }
const MOCK: Record<string, Weather> = {
  dhaka: { city: 'Dhaka', country: 'BD', temp: 31, condition: 'Partly cloudy', humidity: 74, wind: 12, forecast: [['Thu', 32, 'sun'], ['Fri', 30, 'rain'], ['Sat', 31, 'cloud']] },
  chattogram: { city: 'Chattogram', country: 'BD', temp: 29, condition: 'Light rain', humidity: 82, wind: 18, forecast: [['Thu', 28, 'rain'], ['Fri', 29, 'cloud'], ['Sat', 30, 'sun']] },
  sylhet: { city: 'Sylhet', country: 'BD', temp: 27, condition: 'Cloudy', humidity: 79, wind: 9, forecast: [['Thu', 27, 'cloud'], ['Fri', 26, 'rain'], ['Sat', 28, 'cloud']] },
  london: { city: 'London', country: 'UK', temp: 9, condition: 'Light rain', humidity: 88, wind: 21, forecast: [['Thu', 10, 'rain'], ['Fri', 8, 'cloud'], ['Sat', 11, 'sun']] },
  tokyo: { city: 'Tokyo', country: 'JP', temp: 14, condition: 'Sunny', humidity: 51, wind: 7, forecast: [['Thu', 15, 'sun'], ['Fri', 13, 'cloud'], ['Sat', 16, 'sun']] },
};
const ICON = { sun: Sun, rain: CloudRain, cloud: Cloud } as const;
type Status = 'idle' | 'loading' | 'success' | 'error';

const FLOW = [
  { label: 'Frontend', icon: MonitorSmartphone, color: '#3b82f6' },
  { label: 'API request', icon: null, color: '#a78bfa' },
  { label: 'Server', icon: Server, color: '#8b5cf6' },
  { label: 'Response', icon: null, color: '#34d399' },
  { label: 'Frontend', icon: MonitorSmartphone, color: '#3b82f6' },
];

export default function Slide20({ step, meta }: SlideProps) {
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [data, setData] = useState<Weather | null>(null);
  const [asked, setAsked] = useState('');
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const fetchWeather = (city: string) => {
    const key = city.trim().toLowerCase();
    if (!key) return;
    setAsked(city.trim());
    setStatus('loading');
    setData(null);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      const hit = MOCK[key];
      if (hit) { setData(hit); setStatus('success'); } else setStatus('error');
    }, 1300);
  };

  const flowActive = status === 'loading' ? 2 : status === 'success' || status === 'error' ? 4 : -1;
  const json = status === 'success' && data
    ? JSON.stringify({ city: data.city, temp: data.temp, unit: 'C', condition: data.condition, humidity: data.humidity }, null, 2)
    : status === 'error' ? JSON.stringify({ status: 404, error: 'City not found' }, null, 2)
      : status === 'loading' ? '// waiting for response…' : '// no request yet';

  return (
    <SlideFrame meta={meta} step={step} hook="Websites ask servers for live data through APIs." bn="API হলো ওয়েটারের মতো — আপনার অর্ডার রান্নাঘরে নিয়ে যায়, খাবার নিয়ে আসে।">
      <div className="flex h-full flex-col gap-5">
        <div className="grid grid-cols-[430px_1fr] gap-6">
          <div data-step={1} data-anim="left" className="flex items-center gap-4 rounded-2xl border border-amber-400/30 bg-amber-400/5 p-4">
            <Utensils size={40} className="shrink-0 text-amber-300" />
            <div className="text-[20px] leading-snug text-amber-50">An API is like a <b>waiter</b>: it takes your order to the kitchen and brings back exactly what you asked for.</div>
          </div>
          <div data-step={2} data-anim="fade" className="flex items-center justify-between rounded-2xl border border-slate-700/70 bg-slate-900/60 px-6">
            {FLOW.map((f, i) => {
              const on = flowActive >= i || (status === 'loading' && i <= 2);
              const Icon = f.icon;
              return Icon ? (
                <div key={i} className="flex flex-col items-center gap-1 transition-all duration-500" style={{ color: on ? f.color : '#475569' }}>
                  <Icon size={38} /><span className="text-[17px] font-bold">{f.label}</span>
                </div>
              ) : (
                <div key={i} className="flex flex-1 flex-col items-center gap-1 px-4">
                  <span className="text-[16px] font-semibold" style={{ color: on ? f.color : '#475569' }}>{f.label}</span>
                  <div className="relative h-[5px] w-full overflow-hidden rounded-full bg-slate-700">
                    {((i === 1 && status === 'loading') || (i === 3 && (status === 'success' || status === 'error'))) && (
                      <span className="absolute top-1/2 h-3.5 w-3.5 -translate-y-1/2 rounded-full" style={{ background: i === 3 && status === 'error' ? '#f87171' : f.color, animation: 'travel-x 1s linear infinite' }} />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <div className="grid min-h-0 flex-1 grid-cols-[1fr_640px] gap-6">
          <div data-step={3} data-anim="up" className="card flex min-h-0 flex-col gap-4 p-6" data-interactive>
            <form className="flex gap-3" onSubmit={(e) => { e.preventDefault(); fetchWeather(query); }}>
              <div className="flex flex-1 items-center gap-3 rounded-xl border border-slate-600 bg-slate-950 px-4">
                <Search size={22} className="text-slate-500" />
                <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search a city… (try Atlantis)" className="w-full bg-transparent py-3 text-[21px] text-white outline-none" />
              </div>
              <button type="submit" className="btn btn-primary px-6 text-[20px]">Get weather</button>
            </form>
            <div className="flex flex-wrap gap-2">
              {['Dhaka', 'Chattogram', 'Sylhet', 'London', 'Tokyo', 'Atlantis'].map((c) => (
                <button key={c} type="button" onClick={() => { setQuery(c); fetchWeather(c); }} className={`rounded-full border px-4 py-1.5 text-[18px] font-semibold ${c === 'Atlantis' ? 'border-red-400/50 text-red-300' : 'border-slate-600 text-slate-200'} hover:bg-white/5`}>{c}</button>
              ))}
            </div>
            <div className="flex min-h-0 flex-1 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500/15 to-violet-500/15 p-5">
              {status === 'idle' && <div className="text-center text-[22px] text-slate-400"><CloudSun size={56} className="mx-auto mb-2 text-sky-300" />Pick a city to send a request.</div>}
              {status === 'loading' && <div className="flex items-center gap-4 text-[24px] text-slate-200"><Loader2 size={40} className="animate-spin text-cyan-300" /> Loading weather for {asked}…</div>}
              {status === 'error' && <div className="text-center text-[22px] text-red-200"><TriangleAlert size={52} className="mx-auto mb-2 text-red-400" />Couldn't find “{asked}”. <div className="text-[18px] text-slate-400">Good UIs show a friendly error instead of breaking.</div></div>}
              {status === 'success' && data && (
                <div className="flex w-full items-center justify-between gap-6">
                  <div>
                    <div className="text-[22px] text-slate-300">{data.city}, {data.country}</div>
                    <div className="text-[84px] font-black leading-none text-white">{data.temp}°</div>
                    <div className="text-[22px] text-sky-200">{data.condition}</div>
                    <div className="mt-2 flex gap-5 text-[18px] text-slate-300"><span className="flex items-center gap-1"><Droplets size={18} />{data.humidity}%</span><span className="flex items-center gap-1"><Wind size={18} />{data.wind} km/h</span></div>
                  </div>
                  <div className="flex gap-3">
                    {data.forecast.map(([d, t, ic]) => { const I = ICON[ic as keyof typeof ICON]; return (
                      <div key={d} className="flex flex-col items-center gap-1 rounded-xl bg-white/5 px-4 py-3 text-[18px] text-slate-200"><span>{d}</span><I size={30} className="text-sky-300" /><b>{t}°</b></div>
                    ); })}
                  </div>
                </div>
              )}
            </div>
          </div>
          <div data-step={4} data-anim="right" className="flex min-h-0 flex-col overflow-hidden rounded-2xl border border-slate-700 bg-[#0b1020]">
            <div className="code-font border-b border-slate-800 px-5 py-3 text-[17px]">
              <span className="text-emerald-300">GET</span> <span className="text-slate-300">/api/weather?city={asked || '…'}</span>
              {status !== 'idle' && <span className={`ml-3 rounded px-2 py-0.5 text-[14px] ${status === 'loading' ? 'bg-slate-700 text-slate-300' : status === 'error' ? 'bg-red-500/20 text-red-300' : 'bg-emerald-500/20 text-emerald-300'}`}>{status === 'loading' ? 'pending' : status === 'error' ? '404' : '200 OK'}</span>}
            </div>
            <div className="min-h-0 flex-1 p-5"><CodeLines code={json} lang={json.startsWith('//') ? 'tsx' : 'json'} fontSize={19} /></div>
            <div className="border-t border-slate-800 px-5 py-2 text-[15px] text-slate-500">Mock data — no real weather service is contacted.</div>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}
