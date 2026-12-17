import { useState } from 'react';
import { Monitor, ShoppingCart, Smartphone } from 'lucide-react';
import { NavbarDemo } from '../visuals/NavbarDemo';

export function CodePreview({ kind, navbarLevel, cartFixed, onCartError, big }: {
  kind: 'navbar' | 'cart' | 'empty'; navbarLevel: number; cartFixed: boolean; onCartError: () => void; big?: boolean;
}) {
  const [mobile, setMobile] = useState(false);
  const [count, setCount] = useState(0);
  return (
    <div className="flex h-full min-h-0 flex-col overflow-hidden rounded-xl border border-slate-800 bg-[#0b1020]">
      <div className="flex items-center gap-2 border-b border-slate-800 px-3 py-1.5">
        <span className={`${big ? 'text-[14px]' : 'text-[12px]'} font-bold text-slate-300`}>Preview</span>
        <span className="code-font text-[11px] text-slate-500">localhost:5173</span>
        {kind === 'navbar' && (
          <div className="ml-auto flex gap-1">
            <button type="button" onClick={() => setMobile(false)} className={`rounded p-1 ${!mobile ? 'bg-blue-500 text-white' : 'text-slate-400'}`} aria-label="Desktop preview"><Monitor size={14} /></button>
            <button type="button" onClick={() => setMobile(true)} className={`rounded p-1 ${mobile ? 'bg-blue-500 text-white' : 'text-slate-400'}`} aria-label="Mobile preview"><Smartphone size={14} /></button>
          </div>
        )}
      </div>
      <div className="flex min-h-0 flex-1 items-start justify-center overflow-auto bg-[#060912] p-3">
        {kind === 'empty' && <div className="m-auto text-[13px] text-slate-500">Nothing to preview yet.</div>}
        {kind === 'navbar' && (
          <div className="overflow-hidden rounded-lg border border-slate-700 transition-all duration-500" style={{ width: mobile ? 260 : '100%' }}>
            <NavbarDemo level={navbarLevel} mobile={mobile} scale={big ? 1.1 : 0.9} />
            <div className="bg-[#0b1020] p-4 text-center text-slate-500" style={{ fontSize: 12 }}>Page content…</div>
          </div>
        )}
        {kind === 'cart' && (
          <div className="m-auto flex items-center gap-4 rounded-xl border border-slate-700 bg-[#0f1629] p-4">
            <button type="button" id="add-to-cart" onClick={() => { if (cartFixed) setCount((c) => c + 1); else onCartError(); }} className="btn btn-primary px-4 py-2 text-sm">Add to cart</button>
            <span className="relative">
              <ShoppingCart size={26} className="text-slate-300" />
              <span id="cart-count" className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-pink-500 px-1 text-[11px] font-bold text-white">{count}</span>
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
