'use client';

import { type FormEvent, useEffect, useRef, useState } from 'react';

import Icon from '@/components/icons/Icon';
import Button from '@/components/site/Button';
import CloseButton from '@/components/site/CloseButton';
import Modal from '@/components/site/Modal';

import { fetchWithDeadline } from '@/lib/http/fetch';

import {
  type SignInError,
  type SocialAction,
  signInFailure,
  socialActions,
} from './standard-social';
import './standard-social.css';

interface Props {
  action: SocialAction;
  slug?: string;
  id: string;
  open: boolean;
  onDismiss: () => void;
}

interface SignInFormState {
  error: SignInError;
  pending: boolean;
  announcement: string;
  submit(event: FormEvent<HTMLFormElement>): Promise<void>;
}

interface SignInController extends SignInFormState {
  dismiss(): void;
}

/** The dialog owns its form and cancels its request when it closes. */
function useSignIn(open: boolean, onDismiss: () => void): SignInController {
  const request = useRef<AbortController | null>(null);
  const [error, setError] = useState<SignInError>({});
  const [pending, setPending] = useState(false);
  const [announcement, setAnnouncement] = useState('');

  function dismiss() {
    request.current?.abort();
    request.current = null;
    setPending(false);
    setAnnouncement('');
    setError({});
    onDismiss();
  }

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      request.current?.abort();
      request.current = null;
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const input = Object.fromEntries(new FormData(event.currentTarget));
    const controller = new AbortController();
    request.current?.abort();
    request.current = controller;
    setPending(true);
    setAnnouncement('Connecting…');
    setError({});
    try {
      const response = await fetchWithDeadline('/api/atproto/login', {
        signal: controller.signal,
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(input),
      });
      const result = await response.json();
      if (controller.signal.aborted) return;
      if (response.ok) {
        setAnnouncement('Opening your account provider…');
        window.location.assign(result.url);
        return;
      }
      setError(signInFailure(response.status));
      setAnnouncement('');
      setPending(false);
    } catch {
      if (controller.signal.aborted) return;
      setError({ service: 'We couldn’t connect. Please try again.' });
      setAnnouncement('');
      setPending(false);
    } finally {
      if (request.current === controller) request.current = null;
    }
  }

  return { error, pending, announcement, submit, dismiss };
}

interface SignInFormProps {
  action: SocialAction;
  slug?: string;
  id: string;
  login: SignInFormState;
}

function SignInForm({ action, slug, id, login }: SignInFormProps) {
  const { error, pending, announcement, submit } = login;
  let label = error.service ? 'Try again' : 'Continue';
  if (pending) label = 'Connecting…';
  return (
    <form
      method="post"
      action="/api/atproto/login"
      onSubmit={submit}
      className="standard-social-form"
    >
      <input type="hidden" name="action" value={action} />
      {slug && <input type="hidden" name="slug" value={slug} />}
      <div>
        <label className="standard-social-label" htmlFor={id + '-handle'}>
          Your handle
        </label>
        <input
          id={id + '-handle'}
          name="handle"
          type="text"
          required
          maxLength={253}
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          autoComplete="username"
          placeholder="you.bsky.social"
          className="standard-social-input"
          aria-invalid={Boolean(error.field)}
          aria-describedby={error.field ? id + '-error' : undefined}
        />
        {error.field && (
          <span
            id={id + '-error'}
            role="alert"
            className="standard-social-field-error"
          >
            {error.field}
          </span>
        )}
      </div>
      {error.service && (
        <span role="alert" id={id + '-login-error'} className="sr-only">
          {error.service}
        </span>
      )}
      <Button
        type="submit"
        variant="primary"
        disabled={pending}
        aria-busy={pending}
        className="standard-social-continue"
        title={error.service}
        aria-describedby={error.service ? id + '-login-error' : undefined}
      >
        {label} <Icon name="arrow-right" size={18} />
      </Button>
      <span className="sr-only" role="status">
        {announcement}
      </span>
    </form>
  );
}

export default function StandardSignInDialog({
  action,
  slug,
  id,
  open,
  onDismiss,
}: Props) {
  const login = useSignIn(open, onDismiss);
  const copy = socialActions[action];
  return (
    <Modal
      open={open}
      initialFocus='input[name="handle"]'
      id={id}
      className="standard-social-dialog site-scrim"
      aria-labelledby={id + '-title'}
      aria-describedby={id + '-description'}
      onDismiss={login.dismiss}
    >
      <div className="standard-social-dialog-heading">
        <span className="standard-social-dialog-icon">
          <Icon name={copy.icon} size={23} />
        </span>
        <CloseButton
          className="standard-social-close"
          aria-label="Cancel"
          onClick={login.dismiss}
        />
      </div>
      <h2 id={id + '-title'} className="standard-social-title">
        {copy.heading}
      </h2>
      <p id={id + '-description'} className="standard-social-description">
        {copy.description}
      </p>
      <SignInForm action={action} slug={slug} id={id} login={login} />
    </Modal>
  );
}
