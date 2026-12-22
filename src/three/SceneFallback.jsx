export function StaticOrb() {
  return (
    <div className="scene-static">
      <div className="halo" />
      <div className="ring ring-a" />
      <div className="ring ring-b" />
      <div className="orb" />
    </div>
  );
}

export default function SceneFallback() {
  return (
    <div className="scene-shell" aria-hidden="true" data-tier="fallback">
      <div className="scene-halo" />
      <StaticOrb />
    </div>
  );
}
