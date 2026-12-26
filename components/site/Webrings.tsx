'use client';

import { useEffect, useId, useRef } from 'react';

import Icon from '@/components/icons/Icon';
import UtdIcon from '@/components/icons/UtdIcon';
import SiteLink from '@/components/link/SiteLink';

import './styles/buttons.css';

const RINGS = [
  {
    name: 'IndieWeb Webring',
    neighbor: 'IndieWeb',
    directory: 'https://xn--sr8hvo.ws',
    previous: 'https://xn--sr8hvo.ws/previous',
    next: 'https://xn--sr8hvo.ws/next',
  },
  {
    name: 'UT Dallas ECS Webring',
    neighbor: 'UT Dallas',
    directory: 'https://ecs.utdring.com/#https://willie.page',
    previous: 'https://ecs.utdring.com/#https://willie.page?nav=prev',
    next: 'https://ecs.utdring.com/#https://willie.page?nav=next',
  },
];

/**
 * Direct navigation on every input; names also appear on hover and focus.
 * The footer renders one toolbar under the contact row and one inside it,
 * and its layout shows whichever fits.
 */
interface WebringsProps {
  /** Where the footer shows this toolbar: inside the contact row or under it. */
  placement: 'inline' | 'stacked';
}

export default function Webrings({ placement }: WebringsProps) {
  const labelId = useId();
  const tooltipId = useId();
  const group = useRef<HTMLElement>(null);
  const tooltip = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = group.current;
    const popup = tooltip.current;
    if (!container || !popup || typeof popup.showPopover !== 'function') return;
    let active: HTMLAnchorElement | null = null;
    let focused: HTMLAnchorElement | null = null;
    let dismissed: HTMLAnchorElement | null = null;
    let suppressFocus = false;
    let intentTimer = 0;
    let closeTimer = 0;
    const hide = () => {
      window.clearTimeout(intentTimer);
      window.clearTimeout(closeTimer);
      active?.removeAttribute('aria-describedby');
      if (popup.matches(':popover-open')) popup.hidePopover();
      active = null;
    };
    const place = (link: HTMLAnchorElement) => {
      const box = link.getBoundingClientRect();
      popup.style.left = `${Math.min(window.innerWidth - popup.offsetWidth - 12, Math.max(12, box.left + (box.width - popup.offsetWidth) / 2))}px`;
      const above = box.top - popup.offsetHeight - 8;
      popup.style.top = `${above >= 12 ? above : box.bottom + 8}px`;
    };
    const show = (link: HTMLAnchorElement) => {
      if (link.closest('[inert]')) return;
      hide();
      active = link;
      popup.textContent = link.dataset.webringLabel ?? '';
      popup.showPopover();
      place(link);
      link.setAttribute('aria-describedby', popup.id);
    };
    // Focus can scroll its link into view, so a keyboard tooltip follows the
    // scroll; a hover tooltip closes because the pointer has left its link.
    const scroll = () => {
      if (active && active === focused) place(active);
      else hide();
    };
    const leave = () => {
      if (
        focused === document.activeElement &&
        focused !== dismissed &&
        focused
      )
        show(focused);
      else closeTimer = window.setTimeout(hide, 200);
    };
    const cleanups = Array.from(
      container.querySelectorAll<HTMLAnchorElement>('[data-webring-label]')
    ).map((link) => {
      const enter = (event: PointerEvent) => {
        if (event.pointerType !== 'mouse') return;
        window.clearTimeout(closeTimer);
        intentTimer = window.setTimeout(() => show(link), 250);
      };
      const exit = () => {
        window.clearTimeout(intentTimer);
        leave();
      };
      const focus = () => {
        if (!link.matches(':focus-visible') || suppressFocus) return;
        focused = link;
        dismissed = null;
        show(link);
      };
      const blur = () => {
        focused = null;
        dismissed = null;
        hide();
      };
      const press = () => {
        suppressFocus = false;
        hide();
      };
      link.addEventListener('pointerenter', enter);
      link.addEventListener('pointerleave', exit);
      link.addEventListener('focus', focus);
      link.addEventListener('blur', blur);
      link.addEventListener('pointerdown', press);
      return () => {
        link.removeEventListener('pointerenter', enter);
        link.removeEventListener('pointerleave', exit);
        link.removeEventListener('focus', focus);
        link.removeEventListener('blur', blur);
        link.removeEventListener('pointerdown', press);
      };
    });
    const retain = () => window.clearTimeout(closeTimer);
    const onKey = (event: KeyboardEvent) => {
      suppressFocus = event.key === 'Escape';
      if (suppressFocus) {
        dismissed = focused;
        hide();
      }
    };
    popup.addEventListener('pointerenter', retain);
    popup.addEventListener('pointerleave', leave);
    document.addEventListener('keydown', onKey);
    window.addEventListener('scroll', scroll, { passive: true });
    window.addEventListener('resize', hide);
    return () => {
      hide();
      cleanups.forEach((cleanup) => cleanup());
      popup.removeEventListener('pointerenter', retain);
      popup.removeEventListener('pointerleave', leave);
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('scroll', scroll);
      window.removeEventListener('resize', hide);
    };
  }, []);

  return (
    <section
      ref={group}
      className="site-webrings"
      data-placement={placement}
      aria-labelledby={labelId}
    >
      <h2 className="site-webrings__label" id={labelId}>
        Webrings
      </h2>
      <div className="site-webrings__controls">
        <WebringLinks />
      </div>
      <div
        ref={tooltip}
        id={tooltipId}
        className="webring-tooltip"
        role="tooltip"
        popover="manual"
      />
    </section>
  );
}

function WebringLinks() {
  return RINGS.map((ring, index) => (
    <nav
      className="site-webring site-button-group"
      data-size="extra-small"
      aria-label={ring.name}
      key={ring.name}
    >
      <SiteLink
        preview={false}
        data-control-size="extra-small"
        className="site-webring__link site-control site-webring__direction"
        href={ring.previous}
        aria-label={`Previous site in the ${ring.name}`}
        data-webring-label={`Previous ${ring.neighbor} site`}
      >
        <span className="site-control__surface">
          <Icon name="arrow-left" size={18} />
        </span>
      </SiteLink>
      <SiteLink
        preview={false}
        data-control-size="extra-small"
        className="site-webring__link site-control site-webring__mark"
        href={ring.directory}
        aria-label={ring.name}
        data-webring-label={ring.name}
      >
        <span className="site-control__surface">
          {index === 0 ? <Icon name="compass" size={18} /> : <UtdIcon />}
        </span>
      </SiteLink>
      <SiteLink
        preview={false}
        data-control-size="extra-small"
        className="site-webring__link site-control site-webring__direction"
        href={ring.next}
        aria-label={`Next site in the ${ring.name}`}
        data-webring-label={`Next ${ring.neighbor} site`}
      >
        <span className="site-control__surface">
          <Icon name="arrow-right" size={18} />
        </span>
      </SiteLink>
    </nav>
  ));
}
