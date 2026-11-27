import Link from 'next/link';
/** Four headline services as big rows with a hover preview. */
export function ServicesList() {
  return (
<section id="services" style={{ maxWidth: "1200px", margin: "0 auto", padding: "clamp(64px, 9vw, 112px) 20px 0", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "24px" }}>
<div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "12px 40px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
<p style={{ margin: "0", fontFamily: "var(--font-display)", fontSize: "11px", fontWeight: "600", letterSpacing: "0.16em", color: "#244A1A" }}>WHAT WE DO</p>
<h2 data-speed="-0.2" style={{ margin: "0", fontFamily: "var(--font-display)", fontWeight: "600", fontSize: "clamp(30px, 4.4vw, 48px)", lineHeight: "1.04", letterSpacing: "-0.055em" }}>Our services. <span style={{ color: "#8E9A88" }}>Everything your store needs to grow.</span></h2>
</div>
<p style={{ margin: "0", maxWidth: "320px", fontSize: "15px", lineHeight: "1.55", color: "#4F5B4B" }}>3D stores, AI agents, growth and Shopify development, under one team.</p>
</div>
<div style={{ display: "flex", flexDirection: "column", borderTop: "1px solid #DFE5D9" }}>
<Link href="/services/3d-shopify-stores" className="sv-row2" data-reveal>
<span className="sv-num">01</span>
<span style={{ display: "flex", flexDirection: "column", gap: "6px", minWidth: "0" }}><span className="sv-name">3D Shopify stores</span><span style={{ fontSize: "15px", lineHeight: "1.5", color: "#4F5B4B" }}>Interactive 3D, AR and a store design built to sell.</span></span>
<span className="sv-t">6–8 weeks</span>
<span className="sv-arrow"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>
<div className="sv-pv" style={{ background: "radial-gradient(circle at 60% 40%, #1E3A16, #071009 75%)" }}><div style={{ transform: "scale(.62)" }}><div className="sx-cube"><i className="f1"><b>claraverse</b></i><i className="f2"></i><i className="f3"><b>3D</b></i><i className="f4"></i><i className="f5"></i><i className="f6"></i></div></div><span className="sv-cap" style={{ color: "#CBFF65" }}>Spin · zoom · view in your room</span></div>
</Link>
<Link href="/services/ai-agents" className="sv-row2" data-reveal>
<span className="sv-num">02</span>
<span style={{ display: "flex", flexDirection: "column", gap: "6px", minWidth: "0" }}><span className="sv-name">AI agents for your store</span><span style={{ fontSize: "15px", lineHeight: "1.5", color: "#4F5B4B" }}>Agents run listings, support, stock and reports. You approve.</span></span>
<span className="sv-t">2 weeks</span>
<span className="sv-arrow"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>
<div className="sv-pv" style={{ background: "#CBFF65", flexDirection: "column", gap: "8px", padding: "18px", alignItems: "stretch" }}><span className="sv-note"><b>AI COO</b> Reorder of 400 serums drafted. Approve?</span><span className="sv-note"><b>AI CMO</b> Paused Delhi ads. Saved ₹6,200.</span><span className="sv-note" style={{ opacity: ".6" }}><b>AI CXO</b> 41 chats answered in 8 s.</span></div>
</Link>
<Link href="/services/conversion-optimisation" className="sv-row2" data-reveal>
<span className="sv-num">03</span>
<span style={{ display: "flex", flexDirection: "column", gap: "6px", minWidth: "0" }}><span className="sv-name">Growth &amp; conversion</span><span style={{ fontSize: "15px", lineHeight: "1.5", color: "#4F5B4B" }}>Fix the leaks, test what works, run ads that pay back.</span></span>
<span className="sv-t">30 days</span>
<span className="sv-arrow"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>
<div className="sv-pv" style={{ background: "#FFFFFF", border: "1px solid #DFE5D9", alignItems: "flex-end", gap: "10px", padding: "22px" }}><span className="sv-bar" style={{ height: "34%" }}></span><span className="sv-bar" style={{ height: "46%" }}></span><span className="sv-bar" style={{ height: "58%" }}></span><span className="sv-bar" style={{ height: "74%", background: "#80BF24" }}></span><span className="sv-bar" style={{ height: "92%", background: "#CBFF65", border: "1.5px solid #071009" }}></span><span style={{ position: "absolute", top: "16px", left: "18px", fontFamily: "'Unbounded',sans-serif", fontWeight: "600", fontSize: "26px", letterSpacing: "-.05em", color: "#071009" }}>2.2x</span><span style={{ position: "absolute", top: "50px", left: "18px", fontSize: "12px", color: "#4F5B4B" }}>conversion rate</span></div>
</Link>
<Link href="/services/shopify-plus" className="sv-row2" data-reveal>
<span className="sv-num">04</span>
<span style={{ display: "flex", flexDirection: "column", gap: "6px", minWidth: "0" }}><span className="sv-name">Shopify development</span><span style={{ fontSize: "15px", lineHeight: "1.5", color: "#4F5B4B" }}>Plus builds, migrations with SEO intact, every system connected.</span></span>
<span className="sv-t">Scoped in a week</span>
<span className="sv-arrow"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>
<div className="sv-pv" style={{ background: "#EEF5E2", flexDirection: "column", gap: "8px", padding: "18px", alignItems: "stretch" }}><span className="sv-layer" style={{ background: "#071009", color: "#CBFF65" }}>Shopify Plus</span><span className="sv-layer">ERP · inventory</span><span className="sv-layer">CRM · email</span><span className="sv-layer">3PL · couriers</span></div>
</Link>
</div>
</section>
  );
}
