"use client";

import { useActionState, useCallback, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Icon from "@/components/ui/icon";
import { requestCallback, type CallbackState } from "@/app/actions/callback";
import { normalizeFrenchPhone } from "@/lib/phone";
import { useMounted } from "@/lib/use-mounted";

const initialState: CallbackState = { status: "idle" };
const INVALID_PHONE = "Numéro de téléphone invalide (ex. 06 12 34 56 78).";

function CallbackForm({ onDone }: { onDone: () => void }) {
  const [state, formAction, pending] = useActionState(
    requestCallback,
    initialState,
  );
  const [clientError, setClientError] = useState<string | null>(null);

  if (state.status === "success") {
    return (
      <div className="flex flex-col gap-5">
        <p
          role="status"
          aria-live="polite"
          className="m-0 text-lg font-semibold text-primary"
        >
          {state.message}
        </p>
        <button
          type="button"
          onClick={onDone}
          className="min-h-[52px] cursor-pointer rounded-full border-0 bg-primary text-base font-semibold text-white hover:bg-ink"
        >
          Fermer
        </button>
      </div>
    );
  }

  const error =
    clientError ?? (state.status === "error" ? state.message : null);

  return (
    <form
      action={formAction}
      noValidate
      onSubmit={(e) => {
        const phone = new FormData(e.currentTarget).get("phone");
        if (!normalizeFrenchPhone(phone)) {
          e.preventDefault();
          setClientError(INVALID_PHONE);
        } else {
          setClientError(null);
        }
      }}
      className="flex flex-col gap-4"
    >
      {/* Pot de miel anti-spam */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />
      <label className="field-label">
        Votre numéro de téléphone
        <input
          type="tel"
          name="phone"
          autoComplete="tel"
          inputMode="tel"
          required
          placeholder="06 12 34 56 78"
          className="field"
          onChange={() => clientError && setClientError(null)}
          {...(error
            ? { "aria-invalid": true, "aria-describedby": "callback-error" }
            : {})}
        />
        {error && (
          <span
            id="callback-error"
            role="alert"
            className="text-[13px] font-normal text-red-700"
          >
            {error}
          </span>
        )}
      </label>
      <button
        type="submit"
        disabled={pending}
        className="min-h-[52px] cursor-pointer rounded-full border-0 bg-primary text-base font-semibold text-white hover:bg-ink disabled:cursor-wait disabled:opacity-70"
      >
        {pending ? "Envoi…" : "Envoyer"}
      </button>
      <p className="m-0 text-center text-[13px] text-muted">
        Votre numéro sert uniquement à vous rappeler.
      </p>
    </form>
  );
}

/* Bouton « Être rappelé » du header + fenêtre de saisie du numéro. */
export default function CallbackDialog({
  className = "",
}: {
  className?: string;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const mounted = useMounted();
  // Change à chaque fermeture : le formulaire repart d'un état vierge.
  const [formKey, setFormKey] = useState(0);

  const open = () => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    dialog.showModal();
    dialog.querySelector<HTMLInputElement>('input[name="phone"]')?.focus();
  };

  const close = useCallback(() => dialogRef.current?.close(), []);

  const dialog = (
    <dialog
      ref={dialogRef}
      aria-labelledby="callback-title"
      onClose={() => setFormKey((k) => k + 1)}
      // Clic sur le fond (en dehors du panneau) : fermeture
      onClick={(e) => e.target === e.currentTarget && close()}
      className="m-0 mx-auto mt-[12vh] w-[calc(100%-32px)] max-w-[460px] rounded-[28px] border border-line bg-paper p-0 text-ink shadow-dialog backdrop:bg-ink/60 backdrop:backdrop-blur-sm"
    >
      <div className="flex flex-col gap-5 p-7">
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-2">
            <h2
              id="callback-title"
              className="m-0 text-[26px] leading-[1.15] font-semibold"
            >
              Être rappelé
            </h2>
            <p className="m-0 text-base text-muted">
              Laissez votre numéro : nous vous rappelons rapidement,
              gratuitement et sans engagement.
            </p>
          </div>
          <button
            type="button"
            onClick={close}
            aria-label="Fermer"
            className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border-0 bg-transparent text-muted hover:bg-white hover:text-ink"
          >
            <Icon name="close" className="size-5" />
          </button>
        </div>
        <CallbackForm key={formKey} onDone={close} />
      </div>
    </dialog>
  );

  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-haspopup="dialog"
        className={`btn min-h-11 cursor-pointer border-0 bg-paper px-5 text-[15px] text-ink hover:bg-white hover:text-ink ${className}`}
      >
        <Icon name="phone" strokeWidth={1.8} />
        <span className="">Être rappelé</span>
      </button>
      {mounted && createPortal(dialog, document.body)}
    </>
  );
}
