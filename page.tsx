 "use client";

import { useMemo, useState } from "react";
import { ArrowDownToLine, CheckCircle2, CircleHelp, Clipboard, Link2, ShieldCheck, Video, Youtube } from "lucide-react";

type Platform = "youtube" | "tiktok" | "myvideo";

function detectPlatform(value: string): Platform | null {
  try {
    const host = new URL(value).hostname.replace(/^www\./, "").toLowerCase();
    if (host === "youtube.com" || host === "youtu.be" || host.endsWith(".youtube.com")) return "youtube";
    if (host === "tiktok.com" || host.endsWith(".tiktok.com")) return "tiktok";
    return null;
  } catch {
    return null;
  }
}

export default function Home() {
  const [platform, setPlatform] = useState<Platform>("youtube");
  const [url, setUrl] = useState("");
  const [notice, setNotice] = useState("");
  const detected = useMemo(() => detectPlatform(url.trim()), [url]);

  function handleCheck() {
    setNotice("");
    if (!url.trim()) {
      setNotice("Please paste a video URL first.");
      return;
    }
    const result = detectPlatform(url.trim());
    if (!result) {
      setNotice("Please enter a valid YouTube or TikTok URL.");
      return;
    }
    if (result !== platform) {
      setNotice(`This link looks like ${result === "youtube" ? "YouTube" : "TikTok"}. Select the matching tab.`);
      return;
    }
    setNotice("Link recognized. Download integration is not enabled yet. This starter only supports authorized content workflows.");
  }

  async function pasteLink() {
    try {
      const value = await navigator.clipboard.readText();
      setUrl(value);
      setNotice("");
    } catch {
      setNotice("Clipboard access was unavailable. Paste your link into the field.");
    }
  }

  return (
    <main>
      <nav className="nav wrap">
        <a className="brand" href="#"><span className="brand-icon"><ArrowDownToLine size={21}/></span> Dual<span>Downloader</span></a>
        <div className="nav-links"><a href="#how">How it works</a><a href="#faq">FAQ</a><a href="#legal">Usage policy</a></div>
        <a className="nav-cta" href="#downloader">Get started <span>↗</span></a>
      </nav>

      <section className="hero wrap" id="downloader">
        <div className="eyebrow"><span className="pulse"/> SIMPLE VIDEO TOOLS</div>
        <h1>Your videos.<br/><span>Made accessible.</span></h1>
        <p className="hero-copy">A clean, easy-to-use workspace for videos you own or have permission to download.</p>

        <div className="download-card">
          <div className="tabs" role="tablist" aria-label="Choose platform">
            <button className={platform === "youtube" ? "tab active" : "tab"} onClick={() => {setPlatform("youtube"); setNotice("");}}><Youtube size={18}/> YouTube</button>
            <button className={platform === "tiktok" ? "tab active" : "tab"} onClick={() => {setPlatform("tiktok"); setNotice("");}}><span className="tiktok-mark">♪</span> TikTok</button>
            <button className={platform === "myvideo" ? "tab active" : "tab"} onClick={() => {setPlatform("myvideo"); setNotice("");}}><Video size={18}/> My videos</button>
          </div>
          <label className="input-label" htmlFor="video-url">{platform === "myvideo" ? "Your authorized media URL" : `Paste ${platform === "youtube" ? "YouTube" : "TikTok"} video link`}</label>
          <div className="url-row">
            <Link2 size={19} className="url-icon"/>
            <input id="video-url" value={url} onChange={(e) => {setUrl(e.target.value); setNotice("");}} placeholder="https://..." />
            <button className="paste-btn" onClick={pasteLink}><Clipboard size={16}/> Paste</button>
          </div>
          <button className="primary-btn" onClick={handleCheck}>Check link <ArrowDownToLine size={18}/></button>
          {notice && <div className="notice" role="status">{notice}</div>}
          {detected && <div className="detected"><CheckCircle2 size={16}/> Recognized {detected === "youtube" ? "YouTube" : "TikTok"} URL</div>}
          <div className="safe-note"><ShieldCheck size={15}/> Only use content you own or are authorized to download.</div>
        </div>

        <div className="trust-row"><span><CheckCircle2 size={15}/> No account required for link checking</span><span><CheckCircle2 size={15}/> Mobile friendly</span><span><CheckCircle2 size={15}/> Privacy-conscious design</span></div>
      </section>

      <section className="features wrap" id="how">
        <div className="section-heading"><span className="eyebrow">HOW IT WORKS</span><h2>Three simple steps</h2><p>The starter validates links only. Actual platform processing requires an approved integration.</p></div>
        <div className="feature-grid">
          <article className="feature"><div className="feature-icon"><Link2/></div><span className="step">01</span><h3>Paste a link</h3><p>Choose a platform and enter the URL of content you are allowed to use.</p></article>
          <article className="feature"><div className="feature-icon"><ShieldCheck/></div><span className="step">02</span><h3>Check access</h3><p>The app validates the URL and, in a future authorized workflow, checks available permissions.</p></article>
          <article className="feature"><div className="feature-icon"><ArrowDownToLine/></div><span className="step">03</span><h3>Get your file</h3><p>Download media you own or have explicit permission to download, where supported.</p></article>
        </div>
      </section>

      <section className="policy wrap" id="legal">
        <div className="policy-icon"><ShieldCheck size={23}/></div>
        <div><h2>Respect creators and platform rules</h2><p>This website does not bypass platform restrictions, scrape protected services, or download third-party content without authorization. YouTube API access does not itself grant permission to download audiovisual content. Platform integrations must follow each provider’s terms and applicable copyright law.</p></div>
      </section>

      <section className="faq wrap" id="faq">
        <div className="section-heading"><span className="eyebrow">NEED TO KNOW</span><h2>Frequently asked questions</h2></div>
        <details><summary>Can I download any YouTube or TikTok video?</summary><p>No. Only download content you own or have permission to download, using methods permitted by the relevant platform.</p></details>
        <details><summary>Is this a finished downloader?</summary><p>This is the frontend starter. It validates links but does not fetch or download media yet. Authorized integrations and backend processing must be added separately.</p></details>
        <details><summary>Can I host this on a free plan?</summary><p>You can deploy the initial frontend on a provider’s free tier, subject to its current limits. Media storage and processing may require paid infrastructure.</p></details>
      </section>

      <footer className="footer wrap"><a className="brand" href="#"><span className="brand-icon"><ArrowDownToLine size={19}/></span> Dual<span>Downloader</span></a><span>© {new Date().getFullYear()} DualDownloader. Independent project; not affiliated with YouTube or TikTok.</span><a href="mailto:hello@example.com">Contact</a></footer>
    </main>
  );
}