"""
Builds the results email for the Cloud & AI Rapid Assessment.

The email is worked out here from the visitor's answers. Nothing typed into the
form is copied into it except a plain first name, so the form can't be used to
send someone else's text (spam, links) from our address.

Questions and advice come from assets/assessment-data.js, shared with the page.
"""
from __future__ import annotations

import html
import json
import re
from pathlib import Path

DATA_FILE = Path(__file__).resolve().parent.parent / "assets" / "assessment-data.js"
esc = html.escape
WHATSAPP = "https://wa.me/61405342017"
SITE = "https://mjenzi.cloud"


def load() -> dict:
    src = DATA_FILE.read_text(encoding="utf-8")
    return json.loads(src.split("window.ASSESSMENT =", 1)[1].strip().rstrip(";"))


def safe_first_name(name: str) -> str:
    first = (name.split() or [""])[0]
    return first if len(first) <= 30 and re.fullmatch(r"[^\W\d_]+(?:['’-][^\W\d_]+)*", first) else ""


def score(data) -> dict | None:
    """Same sums as assessment.html. Returns None if there are no usable answers."""
    if not isinstance(data, dict) or not isinstance(data.get("answers"), dict):
        return None
    a = load()
    answers = data["answers"]
    goals = [g for g in a["goals"] if g in data["goals"]] if isinstance(data.get("goals"), list) else []
    dims, total, answered = [], 0, 0
    for d in a["dims"]:
        vals = [answers.get(f"{d['key']}_{i}") for i in range(len(d["qs"]))]
        vals = [v for v in vals if type(v) is int and 0 <= v <= 3]
        total += len(d["qs"])
        answered += len(vals)
        dims.append({**d, "answered": len(vals), "score": int(sum(vals) / (len(d["qs"]) * 3) * 100 + .5)})
    done = [d for d in dims if d["answered"]]
    if not done:
        return None
    overall = int(sum(d["score"] for d in done) / len(done) + .5)
    level = [lv for lv in a["levels"] if overall >= lv[0]][-1]
    ranked = sorted(dims, key=lambda d: d["score"])
    actions = ranked[:4]
    if "Adopt AI / GenAI" in goals and not any(d["key"] == "ai" for d in actions):
        actions = actions + [d for d in dims if d["key"] == "ai"]
    pts: dict[str, int] = {}

    def add(name, n):
        pts[name] = pts.get(name, 0) + n
    for i, d in enumerate(ranked[:3]):
        for s in d["svc"]:
            add(s, 3 - i)
    if "Adopt AI / GenAI" in goals:
        add("Mjenzi AI", 3)
    if "Improve security" in goals:
        add("Mjenzi Cloud (backup & security)", 3)
    if "Migrate from on-prem" in goals or "Cut infrastructure cost" in goals:
        add("Mjenzi Cloud", 3)
    if "Disaster recovery" in goals:
        add("Mjenzi Cloud (backup & security)", 3)
    country = data.get("country")
    return {"dims": dims, "overall": overall, "level": level[1], "level_text": level[3],
            "answered": answered, "total": total, "actions": actions, "goals": goals,
            "services": sorted(pts, key=lambda k: -pts[k])[:5],
            "region": a["regions"].get(country if isinstance(country, str) else "", a["regions"]["OT"])}


def build(name: str, reference: str, data, followup: bool, how: str = "") -> tuple[str, str, str] | None:
    """-> (subject, plain text, HTML), or None if the answers can't be scored."""
    r = score(data)
    if not r:
        return None
    first = safe_first_name(name)
    hello = f"Hello {first}," if first else "Hello,"
    ref = reference if re.fullmatch(r"MJZ-AS-\d{8}-[A-Z0-9]{1,4}", reference) else ""
    based = "" if r["answered"] == r["total"] else f" This is based on {r['answered']} of {r['total']} questions."
    if followup:
        by = {"Phone": " by phone", "WhatsApp": " on WhatsApp", "Email": " by email"}.get(how, "")
        next_title = "Your follow-up call"
        next_text = (f"You asked for a free 30-minute call. An engineer will contact you{by} to agree a time, "
                     "usually within one business day. To suggest a time now, just reply to this email.")
    else:
        next_title = "Want to talk it through?"
        next_text = ("An engineer can walk you through these results on a free 30-minute call. "
                     "Reply to this email with a time that suits you, or message us on WhatsApp.")
    why = ("You received this email because this address was entered on the assessment at mjenzi.cloud. "
           "If that wasn't you, you can ignore it.")
    subject = f"Your Cloud & AI assessment results: {r['overall']}/100 ({r['level']})"

    def shown(d):
        return f"{d['score']}/100" if d["answered"] else "Not answered"

    t = [hello, "", "Thank you for completing the Mjenzi Cloud & AI Rapid Assessment. Here are your results.", "",
         f"OVERALL READINESS: {r['overall']}/100 ({r['level']})", r["level_text"] + based, "", "SCORE BY AREA"]
    t += [f"- {d['name']}: {shown(d)}" for d in r["dims"]]
    t += ["", "YOUR PRIORITY ACTIONS"]
    for i, d in enumerate(r["actions"], 1):
        t += [f"{i}. {d['rec'][0]} ({d['name']})", f"   {d['rec'][1]}"]
    t += ["", "RECOMMENDED REGION", f"Primary: {r['region']['pop']}", f"Disaster recovery: {r['region']['dr']}",
          r["region"]["law"] + " This is general guidance, not legal advice.", "",
          "SERVICES THAT FIT", *[f"- {s}" for s in r["services"]], "",
          next_title.upper(), next_text, f"WhatsApp: {WHATSAPP}", "", "The Mjenzi Cloud team", SITE, "", "--",
          (f"Reference: {ref}. " if ref else "") + why, f"Privacy: {SITE}/privacy.html"]

    font = "font-family:Arial,Helvetica,sans-serif;"
    h2 = f'style="{font}font-size:18px;line-height:24px;color:#1a1a24;margin:30px 0 10px"'
    p = f'style="{font}font-size:15px;line-height:23px;color:#3a3a4a;margin:0 0 12px"'
    bars = "".join(
        f'<tr><td style="{font}font-size:14px;color:#1a1a24;padding:7px 12px 7px 0;width:38%">{esc(d["name"])}</td>'
        f'<td width="40%" style="padding:7px 0"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#e1e1e6"><tr>'
        + (f'<td width="{d["score"]}%" height="10" style="background:#ffe600;font-size:0;line-height:10px">&nbsp;</td>' if d["score"] else "")
        + ('<td height="10" style="font-size:0;line-height:10px">&nbsp;</td>' if d["score"] < 100 else "")
        + f'</tr></table></td><td align="right" style="{font}font-size:14px;color:#3a3a4a;padding:7px 0 7px 12px;white-space:nowrap">{shown(d)}</td></tr>'
        for d in r["dims"])
    acts = "".join(f'<li style="margin:0 0 14px"><b style="color:#1a1a24">{esc(d["rec"][0])}</b> ({esc(d["name"])})<br>{esc(d["rec"][1])}</li>'
                   for d in r["actions"])
    svcs = "".join(f"<li>{esc(s)}</li>" for s in r["services"])
    ul = f'style="{font}font-size:15px;line-height:23px;color:#3a3a4a;margin:0;padding-left:22px"'
    h = f"""<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>{esc(subject)}</title></head>
<body style="margin:0;padding:0;background:#f0f0f3"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:20px 10px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff">
<tr><td style="background:#1a1a24;padding:22px 26px;{font}font-size:20px;font-weight:bold;color:#ffffff"><span style="color:#ffe600">Mjenzi</span> Cloud</td></tr>
<tr><td style="padding:26px">
<p {p}>{esc(hello)}</p><p {p}>Thank you for completing the Mjenzi Cloud &amp; AI Rapid Assessment. Here are your results.</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#ffe600"><tr><td style="padding:18px 20px;{font}color:#1a1a24">
<div style="font-size:14px">Overall readiness</div><div style="font-size:34px;line-height:42px;font-weight:bold">{r['overall']}/100</div><div style="font-size:16px;font-weight:bold">{esc(r['level'])}</div></td></tr></table>
<p {p[:-1]};padding-top:14px">{esc(r['level_text'] + based)}</p>
<h2 {h2}>Score by area</h2><table role="presentation" width="100%" cellpadding="0" cellspacing="0">{bars}</table>
<h2 {h2}>Your priority actions</h2><ol {ul}>{acts}</ol>
<h2 {h2}>Recommended region</h2><p {p}><b>Primary:</b> {esc(r['region']['pop'])}<br><b>Disaster recovery:</b> {esc(r['region']['dr'])}</p>
<p {p}>{esc(r['region']['law'])} This is general guidance, not legal advice.</p>
<h2 {h2}>Services that fit</h2><ul {ul}>{svcs}</ul>
<h2 {h2}>{esc(next_title)}</h2><p {p}>{esc(next_text)}</p>
<table role="presentation" cellpadding="0" cellspacing="0"><tr><td style="background:#1a1a24;padding:12px 20px"><a href="{WHATSAPP}" style="{font}font-size:15px;font-weight:bold;color:#ffe600;text-decoration:none">Message us on WhatsApp</a></td></tr></table>
<p {p[:-1]};padding-top:22px">The Mjenzi Cloud team<br><a href="{SITE}" style="color:#1a1a24">mjenzi.cloud</a></p>
</td></tr><tr><td style="padding:16px 26px;border-top:1px solid #e1e1e6;{font}font-size:12px;line-height:18px;color:#5c5c68">{('Reference: ' + ref + '. ') if ref else ''}{esc(why)} <a href="{SITE}/privacy.html" style="color:#5c5c68">Privacy policy</a></td></tr>
</table></td></tr></table></body></html>"""
    return subject, "\n".join(t) + "\n", h
