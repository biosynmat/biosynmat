import { cn } from "@/lib/utils";

type EmptyStateProps = {
  message: string;
  className?: string;
};

export function EmptyState({ message, className }: EmptyStateProps) {
  const isStayTuned = message.trim().toLowerCase().startsWith("stay tuned");

  return (
    <p
      className={cn(
        "py-6 text-sm opacity-70",
        isStayTuned ? "empty-stay-tuned font-serif text-4xl italic opacity-80 sm:text-5xl" : "",
        className,
      )}
    >
      {message}
    </p>
  );
}
