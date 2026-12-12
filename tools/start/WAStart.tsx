// @ts-nocheck
// West Apadana client start page (/start). Private onboarding questionnaire sent in the deposit welcome email.
// Answers go to the hidden Framer form "Onboarding relay" on this page, which emails them to info@westapadana.com.
import * as React from "react"

const GOLD = "#C6A66A", INK = "#101010", IVORY = "#F2EDE4"

const STEPS = [
    {
        k: "You", t: "First, the basics.", s: "So I know who I’m building for.",
        q: [
            { id: "contact_name", l: "Your name", ph: "First and last name", one: true, req: true },
            { id: "email", l: "Your email", ph: "you@business.com", one: true, req: true, type: "email" },
            { id: "business", l: "Business name", ph: "As it should appear on the site", one: true, req: true },
        ],
    },
    {
        k: "Business", t: "Your business, as customers see it.", s: "Exactly what should appear on the site.",
        q: [
            { id: "q1_details", l: "Locations, service area, hours, phone and email for the site", ph: "e.g. 123 Main St, Clermont. We serve Lake County. Mon–Fri 8–5. (352) 555-0100. hello@…" },
            { id: "q2_links", l: "Your current website and social media links", ph: "Paste any links you have, or write “none”" },
            { id: "q3_approver", l: "Who approves the final site? Their name and email, if it isn’t you", ph: "e.g. Just me" },
        ],
    },
    {
        k: "Goals", t: "What the site needs to do.", s: "This shapes every page.",
        q: [
            { id: "q4_action", l: "What should visitors do first?", ph: "e.g. Call us, book online, request a quote" },
            { id: "q5_customers", l: "Who are your best customers, and what do they usually need?", ph: "A sentence or two is perfect" },
            { id: "q6_highlight", l: "Which services should stand out, and why do customers choose you?", ph: "What makes you the obvious choice" },
        ],
    },
    {
        k: "Pages", t: "Pages and features.", s: "What goes where.",
        q: [
            { id: "q7_pages", l: "Which pages or sections matter most? Anything to keep, change or drop from your current site?", ph: "e.g. Services and reviews matter most. Drop the old blog." },
            { id: "q8_forms", l: "Where should form messages go? Share your booking link if you have one.", ph: "Email address, booking link, or “let’s discuss”" },
            { id: "q9_required", l: "Anything that has to be on the site? Licenses, notices, required details", ph: "e.g. ASE certified, license number, warranty terms" },
        ],
    },
    {
        k: "Look", t: "How it should look and feel.", s: "Share what you like. I’ll make it yours.",
        q: [
            { id: "q10_feel", l: "How should the site feel? Up to three websites you like, and what you like about each", ph: "e.g. Clean and modern. I like apple.com for the big photos." },
            { id: "q11_brand", l: "Brand colors, fonts or guidelines?", ph: "e.g. Navy and orange from our logo, or “none yet”" },
            { id: "q12_content", l: "What’s ready to send: logo, photos, text, reviews? What’s still missing?", ph: "Upload the files with the link in your welcome email" },
        ],
    },
    {
        k: "Timing", t: "Last few questions.", s: "Then I can get started.",
        q: [
            { id: "q13_access", l: "Who manages your domain and current website? Which companies?", ph: "e.g. GoDaddy for the domain, my nephew built the site on Wix" },
            { id: "q14_timing", l: "Any deadline or event? When can you review the first design?", ph: "e.g. Before our spring sale. I’m free most afternoons." },
            { id: "q15_other", l: "Anything else I should know?", ph: "Optional" },
        ],
    },
]

const CSS = `
.wst{--g:${GOLD};--i:${IVORY};--k:${INK};background:var(--k);color:var(--i);font-family:'DM Sans',system-ui,sans-serif;min-height:100vh;width:100%;box-sizing:border-box;-webkit-font-smoothing:antialiased}
.wst *{box-sizing:border-box}
.wst .top{display:flex;justify-content:space-between;align-items:center;padding:28px clamp(20px,5vw,64px)}
.wst .logo{font-family:'Dela Gothic One',sans-serif;font-size:18px;letter-spacing:.02em;color:var(--i);text-decoration:none}
.wst .logo span{color:var(--g)}
.wst .mono{font-family:'DM Mono',monospace;font-size:11px;letter-spacing:.24em;text-transform:uppercase;color:var(--g)}
.wst .wrap{max-width:720px;margin:0 auto;padding:24px clamp(20px,5vw,40px) 96px}
.wst .bar{display:flex;gap:6px;margin:8px 0 40px}
.wst .bar i{flex:1;height:3px;border-radius:2px;background:rgba(242,237,228,.12);transition:background .4s}
.wst .bar i.on{background:var(--g)}
.wst h1{font-family:'Dela Gothic One',sans-serif;font-weight:400;font-size:clamp(34px,6vw,56px);line-height:1.04;letter-spacing:-.01em;margin:14px 0 12px}
.wst h1 em{font-style:normal;color:var(--g)}
.wst .sub{font-size:17px;line-height:1.55;color:rgba(242,237,228,.68);margin:0 0 36px;max-width:560px}
.wst label{display:block;margin:0 0 26px}
.wst .lb{display:block;font-size:15px;font-weight:500;line-height:1.45;margin-bottom:10px}
.wst .lb b{color:var(--g);font-weight:500}
.wst input,.wst textarea{width:100%;background:rgba(242,237,228,.04);border:1px solid rgba(242,237,228,.14);border-radius:10px;color:var(--i);font:inherit;font-size:16px;line-height:1.5;padding:14px 16px;outline:none;transition:border-color .2s,background .2s}
.wst textarea{min-height:96px;resize:vertical}
.wst input::placeholder,.wst textarea::placeholder{color:rgba(242,237,228,.32)}
.wst input:focus,.wst textarea:focus{border-color:var(--g);background:rgba(198,166,106,.06)}
.wst .err{color:#E8A08A;font-size:14px;margin:-8px 0 18px}
.wst .nav{display:flex;justify-content:space-between;align-items:center;gap:16px;margin-top:12px}
.wst button{font:inherit;cursor:pointer;border:0}
.wst .go{background:var(--g);color:var(--k);font-weight:700;font-size:13px;letter-spacing:.16em;text-transform:uppercase;padding:18px 28px;border-radius:4px;transition:background .2s,transform .2s}
.wst .go:hover{background:#D4B87F}
.wst .go:disabled{opacity:.6;cursor:default}
.wst .bk{background:none;color:rgba(242,237,228,.6);font-size:14px;padding:12px 0}
.wst .bk:hover{color:var(--i)}
.wst .note{font-size:13px;color:rgba(242,237,228,.45);margin-top:28px;line-height:1.5}
.wst .done{text-align:left;padding-top:40px}
.wst .fade{animation:wstIn .5s cubic-bezier(.2,.7,.2,1)}
@keyframes wstIn{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){.wst .fade{animation:none}}
`

function relay(d) {
    if (typeof window === "undefined") return Promise.resolve(false)
    const f = document.querySelector('form[data-framer-name="Onboarding relay"]')
    if (!f) { console.error("[wa] onboarding relay: form not found"); return Promise.resolve(false) }
    for (const [k, v] of Object.entries(d)) {
        const el = f.querySelector('[name="' + k + '"]'); if (!el) continue
        const proto = el.tagName === "TEXTAREA" ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype
        Object.getOwnPropertyDescriptor(proto, "value").set.call(el, v || "")
        el.dispatchEvent(new Event("input", { bubbles: true })); el.dispatchEvent(new Event("change", { bubbles: true }))
    }
    if (!window.__waStartFetch) {
        window.__waStartFetch = true
        const orig = window.fetch.bind(window)
        window.fetch = function (input, init) {
            const p = orig(input, init)
            const url = typeof input === "string" ? input : (input && input.url) || String(input || "")
            if (window.__waStartWait && /\/forms\/v\d+\/forms\/[^/]+\/submit/.test(url)) {
                const done = window.__waStartWait; window.__waStartWait = null
                p.then((r) => done(!!(r && r.ok)), () => done(false))
            }
            return p
        }
    }
    const res = new Promise((resolve) => {
        const t = setTimeout(() => { window.__waStartWait = null; resolve(false) }, 15000)
        window.__waStartWait = (ok) => { clearTimeout(t); resolve(ok) }
    })
    const btn = f.querySelector('button, [type="submit"]')
    if (f.requestSubmit) f.requestSubmit(btn && btn.type === "submit" ? btn : undefined); else if (btn) btn.click()
    return res
}

export default function WAStart(props) {
    const [step, setStep] = React.useState(0)
    const [v, setV] = React.useState({})
    const [err, setErr] = React.useState("")
    const [state, setState] = React.useState("form") // form | sending | done | failed
    const top = React.useRef(null)

    React.useEffect(() => {
        if (typeof window === "undefined") return
        const p = new URLSearchParams(window.location.search)
        const pre = {}
        if (p.get("n")) pre.contact_name = p.get("n")
        if (p.get("e")) pre.email = p.get("e")
        if (p.get("b")) pre.business = p.get("b")
        setV((o) => ({ ...pre, ...o }))
    }, [])

    const set = (id) => (e) => setV({ ...v, [id]: e.target.value })
    const scrollUp = () => { if (top.current) top.current.scrollIntoView({ behavior: "smooth", block: "start" }) }

    const next = async () => {
        const S = STEPS[step]
        const miss = S.q.filter((q) => q.req && !(v[q.id] || "").trim())
        if (miss.length) { setErr("Please fill in " + miss.map((q) => q.l.toLowerCase()).join(", ") + "."); return }
        if (S.q.some((q) => q.type === "email") && !/^\S+@\S+\.\S+$/.test((v.email || "").trim())) { setErr("Please check your email address."); return }
        setErr("")
        if (step < STEPS.length - 1) { setStep(step + 1); scrollUp(); return }
        setState("sending")
        const data = { ...v, submitted_from: "westapadana.com/start" }
        const ok = await relay(data)
        setState(ok ? "done" : "failed"); scrollUp()
    }

    const S = STEPS[step]
    const first = (v.contact_name || "").trim().split(/\s+/)[0]

    return (
        <div className="wst" ref={top} style={props.style}>
            <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,700&family=Dela+Gothic+One&display=swap" />
            <style>{CSS}</style>
            <div className="top">
                <a className="logo" href="https://westapadana.com">West <span>Apadana</span></a>
                <span className="mono">{state === "done" ? "Received" : "Project questionnaire"}</span>
            </div>
            <div className="wrap">
                {state === "done" ? (
                    <div className="done fade">
                        <div className="mono">All set</div>
                        <h1>Thank you{first ? ", " + first : ""}. <em>I’ve got it.</em></h1>
                        <p className="sub">Your answers are in. If you haven’t yet, upload your logo, photos and any text with the link in your welcome email. Once I have your files, I start designing.</p>
                        <p className="sub">Questions? Just reply to any of my emails, or write to <a href="mailto:info@westapadana.com" style={{ color: GOLD }}>info@westapadana.com</a>.</p>
                    </div>
                ) : (
                    <div className="fade" key={step}>
                        <div className="mono">{v.business ? v.business + " · " : ""}Step {step + 1} of {STEPS.length} · {S.k}</div>
                        <div className="bar">{STEPS.map((_, i) => <i key={i} className={i <= step ? "on" : ""} />)}</div>
                        <h1>{S.t}</h1>
                        <p className="sub">{S.s}{step === 1 ? " Short answers are fine. If you’re not sure yet, write “let’s discuss.”" : ""}</p>
                        {S.q.map((q) => (
                            <label key={q.id}>
                                <span className="lb">{q.l}{q.req ? <b> *</b> : null}</span>
                                {q.one
                                    ? <input type={q.type || "text"} value={v[q.id] || ""} placeholder={q.ph} onChange={set(q.id)} autoComplete={q.type === "email" ? "email" : "on"} />
                                    : <textarea value={v[q.id] || ""} placeholder={q.ph} onChange={set(q.id)} />}
                            </label>
                        ))}
                        {err ? <p className="err">{err}</p> : null}
                        {state === "failed" ? <p className="err">That didn’t go through. Please try again, or email your answers to info@westapadana.com.</p> : null}
                        <div className="nav">
                            {step > 0 ? <button className="bk" onClick={() => { setErr(""); setStep(step - 1); scrollUp() }}>← Back</button> : <span />}
                            <button className="go" disabled={state === "sending"} onClick={next}>
                                {step < STEPS.length - 1 ? "Continue →" : state === "sending" ? "Sending…" : "Send my answers →"}
                            </button>
                        </div>
                        {step === 0 ? <p className="note">About 10 minutes. Your answers only go to me, Farnam, and are used for your website project.</p> : null}
                    </div>
                )}
            </div>
        </div>
    )
}
