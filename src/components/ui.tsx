import { useEffect, useRef, type ComponentProps, type ReactNode } from 'react';
import { twMerge } from 'tailwind-merge';

const fieldStyle = 'rounded-lg border border-input bg-card text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-60';

export function Input({ className, ...props }: ComponentProps<'input'>) {
  return <input {...props} className={twMerge(fieldStyle, className)} />;
}

export function Select({ className, ...props }: ComponentProps<'select'>) {
  return <select {...props} className={twMerge(fieldStyle, className)} />;
}

export function Textarea({ className, ...props }: ComponentProps<'textarea'>) {
  return <textarea {...props} className={twMerge(fieldStyle, className)} />;
}

export function Badge({ className, ...props }: ComponentProps<'span'>) {
  return <span {...props} className={twMerge('inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold', className)} />;
}

export function Table({ className, ...props }: ComponentProps<'table'>) {
  return <table {...props} className={twMerge('w-full text-left text-sm', className)} />;
}

export function NotificationRegion(props: ComponentProps<'div'>) {
  return <div role="status" aria-live="polite" aria-atomic="true" {...props} />;
}

/** Mount when open. Native dialogs contain keyboard focus and make the background inert. */
export function Modal({ children, onClose, label, className }: {
  children: ReactNode;
  onClose: () => void;
  label: string;
  className?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    const dialog = ref.current!;
    dialog.showModal();
    return () => {
      dialog.close();
      previous?.focus();
    };
  }, []);
  return (
    <dialog
      ref={ref}
      aria-label={label}
      className={twMerge('shared-modal', className)}
      onCancel={(event) => { event.preventDefault(); onClose(); }}
    >
      {children}
    </dialog>
  );
}
