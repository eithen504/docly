interface FullscreenLoaderProps {
  label?: string;
}

export const FullscreenLoader = ({ label }: FullscreenLoaderProps) => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6 bg-background">
      
      {/* Animated Circle */}
      <div className="relative flex items-center justify-center">
        <div className="size-16 rounded-full border-4 border-primary/30"></div>
        <div className="absolute size-16 rounded-full border-4 border-primary border-t-transparent animate-spin"></div>
      </div>

      {/* Animated Text */}
      <div className="flex items-center gap-1 text-sm text-muted-foreground">
        <span>{label || "Loading"}</span>
        <span className="animate-bounce [animation-delay:-0.3s]">.</span>
        <span className="animate-bounce [animation-delay:-0.15s]">.</span>
        <span className="animate-bounce">.</span>
      </div>
    </div>
  );
};