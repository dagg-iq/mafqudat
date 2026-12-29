'use strict';
/* =========================================================
   مفقودات — انشر شنو تحتاج، أو اطلب صاحب مهنة
   بدون تسجيل دخول: كل شخص يكتب اسمه ورقمه مرة وحدة بجهازه.
   البيانات:
   - إذا config.js فيه إعدادات Supabase: قاعدة بيانات مشتركة للكل
   - غير ذلك: نسخة تجربة، البيانات تنحفظ على نفس الجهاز
   ========================================================= */
{
const CITIES = ['بغداد','البصرة','نينوى','أربيل','النجف','كربلاء','بابل','الأنبار','ديالى','ذي قار','ميسان','واسط','صلاح الدين','كركوك','القادسية','المثنى','دهوك','السليمانية','حلبجة'];
const PART_CATS = ['سيارات وقطع غيار','موبايلات وإلكترونيات','حاسبات ولابتوبات','أجهزة منزلية','أثاث وديكور','عدد وأدوات','ملابس وإكسسوارات','أخرى'];
const PROFESSIONS = ['كهربائي','سباك','نجار','حداد','صباغ','ميكانيكي','فني تبريد وتكييف','فني موبايلات','فني حاسبات','فني ستلايت وإنترنت','بنّاء','لحّام','عامل تنظيف','نقل وتحميل','أخرى'];
const CONDITIONS = ['جديد أو مستعمل','جديد فقط','مستعمل نظيف'];
const QUICK = ['عندي اللي تحتاجه','شكد السعر؟','وين موقعك بالضبط؟','متى تگدر؟','أرسلّي رقمك'];

const ic = {
  plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  tool:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z"/></svg>',
  box:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M21 8l-9-5-9 5v8l9 5 9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/></svg>',
  user:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>',
  chat:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg>',
  phone:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>',
  wa:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.2.2-.9.9-.9 2.2s.9 2.5 1 2.7c.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.7-.4z"/></svg>',
  pin:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>',
  send:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4z"/></svg>',
  back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18l6-6-6-6"/></svg>',
  search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>',
  check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>',
  trash:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/></svg>',
  edit:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>',
  heart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 21s-7.5-4.6-9.5-9.3C1 8 3.4 4 7.2 4c2 0 3.6 1.1 4.8 2.8C13.2 5.1 14.8 4 16.8 4 20.6 4 23 8 21.5 11.7 19.5 16.4 12 21 12 21z"/></svg>',
  share:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg>',
  copy:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h8"/></svg>',
  swap:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3l4 4-4 4M21 7H7M7 21l-4-4 4-4M3 17h14"/></svg>'
};

/* ---------- أدوات صغيرة ---------- */
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
const initial = n => esc((String(n || '?').trim()[0]) || '?');
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
};
function timeAgo(ms) {
  const s = Math.floor((Date.now() - ms) / 1000);
  if (s < 60) return 'الآن';
  const m = Math.floor(s / 60); if (m < 60) return `قبل ${m} دقيقة`;
  const h = Math.floor(m / 60); if (h < 24) return `قبل ${h} ساعة`;
  const d = Math.floor(h / 24); if (d < 30) return `قبل ${d} يوم`;
  return new Date(ms).toLocaleDateString('ar-IQ');
}
function waNumber(p) {
  let d = String(p).replace(/\D/g, '');
  if (d.startsWith('00')) d = d.slice(2);
  else if (d.startsWith('0')) d = '964' + d.slice(1);
  return d;
}
const telHref = p => 'tel:' + String(p).replace(/[^\d+]/g, '');
const validPhone = p => /^\+?[\d\s-]{7,20}$/.test(p);
const safeImg = s => typeof s === 'string' && s.startsWith('data:image/');
let toastTimer;
function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 2600);
}
function options(list, sel, first) {
  return (first != null ? `<option value="">${esc(first)}</option>` : '') +
    list.map(x => `<option ${x === sel ? 'selected' : ''}>${esc(x)}</option>`).join('');
}
function compressImage(file, max = 900, quality = 0.7) {
  return new Promise((res, rej) => {
    const img = new Image(); const url = URL.createObjectURL(file);
    img.onload = () => {
      const s = Math.min(1, max / Math.max(img.width, img.height));
      const c = document.createElement('canvas');
      c.width = Math.round(img.width * s); c.height = Math.round(img.height * s);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url); res(c.toDataURL('image/jpeg', quality));
    };
    img.onerror = () => { URL.revokeObjectURL(url); rej(new Error('ما گدرنا نقرأ الصورة')); };
    img.src = url;
  });
}

/* =========================================================
   طبقة البيانات: Supabase (مشتركة للكل، بدون تسجيل)
   كل جهاز عنده رقم ومفتاح سري ينحفظ تلقائياً، والسيرفر يتأكد منه
   قبل أي تعديل. التحديث يصير تلقائياً كل كم ثانية.
   ========================================================= */
function SupabaseBackend(cfg) {
  const base = cfg.supabaseUrl.replace(/\/$/, '') + '/rest/v1/';
  const headers = { apikey: cfg.supabaseKey, 'Content-Type': 'application/json' };
  let uid = '', secret = '';
  const pollers = new Set();
  async function rest(path, opt = {}) {
    const r = await fetch(base + path, { ...opt, headers: { ...headers, ...(opt.headers || {}) } });
    if (!r.ok) {
      const t = await r.text();
      let msg = t; try { msg = JSON.parse(t).message || t; } catch {}
      if (/too many posts/.test(msg)) msg = 'نشرت هواية بهالساعة، جرّب بعدين';
      else if (/too fast/.test(msg)) msg = 'لحظة، دز رسائل أبطأ شوية';
      else if (/not allowed/.test(msg)) msg = 'ما مسموح';
      throw new Error(msg.slice(0, 160));
    }
    const t = await r.text(); return t ? JSON.parse(t) : null;
  }
  const rpc = (fn, args = {}) => rest('rpc/' + fn, { method: 'POST', body: JSON.stringify({ p_uid: uid, p_secret: secret, ...args }) });
  const ms = v => v ? new Date(v).getTime() : Date.now();
  const mapPost = r => ({ id: r.id, kind: r.kind, title: r.title, category: r.category, desc: r.descr, condition: r.condition, city: r.city, area: r.area,
    budget: r.budget, phone: r.phone, image: r.image, urgent: r.urgent, status: r.status, ownerId: r.owner_id, ownerName: r.owner_name, createdAt: ms(r.created_at) });
  const mapPro = r => ({ id: r.owner_id, ownerId: r.owner_id, name: r.name, profession: r.profession, years: r.years, city: r.city, area: r.area,
    phone: r.phone, desc: r.descr, available: r.available, createdAt: ms(r.created_at) });
  const mapChat = r => ({ id: r.id, members: r.members, names: r.names || {}, phones: r.phones || {}, topic: r.topic, lastText: r.last_text,
    lastFrom: r.last_from, read: r.read || {}, updatedAt: ms(r.updated_at) });
  const mapMsg = r => ({ id: r.id, from: r.from_uid, text: r.text, createdAt: ms(r.created_at) });

  // يجيب البيانات كل فترة، ويبلّغ بس إذا تغيّرت
  function poll(fetcher, every, cb, onErr) {
    let last = '', stopped = false, timer = null, busy = false, fails = 0;
    const run = async () => {
      if (stopped || busy) return; busy = true;
      try {
        const data = await fetcher(); const key = JSON.stringify(data);
        fails = 0; if (key !== last) { last = key; cb(data); }
      } catch (e) { console.warn(e); if (++fails === 2 && onErr) onErr(e); }
      busy = false;
      if (!stopped) { clearTimeout(timer); timer = setTimeout(run, document.hidden ? every * 4 : every); }
    };
    const p = { run: () => { clearTimeout(timer); run(); } };
    pollers.add(p); run();
    return () => { stopped = true; clearTimeout(timer); pollers.delete(p); };
  }
  const kick = () => pollers.forEach(p => p.run());
  document.addEventListener('visibilitychange', () => { if (!document.hidden) kick(); });
  const after = async pr => { const r = await pr; kick(); return r; };
  const netErr = () => toast('تعذر الاتصال، تأكد من الإنترنت');

  return {
    demo: false,
    async init() {
      uid = store.get('mafqudat_uid', ''); secret = store.get('mafqudat_secret', '');
      const rnd = n => Array.from(crypto.getRandomValues(new Uint8Array(n)), b => b.toString(36).padStart(2, '0')).join('').slice(0, n * 2);
      if (!/^[A-Za-z0-9_-]{8,64}$/.test(uid) || !secret || secret.length < 24) {
        uid = 'u_' + rnd(10); secret = rnd(20); store.set('mafqudat_uid', uid); store.set('mafqudat_secret', secret);
      }
      return uid;
    },
    watchPosts: cb => poll(async () => (await rest('posts?select=*&order=created_at.desc&limit=300')).map(mapPost), 12000, cb, netErr),
    addPost: p => after(rpc('add_post', { p })),
    updatePost: (id, patch) => after(rpc('update_post', { p_id: id, p: patch })),
    deletePost: id => after(rpc('delete_post', { p_id: id })),
    watchPros: cb => poll(async () => (await rest('pros?select=*&order=created_at.desc&limit=500')).map(mapPro), 25000, cb),
    savePro: (_u, p) => after(rpc('save_pro', { p })),
    updatePro: (_u, patch) => after(rpc('set_pro_available', { p_available: !!patch.available })),
    deletePro: () => after(rpc('delete_pro')),
    watchChats: (_u, cb) => poll(async () => (await rpc('my_chats')).map(mapChat), 5000, cb),
    openChat: (me, other, topic) => after(rpc('open_chat', { p_other: other.uid, p_name: me.name, p_other_name: other.name || 'مستخدم', p_phone: me.phone || '', p_topic: topic || '' })),
    watchMessages: (id, cb) => poll(async () => (await rpc('chat_messages', { p_chat: id })).map(mapMsg), 2500, cb),
    sendMessage: (id, _me, text) => after(rpc('send_message', { p_chat: id, p_text: text })),
    markRead: id => rpc('mark_read', { p_chat: id })
  };
}

/* =========================================================
   طبقة البيانات: نسخة التجربة (على نفس الجهاز)
   ========================================================= */
function LocalBackend() {
  const KEY = 'mafqudat_demo_v2';
  const listeners = new Set();
  let db = store.get(KEY, null);
  if (!db || !Array.isArray(db.posts)) { db = seedData(); store.set(KEY, db); }
  const emit = () => listeners.forEach(f => { try { f(); } catch (e) { console.error(e); } });
  const save = () => {
    try { localStorage.setItem(KEY, JSON.stringify(db)); }
    catch (e) { if (e && e.name === 'QuotaExceededError') throw new Error('مساحة الجهاز ممتلئة، جرّب صورة أصغر'); }
    emit();
  };
  window.addEventListener('storage', e => { if (e.key === KEY) { db = store.get(KEY, db); emit(); } });
  const sub = fn => { fn(); listeners.add(fn); return () => listeners.delete(fn); };
  const nid = () => Math.random().toString(36).slice(2, 9) + Date.now().toString(36);
  const strip = ({ messages, ...rest }) => rest;
  return {
    demo: true,
    async init() {
      let uid = store.get('mafqudat_uid', '');
      if (!uid) { uid = 'u_' + nid(); store.set('mafqudat_uid', uid); }
      return uid;
    },
    newIdentity() { const uid = 'u_' + nid(); store.set('mafqudat_uid', uid); return uid; },
    watchPosts: cb => sub(() => cb(db.posts.slice())),
    async addPost(p) { db.posts.unshift({ ...p, id: nid(), createdAt: Date.now() }); try { save(); } catch (e) { db.posts.shift(); throw e; } },
    async updatePost(id, patch) { const p = db.posts.find(x => x.id === id); if (p) { Object.assign(p, patch); save(); } },
    async deletePost(id) { db.posts = db.posts.filter(x => x.id !== id); save(); },
    watchPros: cb => sub(() => cb(Object.values(db.pros))),
    async savePro(uid, p) { db.pros[uid] = { ...p, id: uid, ownerId: uid, createdAt: Date.now() }; save(); },
    async updatePro(uid, patch) { if (db.pros[uid]) { Object.assign(db.pros[uid], patch); save(); } },
    async deletePro(uid) { delete db.pros[uid]; save(); },
    watchChats: (uid, cb) => sub(() => cb(Object.values(db.chats).filter(c => c.members.includes(uid)).map(strip).sort((a, b) => b.updatedAt - a.updatedAt))),
    async openChat(me, other, topic) {
      const members = [me.uid, other.uid].sort(); const id = members.join('_');
      const c = db.chats[id] || (db.chats[id] = { id, members, names: {}, phones: {}, messages: [], read: {}, updatedAt: Date.now() });
      c.names[me.uid] = me.name; c.names[other.uid] = other.name;
      if (me.phone) { c.phones = c.phones || {}; c.phones[me.uid] = me.phone; }
      if (topic) c.topic = topic;
      save(); return id;
    },
    watchMessages: (id, cb) => sub(() => cb((db.chats[id]?.messages || []).slice())),
    async sendMessage(id, me, text) {
      const c = db.chats[id]; const now = Date.now();
      c.messages.push({ id: nid(), from: me.uid, text, createdAt: now });
      Object.assign(c, { lastText: text.slice(0, 200), lastFrom: me.uid, updatedAt: now });
      save();
    },
    async markRead(id, uid) { const c = db.chats[id]; if (!c) return; c.read = c.read || {}; c.read[uid] = Date.now(); save(); }
  };
}

function seedData() {
  const h = n => Date.now() - n * 3600e3;
  const P = (id, kind, title, category, desc, city, area, phone, ownerId, ownerName, hours, extra = {}) =>
    ({ id, kind, title, category, desc, city, area, phone, image: '', status: 'open', urgent: false, budget: '', condition: '', ownerId, ownerName, createdAt: h(hours), ...extra });
  return {
    posts: [
      P('s1', 'part', 'شاحن لابتوب Dell أصلي 65 واط', 'حاسبات ولابتوبات', 'الراس الصغير (4.5mm). أريده أصلي مو تجاري.', 'بغداد', 'الكرادة', '07700000001', 'seed_1', 'أحمد علي', 2, { budget: '25 ألف', condition: 'جديد أو مستعمل' }),
      P('s2', 'service', 'أحتاج سباك يصلّح تسريب ماي بالحمام', 'سباك', 'التسريب من تحت المغسلة، أريد اليوم إذا ممكن.', 'بغداد', 'المنصور', '', 'seed_2', 'زينب حسن', 5, { urgent: true }),
      P('s3', 'part', 'مراية جانبية يسار — كيا سبورتاج 2016', 'سيارات وقطع غيار', 'نظيفة، المستعمل ماكو مشكلة.', 'البصرة', 'العشار', '07800000003', 'seed_3', 'حسين كاظم', 9, { condition: 'مستعمل نظيف' }),
      P('s4', 'service', 'أحتاج كهربائي لتأسيس بيت جديد', 'كهربائي', 'بيت طابقين، أريد عرض سعر.', 'النجف', 'حي الأمير', '07500000004', 'seed_4', 'مصطفى جواد', 26),
      P('s5', 'part', 'ريموت تلفزيون سامسونج سمارت', 'أجهزة منزلية', 'موديل 2020، 55 إنچ.', 'كربلاء', '', '', 'seed_5', 'علي رضا', 50),
      P('s6', 'part', 'شاشة ايفون 12 أصلية', 'موبايلات وإلكترونيات', 'انكسرت الشاشة، أريد أصلية مو كوبي.', 'بغداد', 'الأعظمية', '07700000006', 'seed_6', 'نور الهدى', 1, { urgent: true, budget: '120 ألف', condition: 'جديد فقط' })
    ],
    pros: {
      seed_p1: { id: 'seed_p1', ownerId: 'seed_p1', name: 'أبو علي الكهربائي', profession: 'كهربائي', city: 'بغداد', area: 'الشعب', phone: '07800000011', years: '15', available: true, desc: 'تأسيس وصيانة كهرباء منازل، لوحات وسويچات.', createdAt: h(100) },
      seed_p2: { id: 'seed_p2', ownerId: 'seed_p2', name: 'مصطفى للسباكة', profession: 'سباك', city: 'بغداد', area: 'زيونة', phone: '07700000012', years: '8', available: true, desc: 'تصليح تسريبات، تأسيس صحيات، سخانات.', createdAt: h(120) },
      seed_p3: { id: 'seed_p3', ownerId: 'seed_p3', name: 'ورشة النجار حيدر', profession: 'نجار', city: 'البصرة', area: 'الجزائر', phone: '07500000013', years: '20', available: false, desc: 'أبواب، كاونترات مطابخ، تصليح أثاث.', createdAt: h(140) },
      seed_p4: { id: 'seed_p4', ownerId: 'seed_p4', name: 'سجاد — فني تبريد', profession: 'فني تبريد وتكييف', city: 'النجف', area: 'المركز', phone: '07800000014', years: '6', available: true, desc: 'سبليتات، تعبئة غاز، صيانة مبردات.', createdAt: h(160) }
    },
    chats: {}
  };
}

async function pickBackend() {
  const cfg = window.MAFQUDAT_CONFIG || {};
  const be = (cfg.supabaseUrl && cfg.supabaseKey) ? SupabaseBackend(cfg) : LocalBackend();
  return { be, uid: await be.init() };
}

/* =========================================================
   الواجهة
   ========================================================= */
const state = {
  uid: '', profile: store.get('mafqudat_profile', {}), favs: store.get('mafqudat_favs', []),
  posts: [], pros: [], chats: [], view: 'home', feedKind: 'part', q: '', city: '', cat: '', urgentOnly: false,
  activeChat: null, offlineFallback: false
};
let Backend = null, unsubChats = null, unsubMsgs = null, sheetKind = null, confirmResolve = null;
const lastMarked = {};
const viewEl = $('#view');
const chatEl = $('#chat');
const me = () => ({ uid: state.uid, name: state.profile.name || 'مستخدم', phone: state.profile.phone || '' });
const myPro = () => state.pros.find(p => p.ownerId === state.uid);

function setView(v) {
  state.view = v; state.q = ''; state.cat = ''; state.urgentOnly = false;
  document.querySelectorAll('.bottomnav [data-view]').forEach(b => b.classList.toggle('active', b.dataset.view === v));
  renderView(); window.scrollTo(0, 0);
}
function renderView() {
  const v = state.view;
  if (v === 'home') { viewEl.innerHTML = homeSkeleton(); renderList(); }
  else if (v === 'pros') { viewEl.innerHTML = prosSkeleton(); renderList(); }
  else if (v === 'messages') viewEl.innerHTML = messagesView();
  else viewEl.innerHTML = profileView();
}
function refresh() {
  if ((state.view === 'home' || state.view === 'pros') && $('#list')) renderList();
  else renderView();
  if (sheetKind && sheetKind.startsWith('post:')) refreshPostSheet();
}
function renderHeader() {
  const p = state.profile;
  $('#authArea').innerHTML = p.name
    ? `<button class="avatar-btn" data-act="go-profile" aria-label="حسابي"><div class="avatar sm">${initial(p.name)}</div></button>`
    : `<button class="btn small light" data-act="edit-profile">${ic.user} اكتب اسمك</button>`;
}
function empty(icon, title, text, btn = '') { return `<div class="empty">${icon}<b>${title}</b><p>${text}</p>${btn}</div>`; }
function filtersBar(cats, allLabel) {
  return `<div class="filters">
    <label class="search">${ic.search}<input id="q" type="search" placeholder="ابحث..." value="${esc(state.q)}" aria-label="بحث"></label>
    <div class="grid2"><select id="city" aria-label="المحافظة">${options(CITIES, state.city, 'كل المحافظات')}</select>
    <select id="cat" aria-label="التصنيف">${options(cats, state.cat, allLabel)}</select></div></div>`;
}
const matches = (text, q) => !q || text.toLowerCase().includes(q);
const isFav = id => state.favs.includes(id);

/* ---- الرئيسية ---- */
function homeSkeleton() {
  const part = state.feedKind === 'part';
  return `
  <section class="hero">
    <h1>تحتاج شي؟ انشره وخلّي الناس توصلك</h1>
    <p>بدل ما تلف على المحلات وتضيّع وقت، اكتب شنو تحتاج، واللي عنده يراسلك أو يتصل بيك.</p>
    <div class="hero-actions">
      <button class="btn primary" data-act="new-part">${ic.box} أحتاج قطعة</button>
      <button class="btn light" data-act="new-service">${ic.tool} أحتاج صاحب مهنة</button>
    </div>
    <div class="stats" id="stats"></div>
  </section>
  <div class="seg">
    <button data-act="kind" data-kind="part" class="${part ? 'on' : ''}">قطع مطلوبة</button>
    <button data-act="kind" data-kind="service" class="${part ? '' : 'on'}">طلبات خدمة</button>
  </div>
  ${filtersBar(part ? PART_CATS : PROFESSIONS, part ? 'كل التصنيفات' : 'كل المهن')}
  <div class="chips">
    <button data-act="urgent" class="${state.urgentOnly ? '' : 'on'}" data-v="0">الكل</button>
    <button data-act="urgent" class="${state.urgentOnly ? 'on' : ''}" data-v="1">مستعجل</button>
    ${state.profile.city ? `<button data-act="mycity" class="${state.city === state.profile.city ? 'on' : ''}">${ic.pin} ${esc(state.profile.city)}</button>` : ''}
  </div>
  <div id="list" class="list"></div>`;
}
function filteredPosts() {
  const q = state.q.trim().toLowerCase();
  return state.posts
    .filter(p => p.kind === state.feedKind && (!state.city || p.city === state.city) && (!state.cat || p.category === state.cat)
      && (!state.urgentOnly || p.urgent) && matches(`${p.title} ${p.desc || ''} ${p.area || ''} ${p.category}`, q))
    .sort((a, b) => ((a.status === 'done') - (b.status === 'done')) || (b.createdAt - a.createdAt));
}
function contactButtons(phone, uid, name, topic) {
  let h = '';
  if (phone) h += `<a class="btn call" data-act="noop" href="${esc(telHref(phone))}">${ic.phone} اتصال</a><a class="btn wa" data-act="noop" target="_blank" rel="noopener" href="https://wa.me/${waNumber(phone)}">${ic.wa} واتساب</a>`;
  h += `<button class="btn msg" data-act="chat" data-uid="${esc(uid)}" data-name="${esc(name)}" data-topic="${esc(topic)}">${ic.chat} مراسلة</button>`;
  return h;
}
function postChips(p) {
  return `<span class="chip ${p.kind === 'part' ? 'part' : 'service'}">${esc(p.category)}</span>${p.urgent && p.status !== 'done' ? '<span class="chip urgent">مستعجل</span>' : ''}${p.status === 'done' ? '<span class="chip ok">تم</span>' : ''}`;
}
function ownerActions(p) {
  const done = p.status === 'done';
  return `<button class="btn light" data-act="toggle-done" data-id="${esc(p.id)}">${done ? 'إعادة فتح' : ic.check + ' تم، حصّلته'}</button>
    <button class="btn light" data-act="edit-post" data-id="${esc(p.id)}">${ic.edit} تعديل</button>
    <button class="btn danger-light" data-act="del-post" data-id="${esc(p.id)}">${ic.trash} حذف</button>`;
}
function postCard(p) {
  const mine = p.ownerId === state.uid, done = p.status === 'done';
  const actions = mine ? ownerActions(p)
    : (done ? '<span class="muted">صاحب الطلب حصّل اللي يريده</span>' : contactButtons(p.phone, p.ownerId, p.ownerName, p.title));
  return `<article class="card ${done ? 'done' : ''}" data-act="open-post" data-id="${esc(p.id)}">
    ${safeImg(p.image) ? `<img class="thumb" src="${esc(p.image)}" alt="" loading="lazy">` : ''}
    <div class="card-body">
      <div class="row">${postChips(p)}<span class="muted push">${timeAgo(p.createdAt)}</span>
        <button class="icon-btn fav ${isFav(p.id) ? 'on' : ''}" data-act="fav" data-id="${esc(p.id)}" aria-label="حفظ">${ic.heart}</button></div>
      <h3>${esc(p.title)}</h3>
      ${p.desc ? `<p class="clamp">${esc(p.desc)}</p>` : ''}
      <div class="meta">${ic.pin}${esc(p.city)}${p.area ? '، ' + esc(p.area) : ''} · ${esc(p.ownerName)}${mine ? ' (أنت)' : ''}${p.budget ? ` · الميزانية: ${esc(p.budget)}` : ''}</div>
      <div class="actions">${actions}</div>
    </div></article>`;
}

/* ---- أصحاب المهن ---- */
function prosSkeleton() {
  return `<section class="hero">
    <h1>أصحاب المهن</h1>
    <p>كهربائي، سباك، نجار، ميكانيكي... تواصل وياهم مباشرة. وإذا عندك مهنة، سجّلها حتى الناس توصلك.</p>
    <div class="hero-actions"><button class="btn primary" data-act="new-pro">${ic.plus} ${myPro() ? 'تعديل ملفي المهني' : 'سجّل مهنتك'}</button>
    <button class="btn light" data-act="new-service">${ic.tool} انشر طلب خدمة</button></div>
  </section>
  ${filtersBar(PROFESSIONS, 'كل المهن')}
  <div class="chips">
    <button data-act="urgent" class="${state.urgentOnly ? '' : 'on'}" data-v="0">الكل</button>
    <button data-act="urgent" class="${state.urgentOnly ? 'on' : ''}" data-v="1">متاح الآن</button>
  </div>
  <div id="list" class="list"></div>`;
}
function proCard(p) {
  const mine = p.ownerId === state.uid;
  return `<article class="card pro"><div class="avatar">${initial(p.name)}</div>
    <div class="card-body">
      <div class="row"><h3>${esc(p.name)}</h3><span class="chip service">${esc(p.profession)}</span>${p.available ? '<span class="chip avail">متاح الآن</span>' : ''}</div>
      <div class="meta" style="margin:4px 0 6px">${ic.pin}${esc(p.city)}${p.area ? '، ' + esc(p.area) : ''}${p.years ? ` · خبرة ${esc(p.years)} سنة` : ''}</div>
      ${p.desc ? `<p>${esc(p.desc)}</p>` : ''}
      <div class="actions">${mine
        ? `<button class="btn light" data-act="new-pro">${ic.edit} تعديل</button><button class="btn ${p.available ? 'light' : 'brand'}" data-act="toggle-avail">${p.available ? 'خلّيني مو متاح' : 'خلّيني متاح'}</button>`
        : contactButtons(p.phone, p.ownerId, p.name, p.profession)}</div>
    </div></article>`;
}

function renderList() {
  const list = $('#list'); if (!list) return;
  const q = state.q.trim().toLowerCase();
  if (state.view === 'home') {
    const open = state.posts.filter(p => p.status !== 'done');
    const st = $('#stats');
    if (st) st.innerHTML = `<span><b>${open.filter(p => p.kind === 'part').length}</b>قطعة مطلوبة</span><span><b>${open.filter(p => p.kind === 'service').length}</b>طلب خدمة</span><span><b>${state.pros.length}</b>صاحب مهنة</span>`;
    const items = filteredPosts();
    list.innerHTML = items.length ? items.map(postCard).join('')
      : empty(ic.search, 'ماكو طلبات تطابق البحث', 'جرّب بحث ثاني، أو كن أول واحد ينشر.', `<button class="btn primary" data-act="${state.feedKind === 'part' ? 'new-part' : 'new-service'}">${ic.plus} انشر طلب</button>`);
  } else if (state.view === 'pros') {
    const items = state.pros
      .filter(p => (!state.city || p.city === state.city) && (!state.cat || p.profession === state.cat) && (!state.urgentOnly || p.available)
        && matches(`${p.name} ${p.profession} ${p.desc || ''} ${p.area || ''}`, q))
      .sort((a, b) => (b.available - a.available) || (b.createdAt - a.createdAt));
    list.innerHTML = items.length ? items.map(proCard).join('')
      : empty(ic.tool, 'ماكو أصحاب مهن بهذا البحث', 'جرّب محافظة أو مهنة ثانية، أو انشر طلب خدمة وخلّيهم يوصلولك.', `<button class="btn primary" data-act="new-service">${ic.plus} انشر طلب خدمة</button>`);
  }
}

/* ---- تفاصيل المنشور ---- */
function shareText(p) {
  return `${p.kind === 'part' ? 'مطلوب' : 'مطلوب صاحب مهنة'}: ${p.title}\n${p.city}${p.area ? '، ' + p.area : ''}\n${p.phone ? 'إذا عندك تواصل: ' + p.phone : 'تواصل عبر تطبيق مفقودات'}`;
}
function postSheetHtml(p) {
  const mine = p.ownerId === state.uid, done = p.status === 'done';
  const rows = [['المحافظة', p.city + (p.area ? '، ' + p.area : '')], ['صاحب الطلب', p.ownerName], ['الحالة المطلوبة', p.condition], ['الميزانية', p.budget], ['النشر', timeAgo(p.createdAt)]].filter(r => r[1]);
  return `<div class="row">${postChips(p)}</div>
    <h2 style="margin-top:8px">${esc(p.title)}</h2>
    ${safeImg(p.image) ? `<img class="big-img" src="${esc(p.image)}" alt="">` : ''}
    ${p.desc ? `<p style="white-space:pre-line">${esc(p.desc)}</p>` : ''}
    <dl class="kv">${rows.map(r => `<dt>${r[0]}</dt><dd>${esc(r[1])}</dd>`).join('')}
      ${p.phone ? `<dt>الرقم</dt><dd class="phone-line">${esc(p.phone)}</dd>` : ''}</dl>
    <div class="actions">${mine ? ownerActions(p) : (done ? '<span class="muted">هذا الطلب انتهى</span>' : contactButtons(p.phone, p.ownerId, p.ownerName, p.title))}</div>
    <div class="actions" style="margin-top:8px">
      <a class="btn light" data-act="noop" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(shareText(p))}">${ic.share} شارك بالواتساب</a>
      <button class="btn light" data-act="copy-post" data-id="${esc(p.id)}">${ic.copy} نسخ</button>
      <button class="btn light fav ${isFav(p.id) ? 'on' : ''}" data-act="fav" data-id="${esc(p.id)}">${ic.heart} ${isFav(p.id) ? 'محفوظ' : 'حفظ'}</button>
    </div>`;
}
function openPost(id) {
  const p = state.posts.find(x => x.id === id); if (!p) return;
  showSheet(`<div id="postSheet">${postSheetHtml(p)}</div>`, 'post:' + id);
}
function refreshPostSheet() {
  const id = sheetKind.slice(5); const p = state.posts.find(x => x.id === id); const box = $('#postSheet');
  if (!box) return;
  if (!p) { closeSheet(); return; }
  box.innerHTML = postSheetHtml(p);
}

/* ---- الرسائل ---- */
function isUnread(c) {
  const u = state.uid;
  return c.lastFrom && c.lastFrom !== u && (c.read?.[u] || 0) < c.updatedAt && c.id !== state.activeChat;
}
function updateBadge() {
  const n = state.chats.filter(isUnread).length; const b = $('#unreadBadge');
  b.hidden = !n; b.textContent = n > 9 ? '9+' : n;
}
function otherOf(c) { const o = c.members.find(m => m !== state.uid) || state.uid; return { uid: o, name: (c.names || {})[o] || 'مستخدم', phone: (c.phones || {})[o] || '' }; }
function messagesView() {
  if (!state.chats.length) return `<h2 class="title">الرسائل</h2>` + empty(ic.chat, 'ماكو رسائل بعد', 'لما تراسل أحد على طلبه أو مهنته، أو أحد يراسلك على طلبك، المحادثة تطلع هنا.');
  return `<h2 class="title">الرسائل</h2><div class="chat-list">${state.chats.map(c => {
    const o = otherOf(c); const un = isUnread(c);
    return `<button class="chat-row ${un ? 'unread' : ''}" data-act="open-chat" data-id="${esc(c.id)}">
      <div class="avatar">${initial(o.name)}</div>
      <div class="grow"><div class="row"><b>${esc(o.name)}</b><small class="muted push">${timeAgo(c.updatedAt)}</small></div>
      <span class="muted ellipsis">${c.topic ? `<span class="topic">${esc(c.topic)}</span> · ` : ''}${esc(c.lastText || 'ابدأ المحادثة')}</span></div>
      ${un ? '<span class="dot"></span>' : ''}</button>`;
  }).join('')}</div>`;
}

/* ---- حسابي ---- */
function profileView() {
  const p = state.profile;
  const pro = myPro();
  const mine = state.posts.filter(x => x.ownerId === state.uid).sort((a, b) => b.createdAt - a.createdAt);
  const favs = state.posts.filter(x => isFav(x.id));
  const head = p.name
    ? `<section class="panel"><div class="row"><div class="avatar lg">${initial(p.name)}</div>
        <div class="grow"><h2 style="margin:0">${esc(p.name)}</h2><div class="muted">${p.phone ? `<span class="phone-line">${esc(p.phone)}</span>` : 'بدون رقم'}${p.city ? ' · ' + esc(p.city) : ''}</div></div>
        <button class="btn light small" data-act="edit-profile">${ic.edit} تعديل</button></div></section>`
    : `<section class="panel cta"><p>ما تحتاج حساب ولا تسجيل. بس اكتب اسمك ورقمك مرة وحدة، حتى الناس تعرف منو ينشر وتگدر تتواصل وياك.</p>
        <button class="btn primary" data-act="edit-profile">${ic.user} اكتب اسمك ورقمك</button></section>`;
  return `${head}
    <h3 class="title">ملفي المهني</h3>
    ${pro ? proCard(pro) + `<div style="margin-top:8px"><button class="btn danger-light small" data-act="del-pro">${ic.trash} حذف ملفي المهني</button></div>`
          : `<div class="panel cta"><p>إذا عندك مهنة (كهربائي، سباك، نجار...) سجّلها باسمك وموقعك ورقمك حتى الناس توصلك.</p><button class="btn primary" data-act="new-pro">${ic.plus} سجّل مهنتك</button></div>`}
    <h3 class="title">منشوراتي (${mine.length})</h3>
    ${mine.length ? `<div class="list">${mine.map(postCard).join('')}</div>` : empty(ic.box, 'ما نشرت شي بعد', 'انشر أول طلب إلك.', `<button class="btn primary" data-act="fab">${ic.plus} نشر</button>`)}
    <h3 class="title">المحفوظات (${favs.length})</h3>
    ${favs.length ? `<div class="list">${favs.map(postCard).join('')}</div>` : '<p class="muted">اضغط على القلب بأي منشور حتى ينحفظ هنا.</p>'}
    ${Backend.demo ? `<h3 class="title">للتجربة</h3><div class="menu">
      <button data-act="switch-user">${ic.swap} جرّب كشخص ثاني <small>حتى تجرب المراسلة</small></button>
      <button data-act="reset-demo">${ic.trash} رجّع بيانات التجربة من البداية</button></div>` : ''}`;
}

/* ---------- النوافذ ---------- */
function showSheet(html, kind = '') {
  if (confirmResolve) { const r = confirmResolve; confirmResolve = null; r(false); }
  sheetKind = kind;
  $('#sheetBody').innerHTML = `<button class="sheet-close" data-act="close-sheet" aria-label="إغلاق">×</button>` + html;
  $('#sheet').hidden = false; document.body.classList.add('noscroll');
  $('#sheetBody').scrollTop = 0;
}
function closeSheet() {
  if (confirmResolve) { const r = confirmResolve; confirmResolve = null; r(false); }
  $('#sheet').hidden = true; sheetKind = null; $('#sheetBody').innerHTML = '';
  if (chatEl.hidden) document.body.classList.remove('noscroll');
}
function confirmSheet(msg, ok = 'حذف') {
  return new Promise(res => {
    showSheet(`<h2>${esc(msg)}</h2><div class="actions" style="margin-top:18px"><button class="btn danger" data-act="cf-yes">${esc(ok)}</button><button class="btn light" data-act="close-sheet">إلغاء</button></div>`, 'confirm');
    confirmResolve = res;
  });
}
function openChooser() {
  showSheet(`<h2>شنو تريد تسوي؟</h2><div class="choices">
    <button class="choice" data-act="new-part"><span class="ci part">${ic.box}</span><span><b>أحتاج قطعة أو غرض</b><small>انشر شنو تحتاج، واللي عنده يراسلك أو يتصل بيك</small></span></button>
    <button class="choice" data-act="new-service"><span class="ci service">${ic.tool}</span><span><b>أحتاج صاحب مهنة</b><small>كهربائي، سباك، نجار... هم يتواصلون وياك</small></span></button>
    <button class="choice" data-act="new-pro"><span class="ci pro">${ic.user}</span><span><b>${myPro() ? 'تعديل ملفي المهني' : 'سجّل مهنتك'}</b><small>اسمك، مهنتك، موقعك ورقمك حتى الناس توصلك</small></span></button>
  </div>`);
}

/* ملف المستخدم: اسم + رقم، بدون تسجيل */
function ensureProfile(then, reason) {
  if (state.profile.name) return then();
  openProfileForm(then, reason);
}
function openProfileForm(then, reason) {
  const p = state.profile;
  showSheet(`<h2>${p.name ? 'تعديل معلوماتي' : 'عرّفنا بنفسك'}</h2>
    <p class="muted">${esc(reason || 'ما تحتاج حساب ولا كلمة سر. هالمعلومات تنحفظ بجهازك وتطلع ويا منشوراتك.')}</p>
    <form id="profileForm" class="form">
      <label>اسمك<input id="pf-name" name="name" required maxlength="40" value="${esc(p.name || '')}" placeholder="مثال: علي حسن" autocomplete="name"></label>
      <label>رقم هاتفك <span class="muted hint">اختياري، حتى يگدرون يتصلون بيك</span><input id="pf-phone" name="phone" type="tel" inputmode="tel" maxlength="20" value="${esc(p.phone || '')}" placeholder="07xx xxx xxxx" autocomplete="tel"></label>
      <label>محافظتك<select id="pf-city" name="city">${options(CITIES, p.city || '', 'اختر...')}</select></label>
      <button class="btn primary block" type="submit">حفظ ومتابعة</button>
    </form>`, 'profile');
  $('#profileForm').onsubmit = e => {
    e.preventDefault(); const fd = new FormData(e.target);
    const phone = String(fd.get('phone') || '').trim();
    if (phone && !validPhone(phone)) return toast('رقم الهاتف مو صحيح');
    state.profile = { name: String(fd.get('name')).trim(), phone, city: fd.get('city') || '' };
    store.set('mafqudat_profile', state.profile);
    closeSheet(); renderHeader();
    if (then) then(); else { toast('انحفظت معلوماتك ✔'); renderView(); }
  };
}

function openPostForm(kind, existing) {
  ensureProfile(() => {
    const part = kind === 'part', e0 = existing || {};
    const pr = state.profile;
    showSheet(`<h2>${existing ? 'تعديل الطلب' : part ? 'أحتاج قطعة أو غرض' : 'أحتاج صاحب مهنة'}</h2>
      <p class="muted">${part ? 'اكتب شنو تحتاج بالضبط، واللي عنده يراسلك أو يتصل بيك.' : 'اكتب شنو الشغلة، وأصحاب المهنة يتواصلون وياك.'}</p>
      <form id="postForm" class="form">
        <label>${part ? 'شنو القطعة أو الغرض؟' : 'شنو تحتاج؟'}<input id="f-title" name="title" required maxlength="90" value="${esc(e0.title || '')}" placeholder="${part ? 'مثال: شاحن لابتوب Dell 65 واط' : 'مثال: أحتاج كهربائي يصلّح لوحة الكهرباء'}"></label>
        <label>${part ? 'التصنيف' : 'المهنة المطلوبة'}<select id="f-cat" name="category" required>${options(part ? PART_CATS : PROFESSIONS, e0.category || '', 'اختر...')}</select></label>
        <label>التفاصيل <span class="muted hint">اختياري</span><textarea id="f-desc" name="desc" rows="3" maxlength="600" placeholder="${part ? 'الموديل، الحجم، اللون...' : 'وصف المشكلة، والوقت المناسب...'}">${esc(e0.desc || '')}</textarea></label>
        ${part ? `<label>الحالة<select id="f-cond" name="condition">${options(CONDITIONS, e0.condition || CONDITIONS[0])}</select></label>` : ''}
        <div class="grid2">
          <label>المحافظة<select id="f-city" name="city" required>${options(CITIES, e0.city || pr.city || '', 'اختر...')}</select></label>
          <label>المنطقة <span class="muted hint">اختياري</span><input id="f-area" name="area" maxlength="40" value="${esc(e0.area || '')}" placeholder="مثال: الكرادة"></label>
        </div>
        <div class="grid2">
          <label>الميزانية <span class="muted hint">اختياري</span><input id="f-budget" name="budget" maxlength="30" value="${esc(e0.budget || '')}" placeholder="مثال: 50 ألف"></label>
          <label>رقم الهاتف <span class="muted hint">اختياري</span><input id="f-phone" name="phone" type="tel" inputmode="tel" maxlength="20" value="${esc(existing ? e0.phone || '' : pr.phone || '')}" placeholder="07xx xxx xxxx"></label>
        </div>
        <label class="check"><input id="f-urgent" type="checkbox" name="urgent" ${e0.urgent ? 'checked' : ''}> مستعجل — أحتاجه بأسرع وقت</label>
        ${part ? `<label>صورة <span class="muted hint">اختياري${safeImg(e0.image) ? '، اختار صورة جديدة إذا تريد تبدّلها' : ''}</span><input name="image" type="file" accept="image/*"></label>` : ''}
        <button class="btn primary block" type="submit">${existing ? 'حفظ التعديلات' : 'نشر الطلب'}</button>
      </form>`);
    $('#postForm').onsubmit = async e => {
      e.preventDefault();
      const f = e.target, fd = new FormData(f), btn = f.querySelector('[type=submit]');
      const phone = String(fd.get('phone') || '').trim();
      if (phone && !validPhone(phone)) return toast('رقم الهاتف مو صحيح');
      const label = btn.textContent; btn.disabled = true; btn.textContent = 'لحظة...';
      try {
        const file = fd.get('image');
        const fields = {
          title: String(fd.get('title')).trim(), category: fd.get('category'), desc: String(fd.get('desc')).trim(),
          condition: part ? fd.get('condition') : '', city: fd.get('city'), area: String(fd.get('area')).trim(),
          budget: String(fd.get('budget')).trim(), phone, urgent: !!fd.get('urgent')
        };
        if (file && file.size) fields.image = await compressImage(file);
        if (existing) { await Backend.updatePost(existing.id, fields); closeSheet(); toast('انحفظ التعديل ✔'); }
        else {
          await Backend.addPost({ ...fields, kind, image: fields.image || '', status: 'open', ownerId: state.uid, ownerName: state.profile.name });
          closeSheet(); toast('انتشر طلبك ✔'); state.feedKind = kind; setView('home');
        }
      } catch (err) { console.error(err); toast('ما انحفظ: ' + (err.message || err)); btn.disabled = false; btn.textContent = label; }
    };
  }, 'قبل ما تنشر، اكتب اسمك (ورقمك إذا تريد يتصلون بيك). ما تحتاج حساب.');
}

function openProForm() {
  ensureProfile(() => {
    const pro = myPro() || {}, pr = state.profile;
    showSheet(`<h2>${pro.id ? 'تعديل ملفي المهني' : 'سجّل مهنتك'}</h2>
      <p class="muted">الناس اللي تحتاج مهنتك راح تشوف ملفك وتتصل أو تراسلك.</p>
      <form id="proForm" class="form">
        <label>الاسم الظاهر<input id="p-name" name="name" required maxlength="50" value="${esc(pro.name || pr.name || '')}" placeholder="مثال: أبو علي الكهربائي"></label>
        <div class="grid2">
          <label>المهنة<select id="p-prof" name="profession" required>${options(PROFESSIONS, pro.profession || '', 'اختر...')}</select></label>
          <label>سنين الخبرة <span class="muted hint">اختياري</span><input id="p-years" name="years" inputmode="numeric" maxlength="2" value="${esc(pro.years || '')}" placeholder="مثال: 10"></label>
        </div>
        <div class="grid2">
          <label>المحافظة<select id="p-city" name="city" required>${options(CITIES, pro.city || pr.city || '', 'اختر...')}</select></label>
          <label>المنطقة<input id="p-area" name="area" required maxlength="40" value="${esc(pro.area || '')}" placeholder="مثال: زيونة"></label>
        </div>
        <label>رقم الهاتف<input id="p-phone" name="phone" required type="tel" inputmode="tel" maxlength="20" value="${esc(pro.phone || pr.phone || '')}" placeholder="07xx xxx xxxx"></label>
        <label>عن شغلك <span class="muted hint">اختياري</span><textarea id="p-desc" name="desc" rows="3" maxlength="400" placeholder="شنو تسوي، أوقات الدوام...">${esc(pro.desc || '')}</textarea></label>
        <label class="check"><input id="p-avail" type="checkbox" name="available" ${pro.id ? (pro.available ? 'checked' : '') : 'checked'}> متاح للشغل هسه</label>
        <button class="btn primary block" type="submit">${pro.id ? 'حفظ التعديلات' : 'تسجيل'}</button>
      </form>`);
    $('#proForm').onsubmit = async e => {
      e.preventDefault();
      const f = e.target, fd = new FormData(f), btn = f.querySelector('[type=submit]');
      const phone = String(fd.get('phone')).trim();
      if (!validPhone(phone)) return toast('رقم الهاتف مو صحيح');
      btn.disabled = true;
      try {
        await Backend.savePro(state.uid, {
          name: String(fd.get('name')).trim(), profession: fd.get('profession'), years: String(fd.get('years') || '').replace(/\D/g, ''),
          city: fd.get('city'), area: String(fd.get('area')).trim(), phone, desc: String(fd.get('desc')).trim(), available: !!fd.get('available')
        });
        if (!state.profile.phone) { state.profile.phone = phone; store.set('mafqudat_profile', state.profile); }
        closeSheet(); toast('انحفظ ملفك المهني ✔'); setView('pros');
      } catch (err) { console.error(err); toast('ما انحفظ: ' + (err.message || err)); btn.disabled = false; }
    };
  }, 'قبل ما تسجّل مهنتك، اكتب اسمك. ما تحتاج حساب.');
}

/* ---------- المحادثة ---------- */
function startChat(uid, name, topic) {
  ensureProfile(async () => {
    if (uid === state.uid) return toast('هذا إلك');
    try {
      const id = await Backend.openChat(me(), { uid, name }, topic || '');
      closeSheet(); openChatScreen(id, name, topic);
    } catch (err) { console.error(err); toast('ما گدرنا نفتح المحادثة'); }
  }, 'قبل ما تراسل، اكتب اسمك حتى يعرف منو يحچي وياه.');
}
function openChatScreen(id, name, topic) {
  const c = state.chats.find(x => x.id === id);
  const otherUid = c ? otherOf(c).uid : id.split('_').find(u => u !== state.uid);
  if (c) { const o = otherOf(c); name = name || o.name; topic = topic || c.topic; }
  if (unsubMsgs) { unsubMsgs(); unsubMsgs = null; }
  const wasOpen = !chatEl.hidden;
  state.activeChat = id;
  const phone = (c && otherOf(c).phone) || state.pros.find(p => p.ownerId === otherUid)?.phone || state.posts.find(p => p.ownerId === otherUid && p.phone)?.phone || '';
  chatEl.innerHTML = `<header class="chat-head">
      <button class="icon-btn" data-act="close-chat" aria-label="رجوع">${ic.back}</button>
      <div class="avatar sm">${initial(name)}</div>
      <div class="grow"><b class="ellipsis">${esc(name || 'مستخدم')}</b>${topic ? `<small class="muted ellipsis">بخصوص: ${esc(topic)}</small>` : ''}</div>
      ${phone ? `<a class="icon-btn call" href="${esc(telHref(phone))}" aria-label="اتصال ${esc(phone)}">${ic.phone}</a>` : ''}
    </header>
    <div class="msgs" id="msgs"><div class="muted center pad">جاري التحميل...</div></div>
    <div class="quick">${QUICK.map(q => `<button data-act="quick" data-t="${esc(q)}">${esc(q)}</button>`).join('')}</div>
    <form class="chat-form" id="chatForm"><input id="chatInput" autocomplete="off" placeholder="اكتب رسالتك..." maxlength="1000" aria-label="الرسالة"><button class="send" aria-label="إرسال">${ic.send}</button></form>`;
  chatEl.hidden = false; document.body.classList.add('noscroll');
  if (!wasOpen) { try { history.pushState({ chat: id }, ''); } catch {} }
  unsubMsgs = Backend.watchMessages(id, renderMsgs, err => { console.error(err); toast('تعذر تحميل الرسائل'); });
  $('#chatForm').onsubmit = e => { e.preventDefault(); sendText($('#chatInput').value); };
  updateBadge();
}
async function sendText(raw) {
  const id = state.activeChat, inp = $('#chatInput'); const t = String(raw).trim(); if (!t || !id) return;
  if (inp) inp.value = '';
  try { await Backend.sendMessage(id, me(), t); }
  catch (err) { console.error(err); toast('ما انرسلت الرسالة'); if (inp) inp.value = t; }
}
function renderMsgs(msgs) {
  const box = $('#msgs'); if (!box) return;
  const u = state.uid;
  if (!msgs.length) { box.innerHTML = '<div class="muted center pad">اكتب أول رسالة، أو اختار رد سريع من تحت.</div>'; return; }
  box.innerHTML = msgs.map(m => `<div class="bubble ${m.from === u ? 'me' : 'them'}">${esc(m.text)}<time>${new Date(m.createdAt).toLocaleTimeString('ar-IQ', { hour: '2-digit', minute: '2-digit' })}</time></div>`).join('');
  box.scrollTop = box.scrollHeight;
  const last = msgs[msgs.length - 1], id = state.activeChat;
  if (last.from !== u && (lastMarked[id] || 0) < last.createdAt) {
    lastMarked[id] = last.createdAt;
    Promise.resolve().then(() => Backend.markRead(id, u)).catch(e => console.warn(e));
  }
}
function closeChat() {
  if (unsubMsgs) { unsubMsgs(); unsubMsgs = null; }
  state.activeChat = null; chatEl.hidden = true; chatEl.innerHTML = '';
  if ($('#sheet').hidden) document.body.classList.remove('noscroll');
  updateBadge(); if (state.view === 'messages') renderView();
}
window.addEventListener('popstate', () => { if (!chatEl.hidden) closeChat(); });

function toggleFav(id) {
  state.favs = isFav(id) ? state.favs.filter(x => x !== id) : [...state.favs, id];
  store.set('mafqudat_favs', state.favs);
  toast(isFav(id) ? 'انحفظ بالمحفوظات' : 'انشال من المحفوظات');
  refresh();
}
function subscribeChats() {
  if (unsubChats) unsubChats();
  state.chats = [];
  unsubChats = Backend.watchChats(state.uid, c => { state.chats = c; updateBadge(); if (state.view === 'messages') renderView(); });
}

/* ---------- الأحداث ---------- */
document.addEventListener('click', async e => {
  if (e.target.id === 'sheet') return closeSheet();
  const nav = e.target.closest('.bottomnav [data-view]');
  if (nav) return setView(nav.dataset.view);
  const el = e.target.closest('[data-act]'); if (!el || !Backend) return;
  const d = el.dataset;
  try {
    switch (d.act) {
      case 'noop': break;
      case 'go-profile': setView('profile'); break;
      case 'edit-profile': openProfileForm(); break;
      case 'fab': openChooser(); break;
      case 'new-part': openPostForm('part'); break;
      case 'new-service': openPostForm('service'); break;
      case 'new-pro': openProForm(); break;
      case 'kind': state.feedKind = d.kind; state.cat = ''; renderView(); break;
      case 'urgent': state.urgentOnly = d.v === '1'; document.querySelectorAll('[data-act="urgent"]').forEach(b => b.classList.toggle('on', b === el)); renderList(); break;
      case 'mycity': state.city = state.city === state.profile.city ? '' : state.profile.city; renderView(); break;
      case 'open-post': openPost(d.id); break;
      case 'fav': toggleFav(d.id); break;
      case 'copy-post': {
        const p = state.posts.find(x => x.id === d.id);
        try { await navigator.clipboard.writeText(shareText(p)); toast('انتسخ ✔'); } catch { toast('ما گدرنا ننسخ'); }
        break;
      }
      case 'chat': startChat(d.uid, d.name, d.topic); break;
      case 'open-chat': openChatScreen(d.id); break;
      case 'close-chat': if (history.state && history.state.chat) history.back(); else closeChat(); break;
      case 'quick': sendText(d.t); break;
      case 'close-sheet': closeSheet(); break;
      case 'cf-yes': { const r = confirmResolve; confirmResolve = null; closeSheet(); if (r) r(true); break; }
      case 'edit-post': { const p = state.posts.find(x => x.id === d.id); if (p) openPostForm(p.kind, p); break; }
      case 'toggle-done': {
        const p = state.posts.find(x => x.id === d.id);
        if (p) { const done = p.status === 'done'; await Backend.updatePost(p.id, { status: done ? 'open' : 'done' }); toast(done ? 'انفتح الطلب من جديد' : 'تمام، انعلّم الطلب كمنتهي'); }
        break;
      }
      case 'toggle-avail': { const p = myPro(); if (p) { await Backend.updatePro(state.uid, { available: !p.available }); toast(p.available ? 'صرت مو متاح' : 'صرت متاح ✔'); } break; }
      case 'del-post': if (await confirmSheet('تريد تحذف هذا المنشور؟')) { await Backend.deletePost(d.id); toast('انحذف المنشور'); } break;
      case 'del-pro': if (await confirmSheet('تريد تحذف ملفك المهني؟')) { await Backend.deletePro(state.uid); toast('انحذف ملفك المهني'); } break;
      case 'switch-user':
        if (await confirmSheet('تجرب التطبيق كشخص ثاني؟ (منشوراتك الحالية تبقى باسم الشخص الأول)', 'نعم')) {
          state.uid = Backend.newIdentity(); state.profile = {}; store.set('mafqudat_profile', {});
          subscribeChats(); renderHeader(); renderView(); openProfileForm(null, 'اكتب اسم الشخص الثاني.');
        }
        break;
      case 'reset-demo':
        if (await confirmSheet('ترجع بيانات التجربة من البداية؟ كلشي نشرته بالتجربة ينمسح.', 'رجّعها')) {
          try { localStorage.removeItem('mafqudat_demo_v2'); } catch {}
          location.reload();
        }
        break;
    }
  } catch (err) { console.error(err); toast('صار خطأ: ' + (err.message || err)); }
});
viewEl.addEventListener('input', e => { if (e.target.id === 'q') { state.q = e.target.value; renderList(); } });
viewEl.addEventListener('change', e => {
  if (e.target.id === 'city') { state.city = e.target.value; renderView(); }
  if (e.target.id === 'cat') { state.cat = e.target.value; renderList(); }
});
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  if (!$('#sheet').hidden) closeSheet(); else if (!chatEl.hidden) $('[data-act="close-chat"]')?.click();
});

/* ---------- التثبيت من كروم ---------- */
let installEvt = null;
const standalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
function updateInstallBtn() { $('#installBtn').hidden = standalone() || !(installEvt || isIOS); }
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvt = e; updateInstallBtn(); });
window.addEventListener('appinstalled', () => { installEvt = null; updateInstallBtn(); toast('انثبت التطبيق ✔ تلگاه بالشاشة الرئيسية'); });
async function doInstall() {
  if (installEvt) { installEvt.prompt(); const r = await installEvt.userChoice; if (r.outcome === 'accepted') installEvt = null; updateInstallBtn(); return; }
  showSheet(`<h2>تثبيت التطبيق</h2>
    <ol style="line-height:2;padding-inline-start:20px">
      ${isIOS ? '<li>افتح الرابط بـ Safari.</li><li>اضغط زر المشاركة (المربع والسهم) تحت.</li><li>اختار «إضافة إلى الشاشة الرئيسية».</li>'
              : '<li>افتح الرابط بـ Chrome.</li><li>اضغط النقاط الثلاث (⋮) فوق.</li><li>اختار «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».</li>'}
    </ol>`);
}
document.addEventListener('click', e => { if (e.target.closest('[data-act="install"]')) doInstall(); });
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  navigator.serviceWorker.register('sw.js').catch(err => console.warn('SW', err));
}
updateInstallBtn();

/* ---------- التشغيل ---------- */
(async () => {
  const { be, uid } = await pickBackend();
  Backend = be; state.uid = uid;
  const n = $('#notice');
  if (be.demo) { n.hidden = false; n.textContent = 'نسخة تجربة: المنشورات تنحفظ على هذا الجهاز بس.'; }
  renderHeader(); renderView();
  Backend.watchPosts(p => { state.posts = p; refresh(); });
  Backend.watchPros(p => { state.pros = p; refresh(); });
  subscribeChats();
})();
}
