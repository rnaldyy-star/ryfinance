'use strict';
/* RY FINANCE — pembukuan keuangan pribadi. Data hanya di perangkat ini (IndexedDB). */
const $ = (s, el = document) => el.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const pad2 = (n) => String(n).padStart(2, '0');
const isoTgl = (d) => d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
const hariIni = () => isoTgl(new Date());
const jamKini = () => { const d = new Date(); return pad2(d.getHours()) + ':' + pad2(d.getMinutes()); };
const BLN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
const BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
const HARI = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
const tglPanjang = (s) => { const d = new Date(s + 'T00:00'); return HARI[d.getDay()] + ', ' + d.getDate() + ' ' + BULAN[d.getMonth()] + ' ' + d.getFullYear(); };
const tglPendek = (s) => { const d = new Date(s + 'T00:00'); return d.getDate() + ' ' + BLN[d.getMonth()]; };
const selisihHari = (a, b) => Math.round((new Date(b + 'T00:00') - new Date(a + 'T00:00')) / 864e5);
const tambahHari = (s, n) => { const d = new Date(s + 'T00:00'); d.setDate(d.getDate() + n); return isoTgl(d); };
const hariDalamBulan = (y, m) => new Date(y, m + 1, 0).getDate();

/* ---------- katalog ---------- */
const KAT = {}; const KAT_LIST = [];
const ALIAS = [['kado', 'hadiah'], ['hadiah', 'kado'], ['bensin', 'bbm pertalite pertamax'], ['listrik', 'pln token'], ['pulsa', 'kuota paket data'], ['ongkir', 'ongkos kirim'], ['gaji', 'salary'], ['servis', 'service bengkel'], ['laundry', 'cuci baju'], ['sedekah', 'amal donasi'], ['makan', 'jajan'], ['kondangan', 'resepsi undangan'], ['oleh-oleh', 'buah tangan'], ['parsel', 'hampers']];
// barang habis pakai dan jasa servis bukan aset, walau subkelompoknya aset
const HABIS_PAKAI = { 'Charger': 'I', 'Kabel data': 'I', 'Casing HP': 'I', 'Antigores': 'I', 'Tinta printer': 'I', 'Servis HP': 'I', 'Servis laptop': 'I', 'Aplikasi kasir': 'B' };
function bangunKat() {
  Object.keys(KAT).forEach((k) => delete KAT[k]); KAT_LIST.length = 0;
  KATALOG.forEach((g) => g.s.forEach((s) => {
    const sendiri = (DB.kustom || []).filter((x) => x.g === g.n && x.sub === s.n).map((x) => [x.t, x.ik, x]);
    s.i.concat(sendiri).forEach(([t, ik, x]) => {
      const k = g.n + '|' + s.n + '|' + t; const low = t.toLowerCase();
      const al = ALIAS.filter(([a]) => low.includes(a)).map(([, b]) => b).join(' ');
      const o = { k, t, g: g.n, sub: s.n, w: g.w, bg: g.bg, a: g.a, pr: x ? x.pr : s.p, pj: x ? x.pj : HABIS_PAKAI[t] || s.j, ik, kus: !!x, cari: (t + ' ' + s.n + ' ' + g.n + ' ' + al).toLowerCase() };
      KAT[k] = o; KAT_LIST.push(o);
    });
  }));
}
const WARNA_KEL = { 'Belanja bulanan': 'belanja', 'Makan & minum di luar': 'makan', 'Transportasi': 'transport', 'Rumah & tagihan': 'rumah', 'Kesehatan': 'sehat', 'Pendidikan & anak': 'didik', 'Belanja pribadi': 'pribadi', 'Hiburan & gaya hidup': 'hibur', 'Sosial, keluarga & ibadah': 'sosial', 'Usaha LP & proyek': 'usaha', 'Keuangan & bank': 'bank', 'Investasi & aset': 'invest', 'Pajak & negara': 'pajak' };
const warnaKel = (g) => 'var(--g-' + (WARNA_KEL[g] || 'lain') + ')';
const PRIO = { 5: ['Wajib', '#0f3d24', '#fff'], 4: ['Penting', '#1a7f3c', '#fff'], 3: ['Berguna', '#cfe9d7', '#0f3d24'], 2: ['Keinginan', '#ffe2b8', '#6b3a00'], 1: ['Tunda', '#fde0dc', '#7a2018'] };
const PAJAK = { P: 'Penghasilan', B: 'Biaya usaha', Z: 'Pengurang', H: 'Harta', U: 'Utang/piutang', I: 'Pribadi', N: 'Netral' };
const svgIkon = (ik, w) => '<svg viewBox="0 0 24 24" stroke="' + w + '" aria-hidden="true"><path d="' + (IKON[ik] || IKON['Saldo awal']) + '"/></svg>';
let ikon = (kat, kecil) => { const c = KAT[kat]; if (!c) return '<span class="ic' + (kecil ? ' k' : '') + '" style="background:#eceef3">' + svgIkon('Transfer', '#3b404c') + '</span>'; return '<span class="ic' + (kecil ? ' k' : '') + '" style="background:' + c.bg + '">' + svgIkon(c.ik, c.w) + '</span>'; };
let ikonLepas = (ik, w, bg, kecil) => '<span class="ic' + (kecil ? ' k' : '') + '" style="background:' + bg + '">' + svgIkon(ik, w) + '</span>';

/* ---------- penyimpanan ---------- */
const AKUN_AWAL = [['Dompet', 'tunai'], ['BCA', 'bank'], ['Bank Jago', 'bank'], ['SeaBank', 'bank'], ['ShopeePay', 'ewallet'], ['GoPay', 'ewallet'], ['DANA', 'ewallet'], ['SPayLater', 'kredit']];
const ENT_AWAL = () => [{ id: 'pribadi', nama: 'Pribadi', jenis: 'pribadi' }, { id: 'usaha_lp', nama: 'Usaha LP', jenis: 'usaha' }];
function dbBaru() {
  return { v: 2, entitas: ENT_AWAL(), mulai: '2026-12-18', gajian: 25, anggaran: 0, anggE: {}, jatahSub: {}, batasKeinginan: 0, sembunyi: false, pin: '', ent: 'semua', onb: false,
    akun: AKUN_AWAL.map(([nama, jenis]) => ({ id: uid(), nama, jenis, saldoAwal: 0, ent: 'pribadi' })).concat([{ id: uid(), nama: 'Kas Toko LP', jenis: 'tunai', saldoAwal: 0, ent: 'usaha_lp' }, { id: uid(), nama: 'BCA Usaha LP', jenis: 'bank', saldoAwal: 0, ent: 'usaha_lp' }]),
    tx: [], aset: [], berulang: [], aturan: [], pakai: {}, catatan: {}, kustom: [], dd: { bulan: 6, kebutuhan: 0, wadah: [] } };
}
let DB = dbBaru();
const SIMPAN = { idb: null, tunda: null };
function bukaIDB() {
  return new Promise((res) => {
    try {
      const r = indexedDB.open('ryfinance', 1);
      r.onupgradeneeded = () => r.result.createObjectStore('kv');
      r.onsuccess = () => res(r.result); r.onerror = () => res(null);
    } catch (e) { res(null); }
  });
}
async function muat() {
  SIMPAN.idb = await bukaIDB();
  let d = null;
  if (SIMPAN.idb) d = await new Promise((res) => { try { const q = SIMPAN.idb.transaction('kv').objectStore('kv').get('db'); q.onsuccess = () => res(q.result || null); q.onerror = () => res(null); } catch (e) { res(null); } });
  if (!d) { try { const s = localStorage.getItem('ryfinance'); if (s) d = JSON.parse(s); } catch (e) {} }
  if (d && d.v) DB = migrasi(Object.assign(dbBaru(), d));
  bangunKat();
}
function migrasi(d) {
  d.akun.forEach((a) => { if (!a.ent) a.ent = 'pribadi'; });
  (d.aset || []).forEach((a) => { if (!a.ent) a.ent = 'pribadi'; });
  if (!d.dd) d.dd = { bulan: 6, kebutuhan: 0, wadah: [] };
  if (!d.ent) d.ent = 'semua';
  if (!Array.isArray(d.entitas) || !d.entitas.length) d.entitas = ENT_AWAL();
  const adaEnt = (id) => d.entitas.some((e) => e.id === id);
  [].concat(d.akun, d.aset || [], d.tx || []).forEach((x) => { if (x.ent && !adaEnt(x.ent)) d.entitas.push({ id: x.ent, nama: x.ent, jenis: 'pribadi' }); });
  if (d.ent !== 'semua' && d.ent !== '*pribadi' && !adaEnt(d.ent)) d.ent = 'semua';
  if (!d.jatahSub) d.jatahSub = {};
  if (!d.anggE) { d.anggE = {}; if (d.anggaran > 0) d.anggE[(d.entitas.find((e) => e.jenis === 'pribadi') || d.entitas[0]).id] = d.anggaran; }
  if (d.v < 2) { d.onb = true; d.v = 2; }
  return d;
}
function simpan() {
  clearTimeout(SIMPAN.tunda);
  SIMPAN.tunda = setTimeout(() => {
    const data = JSON.parse(JSON.stringify(DB));
    if (SIMPAN.idb) { try { SIMPAN.idb.transaction('kv', 'readwrite').objectStore('kv').put(data, 'db'); } catch (e) {} }
    try { localStorage.setItem('ryfinance', JSON.stringify(data)); } catch (e) {}
  }, 150);
}

/* ---------- cadangan otomatis (harian, di perangkat) ---------- */
const SNAP = { daftar: [], maks: 30 };
function snapMeta() { try { SNAP.daftar = JSON.parse(localStorage.getItem('ryf_snaps') || '[]'); } catch (e) { SNAP.daftar = []; } }
function snapTulis(k, data) { if (SIMPAN.idb) { try { SIMPAN.idb.transaction('kv', 'readwrite').objectStore('kv').put(data, 'snap-' + k); } catch (e) {} } }
function snapHapus(k) { if (SIMPAN.idb) { try { SIMPAN.idb.transaction('kv', 'readwrite').objectStore('kv').delete('snap-' + k); } catch (e) {} } }
function snapBaca(k) { return new Promise((res) => { if (!SIMPAN.idb) return res(null); try { const q = SIMPAN.idb.transaction('kv').objectStore('kv').get('snap-' + k); q.onsuccess = () => res(q.result || null); q.onerror = () => res(null); } catch (e) { res(null); } }); }
function snapBuat(k) {
  if (!DB.tx.length && DB.akun.length <= 8 && !DB.aset.length) return;
  snapTulis(k, JSON.parse(JSON.stringify(DB)));
  SNAP.daftar = SNAP.daftar.filter((x) => x.k !== k); SNAP.daftar.push({ k, n: DB.tx.length });
  SNAP.daftar.sort((a, b) => (a.k < b.k ? 1 : -1));
  SNAP.daftar.slice(SNAP.maks).forEach((x) => snapHapus(x.k)); SNAP.daftar = SNAP.daftar.slice(0, SNAP.maks);
  try { localStorage.setItem('ryf_snaps', JSON.stringify(SNAP.daftar)); } catch (e) {}
}
function snapHarian() { snapMeta(); const k = hariIni(); if (!SNAP.daftar.some((x) => x.k === k && x.n === DB.tx.length)) snapBuat(k); }
function snapPulih(k) { return snapBaca(k).then((d) => { if (!d || !d.v) { toast('Salinan tidak ditemukan'); return; } snapBuat('sebelum-pulih'); DB = Object.assign(dbBaru(), d); bangunKat(); simpan(); toast('Dipulihkan: ' + DB.tx.length + ' transaksi'); ulang(); }); }

/* ---------- format ---------- */
// spasi tak-putus: nominal tidak pernah terpotong ke baris baru
const rpAsli = (n) => (n < 0 ? '−\u00a0' : '') + 'Rp\u00a0' + Math.round(Math.abs(n)).toLocaleString('id-ID');
const rp = (n) => (DB.sembunyi ? 'Rp •••' : rpAsli(n));
const ringkasRp = (n) => { const a = Math.abs(n); if (DB.sembunyi) return '•••'; const f = (x) => x.toLocaleString('id-ID', { maximumFractionDigits: x < 10 ? 1 : 0 }); return a >= 1e9 ? f(a / 1e9) + ' M' : a >= 1e6 ? f(a / 1e6) + ' jt' : a >= 1e3 ? f(a / 1e3) + ' rb' : f(a); };
const rpT = (n) => (DB.sembunyi ? '•••' : (n < 0 ? '−' : '+') + '\u00a0' + rpAsli(Math.abs(n)));
function toast(m) { const t = $('#toast'); t.textContent = m; t.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => (t.hidden = true), 2400); }

/* ---------- entitas (bisa ditambah / dikurangi) ---------- */
const ENTS = () => (DB && DB.entitas) || [];
const entObj = (id) => ENTS().find((e) => e.id === id);
const namaEnt = (id) => (id === 'semua' ? 'Semua' : id === '*pribadi' ? 'Pribadi' : (entObj(id) || { nama: id || 'Pribadi' }).nama);
const jenisEnt = (id) => (entObj(id) || { jenis: 'pribadi' }).jenis;
const entPribadiDef = () => (ENTS().find((e) => e.jenis === 'pribadi') || ENTS()[0] || { id: 'pribadi' }).id;
const entAktifDef = () => (DB.ent && DB.ent !== 'semua' && entObj(DB.ent) ? DB.ent : entPribadiDef());
const entCocokF = (f, id) => f === 'semua' || f === id || (f === '*pribadi' && jenisEnt(id) === 'pribadi');
// anggaran beban per bulan DIPISAH per entitas (pribadi dan usaha punya jatah sendiri); 'semua' = jumlah semua entitas
const anggE = (id) => ((DB.anggE || {})[id] || 0);
const entProyek = (id) => !!(entObj(id) || {}).proyek;
const ANG = (f) => { f = f || DB.ent; const bia = (e) => !e.proyek; return f === 'semua' ? ENTS().filter(bia).reduce((t, e) => t + anggE(e.id), 0) : f === '*pribadi' ? ENTS().filter((e) => e.jenis === 'pribadi' && bia(e)).reduce((t, e) => t + anggE(e.id), 0) : anggE(f); };
// jatah harian hanya untuk kategori harian (makan, transport, dll). Belanja keperluan, tagihan, dan buku proyek tidak dihitung boros hari itu.
const JATAH_DEF = new Set(['Belanja bulanan|*', 'Makan & minum di luar|*', 'Transportasi|Bahan bakar', 'Transportasi|Perjalanan', 'Transportasi|Jalan & parkir', 'Hiburan & gaya hidup|Nongkrong & sosial']);
const harianSub = (k) => { const o = (DB.jatahSub || {})[k]; if (o !== undefined) return !!o; return JATAH_DEF.has(k) || JATAH_DEF.has(k.split('|')[0] + '|*'); };
const harianKat = (kat) => { const c = KAT[kat]; return c ? harianSub(c.g + '|' + c.sub) : true; };
const masukJatah = (t) => { const e = entTx(t); if (entProyek(e)) return false; if (jenisEnt(e) === 'usaha') return true; return harianKat(t.kat); };
function kartuProyek() {
  const id = DB.ent, tg = anggE(id), pk = TXE().filter(isBeban).reduce((q, t) => q + t.n, 0), pct = tg ? Math.min(100, pk / tg * 100) : 0;
  return '<a href="#pengaturan" class="kartu kartu-jatah' + (tg && pk > tg ? ' is-lewat' : '') + '"><div class="baris-j"><b>Anggaran proyek</b><span class="lencana lencana-berulang">' + esc(namaEnt(id)) + '</span></div>' +
    (tg ? '<div class="angka-besar angka">' + rp(Math.max(0, tg - pk)) + ' <span class="teks-redup" style="font-weight:500">sisa dari ' + rp(tg) + '</span></div><div class="progres-trek"><div class="progres-isi" style="width:' + pct + '%;background:' + (pk > tg ? 'var(--warna-keluar)' : 'var(--warna-aksen)') + '"></div></div><div class="catatan-kecil">Terpakai ' + rp(pk) + ' (' + Math.round(pct) + '%)' + (pk > tg ? '. Lewat target ' + rp(pk - tg) : '') + '</div>'
      : '<div class="angka-besar angka">' + rp(pk) + '</div><div class="catatan-kecil">Total terpakai. Atur target dana di Pengaturan.</div>') +
    '<div class="catatan-kecil">Tidak dihitung ke jatah harian Pribadi.</div></a>';
}
/* ---------- akuntansi ---------- */
const akunById = (id) => DB.akun.find((a) => a.id === id);
const entAkun = (id) => (akunById(id) || {}).ent || 'pribadi';
const entTx = (t) => t.tipe === 'mutasi' ? null : (t.ent || entAkun(t.akun));
const cocokEnt = (t) => { const f = DB.ent || 'semua'; if (f === 'semua') return true; if (t.tipe === 'mutasi') return entCocokF(f, entAkun(t.akun)) || entCocokF(f, entAkun(t.ke)); return entCocokF(f, entTx(t)); };
const TXE = () => DB.tx.filter(cocokEnt);
const AKN = () => DB.ent && DB.ent !== 'semua' ? DB.akun.filter((a) => entCocokF(DB.ent, a.ent || 'pribadi')) : DB.akun;
const ASE = () => DB.ent && DB.ent !== 'semua' ? DB.aset.filter((a) => entCocokF(DB.ent, a.ent || 'pribadi')) : DB.aset;
const LIKUID = ['tunai', 'bank', 'ewallet'];
// efek transaksi ke saldo akun
function efek(tx) {
  const e = [];
  if (tx.tipe === 'beban') { if (!tx.susutAset) e.push([tx.akun, -tx.n]); }
  else if (tx.tipe === 'pendapatan') e.push([tx.akun, tx.n]);
  else if (tx.tipe === 'mutasi') { e.push([tx.akun, -tx.n]); e.push([tx.ke, tx.n]); }
  else if (tx.tipe === 'liab') e.push([tx.akun, tx.aksi === 'utang_masuk' || tx.aksi === 'piutang_terima' ? tx.n : -tx.n]);
  return e;
}
function saldoAkun(id, sampai) {
  const a = akunById(id); if (!a) return 0;
  let s = +a.saldoAwal || 0;
  for (const t of DB.tx) { if (sampai && t.tgl > sampai) continue; for (const [ak, v] of efek(t)) if (ak === id) s += v; }
  return s;
}
// kelas akuntansi untuk laporan
function kelas(t) {
  if (t.tipe === 'pendapatan') return t.pajak === 'P' ? 'pendapatan' : 'pendapatan_lain';
  if (t.tipe === 'beban') return t.pajak === 'H' ? 'alokasi' : 'beban';
  return t.tipe;
}
const isBeban = (t) => kelas(t) === 'beban';
// FIFO utang & piutang per pihak
function bukuPihak(sampai) {
  const P = {};
  const txs = TXE().filter((t) => t.tipe === 'liab' && (!sampai || t.tgl <= sampai)).slice().sort((a, b) => (a.tgl + a.jam + a.id).localeCompare(b.tgl + b.jam + b.id));
  for (const t of txs) {
    const arah = t.aksi.startsWith('utang') ? 'utang' : 'piutang';
    const kunci = arah + '|' + (t.pihak || 'Tanpa nama').trim();
    const p = P[kunci] || (P[kunci] = { arah, pihak: (t.pihak || 'Tanpa nama').trim(), pinjam: [], bayar: [] });
    if (t.aksi === 'utang_masuk' || t.aksi === 'piutang_keluar') p.pinjam.push({ tx: t, awal: t.n, sisa: t.n });
    else {
      let x = t.n; const alok = [];
      for (const l of p.pinjam) { if (x <= 0) break; const a = Math.min(x, l.sisa); if (a > 0) { l.sisa -= a; x -= a; alok.push([l.tx, a]); } }
      p.bayar.push({ tx: t, alok, lebih: x });
    }
  }
  for (const p of Object.values(P)) {
    p.total = p.pinjam.reduce((s, l) => s + l.awal, 0);
    p.sisa = p.pinjam.reduce((s, l) => s + l.sisa, 0);
    const buka = p.pinjam.filter((l) => l.sisa > 0 && l.tx.janji).map((l) => l.tx.janji).sort();
    p.janji = buka[0] || '';
  }
  return P;
}
function posisi(sampai) {
  let kas = 0, kredit = 0;
  for (const a of AKN()) { const s = saldoAkun(a.id, sampai); if (a.jenis === 'kredit') kredit += s; else kas += s; }
  const P = bukuPihak(sampai); let utang = 0, piutang = 0;
  for (const p of Object.values(P)) { if (p.arah === 'utang') utang += p.sisa; else piutang += p.sisa; }
  const asetLain = ASE().reduce((s, a) => s + (+a.nilai || 0), 0);
  const liab = utang + Math.max(0, -kredit);
  return { kas, kredit, utang, piutang, asetLain, liab, aset: kas + asetLain + piutang + Math.max(0, kredit), ekuitas: kas + asetLain + piutang + kredit - utang };
}
const txBulan = (y, m) => { const p = y + '-' + pad2(m + 1); return TXE().filter((t) => t.tgl.startsWith(p)); };
const desimal = (x) => (Math.round(x * 10) / 10).toLocaleString('id-ID');
const jumlah = (arr, f) => arr.filter(f).reduce((s, t) => s + t.n, 0);

/* ---------- transaksi berulang ---------- */
function jalankanBerulang() {
  const kini = hariIni(); let n = 0;
  for (const b of DB.berulang) {
    let [y, m] = (b.terakhir || b.mulai.slice(0, 7)).split('-').map(Number);
    if (b.terakhir) { m += 1; if (m > 12) { m = 1; y++; } }
    while (true) {
      const tgl = y + '-' + pad2(m) + '-' + pad2(Math.min(b.hari, hariDalamBulan(y, m - 1)));
      if (tgl > kini || tgl < b.mulai) { if (tgl < b.mulai) { m++; if (m > 12) { m = 1; y++; } continue; } break; }
      DB.tx.push(Object.assign({}, b.tx, { id: uid(), tgl, jam: '08:00', berulang: b.id, dibuat: Date.now() }));
      b.terakhir = y + '-' + pad2(m); n++;
      m++; if (m > 12) { m = 1; y++; }
    }
  }
  if (n) { simpan(); setTimeout(() => toast(n + ' transaksi berulang tercatat otomatis'), 600); }
}

/* ---------- navigasi ---------- */
const TAB = [['ikhtisar', 'Ikhtisar', '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>'], ['harian', 'Harian', '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>'], null, ['jurnal', 'Jurnal', '<path d="M4 6h16M4 12h16M4 18h10"/>'], ['analis', 'Analis', '<path d="M4 19V9M9 19V5M14 19v-7M19 19V3"/>']];
function gambarTab(aktif) {
  $('#tab').innerHTML = TAB.map((t) => t ? '<a href="#' + t[0] + '" class="' + (t[0] === aktif ? 'on' : '') + '"><svg viewBox="0 0 24 24" aria-hidden="true">' + t[2] + '</svg>' + t[1] + '</a>'
    : '<a href="#" class="tambah" data-a="tambah" aria-label="Catat transaksi"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></a>').join('');
}
const LAYAR = {};
// riwayat layar: tombol kembali menuju layar sebelumnya yang sebenarnya, dan posisi gulir diingat
const NAV = { st: [], y: {} };
const TABUTAMA = ['ikhtisar', 'harian', 'jurnal', 'analis'];
const potongHash = (h) => h.split('/').map((x) => { try { return decodeURIComponent(x); } catch (e) { return x; } });
function rute(tetap) {
  const mentah = location.hash.slice(1) || 'ikhtisar';
  if (mentah.startsWith('catat')) { let h = mentah; try { h = decodeURIComponent(mentah); } catch (e) {} const q = new URLSearchParams(h.split('?')[1] || ''); history.replaceState(null, '', '#ikhtisar'); NAV.st = ['ikhtisar']; gambar('ikhtisar'); bukaCatat(dariSiri(q)); return; }
  const [nama, ...arg] = potongHash(mentah); const n = LAYAR[nama] ? nama : 'ikhtisar';
  if (tetap === true) { const y = window.scrollY; gambar(n, arg); window.scrollTo(0, y); return; }
  let y = 0; const st = NAV.st;
  if (TABUTAMA.includes(n)) { if (st[st.length - 1] !== mentah && st.includes(mentah)) y = NAV.y[mentah] || 0; NAV.st = [mentah]; }
  else if (st.length > 1 && st[st.length - 2] === mentah) { st.pop(); y = NAV.y[mentah] || 0; }
  else if (st[st.length - 1] !== mentah) st.push(mentah);
  gambar(n, arg); window.scrollTo(0, y);
}
window.addEventListener('scroll', () => { const k = NAV.st[NAV.st.length - 1]; if (k && k === (location.hash.slice(1) || 'ikhtisar')) NAV.y[k] = window.scrollY; }, { passive: true });
function gambar(nama, arg) {
  gambarTab(TABUTAMA.includes(nama) ? nama : '');
  $('#layar').innerHTML = LAYAR[nama](arg || []);
}
const ulang = () => rute(true);
const NAMA_LAYAR = { ikhtisar: 'Ikhtisar', harian: 'Harian', jurnal: 'Jurnal', analis: 'Analis', menu: 'Menu', pengaturan: 'Pengaturan', akun: 'Akun', aset: 'Aset', laporan: 'Laporan', rekap: 'Rekap', pdf: 'Rekap', pajak: 'Pajak', prioritas: 'Prioritas', dana: 'Dana darurat', berulang: 'Berulang', kelompok: 'Anggaran', rekon: 'Cocokkan saldo', meter: 'Meter air', target: 'Target', label: 'Label', tutup: 'Tutup bulan', ingat: 'Pengingat', gaya: 'Gaya hidup' };
function kembali(href, teks) {
  const st = NAV.st, lalu = st.length > 1 ? st[st.length - 2] : '';
  if (lalu) {
    const [n, a, b, c] = potongHash(lalu); let t = NAMA_LAYAR[n] || '';
    if (n === 'liabilitas') t = LIAB.arah === 'utang' ? 'Liabilitas' : 'Piutang';
    else if (n === 'pihak') t = c ? (akunById(c) || {}).nama : b;
    else if (n === 'buku') t = (akunById(a) || {}).nama;
    else if (a && n === 'label') t = a;
    href = '#' + lalu; teks = t || teks;
  }
  return '<a href="' + esc(href) + '" class="kembali-t"><svg class="svg-i" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>' + esc(teks || 'Kembali') + '</a>';
}

/* ---------- HARIAN ---------- */
LAYAR.harian = () => {
  const kini = hariIni(), d = new Date(), y = d.getFullYear(), m = d.getMonth();
  const tb = txBulan(y, m).filter(isBeban).filter(masukJatah), hariDl = hariDalamBulan(y, m), sisaHari = hariDl - d.getDate() + 1;
  const sebelum = jumlah(tb, (t) => t.tgl < kini), hi = jumlah(tb, (t) => t.tgl === kini);
  const jatah = ANG() > 0 ? Math.max(0, (ANG() - sebelum) / sisaHari) : 0;
  const beban = TXE().filter(isBeban);
  const rata = (hari) => { const dari = tambahHari(kini, -(hari - 1)); const awal = dari < DB.mulai ? DB.mulai : dari; const n = Math.max(1, selisihHari(awal, kini) + 1); return jumlah(beban, (t) => t.tgl >= awal && t.tgl <= kini) / n; };
  const r7 = rata(7), r30 = rata(30), rTahun = rata(Math.max(1, selisihHari(y + '-01-01', kini) + 1));
  const kerja = [], libur = [];
  for (let i = 0; i < 60; i++) { const t = tambahHari(kini, -i); if (t < DB.mulai) break; const dd = new Date(t + 'T00:00').getDay(); (dd === 0 || dd === 6 ? libur : kerja).push(jumlah(beban, (x) => x.tgl === t)); }
  const av = (a) => (a.length ? a.reduce((s, v) => s + v, 0) / a.length : 0);
  const blnIni = jumlah(tb, () => true);
  const proyBulan = blnIni - hi + Math.max(hi, r30) * sisaHari;
  const pendRata = rataPendapatanHarian();
  const proyTahun = r30 * 365, tabungTahun = (pendRata - r30) * 365;
  const kel = {}; tb.filter((t) => t.tgl === kini).forEach((t) => { const c = KAT[t.kat]; const g = c ? c.g : 'Lain'; kel[g] = (kel[g] || 0) + t.n; });
  const kelRows = Object.entries(kel).sort((a, b) => b[1] - a[1]).map(([g, v]) => { const gr = KATALOG.find((x) => x.n === g) || { w: '#3b404c', bg: '#eceef3' }; const ik = (KAT_LIST.find((c) => c.g === g) || {}).ik || 'Penyesuaian'; return '<div style="display:flex;align-items:center;gap:10px">' + ikonLepas(ik, gr.w, gr.bg, true) + '<div style="flex:1"><div class="baris-j" style="font-size:13px"><b>' + esc(g) + '</b><span class="sub">' + rp(v) + '</span></div><div class="bar" style="margin-top:5px"><i style="width:' + (hi ? v / hi * 100 : 0) + '%;background:' + warnaKel(g) + '"></i></div></div></div>'; }).join('');
  // kalender
  const pertama = new Date(y, m, 1).getDay(); const geser = (pertama + 6) % 7;
  const per = {}; tb.forEach((t) => (per[t.tgl] = (per[t.tgl] || 0) + t.n));
  const acuan = jatah || r30 || 1; const W = ['var(--panas-1-latar)', 'var(--panas-2-latar)', 'var(--panas-3-latar)', 'var(--panas-4-latar)', 'var(--panas-5-latar)'];
  let sel = ''; for (let i = 0; i < geser; i++) sel += '<div></div>';
  for (let i = 1; i <= hariDl; i++) {
    const t = y + '-' + pad2(m + 1) + '-' + pad2(i), v = per[t] || 0, r = v / acuan;
    const kosong = t > kini || t < DB.mulai; const lv = v === 0 ? 1 : r < .6 ? 2 : r < 1 ? 3 : r < 1.5 ? 4 : 5;
    sel += kosong ? '<div class="sel-panas kosong"><b>' + i + '</b></div>' : '<button type="button" data-a="bukaHari" data-t="' + t + '" class="sel-panas panas-' + lv + (t === kini ? ' hari-ini' : '') + '" aria-label="' + tglPendek(t) + ', beban ' + rp(v) + '"><b>' + i + '</b><span class="nilai-hari">' + (v ? ringkasRp(v) : '\u2013') + '</span></button>';
  }
  const streak = (() => { let n = 0; for (let i = 0; i < 400; i++) { const t = tambahHari(kini, -i); if (DB.tx.some((x) => x.tgl === t)) n++; else if (i > 0) break; } return n; })();
  return '<div class="atas"><div><div class="sub">' + tglPanjang(kini) + ' · rekor ' + streak + ' hari mencatat</div><h1>Harian</h1></div></div>' + sakelarEnt() +
    (entProyek(DB.ent) ? kartuProyek() : ('<div class="navy"><div class="baris-j sub"><span>Jatah beban hari ini</span><b class="' + (hi > jatah ? 'teks-lewat' : '') + '">' + (ANG() ? (hi > jatah ? 'Lewat ' + rp(hi - jatah) : 'Sisa ' + rp(jatah - hi)) : '') + '</b></div>' +
    (ANG() ? '<div class="besar">' + rp(hi) + ' <span class="dari">dari ' + rp(jatah) + '</span></div><div class="bar" style="margin-top:12px;height:10px;background:rgba(255,255,255,.15)"><i style="width:' + Math.min(100, jatah ? hi / jatah * 100 : 0) + '%;background:' + (hi > jatah ? '#ff8a7a' : '#7fe0a0') + '"></i></div><div class="sub" style="margin-top:8px">Sisa anggaran bulan ini dibagi ' + sisaHari + ' hari</div>'
      : '<div class="besar">' + rp(hi) + '</div><button class="pil" data-a="aturAnggaran" style="margin-top:10px">Pasang anggaran beban bulanan</button>') + '</div>')) +
    '<div class="kartu" style="display:flex;flex-direction:column;gap:12px"><h2>Hari ini per kelompok</h2>' + (kelRows || '<div class="sub">Belum ada beban hari ini.</div>') + '</div>' +
    '<div class="kartu"><div class="baris-j"><h2>' + BULAN[m] + ' ' + y + '</h2><span class="sub" style="display:flex;gap:3px;align-items:center">hemat ' + W.map((c) => '<i style="width:12px;height:9px;border-radius:3px;background:' + c + ';display:inline-block"></i>').join('') + ' boros</span></div><div class="catatan-kecil">Ketuk tanggal untuk melihat isinya.</div>' +
    '<div class="kalender-kepala" style="margin-top:10px"><span>Sen</span><span>Sel</span><span>Rab</span><span>Kam</span><span>Jum</span><span>Sab</span><span>Min</span></div><div class="kalender-kisi" style="margin-top:4px">' + sel + '</div></div>' +
    '<div class="kartu"><h2>Rata-rata beban per hari</h2><div class="grid3" style="margin-top:10px"><div class="kotak"><span>7 hari</span><b>' + rp(r7) + '</b></div><div class="kotak"><span>30 hari</span><b>' + rp(r30) + '</b></div><div class="kotak"><span>Tahun ini</span><b>' + rp(rTahun) + '</b></div></div>' +
    '<div class="grid2" style="margin-top:8px"><div class="kotak" style="background:rgba(80,190,120,.18)"><span>Hari kerja</span><b>' + rp(av(kerja)) + '</b></div><div class="kotak" style="background:rgba(255,150,110,.18)"><span>Akhir pekan</span><b>' + rp(av(libur)) + '</b></div></div></div>' +
    '<div class="kartu"><h2>Proyeksi dari ritme sekarang</h2><div style="margin-top:6px"><div class="r"><span>Beban akhir ' + BULAN[m] + '</span><b>' + rp(proyBulan) + '</b></div><div class="r"><span>Beban 12 bulan</span><b>' + rp(proyTahun) + '</b></div><div class="r"><span>Surplus 12 bulan</span><b class="' + (tabungTahun >= 0 ? 'plus' : 'minus') + '">' + rp(tabungTahun) + '</b></div></div></div>';
};
function rataPendapatanHarian() {
  const kini = hariIni(); const dari = tambahHari(kini, -89); const awal = dari < DB.mulai ? DB.mulai : dari;
  const n = Math.max(1, selisihHari(awal, kini) + 1);
  return jumlah(DB.tx, (t) => t.tipe === 'pendapatan' && t.tgl >= awal && t.tgl <= kini) / n;
}

/* ---------- JURNAL ---------- */
const JUR = { y: new Date().getFullYear(), m: new Date().getMonth(), f: 'semua', q: '' };
function namaTx(t) {
  if (t.tipe === 'mutasi') return 'Mutasi ' + (akunById(t.akun) || {}).nama + ' → ' + (akunById(t.ke) || {}).nama;
  const c = KAT[t.kat]; return (c ? c.t : 'Transaksi') + (t.pihak ? ' · ' + t.pihak : '');
}
function nilaiTx(t) {
  if (t.tipe === 'mutasi') return '<span class="v">' + rp(t.n) + '</span>';
  const plus = t.tipe === 'pendapatan' || t.aksi === 'utang_masuk' || t.aksi === 'piutang_terima';
  return '<span class="v ' + (plus ? 'plus' : 'minus') + '">' + rpT(plus ? t.n : -t.n) + '</span>';
}
function barisTx(t) {
  const c = KAT[t.kat]; const tag = t.tipe === 'mutasi' ? 'Mutasi' : t.tipe === 'liab' ? (t.aksi.startsWith('utang') ? 'Liabilitas' : 'Piutang') : PAJAK[t.pajak] || '';
  return '<button class="tx" data-a="lihatTx" data-id="' + t.id + '">' + (t.tipe === 'mutasi' ? ikonLepas('Transfer', '#0e5d6b', '#ddf3f6') : ikon(t.kat)) +
    '<span style="min-width:0"><span class="n">' + esc(namaTx(t)) + '<span class="tag">' + tag + '</span></span><span class="m">' + esc((akunById(t.akun) || {}).nama || '') + ' · ' + t.jam + (t.ket ? ' · ' + esc(t.ket) : '') + (t.prio && t.tipe === 'beban' ? ' · ' + PRIO[t.prio][0] : '') + '</span></span>' + nilaiTx(t) + '</button>';
}
/* ---------- CATAT (quick add) ---------- */
const CT = {};
function bukaCatat() {} // isi form Catat ada di v2.js
function hitung(e) {
  const tok = String(e).match(/\d+|[+\u2212\u00d7\u00f7]/g) || []; if (!tok.length) return 0;
  const nums = [], ops = [], pr = (o) => (o === '\u00d7' || o === '\u00f7' ? 2 : 1);
  const ap = () => { const b = nums.pop(), a = nums.pop(), o = ops.pop(); nums.push(o === '+' ? a + b : o === '\u2212' ? a - b : o === '\u00d7' ? a * b : b ? a / b : 0); };
  for (const t of tok) { if (/\d/.test(t)) nums.push(+t); else { while (ops.length && pr(ops[ops.length - 1]) >= pr(t) && nums.length > 1) ap(); ops.push(t); } }
  if (ops.length >= nums.length) ops.pop();
  while (ops.length && nums.length > 1) ap();
  return Math.max(0, Math.round(nums[0] || 0));
}
const AKSI = { utang_masuk: 'Terima pinjaman', utang_bayar: 'Bayar utang', piutang_keluar: 'Beri piutang', piutang_terima: 'Terima pelunasan' };
function aksiDariKat(c) {
  if (!c || c.a !== 'utang') return '';
  if (c.sub.startsWith('Penerimaan')) return 'utang_masuk';
  if (c.sub.startsWith('Pelunasan')) return /bunga|denda|provisi/i.test(c.t) ? 'beban' : 'utang_bayar';
  if (/terima/i.test(c.t)) return 'piutang_terima';
  if (/dihapus/i.test(c.t)) return 'beban';
  return 'piutang_keluar';
}
function gambarCatat() {}
function tglGajian() { const d = new Date(CT.tgl + 'T00:00'); let y = d.getFullYear(), m = d.getMonth(); if (d.getDate() >= DB.gajian) { m++; if (m > 11) { m = 0; y++; } } return y + '-' + pad2(m + 1) + '-' + pad2(Math.min(DB.gajian, hariDalamBulan(y, m))); }
function pilihKatCT() {}
const PK = { g: '' };
const kelCT = () => (CT.tipe === 'pendapatan' ? ['masuk', 'netral'] : CT.tipe === 'liab' ? ['utang'] : ['keluar', 'utang', 'netral']);
const seringDipakai = (n) => Object.entries(DB.pakai).filter(([k]) => KAT[k] && kelCT().includes(KAT[k].a) && !(CT.tipe !== 'liab' && KAT[k].a === 'utang')).sort((a, b) => b[1].n - a[1].n).slice(0, n).map(([k]) => KAT[k]);
function pemilihKat() {
  PK.g = CT.kat && KAT[CT.kat] ? KAT[CT.kat].g : '';
  bukaLembar('<div class="pegangan"></div><div class="lb-atas"><button data-a="kembaliCatat">‹ Kembali</button><b>Jenis transaksi</b><span style="width:72px"></span></div>' +
    '<div class="kat-cari"><input class="input-teks" type="search" placeholder="Cari: bensin, sapi, gaji…" data-i="cariKat" autocomplete="off"></div><div id="hasilKat" class="daftar-kat">' + daftarKatHTML('', kelCT()) + '</div>', true);
}
function daftarKatHTML(q, kel) {
  q = q.trim().toLowerCase();
  const it = (c, polos) => '<button data-a="pilihKatItem" data-k="' + esc(c.k) + '"' + (CT.kat === c.k ? ' class="dipilih"' : '') + '>' + ikon(c.k, true) + '<span><b>' + esc(c.t) + '</b>' + (polos ? '' : '<span class="s">' + esc(c.g + ' · ' + c.sub) + '</span>') + '</span></button>';
  const tambah = (t) => '<button data-a="tambahJenis" data-q="' + esc(t) + '" class="tambah-jenis"><span class="wadah-ikon wadah-ikon-sm">+</span><span><b>' + (t ? 'Tambah “' + esc(t) + '” sebagai jenis baru' : 'Tambah jenis baru') + '</b><span class="s">Pilih kelompok dan ikon sendiri</span></span></button>';
  if (q) {
    const tok = q.split(/\s+/).filter(Boolean); const hasil = KAT_LIST.filter((c) => kel.includes(c.a) && tok.every((w) => c.cari.includes(w))).sort((a, b) => (b.t.toLowerCase().startsWith(q) - a.t.toLowerCase().startsWith(q)) || ((DB.pakai[b.k] || {}).n || 0) - ((DB.pakai[a.k] || {}).n || 0)).slice(0, 80);
    return (hasil.length ? hasil.map((c) => it(c)).join('') : '<div class="kat-h">Tidak ada yang cocok</div>') + tambah(q);
  }
  const sering = seringDipakai(6);
  return (sering.length ? '<div class="kat-h">Sering dipakai</div>' + sering.map((c) => it(c)).join('') : '') + '<div class="kat-h">Semua kelompok</div>' +
    KATALOG.filter((g) => kel.includes(g.a)).map((g) => { const isi = KAT_LIST.filter((c) => c.g === g.n), buka = PK.g === g.n; let sb = '';
      return '<button class="kat-grup' + (buka ? ' buka' : '') + '" data-a="bukaGrupKat" data-g="' + esc(g.n) + '" aria-expanded="' + buka + '">' + (isi[0] ? ikon(isi[0].k, true) : '') + '<span><b>' + esc(g.n) + '</b><span class="s">' + isi.length + ' jenis</span></span><svg class="svg-i" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button>' +
        (buka ? '<div class="kat-isi">' + isi.map((c) => { const h = c.sub !== sb ? '<div class="kat-sub">' + esc(c.sub) + '</div>' : ''; sb = c.sub; return h + it(c, true); }).join('') + '</div>' : ''); }).join('') + tambah('');
}

/* ---------- tambah jenis sendiri ---------- */
const TK = { t: '', g: '', sub: '', ik: 'Kado', pr: 3, pj: 'I', cari: '' };
function grupBoleh() { const kel = kelCT(); return KATALOG.filter((g) => kel.includes(g.a)); }
function formJenis() {
  const gs = grupBoleh(); const g = gs.find((x) => x.n === TK.g) || gs[0]; TK.g = g.n;
  if (!g.s.some((x) => x.n === TK.sub)) { TK.sub = g.s[0].n; TK.pr = g.s[0].p || 3; TK.pj = g.s[0].j; }
  const sb = g.s.find((x) => x.n === TK.sub);
  const ikons = Object.keys(IKON).sort((a, b) => a.localeCompare(b, 'id'));
  const q = TK.cari.trim().toLowerCase();
  const daftar = ikons.filter((n) => !q || n.toLowerCase().includes(q));
  const h = '<div class="pegangan"></div><div class="lb-atas"><button data-a="batalJenis">‹ Kembali</button><b>Jenis baru</b><button data-a="simpanJenis" style="font-weight:700">Simpan</button></div>' +
    '<div class="isi-gulir badan">' +
    '<label class="lbl">Nama jenis transaksi<input class="input-teks" data-i="tkNama" value="' + esc(TK.t) + '" placeholder="mis. Hadiah ulang tahun"></label>' +
    '<label class="lbl">Kelompok<select class="isian" data-i="tkGrup">' + gs.map((x) => '<option' + (x.n === g.n ? ' selected' : '') + '>' + esc(x.n) + '</option>').join('') + '</select></label>' +
    '<label class="lbl">Subkelompok<select class="isian" data-i="tkSub">' + g.s.map((x) => '<option' + (x.n === TK.sub ? ' selected' : '') + '>' + esc(x.n) + '</option>').join('') + '</select></label>' +
    '<div class="lbl">Prioritas<div class="chips" style="margin-top:6px">' + [5, 4, 3, 2, 1].map((p) => '<button class="pil' + (TK.pr === p ? ' on' : '') + '" data-a="tkPrio" data-p="' + p + '">' + PRIO[p][0] + '</button>').join('') + '</div></div>' +
    '<label class="lbl">Jenis pajak<select class="isian" data-i="tkPajak">' + Object.entries(PAJAK).map(([k, v]) => '<option value="' + k + '"' + (TK.pj === k ? ' selected' : '') + '>' + v + '</option>').join('') + '</select></label>' +
    '<div class="lbl">Ikon<div style="display:flex;align-items:center;gap:10px;margin:6px 0">' + ikonLepas(TK.ik, g.w, g.bg) + '<b>' + esc(TK.ik) + '</b></div>' +
    '<input class="isian" type="search" data-i="tkCari" placeholder="Cari ikon (' + ikons.length + ' tersedia)" value="' + esc(TK.cari) + '"><div class="kisi-ikon" id="kisiIkon">' + kisiIkon(daftar, g) + '</div></div></div>';
  bukaLembar(h, true);
}
function kisiIkon(daftar, g) { return daftar.map((n) => '<button data-a="tkIkon" data-n="' + esc(n) + '" class="' + (n === TK.ik ? 'on' : '') + '" title="' + esc(n) + '">' + svgIkon(n, g.w) + '</button>').join('') || '<div class="kosong">Ikon tidak ketemu.</div>'; }
function simpanJenis() {
  const t = TK.t.trim(); if (!t) return toast('Isi nama jenis dulu');
  const k = TK.g + '|' + TK.sub + '|' + t;
  if (KAT[k]) { toast('Jenis itu sudah ada, aku pilihkan'); pilihKatCT(k); return; }
  DB.kustom.push({ k, t, g: TK.g, sub: TK.sub, ik: TK.ik, pr: TK.pr, pj: TK.pj }); bangunKat(); simpan();
  toast('Jenis baru ditambahkan'); pilihKatCT(k);
}
function simpanTx() {}
function cekAnggaran(t) {
  const d = new Date(), tb = txBulan(d.getFullYear(), d.getMonth()).filter(isBeban);
  if (DB.batasKeinginan && t.prio <= 2) { const k = jumlah(tb, (x) => x.prio <= 2); if (k > DB.batasKeinginan) setTimeout(() => toast('Belanja keinginan bulan ini lewat batas: ' + rp(k)), 2500); return; }
  if (!anggE(t.ent)) return;
  if (entProyek(t.ent)) { const b = DB.tx.filter((x) => x.ent === t.ent && isBeban(x)).reduce((q, x) => q + x.n, 0); if (b > anggE(t.ent)) setTimeout(() => toast('Proyek ' + namaEnt(t.ent) + ' melewati target dana'), 2500); return; }
  const bln = String(t.tgl).slice(0, 7); const b = DB.tx.filter((x) => entTx(x) === t.ent && isBeban(x) && masukJatah(x) && String(x.tgl).slice(0, 7) === bln).reduce((q, x) => q + x.n, 0);
  if (masukJatah(t) && b > anggE(t.ent)) setTimeout(() => toast('Beban harian ' + namaEnt(t.ent) + ' bulan ini melewati anggaran'), 2500);
}
// Siri / pintasan: #catat?q=25 ribu makan  atau  #catat?n=25000&k=makan&tipe=beban
function dariSiri(q) {
  const awal = {}; let teks = (q.get('q') || '').toLowerCase();
  let n = +q.get('n') || 0;
  if (teks) {
    const m = teks.match(/(\d+(?:[.,]\d+)?)\s*(ribu|rb|k|juta|jt)?/);
    if (m) { n = parseFloat(m[1].replace(',', '.')) * ({ ribu: 1e3, rb: 1e3, k: 1e3, juta: 1e6, jt: 1e6 }[m[2]] || 1); teks = teks.replace(m[0], ' '); }
  }
  const kata = (q.get('k') || teks).replace(/\b(catat|beli|bayar|untuk|buat)\b/g, ' ').trim();
  if (n) awal.e = String(Math.round(n));
  if (q.get('tipe')) awal.tipe = q.get('tipe');
  if (kata) { const c = KAT_LIST.filter((c) => c.cari.includes(kata)).sort((a, b) => (b.t.toLowerCase().startsWith(kata) - a.t.toLowerCase().startsWith(kata)) || ((DB.pakai[b.k] || {}).n || 0) - ((DB.pakai[a.k] || {}).n || 0))[0]; if (c) { awal.kat = c.k; awal.pajak = c.pj === 'U' ? '' : c.pj; awal.prio = c.pr || 3; if (c.a === 'masuk') awal.tipe = 'pendapatan'; } }
  return awal;
}

/* ---------- LIABILITAS ---------- */
const LIAB = { arah: 'utang' };
function rincianAkunPihak(p) {
  if (!(p.sisa > 0)) return '';
  const per = {}; for (const l of p.pinjam) if (l.sisa > 0) per[l.tx.akun] = (per[l.tx.akun] || 0) + l.sisa;
  const ks = Object.entries(per).sort((x, y) => y[1] - x[1]); if (!ks.length) return '';
  return '<div style="margin-top:10px">' + ks.map(([id, v]) => '<a href="#pihak/' + p.arah + '/' + encodeURIComponent(p.pihak) + '/' + id + '" style="display:flex;justify-content:space-between;gap:8px;padding:9px 0;border-top:0.5px solid rgba(127,127,127,.25);text-decoration:none;color:inherit"><span>' + esc((akunById(id) || {}).nama || 'Akun tidak dikenal') + '</span><span style="white-space:nowrap"><b>' + rp(v) + '</b> \u203a</span></a>').join('') + '</div>';
}
LAYAR.liabilitas = () => {
  const P = Object.values(bukuPihak()).filter((p) => p.arah === LIAB.arah).sort((a, b) => b.sisa - a.sisa);
  const kredit = AKN().filter((a) => a.jenis === 'kredit').map((a) => [a, saldoAkun(a.id)]).filter(([, s]) => s < 0);
  const total = P.reduce((s, p) => s + p.sisa, 0) + (LIAB.arah === 'utang' ? kredit.reduce((s, [, v]) => s - v, 0) : 0);
  const lewat = P.filter((p) => p.sisa > 0 && p.janji && p.janji < hariIni()).length;
  return kembali('#ikhtisar', 'Ikhtisar') + '<div class="atas"><h1>' + (LIAB.arah === 'utang' ? 'Liabilitas' : 'Piutang') + '</h1><button class="pil pil-aksi" data-a="tambahLiab">+ Catat</button></div>' +
    '<div class="seg kaca" style="grid-template-columns:repeat(2,minmax(0,1fr))"><button class="' + (LIAB.arah === 'utang' ? 'on' : '') + '" data-a="arahLiab" data-k="utang">Utang saya</button><button class="' + (LIAB.arah === 'piutang' ? 'on' : '') + '" data-a="arahLiab" data-k="piutang">Piutang</button></div>' +
    '<div class="navy" style="background:' + (LIAB.arah === 'utang' ? '#5c1a13' : '#0f4a26') + '"><div class="sub">' + (LIAB.arah === 'utang' ? 'Total liabilitas' : 'Total piutang') + '</div><div class="besar">' + rp(total) + '</div><div class="sub" style="margin-top:6px">' + P.filter((p) => p.sisa > 0).length + ' pihak aktif · ' + lewat + ' lewat jatuh tempo</div></div>' +
    (LIAB.arah === 'utang' && kredit.length ? '<div class="kartu rapat">' + kredit.map(([a, s]) => '<a class="tx" href="#buku/' + a.id + '" style="text-decoration:none;color:inherit">' + ikonLepas('Paylater', '#7a2018', '#fbe3df') + '<span><span class="n">' + esc(a.nama) + '</span><span class="m">Akun kredit · bayar lewat Mutasi</span></span><span class="v minus">' + rp(-s) + '</span></a>').join('') + '</div>' : '') +
    (P.length ? P.map((p) => { const pct = p.total ? (1 - p.sisa / p.total) * 100 : 100; return '<div class="kartu"><a href="#pihak/' + p.arah + '/' + encodeURIComponent(p.pihak) + '" style="text-decoration:none;color:inherit;display:block"><div class="baris-j"><b>' + esc(p.pihak) + '</b><b class="num" style="white-space:nowrap">' + rp(p.sisa) + ' <span class="panah">\u203a</span></b></div><div class="baris-j sub"><span>' + p.pinjam.length + ' pinjaman · ' + (p.sisa === 0 ? 'Lunas' : 'dibayar ' + rp(p.total - p.sisa)) + '</span><span' + (p.janji && p.janji < hariIni() && p.sisa > 0 ? ' style="color:var(--merah);font-weight:700"' : '') + '>' + (p.sisa > 0 && p.janji ? 'tempo ' + tglPendek(p.janji) : '') + '</span></div><div class="bar" style="margin-top:8px"><i style="width:' + pct + '%;background:' + (p.arah === 'utang' ? 'var(--merah)' : 'var(--hijau)') + '"></i></div></a>' + rincianAkunPihak(p) + '</div>'; }).join('')
      : '<div class="kosong">Belum ada ' + (LIAB.arah === 'utang' ? 'utang' : 'piutang') + ' tercatat.</div>') +
    '<div class="sub" style="padding:0 6px">Bayar sebagian? Pinjaman yang paling lama dilunasi lebih dulu.</div>';
};
// asal uang tiap pinjaman + ringkasan sisa per akun (supaya pengembalian nyata mudah)
function sumberPinjam(t, arah) {
  const a = (akunById(t.akun) || {}).nama; const k = (akunById(t.kembali || t.akun) || {}).nama;
  if (!a) return '';
  return '<span class="m">' + (arah === 'utang' ? 'Masuk ke ' : 'Diambil dari ') + '<b>' + esc(a) + '</b>' + (k && k !== a ? ' · kembali ke <b>' + esc(k) + '</b>' : '') + '</span>';
}
function kartuKembali(p, arah) {
  const per = {};
  for (const l of p.pinjam) { if (l.sisa <= 0) continue; const id = l.tx.kembali || l.tx.akun; const n = (akunById(id) || {}).nama || 'Akun tidak dikenal'; per[n] = (per[n] || 0) + l.sisa; }
  const ks = Object.entries(per); if (!ks.length) return '';
  return '<h2 class="judul" style="padding:4px 4px 0">' + (arah === 'utang' ? 'Bayar dari akun' : 'Uang kembali ke akun') + '</h2><div class="kartu rapat">' + ks.map(([n, v]) => '<div class="tx tx2"><span style="min-width:0"><span class="n">' + esc(n) + '</span></span><span class="n" style="font-weight:800">' + rp(v) + '</span></div>').join('') + '</div>';
}
const stPinjam = (l) => (l.sisa === 0 ? ['Lunas', 'var(--warna-masuk-latar)', 'var(--warna-masuk)'] : l.sisa < l.awal ? ['Sebagian', 'var(--warna-peringatan-latar)', 'var(--warna-peringatan)'] : ['Belum', 'var(--warna-keluar-latar)', 'var(--warna-keluar)']);
LAYAR.pihak = ([arah, nama]) => {
  const p = bukuPihak()[arah + '|' + nama];
  if (!p) return kembali('#liabilitas') + '<div class="kosong">Tidak ada data.</div>';
  const st = stPinjam;
  const wa = 'https://wa.me/?text=' + encodeURIComponent('Halo ' + nama + ', mengingatkan pinjaman ' + rpAsli(p.sisa) + (p.janji ? ' yang jatuh tempo ' + tglPanjang(p.janji) : '') + '. Terima kasih.');
  return kembali('#liabilitas', arah === 'utang' ? 'Liabilitas' : 'Piutang') + '<div class="atas"><div><div class="sub">' + (arah === 'utang' ? 'Utang saya' : 'Piutang') + '</div><h1>' + esc(nama) + '</h1></div></div>' +
    '<div class="navy" style="background:' + (arah === 'utang' ? '#5c1a13' : '#0f4a26') + '"><div class="sub">Sisa</div><div class="besar">' + rp(p.sisa) + '</div><div class="bar" style="margin-top:10px;background:rgba(255,255,255,.2)"><i style="width:' + (p.total ? (1 - p.sisa / p.total) * 100 : 0) + '%;background:#fff"></i></div><div class="baris-j sub" style="margin-top:6px"><span>Dibayar ' + rp(p.total - p.sisa) + '</span><span>dari ' + rp(p.total) + '</span></div></div>' +
    '<div class="grid2"><button class="tombol" data-a="bayarPihak" data-arah="' + arah + '" data-nama="' + esc(nama) + '">' + (arah === 'utang' ? 'Bayar' : 'Terima pelunasan') + '</button>' + (arah === 'piutang' ? '<a class="tombol sek" href="' + wa + '" target="_blank" rel="noopener" style="display:grid;place-items:center;text-decoration:none">Ingatkan via WA</a>' : '<button class="tombol sek" data-a="pinjamPihak" data-arah="' + arah + '" data-nama="' + esc(nama) + '">Tambah pinjaman</button>') + '</div>' +
    kartuKembali(p, arah) + '<h2 class="judul" style="padding:4px 4px 0">Pinjaman (terlama di atas)</h2><div class="kartu rapat">' + p.pinjam.map((l, i) => { const s = st(l); return '<div class="tx"><span class="ic k" style="background:rgba(127,127,127,.12);font-weight:800;font-size:12px">' + (i + 1) + '</span><span style="min-width:0"><span class="n">' + tglPendek(l.tx.tgl) + ' · ' + esc((KAT[l.tx.kat] || {}).t || '') + '</span><span class="m">Pinjam ' + rp(l.awal) + ' · sisa ' + rp(l.sisa) + (l.tx.janji ? ' · tempo ' + tglPendek(l.tx.janji) : '') + '</span>' + sumberPinjam(l.tx, arah) + '</span><span class="lvl" style="background:' + s[1] + ';color:' + s[2] + '">' + s[0] + '</span></div>'; }).join('') + '</div>' +
    '<h2 class="judul" style="padding:4px 4px 0">Riwayat pembayaran</h2><div class="kartu rapat">' + (p.bayar.length ? p.bayar.slice().reverse().map((b) => '<button class="tx" data-a="lihatTx" data-id="' + b.tx.id + '">' + ikonLepas(arah === 'utang' ? 'Bayar utang' : 'Terima piutang', '#7a2018', '#fbe3df', true) + '<span style="min-width:0"><span class="n">' + tglPendek(b.tx.tgl) + ' · ' + rp(b.tx.n) + '</span><span class="m">→ ' + b.alok.map(([t, a]) => tglPendek(t.tgl) + ' ' + rp(a)).join(', ') + (b.lebih ? ' · lebih ' + rp(b.lebih) : '') + '</span></span><span></span></button>').join('') : '<div class="kosong">Belum ada pembayaran.</div>') + '</div>';
};

/* ---------- PRIORITAS ---------- */
LAYAR.prioritas = () => {
  const d = new Date(), tb = txBulan(d.getFullYear(), d.getMonth()).filter(isBeban).sort((a, b) => b.n - a.n);
  const tot = jumlah(tb, () => true) || 1;
  const per = [5, 4, 3, 2, 1].map((p) => [p, jumlah(tb, (t) => (t.prio || 3) === p)]);
  const skor = tb.length ? Math.round(tb.reduce((s, t) => s + (t.prio || 3) * t.n, 0) / (tot * 5) * 100) : 0;
  const kein = jumlah(tb, (t) => (t.prio || 3) <= 2);
  return kembali('#ikhtisar', 'Ikhtisar') + '<div class="atas"><div><div class="sub">' + BULAN[d.getMonth()] + ' ' + d.getFullYear() + '</div><h1>Prioritas</h1></div></div>' +
    '<div class="kartu"><div class="baris-j"><h2>Skor disiplin</h2><span class="besar" style="font-size:24px">' + skor + '/100</span></div>' +
    '<div style="display:flex;height:14px;border-radius:7px;overflow:hidden;gap:2px;margin-top:10px">' + per.map(([p, v]) => '<i style="width:' + v / tot * 100 + '%;background:' + PRIO[p][2] + '"></i>').join('') + '</div>' +
    '<div class="grid4" style="grid-template-columns:repeat(5,minmax(0,1fr));margin-top:8px;font-size:10px;text-align:center">' + per.map(([p, v]) => '<div><b style="display:block;font-size:12px">' + Math.round(v / tot * 100) + '%</b>' + PRIO[p][0] + '</div>').join('') + '</div></div>' +
    '<div class="kartu"><div class="baris-j"><h2>Batas belanja keinginan</h2><button class="pil" data-a="aturBatas">' + (DB.batasKeinginan ? rp(DB.batasKeinginan) : 'Pasang') + '</button></div>' +
    (DB.batasKeinginan ? '<div class="bar" style="margin-top:10px;height:8px"><i style="width:' + Math.min(100, kein / DB.batasKeinginan * 100) + '%;background:' + (kein > DB.batasKeinginan ? 'var(--merah)' : '#d29b12') + '"></i></div><div class="sub" style="margin-top:6px">Terpakai ' + rp(kein) + '</div>' : '<div class="sub">Keinginan + Tunda bulan ini: ' + rp(kein) + '</div>') + '</div>' +
    '<div class="catatan-kecil">Ketuk label warna untuk mengubah prioritasnya.</div><div class="kartu rapat"><table class="t"><thead><tr><th>Beban</th><th style="text-align:right">Nominal</th><th style="text-align:center">Prioritas</th></tr></thead><tbody>' +
    (tb.length ? tb.map((t) => { const p = PRIO[t.prio || 3]; return '<tr><td><b>' + esc((KAT[t.kat] || {}).t || '') + '</b><div class="sub">' + tglPendek(t.tgl) + ' · ' + esc((KAT[t.kat] || {}).sub || '') + '</div></td><td style="text-align:right" class="num">' + rp(t.n) + '</td><td style="text-align:center"><button class="prio" data-a="gantiPrio" data-id="' + t.id + '" style="background:' + p[1] + ';color:' + p[2] + '">' + p[0] + '</button></td></tr>'; }).join('') : '<tr><td colspan="3" class="kosong">Belum ada beban bulan ini.</td></tr>') +
    '</tbody></table></div>';
};

/* ---------- ASET & AKUN ---------- */
const JENIS_AKUN = { tunai: 'Tunai', bank: 'Bank', ewallet: 'E-wallet', kredit: 'Kredit (paylater / kartu kredit)' };
LAYAR.akun = () => {
  return kembali('#ikhtisar', 'Ikhtisar') + '<div class="atas"><h1>Akun</h1><button class="pil pil-aksi" data-a="tambahAkun">+ Akun</button></div>' +
    Object.entries(JENIS_AKUN).map(([j, n]) => { const ak = AKN().filter((a) => a.jenis === j); const tot = ak.reduce((s, a) => s + saldoAkun(a.id), 0);
      if (!ak.length) return ''; return '<div class="hari"><b>' + n + '</b><span>' + rp(tot) + '</span></div><div class="kartu rapat">' + (ak.length ? ak.map((a) => '<a class="tx" href="#buku/' + a.id + '" style="text-decoration:none;color:inherit">' + ikonLepas(j === 'tunai' ? 'Gaji' : j === 'bank' ? 'Biaya admin' : j === 'ewallet' ? 'Isi e-wallet' : 'Kartu kredit', '#0e5d6b', '#ddf3f6', true) + '<span><span class="n">' + esc(a.nama) + '</span><span class="m">' + esc(namaEnt(a.ent || 'pribadi')) + '</span></span><span class="v' + (saldoAkun(a.id) < 0 ? ' minus' : '') + '">' + rp(saldoAkun(a.id)) + '</span></a>').join('') : '<div class="kosong">Belum ada.</div>') + '</div>'; }).join('');
};
LAYAR.buku = ([id]) => {
  const a = akunById(id); if (!a) return kembali('#akun') + '<div class="kosong">Akun tidak ada.</div>';
  const tx = TXE().filter((t) => t.akun === id || t.ke === id).sort((x, y) => (x.tgl + x.jam).localeCompare(y.tgl + y.jam));
  let s = +a.saldoAwal || 0; const baris = tx.map((t) => { for (const [ak, v] of efek(t)) if (ak === id) s += v; return [t, s]; }).reverse();
  return kembali('#akun', 'Akun') + '<div class="atas"><div><div class="sub">' + JENIS_AKUN[a.jenis] + ' · ' + esc(namaEnt(a.ent || 'pribadi')) + '</div><h1>' + esc(a.nama) + '</h1></div><button class="pil" data-a="ubahAkun" data-id="' + id + '">Ubah</button></div>' +
    '<div class="navy"><div class="sub">Saldo</div><div class="besar">' + rp(saldoAkun(id)) + '</div><div class="sub" style="margin-top:6px">Saldo awal ' + rp(+a.saldoAwal || 0) + ' per ' + tglPendek(DB.mulai) + '</div></div>' +
    '<div class="kartu rapat">' + (baris.length ? baris.map(([t, sal]) => { const v = efek(t).filter(([ak]) => ak === id).reduce((q, [, x]) => q + x, 0); return barisTx(t, '<span class="kanan"><span class="angka-v ' + (v >= 0 ? 'plus' : 'minus') + '">' + rpT(v) + '</span><span class="teks-redup">saldo ' + rp(sal) + '</span></span>'); }).join('') : '<div class="kosong">Belum ada transaksi di akun ini.</div>') + '</div>';
};
LAYAR.aset = () => {
  const p = posisi();
  const grp = {}; DB.aset.forEach((a) => (grp[a.jenis] = grp[a.jenis] || []).push(a));
  return kembali('#ikhtisar', 'Ikhtisar') + '<div class="atas"><h1>Aset</h1><button class="pil pil-aksi" data-a="tambahAset">+ Aset</button></div>' +
    '<div class="kartu"><div class="sub">Total aset</div><div class="besar">' + rp(p.aset) + '</div><div style="margin-top:8px"><div class="r"><span>Kas &amp; setara kas</span><b>' + rp(p.kas) + '</b></div><div class="r"><span>Piutang</span><b>' + rp(p.piutang) + '</b></div><div class="r"><span>Aset lain (nilai wajar)</span><b>' + rp(p.asetLain) + '</b></div></div></div>' +
    '<a class="kartu" href="#akun" style="text-decoration:none;color:inherit;display:flex;justify-content:space-between"><b>Akun tunai, bank, e-wallet, kredit</b><span>›</span></a>' +
    (DB.aset.length ? Object.entries(grp).map(([j, arr]) => '<div class="hari"><b>' + esc(j) + '</b><span>' + rp(arr.reduce((s, a) => s + (+a.nilai || 0), 0)) + '</span></div><div class="kartu rapat">' + arr.map((a) => '<button class="tx" data-a="ubahAset" data-id="' + a.id + '">' + ikonLepas(ikonAset(j), '#5c4a00', '#f6efd2') + '<span style="min-width:0"><span class="n">' + esc(a.nama) + '</span><span class="m">Perolehan ' + rp(+a.perolehan || 0) + ' · tahun ' + esc(a.tahun || '—') + '</span></span><span class="v">' + rp(+a.nilai || 0) + '</span></button>').join('') + '</div>').join('')
      : '<div class="kosong">Belum ada aset lain. Tambahkan emas, kendaraan, properti, modal usaha, dll.</div>');
};
const JENIS_ASET = ['Emas', 'Saham', 'Reksa dana', 'Obligasi', 'Deposito', 'Properti', 'Tanah', 'Kendaraan', 'Elektronik', 'Modal usaha', 'Barang berharga', 'Kripto'];
const ikonAset = (j) => ({ Elektronik: 'Gadget', 'Modal usaha': 'Modal usaha', 'Perabot & rumah': 'Perabot' }[j] || (IKON[j] ? j : 'Barang berharga'));

/* ---------- PAJAK ---------- */
function skorSPT(y) {
  const tx = TXE().filter((t) => t.tgl.startsWith(y + '-'));
  const cek = [
    ['Saldo awal semua akun terisi', DB.akun.some((a) => +a.saldoAwal)],
    ['Penghasilan tercatat per jenis', tx.some((t) => t.pajak === 'P')],
    ['Setiap transaksi punya jenis pajak', tx.length > 0 && tx.every((t) => t.tipe === 'mutasi' || t.pajak)],
    ['Daftar harta (aset lain) dengan tahun perolehan', DB.aset.length > 0 && DB.aset.every((a) => a.tahun)],
    ['Utang & piutang tercatat per pihak', Object.keys(bukuPihak()).length > 0],
    ['Bukti zakat / sumbangan resmi (jika ada)', tx.some((t) => t.pajak === 'Z')],
    ['Omzet usaha bulanan tercatat', tx.some((t) => /omzet|penjualan/i.test((KAT[t.kat] || {}).t || ''))],
    ['Tabel aturan pajak diisi', DB.aturan.length > 0],
  ];
  return { cek, skor: Math.round(cek.filter((c) => c[1]).length / cek.length * 100) };
}
const PJK = { y: new Date().getFullYear(), tab: 'spt' };
LAYAR.pajak = () => {
  const y = PJK.y, tx = TXE().filter((t) => t.tgl.startsWith(y + '-')), s = skorSPT(y);
  const per = (f) => { const o = {}; tx.filter(f).forEach((t) => { const k = (KAT[t.kat] || {}).sub || 'Lain'; o[k] = (o[k] || 0) + t.n; }); return Object.entries(o).sort((a, b) => b[1] - a[1]); };
  const akhir = y + '-12-31'; const P = bukuPihak(akhir);
  const daftar = (arr) => arr.length ? arr.map(([k, v]) => '<div class="r"><span>' + esc(k) + '</span><b>' + rp(v) + '</b></div>').join('') : '<div class="sub">Belum ada.</div>';
  const tahun = []; for (let t = +DB.mulai.slice(0, 4); t <= new Date().getFullYear() + 1; t++) tahun.push(t);
  let h = kembali('#ikhtisar', 'Ikhtisar') + '<div class="atas"><h1>Pajak ' + y + '</h1><div class="chips">' + tahun.map((t) => '<button class="pil' + (t === y ? ' on' : '') + '" data-a="tahunPjk" data-y="' + t + '">' + t + '</button>').join('') + '</div></div>' +
    '<div class="seg kaca" style="grid-template-columns:repeat(3,minmax(0,1fr))">' + [['spt', 'Kesiapan SPT'], ['plan', 'Tax planning'], ['aturan', 'Tabel aturan']].map(([k, n]) => '<button class="' + (PJK.tab === k ? 'on' : '') + '" data-a="tabPjk" data-k="' + k + '">' + n + '</button>').join('') + '</div>';
  if (PJK.tab === 'spt') {
    h += '<div class="kartu" style="display:flex;gap:14px;align-items:center"><span style="width:64px;height:64px;border-radius:50%;background:conic-gradient(var(--biru) ' + s.skor * 3.6 + 'deg,rgba(127,127,127,.18) 0);display:grid;place-items:center"><span style="width:50px;height:50px;border-radius:50%;background:var(--card);display:grid;place-items:center;font-weight:800">' + s.skor + '%</span></span><span><b>Skor kelengkapan</b><span class="sub" style="display:block">Naik otomatis saat data lengkap.</span></span></div>' +
      '<div class="kartu">' + s.cek.map(([n, ok]) => '<div class="r"><span>' + (ok ? '✓ ' : '○ ') + n + '</span><b style="color:' + (ok ? 'var(--hijau)' : 'var(--mute)') + '">' + (ok ? 'Siap' : 'Belum') + '</b></div>').join('') + '</div>' +
      '<div class="kartu"><h2>Penghasilan ' + y + '</h2>' + daftar(per((t) => t.pajak === 'P')) + '</div>' +
      '<div class="kartu"><h2>Biaya usaha</h2>' + daftar(per((t) => t.pajak === 'B')) + '</div>' +
      '<div class="kartu"><h2>Pengurang (zakat / sumbangan resmi)</h2>' + daftar(per((t) => t.pajak === 'Z')) + '</div>' +
      '<div class="kartu"><h2>Daftar harta per 31 Desember ' + y + '</h2>' + daftar(AKN().filter((a) => a.jenis !== 'kredit').map((a) => [a.nama + ' (' + JENIS_AKUN[a.jenis] + ')', saldoAkun(a.id, akhir)]).concat(DB.aset.map((a) => [a.nama + ' · perolehan ' + (a.tahun || '—'), +a.perolehan || 0]))) + '</div>' +
      '<div class="kartu"><h2>Daftar utang per 31 Desember ' + y + '</h2>' + daftar(Object.values(P).filter((p) => p.arah === 'utang' && p.sisa > 0).map((p) => [p.pihak, p.sisa]).concat(AKN().filter((a) => a.jenis === 'kredit').map((a) => [a.nama, -saldoAkun(a.id, akhir)]).filter(([, v]) => v > 0))) + '</div>' +
      '<button class="tombol" data-a="eksporPajak">Ekspor lampiran pajak (Excel/CSV)</button>';
  } else if (PJK.tab === 'plan') {
    const pend = jumlah(tx, (t) => t.pajak === 'P'), bu = jumlah(tx, (t) => t.pajak === 'B'), z = jumlah(tx, (t) => t.pajak === 'Z');
    const tanpaBukti = tx.filter((t) => (t.pajak === 'B' || t.pajak === 'Z') && !t.ket).length;
    h += '<div class="kartu"><div class="r"><span>Penghasilan tercatat</span><b>' + rp(pend) + '</b></div><div class="r"><span>Biaya usaha tercatat</span><b>' + rp(bu) + '</b></div><div class="r"><span>Pengurang tercatat</span><b>' + rp(z) + '</b></div></div>' +
      saranKartu([
        ['PERHATIKAN', 'Pisahkan biaya usaha dan pribadi', 'Biaya usaha yang sah hanya bisa diperhitungkan bila tercatat terpisah dari belanja pribadi. Tandai setiap biaya toko dengan jenis pajak “Biaya usaha”.', 'Biaya usaha = transaksi berjenis pajak B.'],
        ['PERHATIKAN', 'Bandingkan skema pajak usaha', 'Untuk omzet toko, bandingkan skema tarif final dengan pembukuan/norma setiap tahun sebelum memilih. Isi tarif berlaku di Tabel aturan agar simulasi bisa dihitung.', 'Tarif tidak dikunci di aplikasi karena aturan bisa berubah.'],
        [z ? 'BAGUS' : 'PERHATIKAN', 'Pengurang yang diakui', z ? 'Ada pengurang tercatat. Simpan bukti dari lembaga resmi.' : 'Zakat atau sumbangan lewat lembaga resmi yang diakui bisa menjadi pengurang. Catat beserta buktinya.', 'Pengurang = transaksi berjenis pajak Z.'],
        [tanpaBukti ? 'PERHATIKAN' : 'BAGUS', 'Keterangan bukti', tanpaBukti ? tanpaBukti + ' transaksi biaya/pengurang belum ada keterangan nomor bukti.' : 'Semua biaya/pengurang punya keterangan.', 'Isi keterangan dengan nomor nota atau bukti potong.'],
        ['PERHATIKAN', 'Kredit pajak jangan hilang', 'Catat setiap bukti potong dan setoran pajak (jenis “Setor PPh”, “Bukti potong”) agar mengurangi kurang bayar.', 'Setoran tercatat di kelompok Pajak & negara.'],
      ]);
  } else {
    h += '<div class="kartu sub">Isi tarif, batas, dan aturan yang berlaku sesuai peraturan resmi terbaru (DJP). Saat aturan berubah, tambahkan baris baru dengan tanggal berlaku; riwayat lama tetap tersimpan.</div>' +
      '<div class="kartu rapat"><table class="t"><thead><tr><th>Aturan</th><th>Nilai</th><th>Berlaku</th><th></th></tr></thead><tbody>' +
      (DB.aturan.length ? DB.aturan.map((a, i) => '<tr><td>' + esc(a.nama) + '</td><td>' + esc(a.nilai) + '</td><td>' + esc(a.berlaku) + '</td><td><button class="pil" data-a="hapusAturan" data-i="' + i + '">Hapus</button></td></tr>').join('') : '<tr><td colspan="4" class="kosong">Belum ada aturan.</td></tr>') +
      '</tbody></table></div><button class="tombol" data-a="tambahAturan">Tambah aturan</button>';
  }
  return h;
};
function saranKartu(list) {
  const L = { MENDESAK: ['var(--warna-keluar-latar)', 'var(--warna-keluar)', 'Mendesak'], PERHATIKAN: ['var(--warna-peringatan-latar)', 'var(--warna-peringatan)', 'Perhatikan'], BAGUS: ['var(--warna-masuk-latar)', 'var(--warna-masuk)', 'Bagus'] };
  return list.map(([lv, j, t, why], i) => '<div class="kartu saran"><div style="display:flex;gap:8px;align-items:center"><span class="lvl" style="background:' + L[lv][0] + ';color:' + L[lv][1] + '">' + L[lv][2] + '</span><b>' + esc(j) + '</b></div><div style="font-size:14px">' + esc(t) + '</div><details><summary class="sub" style="cursor:pointer">Kenapa?</summary><div class="sub" style="margin-top:4px">' + esc(why) + '</div></details></div>').join('');
}

/* ---------- ANALIS (manajer keuangan) ---------- */
function metrik() {
  const kini = hariIni(); const hari = Math.max(1, Math.min(90, selisihHari(DB.mulai, kini) + 1)); const dari = tambahHari(kini, -(hari - 1));
  const rentang = TXE().filter((t) => t.tgl >= dari && t.tgl <= kini); const f = 30 / hari;
  const pend = jumlah(rentang, (t) => t.tipe === 'pendapatan') * f;
  const beban = jumlah(rentang, isBeban) * f;
  const wajib = jumlah(rentang, (t) => isBeban(t) && (t.prio || 3) >= 4) * f;
  const kein = jumlah(rentang, (t) => isBeban(t) && (t.prio || 3) <= 2) * f;
  const cicil = (jumlah(rentang, (t) => t.tipe === 'liab' && t.aksi === 'utang_bayar') + jumlah(rentang, (t) => t.tipe === 'mutasi' && (akunById(t.ke) || {}).jenis === 'kredit')) * f;
  const p = posisi(); const likuid = AKN().filter((a) => LIKUID.includes(a.jenis)).reduce((s, a) => s + saldoAkun(a.id), 0);
  const dd = wajib > 0 ? likuid / wajib : 0;
  const dsr = pend > 0 ? cicil / pend : 0, sr = pend > 0 ? (pend - beban) / pend : 0, kr = beban > 0 ? kein / beban : 0;
  const lewat = Object.values(bukuPihak()).filter((x) => x.sisa > 0 && x.janji && x.janji < kini);
  return { hari, pend, beban, wajib, kein, cicil, likuid, dd, dsr, sr, kr, p, lewat };
}
LAYAR.analis = () => {
  const m = metrik(), cukup = m.hari >= 14 && DB.tx.length >= 10;
  let skor = 0; skor += Math.min(30, m.dd / 6 * 30); skor += m.dsr <= .3 ? 25 : Math.max(0, 25 - (m.dsr - .3) * 100); skor += Math.max(0, Math.min(25, m.sr / .2 * 25)); skor += m.kr <= .3 ? 20 : Math.max(0, 20 - (m.kr - .3) * 60);
  skor = Math.round(skor);
  const S = [];
  const pct = (x) => Math.round(x * 100) + '%';
  if (m.dd < 6) S.push(['MENDESAK', 'Bangun dana darurat keluarga', 'Kas likuid kamu setara ' + desimal(m.dd) + ' bulan beban wajib. Patokan perencana keuangan untuk yang berkeluarga: 6–12 bulan. Sisihkan otomatis di awal bulan ke akun terpisah (mis. kantong Jago).', 'Dana darurat = kas likuid ÷ beban wajib per bulan (' + rp(m.likuid) + ' ÷ ' + rp(m.wajib) + ').']);
  else S.push(['BAGUS', 'Dana darurat aman', 'Kas likuid setara ' + desimal(m.dd) + ' bulan beban wajib.', 'Kas likuid ÷ beban wajib per bulan.']);
  if (m.dsr > .3) S.push(['MENDESAK', 'Cicilan terlalu berat', 'Cicilan memakan ' + pct(m.dsr) + ' pendapatan. Batas sehat umumnya ≤30%. Lunasi dulu utang berbunga tertinggi (paylater, kartu kredit), tunda utang baru.', 'Rasio cicilan = pembayaran utang & kredit per bulan ÷ pendapatan per bulan.']);
  if (m.sr < .1 && m.pend > 0) S.push(['PERHATIKAN', 'Rasio menabung rendah', 'Surplus hanya ' + pct(m.sr) + ' dari pendapatan. Targetkan minimal 10–20%, potong dari kelompok berlabel Keinginan dan Tunda.', 'Rasio menabung = (pendapatan − beban) ÷ pendapatan.']);
  else if (m.pend > 0) S.push(['BAGUS', 'Rasio menabung sehat', 'Surplus ' + pct(m.sr) + ' dari pendapatan.', '(Pendapatan − beban) ÷ pendapatan.']);
  if (m.kr > .3) S.push(['PERHATIKAN', 'Belanja keinginan tinggi', pct(m.kr) + ' beban jatuh ke Keinginan/Tunda. Pasang batas di Prioritas dan terapkan jeda 7 hari sebelum belanja hobi.', 'Porsi keinginan = beban prioritas 1–2 ÷ total beban.']);
  if (m.p.kredit < 0) S.push(['MENDESAK', 'Saldo kredit belum lunas', 'Ada saldo paylater/kartu kredit ' + rp(-m.p.kredit) + '. Bunganya biasanya paling mahal; lunasi sebelum menabung di instrumen lain.', 'Jumlah saldo negatif akun berjenis kredit.']);
  if (m.lewat.length) S.push(['PERHATIKAN', m.lewat.length + ' pinjaman lewat jatuh tempo', m.lewat.map((x) => (x.arah === 'utang' ? 'Bayar ke ' : 'Tagih ') + x.pihak).join(', ') + '.', 'Pinjaman dengan jatuh tempo sebelum hari ini dan sisa > 0.']);
  const asuransi = DB.tx.some((t) => /bpjs kesehatan|asuransi/i.test((KAT[t.kat] || {}).t || ''));
  if (!asuransi) S.push(['PERHATIKAN', 'Proteksi kesehatan', 'Belum ada iuran BPJS Kesehatan / asuransi tercatat. Proteksi menjaga dana darurat tidak habis karena sakit.', 'Tidak ada transaksi berjenis asuransi.']);
  const usaha = TXE().filter((t) => (KAT[t.kat] || {}).sub === 'Proyek usaha baru');
  if (usaha.length) S.push(['PERHATIKAN', 'Modal usaha baru', 'Modal coba-coba tercatat ' + rp(jumlah(usaha, () => true)) + '. Jangan ambil dari dana darurat atau dana menikah; tetapkan batas kerugian.', 'Jumlah transaksi subkelompok Proyek usaha baru.']);
  return '<div class="atas"><div><div class="sub">Analisis offline · ' + m.hari + ' hari data</div><h1>Analis</h1></div></div>' +
    '<div class="navy"><div class="baris-j"><b>Kesehatan keuangan</b><span class="besar" style="font-size:26px">' + (cukup ? skor : '—') + '/100</span></div>' +
    (cukup ? '' : '<div class="sub" style="margin-top:4px">Skor muncul setelah ±14 hari dan 10 transaksi.</div>') +
    '<div class="grid2" style="margin-top:12px"><div class="kotak"><span>Dana darurat</span><b>' + desimal(m.dd) + ' bln</b></div><div class="kotak"><span>Cicilan / pendapatan</span><b>' + pct(m.dsr) + '</b></div><div class="kotak"><span>Rasio menabung</span><b>' + pct(m.sr) + '</b></div><div class="kotak"><span>Porsi keinginan</span><b>' + pct(m.kr) + '</b></div></div></div>' +
    '<div class="kartu"><h2>Tanya: sanggup beli?</h2><div class="grid2" style="margin-top:8px"><input class="isian" inputmode="numeric" placeholder="Harga, mis. 15000000" id="tanyaN"><select class="isian" id="tanyaW"><option value="0">Sekarang</option><option value="1">Bulan depan</option><option value="3">3 bulan lagi</option><option value="6">6 bulan lagi</option></select></div><button class="tombol" data-a="tanya" style="margin-top:8px">Hitung</button><div id="jawab" class="sub" style="margin-top:8px"></div></div>' +
    saranKartu(S) + '<div class="sub" style="padding:0 6px">Berdasarkan patokan umum perencanaan keuangan. Untuk keputusan besar, bawa laporan ini ke perencana keuangan berlisensi.</div>';
};

/* ---------- LAPORAN ---------- */
const LAP = { y: new Date().getFullYear() };

/* ---------- BERULANG & PENGATURAN ---------- */
LAYAR.berulang = () => kembali('#ikhtisar', 'Ikhtisar') + '<div class="atas"><h1>Berulang</h1></div>' +
  '<div class="kartu sub">Tercatat otomatis tiap bulan di tanggalnya. Cara membuat: buka transaksi di Jurnal, lalu ketuk “Jadikan berulang”.</div>' +
  '<div class="kartu rapat">' + (DB.berulang.length ? DB.berulang.map((b) => '<div class="tx">' + ikon(b.tx.kat) + '<span><span class="n">' + esc((KAT[b.tx.kat] || {}).t || 'Mutasi') + '</span><span class="m">Tiap tanggal ' + b.hari + ' · ' + esc((akunById(b.tx.akun) || {}).nama || '') + '</span></span><span class="tx-kanan"><b class="num">' + rp(b.tx.n) + '</b><button class="pil kecil" data-a="hapusBerulang" data-id="' + b.id + '">Hentikan</button></span></div>').join('') : '<div class="kosong">Belum ada.</div>') + '</div>';

/* ---------- lembar ---------- */
function pasCuplik() { const L = $('#lembar'); if (!L.classList.contains('pem')) return; const v = window.visualViewport; if (v) { L.style.top = v.offsetTop + 'px'; L.style.height = v.height + 'px'; L.style.bottom = 'auto'; } }
function bukaLembar(h, penuh) { const L = $('#lembar'); L.classList.toggle('pem', !!penuh); L.style.top = ''; L.style.height = ''; L.style.bottom = ''; $('#lembarIsi').innerHTML = h; L.hidden = false; if (penuh) pasCuplik(); }
function tutupLembar() { const L = $('#lembar'); L.hidden = true; L.classList.remove('pem'); L.style.top = L.style.height = L.style.bottom = ''; $('#lembarIsi').innerHTML = ''; }
if (window.visualViewport) { visualViewport.addEventListener('resize', pasCuplik); visualViewport.addEventListener('scroll', pasCuplik); }
function formLembar() {}
const angka = (s) => +String(s || '').replace(/[^\d-]/g, '') || 0;

/* ---------- unduh ---------- */
function unduh(nama, isi, tipe) { const b = new Blob([isi], { type: tipe }); const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = nama; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000); }
const csvSel = (v) => '"' + String(v ?? '').replace(/"/g, '""') + '"';
function eksporCSV() {
  const rows = [['Tanggal', 'Jam', 'Jenis', 'Kelompok', 'Subkelompok', 'Transaksi', 'Akun', 'Ke akun', 'Pihak', 'Debit', 'Kredit', 'Prioritas', 'Jenis pajak', 'Jatuh tempo', 'Keterangan']];
  DB.tx.slice().sort((a, b) => (a.tgl + a.jam).localeCompare(b.tgl + b.jam)).forEach((t) => { const c = KAT[t.kat] || {}; const plus = t.tipe === 'pendapatan' || t.aksi === 'utang_masuk' || t.aksi === 'piutang_terima';
    rows.push([t.tgl, t.jam, t.tipe === 'liab' ? AKSI[t.aksi] : t.tipe, c.g, c.sub, c.t || (t.tipe === 'mutasi' ? 'Mutasi' : ''), (akunById(t.akun) || {}).nama, (akunById(t.ke) || {}).nama, t.pihak, plus || t.tipe === 'mutasi' ? t.n : '', plus ? '' : t.n, t.prio ? PRIO[t.prio][0] : '', PAJAK[t.pajak] || '', t.janji, t.ket]); });
  unduh('RY-FINANCE-jurnal-' + hariIni() + '.csv', '\ufeff' + rows.map((r) => r.map(csvSel).join(';')).join('\n'), 'text/csv');
}
function eksporPajak() {
  const y = PJK.y; const rows = [['Lampiran', 'Kelompok', 'Rincian', 'Nilai', 'Tahun perolehan']];
  TXE().filter((t) => t.tgl.startsWith(y + '-') && ['P', 'B', 'Z'].includes(t.pajak)).forEach((t) => rows.push([PAJAK[t.pajak], (KAT[t.kat] || {}).sub, (KAT[t.kat] || {}).t + (t.ket ? ' · ' + t.ket : '') + ' · ' + t.tgl, t.n, '']));
  const akhir = y + '-12-31';
  AKN().filter((a) => a.jenis !== 'kredit').forEach((a) => rows.push(['Harta', JENIS_AKUN[a.jenis], a.nama, saldoAkun(a.id, akhir), '']));
  DB.aset.forEach((a) => rows.push(['Harta', a.jenis, a.nama, +a.perolehan || 0, a.tahun]));
  Object.values(bukuPihak(akhir)).filter((p) => p.arah === 'utang' && p.sisa > 0).forEach((p) => rows.push(['Utang', 'Pinjaman', p.pihak, p.sisa, '']));
  AKN().filter((a) => a.jenis === 'kredit').forEach((a) => { const s = -saldoAkun(a.id, akhir); if (s > 0) rows.push(['Utang', 'Kredit', a.nama, s, '']); });
  unduh('RY-FINANCE-pajak-' + y + '.csv', '\ufeff' + rows.map((r) => r.map(csvSel).join(';')).join('\n'), 'text/csv');
}
const hashPin = async (p) => { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('ryf:' + p)); return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join(''); };

/* ---------- aksi ---------- */
const A = {
  bukaHari: (el) => { const t = el.dataset.t, arr = TXE().filter((x) => x.tgl === t).sort((a, b) => b.jam.localeCompare(a.jam)); bukaLembar('<div class="pegangan"></div><div class="lb-atas"><button data-a="tutup">Tutup</button><b>' + tglPanjang(t) + '</b><span style="width:48px"></span></div><div class="badan"><div>' + rincianHari(arr) + (arr.length ? '<div class="kartu kartu-tanpa-pad">' + arr.map((x) => barisTx(x)).join('') + '</div>' : '<div class="kosong"><b>Tidak ada catatan di hari ini</b></div>') + '</div><button class="tombol tombol-sekunder tombol-penuh" data-a="tambahHari" data-t="' + t + '">Catat untuk tanggal ini</button></div>'); },
  tambahHari: (el) => bukaCatat({ tgl: el.dataset.t }),
  bukaGrupKat: (el) => { PK.g = PK.g === el.dataset.g ? '' : el.dataset.g; const w = $('#hasilKat'); const y = el.getBoundingClientRect().top; w.innerHTML = daftarKatHTML('', kelCT()); const b = [...w.querySelectorAll('[data-g]')].find((x) => x.dataset.g === el.dataset.g); if (b) w.scrollTop += b.getBoundingClientRect().top - y; },
  tambah: () => bukaCatat(),
  tutup: tutupLembar,
  sembunyi: () => { DB.sembunyi = !DB.sembunyi; simpan(); ulang(); },
  tipeCT: (el) => { CT.tipe = el.dataset.k; CT.aksi = ''; if (CT.kat) { const c = KAT[CT.kat]; const ok = (CT.tipe === 'pendapatan' && c.a === 'masuk') || (CT.tipe === 'beban' && c.a !== 'masuk') || (CT.tipe === 'liab' && c.a === 'utang'); if (!ok) CT.kat = ''; else if (CT.tipe === 'liab') CT.aksi = aksiDariKat(c); } if (CT.tipe === 'mutasi' && !CT.ke) CT.ke = (DB.akun.find((a) => a.id !== CT.akun) || {}).id; gambarCatat(); },
  kunciCT: (el) => { const x = el.dataset.k; let e = CT.e; if (/[+\u2212\u00d7\u00f7]/.test(x)) { if (!e) return; e = /[+\u2212\u00d7\u00f7]$/.test(e) ? e.slice(0, -1) + x : e + x; } else if (x === 'del') e = e.slice(0, -1); else e = (e + x).replace(/^0+(?=\d)/, ''); CT.e = e.slice(0, 40); gambarCatat(); },
  prioCT: (el) => { CT.prio = +el.dataset.p; gambarCatat(); },
  pajakCT: (el) => { CT.pajak = el.dataset.p; gambarCatat(); },
  janjiCT: (el) => { CT.janji = el.dataset.v; gambarCatat(); },
  pilihKat: () => pemilihKat(),
  tambahJenis: (el) => { TK.t = el.dataset.q ? el.dataset.q.replace(/^./, (c) => c.toUpperCase()) : ''; TK.g = ''; TK.sub = ''; TK.ik = 'Kado'; TK.cari = ''; formJenis(); },
  batalJenis: () => pemilihKat(), simpanJenis,
  tkPrio: (el) => { TK.pr = +el.dataset.p; formJenis(); },
  tkIkon: (el) => { TK.ik = el.dataset.n; formJenis(); const b = $('#kisiIkon .on'); if (b && b.scrollIntoView) b.scrollIntoView({ block: 'nearest' }); },
  kembaliCatat: () => gambarCatat(), // jangan simpan rujukan langsung: gambarCatat diganti di v2.js
  pilihKatItem: (el) => pilihKatCT(el.dataset.k),
  lihatTx: (el) => { const t = DB.tx.find((x) => x.id === el.dataset.id); if (!t) return; bukaCatat({ id: t.id, tipe: t.tipe, aksi: t.aksi || '', e: String(t.n), kat: t.kat || '', akun: t.akun, ke: t.ke || '', tgl: t.tgl, jam: t.jam, prio: t.prio || 0, pajak: t.pajak || '', ket: t.ket || '', pihak: t.pihak || '', janji: t.janji || '' }); },
  hapusTx: () => { if (!CT.hapusYakin) { CT.hapusYakin = true; return toast('Ketuk Hapus sekali lagi untuk menghapus'); } DB.tx = DB.tx.filter((t) => t.id !== CT.id && t.tautan !== CT.id); simpan(); tutupLembar(); toast('Dihapus'); ulang(); },
  jadikanBerulang: () => { const t = DB.tx.find((x) => x.id === CT.id); if (!t) return; const { id, tgl, jam, dibuat, berulang, ...tpl } = t; DB.berulang.push({ id: uid(), hari: +t.tgl.slice(8, 10), mulai: tambahHari(t.tgl, 1), terakhir: t.tgl.slice(0, 7), tx: tpl }); simpan(); tutupLembar(); toast('Akan tercatat otomatis tiap tanggal ' + +t.tgl.slice(8, 10)); },
  hapusBerulang: (el) => { DB.berulang = DB.berulang.filter((b) => b.id !== el.dataset.id); simpan(); ulang(); },
  bulanJur: (el) => { JUR.m += +el.dataset.d; if (JUR.m < 0) { JUR.m = 11; JUR.y--; } if (JUR.m > 11) { JUR.m = 0; JUR.y++; } ulang(); },
  filterJur: (el) => { JUR.f = el.dataset.k; ulang(); },
  arahLiab: (el) => { LIAB.arah = el.dataset.k; ulang(); },
  tambahLiab: () => { const a = LIAB.arah === 'piutang' ? 'piutang_keluar' : 'utang_masuk', c = katLiab(a); bukaCatat({ tipe: 'liab', aksi: a, kat: c ? c.k : '' }); },
  bayarPihak: (el) => { const ar = el.dataset.arah; const c = KAT_LIST.find((c) => (ar === 'utang' ? c.sub.startsWith('Pelunasan') && !/bunga|denda|provisi/i.test(c.t) : /terima pelunasan piutang/i.test(c.t))); bukaCatat({ tipe: 'liab', aksi: ar === 'utang' ? 'utang_bayar' : 'piutang_terima', kat: c.k, pihak: el.dataset.nama }); },
  pinjamPihak: (el) => { const c = KAT_LIST.find((c) => c.sub.startsWith('Penerimaan')); bukaCatat({ tipe: 'liab', aksi: 'utang_masuk', kat: c.k, pihak: el.dataset.nama }); },
  gantiPrio: (el) => { const t = DB.tx.find((x) => x.id === el.dataset.id); t.prio = (t.prio || 3) === 1 ? 5 : (t.prio || 3) - 1; if (t.kat) { const u = DB.pakai[t.kat] || { n: 0 }; u.prio = t.prio; DB.pakai[t.kat] = u; } simpan(); ulang(); },
  hapusAkun: (el) => { DB.akun = DB.akun.filter((a) => a.id !== el.dataset.id); simpan(); tutupLembar(); location.hash = '#akun'; },
  tambahAset: () => formAset({}),
  ubahAset: (el) => formAset(DB.aset.find((a) => a.id === el.dataset.id)),
  hapusAset: (el) => { DB.aset = DB.aset.filter((a) => a.id !== el.dataset.id); simpan(); tutupLembar(); ulang(); },
  tahunPjk: (el) => { PJK.y = +el.dataset.y; ulang(); },
  tabPjk: (el) => { PJK.tab = el.dataset.k; ulang(); },
  tambahAturan: () => formLembar('Tambah aturan pajak', [{ l: 'Nama aturan', n: 'nama', ph: 'mis. Tarif PPh final UMKM' }, { l: 'Nilai', n: 'nilai', ph: 'mis. tarif atau batas' }, { l: 'Berlaku sejak', n: 'berlaku', type: 'date' }], (f) => { if (!f.nama.trim()) return 'Isi nama'; DB.aturan.push({ nama: f.nama.trim(), nilai: f.nilai.trim(), berlaku: f.berlaku }); }),
  hapusAturan: (el) => { DB.aturan.splice(+el.dataset.i, 1); simpan(); ulang(); },
  eksporPajak, eksporCSV,
  tahunLap: (el) => { LAP.y = +el.dataset.y; ulang(); },
  snapPulih: (el) => { if (confirm('Pulihkan data ke salinan ini? Data sekarang disimpan dulu sebagai "Sebelum pulihkan".')) snapPulih(el.dataset.k); },
  cadangan: () => unduh('RY-FINANCE-cadangan-' + hariIni() + '.json', JSON.stringify(DB), 'application/json'),
  impor: () => $('#fileImpor').click(),
  aturPin: () => { if (DB.pin) { DB.pin = ''; simpan(); toast('PIN dimatikan'); ulang(); return; } formLembar('Pasang PIN', [{ l: 'PIN 4–8 angka', n: 'pin', num: 1, type: 'password' }], async (f) => { if (!/^\d{4,8}$/.test(f.pin)) return 'PIN 4–8 angka'; try { DB.pin = await hashPin(f.pin); } catch (e) { return 'Perangkat tidak mendukung'; } }); },
  simpanForm: async () => { const f = {}; $('#lembarIsi').querySelectorAll('[name]').forEach((i) => (f[i.name] = i.value)); const g = await formLembar.cb(f); if (typeof g === 'string') return toast(g); simpan(); tutupLembar(); ulang(); },
  tanya: () => { const n = angka($('#tanyaN').value), w = +$('#tanyaW').value, m = metrik(); if (!n) return toast('Isi harga barangnya dulu'); const surplus = m.pend - m.beban; const kas = m.likuid + Math.max(0, surplus) * w; const sisa = kas - n; const target = m.wajib * 6;
    $('#jawab').innerHTML = sisa >= target ? '<b style="color:var(--hijau)">Sanggup.</b> Setelah beli, kas likuid ±' + rp(sisa) + ', dana darurat 6 bulan (' + rp(target) + ') tetap aman.' : sisa >= 0 ? '<b style="color:var(--warna-peringatan)">Bisa, tapi berisiko.</b> Kas tersisa ±' + rp(sisa) + ', di bawah dana darurat 6 bulan (' + rp(target) + ').' + (surplus > 0 ? ' Aman jika ditunda ±' + Math.ceil((n + target - m.likuid) / surplus) + ' bulan.' : '') : '<b style="color:var(--merah)">Belum sanggup.</b> Kurang ±' + rp(-sisa) + '.' + (surplus > 0 ? ' Dengan surplus sekarang, butuh ±' + Math.ceil((n - m.likuid) / surplus) + ' bulan.' : ' Surplus bulanan belum positif.'); },
};
function formAset() {}

/* ---------- hapus perlu dua ketukan ---------- */
const PERLU_YAKIN = { hapusBerulang: 'Ketuk lagi untuk hentikan', hapusAkun: 'Ketuk lagi untuk hapus', hapusAset: 'Ketuk lagi untuk hapus', hapusAturan: 'Ketuk lagi', hapusWadah: 'Ketuk lagi untuk hapus', hapusTarget: 'Ketuk lagi untuk hapus', hapusIngat: 'Ketuk lagi untuk hapus', hapusMeter: 'Ketuk lagi untuk hapus', hapusBaca: 'Ketuk lagi untuk hapus' };
function tanyaYakin(el, teks) { const lama = el.innerHTML; el.dataset.yakin = '1'; el.classList.add('yakin'); el.textContent = teks; setTimeout(() => { if (el.isConnected) { el.innerHTML = lama; delete el.dataset.yakin; el.classList.remove('yakin'); } }, 3500); }

/* ---------- event ---------- */
document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-a]'); if (!el) return;
  if (el.tagName === 'A' && el.getAttribute('href') === '#') e.preventDefault();
  const f = A[el.dataset.a]; if (!f) return; e.preventDefault();
  if (PERLU_YAKIN[el.dataset.a] && !el.dataset.yakin) { tanyaYakin(el, PERLU_YAKIN[el.dataset.a]); return; }
  f(el);
});
$('#lembar').addEventListener('click', (e) => { if (e.target.id === 'lembar') tutupLembar(); });
document.addEventListener('input', (e) => {
  const k = e.target.dataset.i; if (!k) return; const v = e.target.value;
  if (k === 'cariKat') { const kel = kelCT(); $('#hasilKat').innerHTML = daftarKatHTML(v, kel); }
  else if (k === 'cariJur') { JUR.q = v; clearTimeout(A.tq); A.tq = setTimeout(() => { const w = $('#jurIsi'); if (w) w.innerHTML = isiJurnal(); }, 200); }
  else if (k === 'tkNama') TK.t = v; else if (k === 'tkGrup') { TK.g = v; TK.sub = ''; formJenis(); } else if (k === 'tkSub') { TK.sub = v; const sb = (KATALOG.find((x) => x.n === TK.g) || { s: [] }).s.find((x) => x.n === v); if (sb) { TK.pr = sb.p || 3; TK.pj = sb.j; } formJenis(); } else if (k === 'tkPajak') TK.pj = v;
  else if (k === 'tkCari') { TK.cari = v; const g = KATALOG.find((x) => x.n === TK.g) || KATALOG[0]; const q = v.trim().toLowerCase(); $('#kisiIkon').innerHTML = kisiIkon(Object.keys(IKON).sort((a, b) => a.localeCompare(b, 'id')).filter((n) => !q || n.toLowerCase().includes(q)), g); }
  else if (k === 'ketCT') CT.ket = v; else if (k === 'pihakCT') CT.pihak = v; else if (k === 'biayaCT') CT.biaya = v;
  else if (k === 'tglCT') CT.tgl = v || hariIni(); else if (k === 'janjiCT') CT.janji = v;
  else if (k === 'setMulai') { if (v) { DB.mulai = v; simpan(); } } else if (k === 'setGajian') { const n = angka(v); if (n >= 1 && n <= 31) { DB.gajian = n; simpan(); } }
  else if (k === 'setAnggaran') { DB.anggaran = angka(v); simpan(); } else if (k === 'setBatas') { DB.batasKeinginan = angka(v); simpan(); }
});
$('#fileImpor').addEventListener('change', async (e) => {
  const f = e.target.files[0]; e.target.value = ''; if (!f) return;
  try { const d = JSON.parse(await f.text()); if (!d.v || !Array.isArray(d.tx)) throw 0; snapBuat('sebelum-pulih'); DB = Object.assign(dbBaru(), d); bangunKat(); simpan(); toast('Dipulihkan: ' + DB.tx.length + ' transaksi'); ulang(); } catch (x) { toast('File cadangan tidak valid'); }
});
window.addEventListener('hashchange', () => { if (!$('#lembar').hidden) tutupLembar(); rute(); });

async function kunci() {
  if (!DB.pin) return;
  const k = $('#kunci'); k.hidden = false;
  k.innerHTML = '<div class="logo">RY FINANCE</div><input class="isian" type="password" inputmode="numeric" maxlength="8" placeholder="PIN" id="pinMasuk" style="text-align:center;font-size:24px;letter-spacing:8px;width:220px;margin:0 auto"><button class="tombol" id="pinOk" style="width:220px;margin:0 auto">Buka</button>';
  const coba = async () => { try { if (await hashPin($('#pinMasuk').value) === DB.pin) { k.hidden = true; k.innerHTML = ''; } else { toast('PIN salah'); $('#pinMasuk').value = ''; } } catch (e) { k.hidden = true; } };
  $('#pinOk').onclick = coba; $('#pinMasuk').onkeydown = (e) => { if (e.key === 'Enter') coba(); };
  setTimeout(() => $('#pinMasuk').focus(), 100);
}
async function mulai() {
  await muat(); jalankanBerulang(); if (typeof jalankanSusut === 'function') jalankanSusut(); snapHarian(); rute(); kunci(); if (typeof mulaiV2 === 'function') mulaiV2();
  document.addEventListener('visibilitychange', () => { if (!document.hidden) snapHarian(); });
  setInterval(snapHarian, 600000);
  if ('serviceWorker' in navigator && location.protocol === 'https:') { const ada = !!navigator.serviceWorker.controller; navigator.serviceWorker.addEventListener('controllerchange', () => { if (ada && !window.__muatUlang) { window.__muatUlang = true; location.reload(); } }); navigator.serviceWorker.register('sw.js').then((r) => r.update()).catch(() => {}); }
  try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) {}
};
