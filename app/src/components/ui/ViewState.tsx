import { Button } from "./signal-button";
import { StatusIndicator } from "./signal-status-indicator";

export function LoadingState({ label }: { label: string }) {
  return (
    <div
      role="status"
      className="flex h-screen flex-col items-center justify-center gap-3 bg-white"
    >
      <StatusIndicator status="busy">Loading</StatusIndicator>
      <p className="m-0 text-[15.8px] uppercase tracking-[0.12em]">{label}</p>
    </div>
  );
}

export function ErrorState({
  message,
  onRetry,
}: {
  message: string;
  onRetry: () => void;
}) {
  return (
    <div
      role="alert"
      className="flex h-screen flex-col items-center justify-center gap-3 bg-white"
    >
      <StatusIndicator status="error">Failed</StatusIndicator>
      <p className="m-0 max-w-md border-l-2 border-black pl-2 text-[15.8px] font-semibold uppercase tracking-[0.12em]">
        {message}
      </p>
      <Button variant="outline" onClick={onRetry}>
        Retry
      </Button>
    </div>
  );
}
