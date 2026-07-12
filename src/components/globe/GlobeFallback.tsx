export function GlobeFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center" aria-hidden="true">
      <div
        className="animate-orb-pulse h-[70%] max-h-[420px] w-[70%] max-w-[420px] rounded-full opacity-60"
        style={{
          background:
            "radial-gradient(circle at 35% 30%, rgba(127,178,201,0.35), rgba(127,178,201,0.05) 45%, transparent 70%)",
          boxShadow: "0 0 120px 20px rgba(127,178,201,0.08)",
        }}
      />
    </div>
  );
}
