
/** Mint metrics band that expands as it scrolls through view. */
export function MetricsStrip() {
  return (
<section aria-label="Metrics" style={{ margin: "clamp(40px, 6vw, 72px) 16px 0" }}>
<div className="mx" style={{ maxWidth: "1200px", margin: "0 auto", background: "#EEF5E2", borderRadius: "28px", padding: "clamp(24px, 3.5vw, 36px) clamp(20px, 3vw, 40px)", boxSizing: "border-box", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))", gap: "24px" }}>
<div className="mx-c" style={{ display: "flex", flexDirection: "column", gap: "6px", minWidth: "0", padding: "4px 0 4px 20px", borderLeft: "1px solid #C9D9B0" }}>
<p style={{ margin: "0", fontFamily: "var(--font-display)", fontWeight: "500", fontSize: "clamp(36px, 4.4vw, 56px)", lineHeight: "1", letterSpacing: "-0.06em", color: "#071009" }}>24<span style={{ color: "#80BF24" }}>+</span></p>
<p style={{ margin: "0", fontSize: "13px", fontWeight: "500", letterSpacing: "0.02em", color: "#4F5B4B" }}>Projects completed</p>
</div>
<div className="mx-c" style={{ display: "flex", flexDirection: "column", gap: "6px", minWidth: "0", padding: "4px 0 4px 20px", borderLeft: "1px solid #C9D9B0" }}>
<p style={{ margin: "0", fontFamily: "var(--font-display)", fontWeight: "500", fontSize: "clamp(36px, 4.4vw, 56px)", lineHeight: "1", letterSpacing: "-0.06em", color: "#071009" }}>4</p>
<p style={{ margin: "0", fontSize: "13px", fontWeight: "500", letterSpacing: "0.02em", color: "#4F5B4B" }}>Industry specialisms</p>
</div>
<div className="mx-c" style={{ display: "flex", flexDirection: "column", gap: "6px", minWidth: "0", padding: "4px 0 4px 20px", borderLeft: "1px solid #C9D9B0" }}>
<p style={{ margin: "0", fontFamily: "var(--font-display)", fontWeight: "500", fontSize: "clamp(36px, 4.4vw, 56px)", lineHeight: "1", letterSpacing: "-0.06em", color: "#071009" }}>92<span style={{ color: "#80BF24" }}>%</span></p>
<p style={{ margin: "0", fontSize: "13px", fontWeight: "500", letterSpacing: "0.02em", color: "#4F5B4B" }}>Client satisfaction</p>
</div>
<div className="mx-c" style={{ display: "flex", flexDirection: "column", gap: "6px", minWidth: "0", padding: "4px 0 4px 20px", borderLeft: "1px solid #C9D9B0" }}>
<p style={{ margin: "0", fontFamily: "var(--font-display)", fontWeight: "500", fontSize: "clamp(36px, 4.4vw, 56px)", lineHeight: "1", letterSpacing: "-0.06em", color: "#071009" }}>4</p>
<p style={{ margin: "0", fontSize: "13px", fontWeight: "500", letterSpacing: "0.02em", color: "#4F5B4B" }}>Years of experience</p>
</div>
</div>
</section>
  );
}
