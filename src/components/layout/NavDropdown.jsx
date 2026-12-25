import { ChevronDown, ChevronRight } from 'lucide-react';
import { externalProps } from '../../data/nav';

const panel =
  'invisible absolute w-52 border border-white/10 bg-navy-hero py-1 opacity-0 shadow-xl transition-all duration-200';
const link =
  'flex items-center justify-between gap-4 px-5 py-2.5 text-[13px] transition-colors hover:bg-white/5 hover:text-light-blue focus-visible:text-light-blue';
const tone = (on) => (on ? 'font-medium text-light-blue' : 'font-light text-white/85');

// Drops focus after a click, so the menu closes when the link stays on this page.
const close = (e) => e.currentTarget.blur();

/** Desktop menu item whose list opens on hover or keyboard focus. */
export default function NavDropdown({ item, active, onNavigate }) {
  const here = active.section(item.href);

  return (
    <div className="group relative flex h-full items-center">
      <a
        href={item.href}
        onClick={(e) => {
          onNavigate(e);
          close(e);
        }}
        aria-current={here ? 'page' : undefined}
        className={`inline-flex items-center gap-1 text-[13px] tracking-[0.02em] transition-colors group-hover:text-white ${
          here ? 'font-medium text-white' : 'font-light text-white/85'
        }`}
      >
        <span className={`relative after:absolute after:inset-x-0 after:-bottom-1.5 after:h-0.5 ${here ? 'after:bg-light-blue' : ''}`}>
          {item.label}
        </span>
        <ChevronDown className="h-3 w-3 opacity-60" aria-hidden="true" />
      </a>

      <ul className={`${panel} top-full -left-5 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100`}>
        {item.children.map((child) => (
          <li key={child.label} className="group/sub relative">
            <a href={child.href} {...externalProps(child)} onClick={close} className={`${link} ${tone(active.page(child.href))}`}>
              {child.label}
              {child.children && <ChevronRight className="h-3 w-3 opacity-60" aria-hidden="true" />}
            </a>

            {child.children && (
              <ul className={`${panel} -top-1 left-full group-hover/sub:visible group-hover/sub:opacity-100 group-focus-within/sub:visible group-focus-within/sub:opacity-100`}>
                {child.children.map((sub) => (
                  <li key={sub.label}>
                    <a href={sub.href} {...externalProps(sub)} onClick={close} className={`${link} ${tone(active.page(sub.href))}`}>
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
