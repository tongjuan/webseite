// Alle Texte (DE / 简体中文) an einer Stelle. Das Deutsche steht zusätzlich im HTML (für Suchmaschinen und ohne JavaScript).
// Kontaktdaten und Öffnungszeiten: hier ersetzen.
const CONTACT = { phone: "+4915251574920", email: "info@tongjuanmassage.de", whatsapp: "4915251574920" };
// Öffnungszeiten je Wochentag (0 = Sonntag) als Liste von Zeitfenstern, Stunden als Dezimalzahl. Fehlender Tag = geschlossen.
const HOURS = { 1: [[17, 20]], 2: [[17, 20]], 3: [[9, 15], [17, 20]], 4: [[9, 15], [17, 20]], 5: [[9, 15], [17, 20]] };

const I18N = {
  de: {
    title: "Massage in Asperg – J&J Wellness Massage",
    description: "Persönliche Massagen in ruhiger Atmosphäre in Asperg. Beratung auf Deutsch und Chinesisch. Termin anfragen per Telefon, WhatsApp oder E-Mail.",
    skip: "Zum Inhalt springen", brand: "J&J Wellness Massage",
    "nav.services": "Leistungen", "nav.process": "Ablauf", "nav.studio": "Studio", "nav.faq": "Fragen", "nav.contact": "Kontakt",
    "cta.book": "Termin anfragen", "cta.call": "Anrufen", "cta.wa": "WhatsApp", "cta.bookShort": "Termin",
    "open.fallback": "Öffnungszeiten siehe unten", "open.open": "Heute geöffnet bis {t} Uhr", "open.from": "Heute geöffnet ab {t} Uhr",
    "open.opensAt": "Heute geschlossen · öffnet {d} um {t} Uhr",
    "hero.h1a": "Massage in Asperg:", "hero.h1b": "Zeit zum Loslassen",
    "hero.lead": "Persönliche Massagen in ruhiger Atmosphäre. Beratung auf Deutsch und Chinesisch.",
    "hero.alt": "Massage-Behandlung auf einer Liege mit weißen Tüchern",
    
    "proof.qual": "Massageausbildung in Shanghai · 17 Jahre Berufserfahrung",
    "proof.since": "Neu eröffnet in Asperg", "proof.serious": "Seriöse Wellness- und Entspannungsmassage",
    "services.title": "Leistungen & Preise", "services.note": "Preise in Euro. Gutscheine auf Anfrage.",
    "services.legal": "Meine Massagen dienen der Entspannung und dem Wohlbefinden und ersetzen keine ärztliche Behandlung.",
    "svc.ask": "Anfragen",
    "services.online": "„Anfragen“ öffnet die Online-Buchung bei Cal.com. Ein Termin gilt erst, wenn ich ihn bestätigt habe.",
    "book.online": "Online-Termin wählen", "book.alt": "Oder schreiben Sie mir über das Formular.",
    "grp1": "25 Minuten",
    "svc1.name": "Rückenmassage",
    "svc2.name": "Beinmassage",
    "svc3.name": "Fußreflexzonenmassage",
    "svc4.name": "Kopfmassage",
    "svc5.name": "Kindermassage",
    "svc6.name": "Ganzkörperpeeling",
    "grp2": "50 bis 60 Minuten",
    "svc7.name": "Hot-Schokoladen-Massage",
    "svc8.name": "Honigmassage",
    "svc9.name": "Klassische Ganzkörpermassage",
    "svc10.name": "Schwangerenmassage",
    "grp3": "90 Minuten",
    "svc11.name": "Hot-Stone-Massage",
    "svc12.name": "Lomi-Lomi-Massage",
    "svc13.name": "Ayurveda-Massage",
    "dur25": "25 Min.",
    "dur50": "50 Min.",
    "dur60": "60 Min.",
    "dur90": "90 Min.",
    "nav.about": "Über mich",
    "about.title": "Über mich",
    "about.p1": "Nach meiner langjährigen Tätigkeit in Shanghai war ich vier Jahre bei milk&honey in Deutschland als Masseurin tätig. Während dieser Zeit konnte ich viele Stammkunden betreuen und wertvolle Erfahrungen sammeln. Besonders gefreut habe ich mich über das Vertrauen und die positiven Rückmeldungen meiner Kunden.",
    "about.p2": "Heute freue ich mich, meine Erfahrung und Leidenschaft unter meinem eigenen Namen J&J Wellness Massage in Asperg im Landkreis Ludwigsburg einzubringen.",
    "about.p3": "Ich habe eine professionelle Massageausbildung in Shanghai, China, absolviert und verfüge über ein entsprechendes Zertifikat mit deutscher Übersetzung. Zusätzlich habe ich 200 Unterrichtsstunden an Fortbildungen in den Bereichen Kinder-Tuina und Akupressurmassage absolviert.",
    "about.p4": "Mit 17 Jahren Berufserfahrung verbinde ich fundierte Fachkenntnisse mit persönlicher Betreuung und viel Einfühlungsvermögen.",
    "svc5.note": "Ab 1 Jahr. Unter 12 Jahren nur in Begleitung der Eltern.",
    "svc10.note": "20. bis 38. Schwangerschaftswoche. Bitte 10 Minuten früher kommen, um den Anamnesebogen auszufüllen.",
    "contact.bell": "Bitte bei „Liu Tongjuan“ klingeln.",
    "process.title": "So läuft Ihr Besuch ab",
    "step1.h": "Ankommen", "step1.p": "Sie werden begrüßt und bekommen Zeit zum Ankommen.",
    "step2.h": "Kurzes Gespräch", "step2.p": "Vor der Behandlung kläre ich mit Ihnen Ihre Wünsche und die gewünschte Druckstärke. Fragen können Sie auch vorab telefonisch stellen.",
    "step3.h": "Behandlung", "step3.p": "Sie liegen bedeckt und warm, ich arbeite in Ruhe.",
    "step4.h": "Nachruhen", "step4.p": "Zeit zum Ausruhen, bevor Sie in den Alltag zurückgehen.",
    
    
    "studio.title": "Das Studio", "studio.text": "Die Räumlichkeiten befinden sich in der Filsstraße 7 in Asperg.",
    "studio.alt1": "Behandlungsraum mit weiß bezogener Massageliege, blauen Kissen, Grünpflanze und Buddha-Figur", "studio.alt2": "Ätherische Öle, Kerzen und Eukalyptus auf einem Holzregal", "studio.alt3": "Kerzen, Handtücher und Frangipani-Blüten",
    
    
    "gift.title": "Gutschein verschenken", "gift.text": "Ein Gutschein für Ruhe: auf Anfrage als Karte oder PDF.", "gift.cta": "Gutschein anfragen",
    "faq.title": "Häufige Fragen",
    q1: "Was ziehe ich an?", a1: "Die Unterhose bleibt immer an. Während der Behandlung sind Sie mit Handtüchern bedeckt.",
    q2: "Wie lange dauert ein Termin?", a2: "Je nach Behandlung 25 bis 90 Minuten, plus Zeit zum Ankommen.",
    q3: "Wie sage ich einen Termin ab?", a3: "Bitte sagen Sie spätestens 24 Stunden vorher telefonisch oder per Nachricht ab.",
    q4: "Welche Zahlungsarten gibt es?", a4: "Bar, Überweisung oder PayPal.",
    q5: "Beraten Sie auch auf Chinesisch?", a5: "Ja, Beratung und Behandlung auf Deutsch und Chinesisch.",
    q6: "Bieten Sie ausschließlich seriöse Massagen an?", a6: "Ja. Ich biete Wellness- und Entspannungsmassagen an, keine erotischen Dienstleistungen.",
    q7: "Ersetzt eine Massage die ärztliche Behandlung?", a7: "Nein. Meine Massagen dienen der Entspannung und dem Wohlbefinden und ersetzen keine ärztliche Behandlung.",
    "book.title": "Termin anfragen", "book.lead": "Schreiben Sie mir Ihren Wunsch. Ich melde mich, um den Termin zu bestätigen.",
    "book.hint": "Ihre Angaben werden als E-Mail oder WhatsApp-Nachricht vorbereitet. Gesendet wird erst, wenn Sie in Ihrem Programm auf Senden klicken.",
    "book.or": "Lieber direkt sprechen?",
    "f.name": "Name", "f.contact": "Telefon oder E-Mail", "f.svc": "Behandlung", "f.open": "Noch offen", "f.gift": "Gutschein",
    "f.when": "Wunschtermin (z. B. Mittwoch Nachmittag)", "f.msg": "Nachricht (optional)",
    "f.errName": "Bitte geben Sie Ihren Namen an.", "f.errContact": "Bitte geben Sie eine Telefonnummer oder E-Mail-Adresse an.", "f.errFormat": "Das sieht nicht nach einer Telefonnummer oder E-Mail-Adresse aus.",
    "f.mail": "Per E-Mail senden", "f.wa": "Per WhatsApp senden", "mail.subject": "Terminanfrage", "mail.hello": "Guten Tag, ich möchte gern einen Termin anfragen:",
    "f.sent": "Ihre Anfrage ist vorbereitet. Hat sich kein E-Mail-Programm oder WhatsApp geöffnet?", "f.copy": "Text kopieren", "f.orcall": "Oder anrufen:",
    "f.copied": "Kopiert. Sie können den Text jetzt in eine Nachricht einfügen.",
    "contact.title": "Kontakt & Anfahrt", "contact.address": "Adresse", "contact.addressText": "Filsstraße 7, 71679 Asperg", "contact.map": "In Karte öffnen",
    "contact.reach": "Anreise", "contact.reachText": "Buslinie 433 bis Haltestelle Saarstraße, von dort 5 Minuten zu Fuß. Kostenlose Parkplätze gibt es an der Straße.", "contact.ways": "Erreichbar über",
    "contact.hours": "Öffnungszeiten", d1: "Montag", d2: "Dienstag", d3: "Mittwoch", d4: "Donnerstag", d5: "Freitag", d6: "Samstag", d0: "Sonntag",
    "hours.closed": "geschlossen",
    "footer.copy": "© J&J Wellness Massage", "footer.imprint": "Impressum", "footer.privacy": "Datenschutz",
    days: ["Sonntag", "Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag"]
  },
  zh: {
    title: "Asperg按摩 – J&J Wellness Massage",
    description: "Asperg宁静舒适的专业按摩。提供德语和中文咨询。可通过电话、WhatsApp 或邮件预约。",
    skip: "跳到内容", brand: "J&J Wellness Massage",
    "nav.services": "服务项目", "nav.process": "流程", "nav.studio": "环境", "nav.faq": "常见问题", "nav.contact": "联系我",
    "cta.book": "预约咨询", "cta.call": "致电", "cta.wa": "WhatsApp", "cta.bookShort": "预约",
    "open.fallback": "营业时间见下方", "open.open": "今日营业至 {t}", "open.from": "今日 {t} 开始营业",
    "open.opensAt": "今日休息 · {d} {t} 开门",
    "hero.h1a": "Asperg按摩：", "hero.h1b": "让身心真正放松",
    "hero.lead": "在宁静的环境中享受专业按摩。提供德语和中文咨询。",
    "hero.alt": "躺在铺有白色毛巾的按摩床上接受按摩",
    
    "proof.qual": "上海专业按摩培训 · 17 年从业经验",
    "proof.since": "Asperg新店开业", "proof.serious": "正规养生放松按摩",
    "services.title": "服务项目与价格", "services.note": "价格单位为欧元。可咨询礼品券。",
    "services.legal": "我的按摩用于放松身心、提升舒适感，不能替代医疗。",
    "svc.ask": "咨询",
    "services.online": "点击“咨询”会打开 Cal.com 在线预约页面（项目名称为德语）。经我确认后预约才生效。",
    "book.online": "在线选择时间", "book.alt": "也可以通过表单给我留言。",
    "grp1": "25 分钟",
    "svc1.name": "背部按摩",
    "svc2.name": "腿部按摩",
    "svc3.name": "足底反射按摩",
    "svc4.name": "头部按摩",
    "svc5.name": "儿童按摩",
    "svc6.name": "全身去角质",
    "grp2": "50 至 60 分钟",
    "svc7.name": "热巧克力按摩",
    "svc8.name": "蜂蜜按摩",
    "svc9.name": "经典全身按摩",
    "svc10.name": "孕妇按摩",
    "grp3": "90 分钟",
    "svc11.name": "热石按摩",
    "svc12.name": "夏威夷 Lomi Lomi 按摩",
    "svc13.name": "阿育吠陀按摩",
    "dur25": "25 分钟",
    "dur50": "50 分钟",
    "dur60": "60 分钟",
    "dur90": "90 分钟",
    "nav.about": "关于我",
    "about.title": "关于我",
    "about.p1": "在上海从事多年按摩工作后，我在德国的 milk&honey 担任按摩师四年。这期间我服务了许多老顾客，积累了宝贵经验。顾客的信任和好评让我格外高兴。",
    "about.p2": "如今，我很高兴能以自己的品牌 J&J Wellness Massage，在路德维希堡县的 Asperg 继续发挥我的经验与热情。",
    "about.p3": "我在中国上海完成了专业按摩培训，持有相应证书及德语译本。此外，我还完成了 200 课时的小儿推拿和穴位按压按摩进修。",
    "about.p4": "凭借 17 年的从业经验，我将扎实的专业知识与贴心的个人服务和细致的体谅结合在一起。",
    "svc5.note": "1 岁起。12 岁以下须由父母陪同。",
    "svc10.note": "孕 20 周至 38 周。请提前 10 分钟到达，填写健康问询表。",
    "contact.bell": "请按门铃上写有 “Liu Tongjuan” 的按钮。",
    "process.title": "到店流程",
    "step1.h": "到达", "step1.p": "我会迎接您，并给您时间安顿下来。",
    "step2.h": "简短沟通", "step2.p": "按摩前我会与您确认您的需求和喜欢的力度。如有问题，也可以提前打电话咨询。",
    "step3.h": "按摩", "step3.p": "您会被毛巾覆盖，温暖舒适，我安静地为您服务。",
    "step4.h": "静养", "step4.p": "在回到日常生活之前，安静休息片刻。",
    
    
    "studio.title": "店内环境", "studio.text": "店面位于 Asperg 的 Filsstraße 7。",
    "studio.alt1": "按摩室：铺着白色床单的按摩床、蓝色靠垫、绿植和佛像", "studio.alt2": "木架上的精油、蜡烛和桉树叶", "studio.alt3": "蜡烛、毛巾和鸡蛋花",
    
    
    "gift.title": "赠送礼品券", "gift.text": "把宁静作为礼物：可制作成卡片或 PDF。", "gift.cta": "咨询礼品券",
    "faq.title": "常见问题",
    q1: "需要穿什么？", a1: "内裤全程保留。按摩时会用毛巾覆盖。",
    q2: "一次需要多长时间？", a2: "视项目而定，25 至 90 分钟，另有到店安顿的时间。",
    q3: "如何取消预约？", a3: "请至少提前 24 小时通过电话或留言取消。",
    q4: "支持哪些付款方式？", a4: "现金、银行转账或 PayPal。",
    q5: "可以用中文沟通吗？", a5: "可以，提供德语和中文咨询与服务。",
    q6: "您只提供正规按摩吗？", a6: "是的。我只提供养生放松按摩，不提供任何色情服务。",
    q7: "按摩能替代医疗吗？", a7: "不能。我的按摩用于放松身心、提升舒适感，不能替代医疗。",
    "book.title": "预约咨询", "book.lead": "请告诉我您的需求，我会联系您确认时间。",
    "book.hint": "您填写的信息会生成一封邮件或 WhatsApp 消息，只有在您点击发送后才会发出。",
    "book.or": "更想直接沟通？",
    "f.name": "姓名", "f.contact": "电话或邮箱", "f.svc": "项目", "f.open": "尚未确定", "f.gift": "礼品券",
    "f.when": "期望时间（例如：周三下午）", "f.msg": "留言（可选）",
    "f.errName": "请填写您的姓名。", "f.errContact": "请填写电话号码或邮箱地址。", "f.errFormat": "这看起来不像电话号码或邮箱地址。",
    "f.mail": "通过邮件发送", "f.wa": "通过 WhatsApp 发送", "mail.subject": "预约咨询", "mail.hello": "您好，我想咨询预约：",
    "f.sent": "您的咨询已生成。如果没有打开邮件程序或 WhatsApp：", "f.copy": "复制文字", "f.orcall": "或直接致电：",
    "f.copied": "已复制。您现在可以把文字粘贴到消息中。",
    "contact.title": "联系与交通", "contact.address": "地址", "contact.addressText": "Filsstraße 7，71679 Asperg", "contact.map": "在地图中打开",
    "contact.reach": "交通", "contact.reachText": "乘 433 路公交车到 Saarstraße 站，步行 5 分钟。街道旁有免费停车位。", "contact.ways": "联系方式",
    "contact.hours": "营业时间", d1: "周一", d2: "周二", d3: "周三", d4: "周四", d5: "周五", d6: "周六", d0: "周日",
    "hours.closed": "休息",
    "footer.copy": "© J&J Wellness Massage", "footer.imprint": "法律声明（Impressum）", "footer.privacy": "隐私政策",
    days: ["周日", "周一", "周二", "周三", "周四", "周五", "周六"]
  }
};

let lang = "de";
const t = key => I18N[lang][key];
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const isMain = !!document.getElementById("book-form");

// Öffnungsstatus in Berliner Zeit
function berlinNow() {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Berlin", weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(new Date());
  const get = type => parts.find(p => p.type === type).value;
  return { day: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday")), hour: Number(get("hour")) % 24 + Number(get("minute")) / 60 };
}
const fmt = h => { const hh = Math.floor(h), mm = Math.round((h - hh) * 60); return String(hh).padStart(2, "0") + ":" + String(mm).padStart(2, "0"); };

function renderOpenStatus() {
  const el = document.getElementById("open-status"), chip = document.getElementById("open-chip");
  if (!el) return;
  const { day, hour } = berlinNow(), today = HOURS[day] || [];
  const now = today.find(([from, to]) => hour >= from && hour < to), later = today.find(([from]) => hour < from);
  let text = null;
  if (now) text = t("open.open").replace("{t}", fmt(now[1]));
  else if (later) text = t("open.from").replace("{t}", fmt(later[0]));
  else {
    for (let i = 1; i <= 7; i++) { const d = (day + i) % 7; if (HOURS[d]) { text = t("open.opensAt").replace("{d}", t("days")[d]).replace("{t}", fmt(HOURS[d][0][0])); break; } }
  }
  el.textContent = text || t("open.fallback");
  if (chip) chip.classList.toggle("is-open", !!now);
  document.querySelectorAll("#hours-table tr").forEach(tr => {
    const td = tr.querySelector("[data-hours]"); if (!td) return;
    const d = Number(td.dataset.hours), h = HOURS[d];
    if (h) td.innerHTML = h.map(([from, to]) => fmt(from) + " – " + fmt(to)).join("<br>");
    tr.classList.toggle("today", d === day);
  });
}

function render(next) {
  lang = next;
  document.documentElement.lang = lang === "zh" ? "zh-CN" : "de";
  if (isMain) {
    document.title = t("title");
    const meta = document.querySelector('meta[name="description"]'); if (meta) meta.content = t("description");
  }
  document.querySelectorAll("[data-i18n]").forEach(el => { const v = t(el.dataset.i18n); if (typeof v === "string") el.textContent = v; });
  document.querySelectorAll("[data-i18n-alt]").forEach(el => { const v = t(el.dataset.i18nAlt); if (typeof v === "string") el.alt = v; });
  document.querySelectorAll(".lang button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
  renderOpenStatus();
  try { localStorage.setItem("lang", lang); } catch (e) {}
}

function initialLang() {
  const q = new URLSearchParams(location.search).get("lang");
  if (q in I18N) return q;
  try { const s = localStorage.getItem("lang"); if (s in I18N) return s; } catch (e) {}
  return (navigator.language || "").toLowerCase().startsWith("zh") ? "zh" : "de";
}

document.querySelectorAll(".lang button").forEach(b => b.addEventListener("click", () => render(b.dataset.lang)));
render(initialLang());
setInterval(renderOpenStatus, 60000);

// ?fotos: zeigt an jedem Foto-Platz, welches echte Foto dorthin gehört (siehe fotoliste.html)
if (new URLSearchParams(location.search).has("fotos")) document.body.classList.add("show-fotos");

// Kopf: am Handy nach etwas Scrollen nur noch die erste Zeile (Name, Sprache)
const onScroll = () => document.body.classList.toggle("compact", window.scrollY > 60);
window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

// Aktiver Menüpunkt
const navLinks = [...document.querySelectorAll(".main-nav a")];
const sections = navLinks.map(a => document.querySelector(a.getAttribute("href"))).filter(Boolean);
if (sections.length && "IntersectionObserver" in window) {
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    navLinks.forEach(a => { if (a.getAttribute("href") === "#" + e.target.id) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); });
  }), { rootMargin: "-35% 0px -60% 0px" });
  sections.forEach(s => io.observe(s));
}

// Anfragen-Knöpfe an den Leistungen wählen die Behandlung im Formular vor
const form = document.getElementById("book-form");
document.querySelectorAll("[data-book]").forEach(btn => btn.addEventListener("click", () => {
  const sel = document.getElementById("f-svc"); if (sel) sel.value = btn.dataset.book;
  document.getElementById("termin").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
  setTimeout(() => document.getElementById("f-name").focus({ preventScroll: true }), 400);
}));

// Terminanfrage ohne Server: bereitet eine E-Mail oder WhatsApp-Nachricht vor; mit Ausweg, falls sich nichts öffnet
let lastBody = "";
function fieldError(id, msg) {
  const input = document.getElementById(id), err = document.getElementById(id + "-err");
  input.setAttribute("aria-invalid", msg ? "true" : "false");
  err.hidden = !msg; err.textContent = msg || "";
  return !msg;
}
const looksLikeContact = v => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v) || v.replace(/\D/g, "").length >= 6;

if (form) form.addEventListener("submit", e => {
  e.preventDefault();
  const v = id => form.querySelector("#" + id).value.trim();
  const nameOk = fieldError("f-name", v("f-name") ? "" : t("f.errName"));
  const contact = v("f-contact");
  const contactOk = fieldError("f-contact", !contact ? t("f.errContact") : (looksLikeContact(contact) ? "" : t("f.errFormat")));
  if (!nameOk || !contactOk) { form.querySelector(nameOk ? "#f-contact" : "#f-name").focus(); return; }
  const svc = form.querySelector("#f-svc"), svcText = svc.value ? svc.options[svc.selectedIndex].textContent : "";
  const lines = [t("mail.hello"), "", t("f.name") + ": " + v("f-name"), t("f.contact") + ": " + contact];
  if (svcText) lines.push(t("f.svc") + ": " + svcText);
  if (v("f-when")) lines.push(t("f.when").replace(/\s*[（(].*$/, "") + ": " + v("f-when"));
  if (v("f-msg")) lines.push("", v("f-msg"));
  lastBody = lines.join("\n");
  const result = document.getElementById("f-result");
  result.hidden = false; document.getElementById("f-copied").hidden = true;
  if (e.submitter && e.submitter.dataset.channel === "wa") window.open("https://wa.me/" + CONTACT.whatsapp + "?text=" + encodeURIComponent(lastBody), "_blank", "noopener");
  else location.href = "mailto:" + CONTACT.email + "?subject=" + encodeURIComponent(t("mail.subject")) + "&body=" + encodeURIComponent(lastBody);
});
const copyBtn = document.getElementById("f-copy");
if (copyBtn) copyBtn.addEventListener("click", async () => {
  try { await navigator.clipboard.writeText(lastBody); }
  catch (e) { const ta = document.createElement("textarea"); ta.value = lastBody; document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); } catch (e2) {} ta.remove(); }
  document.getElementById("f-copied").hidden = false;
});
["f-name", "f-contact"].forEach(id => { const el = document.getElementById(id); if (el) el.addEventListener("input", () => fieldError(id, "")); });
