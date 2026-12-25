import { useEffect } from "react";
import { Button } from "./signal-button";

interface ConfirmDialogProps {
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmDialog({ message, onConfirm, onCancel }: ConfirmDialogProps) {
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        onCancel();
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onCancel]);

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60">
      <div
        role="alertdialog"
        aria-modal="true"
        aria-label="Confirm"
        className="mx-4 w-full max-w-sm border-[1.5px] border-ink bg-paper shadow-[3px_3px_0_var(--shadow-color)]"
      >
        <div className="border-b border-ink bg-ink px-4 py-2 text-[13px] uppercase tracking-[0.14em] text-paper">
          Confirm action
        </div>
        <p className="m-0 p-4 text-[18.7px]">{message}</p>
        <div className="flex gap-2 border-t border-ink p-4">
          <Button variant="outline" className="flex-1" onClick={onCancel}>
            Cancel
          </Button>
          <Button variant="default" className="flex-1" onClick={onConfirm}>
            Confirm
          </Button>
        </div>
      </div>
    </div>
  );
}
