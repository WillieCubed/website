'use client';

import {
  type KeyboardEvent,
  type Ref,
  type RefObject,
  useEffect,
  useId,
  useImperativeHandle,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';

import Mark from '@/components/brand/Mark';
import SiteLink from '@/components/link/SiteLink';

import {
  getTopBar,
  getTopBarOnServer,
  subscribeTopBar,
} from '@/lib/site/footer/column';

/**
 * The cube, with the name beside it. The name shows once per screen: on
 * most pages it wipes in once the top bar has left the screen, a trigger
 * rather than a scroll distance, so it never stops partway on a page that
 * can only scroll a little. On the homepage the footer's letter wave
 * brings it in instead, and the homepage styles
 * turns the wipe off there.
 */
interface FooterLockupProps {
  name: string;
}

/** A CSS time as milliseconds. Browsers serialize 1200ms as 1.2s. */
function readMilliseconds(time: string): number {
  const value = parseFloat(time);
  return time.trim().endsWith('ms') ? value : value * 1000;
}

export default function FooterLockup({ name }: FooterLockupProps) {
  const menuId = useId();
  const colorHold = useRef<number | undefined>(undefined);
  const markButton = useRef<HTMLButtonElement>(null);
  const menu = useRef<CubeMenuHandle>(null);
  const cubeActivations = useRef(0);
  const header = useSyncExternalStore(
    subscribeTopBar,
    getTopBar,
    getTopBarOnServer
  );
  const [revealed, setRevealed] = useState(false);
  const [colorPinned, setColorPinned] = useState(false);
  const [spinSequence, setSpinSequence] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  function cancelColorHold() {
    window.clearTimeout(colorHold.current);
  }

  useEffect(() => cancelColorHold, []);

  function handleCubeClick() {
    cancelColorHold();
    setColorPinned((pinned) => !pinned);
    cubeActivations.current = (cubeActivations.current + 1) % 3;
    if (cubeActivations.current === 0) {
      setSpinSequence((sequence) => sequence + 1);
    }
  }

  // Each page's top bar registers itself while it is on screen, so the
  // observer follows it from page to page and is dropped for pages without
  // one.
  useEffect(() => {
    if (!header) {
      const frame = requestAnimationFrame(() => setRevealed(false));
      return () => cancelAnimationFrame(frame);
    }
    const observer = new IntersectionObserver(([entry]) =>
      setRevealed(!entry.isIntersecting)
    );
    observer.observe(header);
    return () => observer.disconnect();
  }, [header]);

  return (
    <>
      <p
        className="site-footer__lockup text-headline-small font-semibold text-ink"
        data-revealed={revealed}
      >
        <button
          ref={markButton}
          type="button"
          className="site-footer__mark-button site-control"
          aria-label="Toggle brand mark color"
          aria-pressed={colorPinned}
          aria-haspopup="menu"
          aria-expanded={menuOpen}
          aria-controls={menuId}
          onClick={handleCubeClick}
          onAnimationEnd={(event) => {
            // The color holds for --duration-cube-hold after a spin, then
            // fades back to ink over --control-effects-duration.
            if (event.animationName === 'site-footer-cube-spin') {
              cancelColorHold();
              colorHold.current = window.setTimeout(
                () => setColorPinned(false),
                readMilliseconds(
                  getComputedStyle(document.documentElement).getPropertyValue(
                    '--duration-cube-hold'
                  )
                )
              );
            }
          }}
          onContextMenu={(event) => {
            event.preventDefault();
            menu.current?.openAt(event.clientX, event.clientY);
          }}
          onKeyDown={(event) => {
            if (
              event.key === 'ContextMenu' ||
              (event.key === 'F10' && event.shiftKey)
            ) {
              event.preventDefault();
              menu.current?.openFromKeyboard();
            }
          }}
        >
          <Mark
            assemble
            key={spinSequence}
            className={`site-footer__mark${
              spinSequence > 0 ? ' site-footer__mark--spinning' : ''
            }`}
          />
        </button>
        <span className="site-footer__wordmark" data-footer-name>
          {name}
        </span>
      </p>
      <CubeMenu
        ref={menu}
        id={menuId}
        trigger={markButton}
        open={menuOpen}
        onOpenChange={setMenuOpen}
      />
    </>
  );
}

interface CubeMenuHandle {
  openAt: (x: number, y: number) => void;
  openFromKeyboard: () => void;
}

interface CubeMenuProps {
  ref: Ref<CubeMenuHandle>;
  id: string;
  trigger: RefObject<HTMLButtonElement | null>;
  /** Whether the popover is showing; the lockup's button reports it too. */
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

function CubeMenu({
  ref,
  id,
  trigger: markButton,
  open,
  onOpenChange,
}: CubeMenuProps) {
  const menu = useRef<HTMLDivElement>(null);
  const firstMenuItem = useRef<HTMLAnchorElement>(null);
  const [logoScheme, setLogoScheme] = useState<'light' | 'dark'>('light');
  function openMenu(x: number, y: number) {
    const popup = menu.current;
    if (!popup || typeof popup.showPopover !== 'function') return;
    const theme = document.documentElement.dataset.theme;
    const dark = theme
      ? theme === 'dark'
      : window.matchMedia('(prefers-color-scheme: dark)').matches;
    setLogoScheme(dark ? 'dark' : 'light');
    popup.style.left = `${x}px`;
    popup.style.top = `${y}px`;
    if (!popup.matches(':popover-open')) popup.showPopover();

    requestAnimationFrame(() => {
      const bounds = popup.getBoundingClientRect();
      const margin = 16;
      popup.style.left = `${Math.min(
        Math.max(margin, x),
        window.innerWidth - bounds.width - margin
      )}px`;
      popup.style.top = `${Math.min(
        Math.max(margin, y),
        window.innerHeight - bounds.height - margin
      )}px`;
      firstMenuItem.current?.focus({ preventScroll: true });
    });
  }

  function openMenuFromKeyboard() {
    const bounds = markButton.current?.getBoundingClientRect();
    if (bounds) openMenu(bounds.left, bounds.bottom + 8);
  }

  function hideMenu() {
    const popup = menu.current;
    if (popup?.matches(':popover-open')) popup.hidePopover();
  }

  function closeMenu() {
    hideMenu();
    markButton.current?.focus({ preventScroll: true });
  }

  useImperativeHandle(ref, () => ({
    openAt: openMenu,
    openFromKeyboard: openMenuFromKeyboard,
  }));

  useEffect(() => {
    if (!open) return;
    const dismiss = () => menu.current?.hidePopover();
    const dismissOutside = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !menu.current?.contains(event.target)
      ) {
        dismiss();
      }
    };
    window.addEventListener('pointerdown', dismissOutside);
    window.addEventListener('scroll', dismiss, { passive: true });
    window.addEventListener('resize', dismiss);
    return () => {
      window.removeEventListener('pointerdown', dismissOutside);
      window.removeEventListener('scroll', dismiss);
      window.removeEventListener('resize', dismiss);
    };
  }, [open]);
  return (
    <div
      ref={menu}
      id={id}
      popover="manual"
      role="menu"
      aria-label="Brand mark actions"
      className="site-popover cube-context-popover"
      onToggle={(event) => onOpenChange(event.newState === 'open')}
      onKeyDown={(event) => navigateMenu(event, closeMenu)}
      onBlur={(event) => {
        if (
          event.relatedTarget instanceof Node &&
          event.currentTarget.contains(event.relatedTarget)
        ) {
          return;
        }
        requestAnimationFrame(() => {
          if (!menu.current?.contains(document.activeElement)) {
            menu.current?.hidePopover();
          }
        });
      }}
    >
      <ul className="cube-context-popover__items">
        <li role="none">
          <a
            ref={firstMenuItem}
            role="menuitem"
            // eslint-disable-next-line site/no-raw-internal-anchor -- a file download, not a page
            href={`/brand/mark/png/williecubed-cube-on-${logoScheme}-512.png`}
            download={`williecubed-cube-on-${logoScheme}-512.png`}
            className="cube-context-popover__link"
            onClick={hideMenu}
          >
            Download logo PNG
          </a>
        </li>
        <li role="none">
          <SiteLink
            role="menuitem"
            preview={false}
            href="/brand"
            className="cube-context-popover__link"
            onClick={hideMenu}
          >
            Brand page
          </SiteLink>
        </li>
      </ul>
    </div>
  );
}

function navigateMenu(
  event: KeyboardEvent<HTMLDivElement>,
  closeMenu: () => void
) {
  const items = Array.from(
    event.currentTarget.querySelectorAll<HTMLElement>('[role="menuitem"]')
  );
  const current = items.indexOf(document.activeElement as HTMLElement);

  if (event.key === 'Escape') {
    event.preventDefault();
    closeMenu();
  } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
    event.preventDefault();
    const step = event.key === 'ArrowDown' ? 1 : -1;
    items[(current + step + items.length) % items.length]?.focus();
  } else if (event.key === 'Home') {
    event.preventDefault();
    items[0]?.focus();
  } else if (event.key === 'End') {
    event.preventDefault();
    items[items.length - 1]?.focus();
  }
}
