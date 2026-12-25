import { ArrowDown, ArrowRight } from 'lucide-react';
import { externalProps } from '../../data/nav';

const link =
  'flex items-center justify-between gap-6 px-5 py-3 text-[13px] text-slate-500 transition-colors hover:text-brand-blue focus-visible:text-brand-blue';

// Drops focus after a click, so the menu closes when the link stays on this page.
const close = (e) => e.currentTarget.blur();

/** Desktop menu item whose list opens on hover or keyboard focus. */
export default function NavDropdown({ item, onNavigate }) {
  return (
    <div className="group relative flex h-full items-center">
      <a
        href={item.href}
        onClick={(e) => {
          onNavigate(e);
          close(e);
        }}
        className="inline-flex items-center gap-1.5 text-[13px] font-light tracking-[0.02em] text-white/85 transition-colors group-hover:text-white"
      >
        <span className="relative after:absolute after:inset-x-0 after:-bottom-1 after:h-0.5 group-hover:after:bg-light-blue group-focus-within:after:bg-light-blue">
          {item.label}
        </span>
        <ArrowDown className="h-3 w-3 opacity-70" aria-hidden="true" />
      </a>

      <ul className="invisible absolute top-full -left-5 w-52 bg-white py-1 opacity-0 shadow-xl transition-all duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
        {item.children.map((child) => (
          <li key={child.label} className="group/sub relative">
            <a href={child.href} {...externalProps(child)} onClick={close} className={link}>
              {child.label}
              {child.children && <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />}
            </a>

            {child.children && (
              <ul className="invisible absolute top-0 left-full w-52 bg-white py-1 opacity-0 shadow-xl transition-all duration-200 group-hover/sub:visible group-hover/sub:opacity-100 group-focus-within/sub:visible group-focus-within/sub:opacity-100">
                {child.children.map((sub) => (
                  <li key={sub.label}>
                    <a href={sub.href} {...externalProps(sub)} onClick={close} className={link}>
                      {sub.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
