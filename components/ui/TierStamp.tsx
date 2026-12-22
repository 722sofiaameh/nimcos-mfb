type TierStampProps = {
  tier: number;
  label: string;
};

export function TierStamp({ tier, label }: TierStampProps) {
  return (
    <span className="inline-flex -rotate-[4deg] flex-col items-center self-start rounded-[0.375rem] border-2 border-primary-text px-3 py-1 text-primary-text">
      <span className="font-display text-label font-extrabold tracking-[0.18em]">TIER {tier}</span>
      <span className="font-mono text-micro tracking-[0.14em] uppercase">{label}</span>
    </span>
  );
}
