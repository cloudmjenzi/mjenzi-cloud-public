// Mjenzi Cloud — shared header, footer and small helpers
(function () {
  const page = document.body.dataset.page || "home";
  const logo = `
    <svg class="logo-mark" viewBox="0 0 40 40" aria-hidden="true">
      <defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#ffe600"/><stop offset="1" stop-color="#ffe600"/></linearGradient></defs>
      <rect x="1" y="1" width="38" height="38" rx="11" fill="url(#lg)"/>
      <path d="M10 28V13l10 9 10-9v15" fill="none" stroke="#1a1a24" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`;

  const links = [
    ["cloud", "/cloud.html", "Cloud"],
    ["ai", "/ai.html", "AI"],
    ["soc", "/esoc.html", "SOC"],
    ["infra", "/infrastructure.html", "Infrastructure"],
    ["fde", "/#fde", "FDE"],
    ["start", "/#start", "Plan &amp; price"],
    ["blog", "/blog/", "Blog"],
  ];
  // Tool pages light up "Plan & price"
  const active = { assessment: "start", sizing: "start", cloudconfig: "start" }[page] || page;

  const header = document.createElement("header");
  header.className = "site-header";
  header.innerHTML = `
    <div class="wrap nav">
      <a class="logo" href="/" aria-label="Mjenzi Cloud home">${logo}<span>Mjenzi<small>Cloud</small></span></a>
      <nav class="nav-links" id="navLinks" aria-label="Main">
        ${links.map(([k, h, t]) => `<a href="${h}" class="${k === active ? "active" : ""}">${t}</a>`).join("")}
      </nav>
      <div class="nav-cta">
        <a class="btn btn-ghost btn-sm btn-wa" href="https://wa.me/61405342017" target="_blank" rel="noopener" aria-label="WhatsApp us on +61 405 342 017" title="WhatsApp +61 405 342 017"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2c0 1.3.9 2.5 1.1 2.7.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/></svg><span>WhatsApp</span></a>
        <a class="btn btn-primary btn-sm" href="/#contact">Talk to us</a>
        <button class="menu-btn" aria-label="Open menu" aria-expanded="false" id="menuBtn">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
        </button>
      </div>
    </div>`;
  document.body.prepend(header);

  const footer = document.createElement("footer");
  footer.className = "site-footer";
  footer.innerHTML = `
    <div class="wrap">
      <div class="footer-grid">
        <div>
          <a class="logo" href="/">${logo}<span>Mjenzi<small>Cloud</small></span></a>
          <p style="margin-top:14px;max-width:340px"><i>Mjenzi</i> is Swahili for <b>builder</b>. We build cloud, AI and server infrastructure for Africa and Australia: use ours, or we build yours.</p>
          <p style="margin:0 0 6px">KE <a href="tel:+254719897190">+254 719 897 190</a> · AU <a href="tel:+61405342017">+61 405 342 017</a> · ZA <a href="tel:+27791448066">+27 79 144 8066</a> · BW <a href="tel:+26775535900">+267 75 535 900</a></p>
          <p style="margin:0"><a href="https://wa.me/61405342017" target="_blank" rel="noopener">WhatsApp</a> · <a href="mailto:kinyua@mjenzi.cloud">kinyua@mjenzi.cloud</a></p>
        </div>
        <div>
          <h4>What we do</h4>
          <ul>
            <li><a href="/cloud.html">Cloud</a></li>
            <li><a href="/ai.html">AI &amp; GPUs</a></li>
            <li><a href="/infrastructure.html">Servers &amp; infrastructure</a></li>
            <li><a href="/esoc.html">eSOC: managed security</a></li>
            <li><a href="/#fde">FDE: engineers &amp; consulting</a></li>
            <li><a href="/cloud.html#partners">Resell our cloud</a></li>
            <li><a href="/esoc.html#resell">Resell our SOC</a></li>
          </ul>
        </div>
        <div>
          <h4>Plan &amp; price</h4>
          <ul>
            <li><a href="/assessment.html">5-minute assessment</a></li>
            <li><a href="/cloud-config.html">Price a cloud setup</a></li>
            <li><a href="/sizing.html">Size servers &amp; GPUs</a></li>
          </ul>
        </div>
        <div>
          <h4>Company</h4>
          <ul>
            <li><a href="/#network">Locations</a></li>
            <li><a href="/#customers">Customers</a></li>
            <li><a href="/blog/">Blog</a></li>
            <li><a href="/#contact">Contact</a></li>
            <li><a href="/privacy.html">Privacy Policy</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© ${new Date().getFullYear()} Mjenzi Technologies. All rights reserved.</span>
        <span>Sydney · Canberra · Nairobi · Johannesburg · Gaborone</span>
      </div>
    </div>`;
  document.body.append(footer);

  const btn = document.getElementById("menuBtn");
  const nl = document.getElementById("navLinks");
  btn.addEventListener("click", () => {
    const open = nl.classList.toggle("open");
    btn.setAttribute("aria-expanded", String(open));
  });
  nl.addEventListener("click", (e) => { if (e.target.tagName === "A") nl.classList.remove("open"); });

  // Reveal on scroll
  const io = "IntersectionObserver" in window ? new IntersectionObserver((es) => {
    es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.12 }) : null;
  document.querySelectorAll(".reveal").forEach((el) => io ? io.observe(el) : el.classList.add("in"));
})();

// Shared helpers
window.Mjenzi = {
  fmt(n, d = 0) { return Number(n).toLocaleString("en-AU", { maximumFractionDigits: d, minimumFractionDigits: d }); },
  download(name, text, type = "text/csv") {
    const blob = new Blob([text], { type });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  },
  csv(rows) { return rows.map((r) => r.map((c) => `"${String(c ?? "").replace(/"/g, '""')}"`).join(",")).join("\n"); },
  esc(s) { return String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); },
  ref(prefix) { const d = new Date(); return `${prefix}-${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`; },

  // Form backend. Set window.MJENZI_API before common.js loads if the API lives on another host.
  API: window.MJENZI_API || "/api/submit",

  // POST a submission. Resolves {ok:true} or {ok:false, error, offline}.
  async submit(payload) {
    if (location.protocol === "file:") return { ok: false, offline: true, error: "Form server not reachable." };
    try {
      const res = await fetch(this.API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const body = await res.json().catch(() => ({}));
      if (res.ok && body.ok) return { ok: true, id: body.id, results: body.results };
      return { ok: false, offline: res.status >= 500 || res.status === 404, error: body.error || "Something went wrong. Please try again." };
    } catch (e) {
      return { ok: false, offline: true, error: "Form server not reachable." };
    }
  },

  mailto(subject, body) {
    location.href = `mailto:kinyua@mjenzi.cloud?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  },

  // Modal that collects contact details, then submits a tool result.
  // opts: { type, title, intro, reference, summary: () => string, data: () => object }
  // Optional: company (prefill), submitLabel, followup (true adds call preferences; assessment only)
  leadDialog(opts) {
    let dlg = document.getElementById("leadDlg");
    if (!dlg) {
      dlg = document.createElement("dialog");
      dlg.id = "leadDlg";
      dlg.className = "lead-dlg";
      document.body.appendChild(dlg);
    }
    dlg.innerHTML = `
      <form method="dialog" class="lead-form" novalidate>
        <button type="button" class="dlg-x" aria-label="Close">✕</button>
        <h3>${this.esc(opts.title)}</h3>
        <p>${this.esc(opts.intro || "Leave your details and a Mjenzi engineer will get back to you, usually within one business day.")}</p>
        <div class="field-row">
          <div class="field"><label for="ld-name">Name</label><input id="ld-name" name="name" required autocomplete="name"></div>
          <div class="field"><label for="ld-company">Company</label><input id="ld-company" name="company" autocomplete="organization" value="${this.esc(opts.company || "")}"></div>
        </div>
        <div class="field-row">
          <div class="field"><label for="ld-email">Work email</label><input id="ld-email" name="email" type="email" required autocomplete="email"></div>
          <div class="field"><label for="ld-phone">Phone</label><input id="ld-phone" name="phone" type="tel" autocomplete="tel"></div>
        </div>
        ${opts.followup ? `<div class="field-row">
          <div class="field"><label for="ld-how">Contact me by</label><select id="ld-how" name="contact_method"><option>Phone</option><option>WhatsApp</option><option>Email</option></select></div>
          <div class="field"><label for="ld-when">Best day or time (optional)</label><input id="ld-when" name="best_time" maxlength="60" placeholder="e.g. Tuesday morning, Nairobi time"></div>
        </div>` : ""}
        <div class="field"><label for="ld-msg">Anything else we should know? (optional)</label><textarea id="ld-msg" name="message" rows="3"></textarea></div>
        <div class="hp" aria-hidden="true"><label for="ld-web">Website</label><input id="ld-web" name="website" tabindex="-1" autocomplete="off"></div>
        <p class="form-status" role="status" aria-live="polite"></p>
        <div class="actions"><button type="submit" class="btn btn-primary">${this.esc(opts.submitLabel || "Send to Mjenzi")}</button><button type="button" class="btn btn-ghost dlg-cancel">Cancel</button></div>
        <p class="hint">${opts.reference ? `Reference ${this.esc(opts.reference)} · ` : ""}We use your details only to respond to you. See our <a href="/privacy.html" target="_blank" style="text-decoration:underline">Privacy Policy</a>.</p>
      </form>`;
    const form = dlg.querySelector("form");
    const close = () => dlg.close();
    dlg.querySelector(".dlg-x").onclick = close;
    dlg.querySelector(".dlg-cancel").onclick = close;
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const f = new FormData(form);
      const payload = {
        type: opts.type, reference: opts.reference,
        name: f.get("name"), company: f.get("company"), email: f.get("email"), phone: f.get("phone"),
        message: f.get("message"), website: f.get("website"),
        summary: opts.summary(), data: opts.data ? opts.data() : null,
      };
      if (opts.type === "assessment") Object.assign(payload, { followup: !!opts.followup, contact_method: f.get("contact_method"), best_time: f.get("best_time") });
      if (opts.followup && payload.contact_method !== "Email" && !String(payload.phone || "").trim()) {
        const s = form.querySelector(".form-status");
        s.className = "form-status err"; s.textContent = "Please add a phone number so we can reach you, or choose Email.";
        form.querySelector("#ld-phone").focus();
        return;
      }
      const done = await this.handleSubmit(form, payload, `${opts.title} ${opts.reference || ""}`.trim());
      if (done && opts.type === "assessment") { form.querySelector('[type="submit"]').remove(); form.querySelector(".dlg-cancel").textContent = "Close"; }
      else if (done) setTimeout(close, 2200);
    });
    dlg.showModal();
    dlg.querySelector("#ld-name").focus();
  },

  thanks(p, results) {
    if (p.type !== "assessment") return "Thanks! We've received it and will be in touch shortly.";
    const call = p.followup ? " An engineer will contact you to arrange your call, usually within one business day." : "";
    if (results === "sending") return `Thanks! Your results are on their way to ${p.email}. If they don't arrive in a few minutes, check your spam folder.${call}`;
    return `Thanks! We've received your assessment, but we couldn't email you a copy. You can print or save the results from this page.${call}`;
  },

  // Shared submit flow: validate, post, show status; offer email if the server is unreachable.
  async handleSubmit(form, payload, mailSubject) {
    const status = form.querySelector(".form-status");
    const btn = form.querySelector('button[type="submit"]');
    status.className = "form-status";
    if (!String(payload.name || "").trim() || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(String(payload.email || "").trim())) {
      status.textContent = "Please enter your name and a valid email address.";
      status.classList.add("err");
      return false;
    }
    btn.disabled = true; const label = btn.textContent; btn.textContent = "Sending…";
    const r = await this.submit(payload);
    btn.disabled = false; btn.textContent = label;
    if (r.ok) {
      status.textContent = this.thanks(payload, r.results);
      status.classList.add("ok");
      form.reset();
      return true;
    }
    status.classList.add("err");
    if (r.offline) {
      status.innerHTML = `We couldn't reach our server. <a href="#" class="mail-fallback">Send it by email instead</a>.`;
      status.querySelector(".mail-fallback").onclick = (e) => {
        e.preventDefault();
        const body = [`Name: ${payload.name}`, `Company: ${payload.company || "-"}`, `Email: ${payload.email}`, `Phone: ${payload.phone || "-"}`,
          payload.topic ? `Topic: ${payload.topic}` : "", "", payload.message || "", payload.summary ? "\n" + payload.summary : ""].filter((x) => x !== "").join("\n");
        this.mailto(mailSubject, body);
      };
    } else status.textContent = r.error;
    return false;
  },
};
