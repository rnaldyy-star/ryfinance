'use strict';
/* RY FINANCE v2 — lapisan desain & fitur baru (dimuat setelah app.js) */
const MAXU = 999999999999999;
const titik = (n) => Math.round(Math.abs(+n || 0)).toLocaleString('id-ID');
const SV = (p) => '<svg class="svg-i" viewBox="0 0 24 24" aria-hidden="true">' + p + '</svg>';
const IC = { x: SV('<path d="M6 6l12 12M18 6L6 18"/>'), plus: SV('<path d="M12 5v14M5 12h14"/>'), kiri: SV('<path d="M15 5l-7 7 7 7"/>'), kanan: SV('<path d="M9 5l7 7-7 7"/>'),
  mata: SV('<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'), mataX: SV('<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/><path d="M4 4l16 16"/>'),
  kamera: SV('<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>'), foto: SV('<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/>'), info: SV('<circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16v.5"/>') };

/* ---------- tambahan katalog ---------- */
(function tambahKatalog() {
  const tambah = (g, sub, daftar) => { const G = KATALOG.find((x) => x.n === g); const S = G && G.s.find((x) => x.n === sub); if (!S) return; const ik = S.i[0][1]; daftar.forEach((t) => { if (!S.i.some((x) => x[0] === t)) S.i.push([t, ik]); }); };
  tambah('Hiburan & gaya hidup', 'Langganan digital', ['Langganan AI (Claude/ChatGPT)', 'Token atau kredit API AI', 'Langganan desain (Canva)', 'Langganan editor video']);
  tambah('Usaha LP & proyek', 'Operasional toko', ['Gaji admin online', 'Komisi karyawan', 'Pesangon karyawan', 'Langganan aplikasi kasir', 'Langganan AI untuk usaha']);
})();
const KEL_GRUP = { 'Pendapatan': ['kel-pendapatan', 'wadah-lingkaran'], 'Belanja bulanan': ['kel-belanja-bulanan', 'wadah-bulat'], 'Makan & minum di luar': ['kel-makan-luar', 'wadah-daun'], 'Transportasi': ['kel-transportasi', 'wadah-label'], 'Rumah & tagihan': ['kel-rumah-tagihan', 'wadah-bulat'], 'Kesehatan': ['kel-kesehatan', 'wadah-daun'], 'Pendidikan & anak': ['kel-pendidikan-anak', 'wadah-sudut'], 'Belanja pribadi': ['kel-belanja-pribadi', 'wadah-label'], 'Hiburan & gaya hidup': ['kel-hiburan', 'wadah-daun'], 'Sosial, keluarga & ibadah': ['kel-sosial-ibadah', 'wadah-lingkaran'], 'Usaha LP & proyek': ['kel-usaha-lp', 'wadah-bulat'], 'Keuangan & bank': ['kel-keuangan-bank', 'wadah-lingkaran'], 'Investasi & aset': ['kel-investasi-aset', 'wadah-label'], 'Liabilitas & piutang': ['kel-liabilitas-piutang', 'wadah-label'], 'Pajak & negara': ['kel-pajak-negara', 'wadah-sudut'], 'Jurnal penyesuaian': ['kel-penyesuaian', 'wadah-sudut'] };
const svgK = (ik) => '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + (IKON[ik] || IKON['Saldo awal'] || '') + '"/></svg>';
const wadahIkon = (ik, kel, bentuk, kecil) => '<span class="wadah-ikon ' + (kecil ? 'wadah-ikon-sm ' : '') + (kel || 'kel-penyesuaian') + ' ' + (bentuk || 'wadah-bulat') + '">' + svgK(ik) + '</span>';
ikon = (kat, kecil) => { const c = KAT[kat]; if (!c) return wadahIkon('Transfer', 'kel-keuangan-bank', 'wadah-lingkaran', kecil); const g = KEL_GRUP[c.g] || ['kel-penyesuaian', 'wadah-bulat']; return wadahIkon(c.ik, g[0], g[1], kecil); };
const HEX_KEL = { '#fbe3df': 'kel-liabilitas-piutang', '#ddf3f6': 'kel-keuangan-bank', '#f6efd2': 'kel-investasi-aset', '#ddf3e8': 'kel-pajak-negara', '#e4edff': 'kel-transportasi', '#efe7ff': 'kel-hiburan', '#eceef3': 'kel-penyesuaian', '#ffeedb': 'kel-usaha-lp', '#e3f4e8': 'kel-pendapatan', '#d6f0dc': 'kel-pendapatan', '#fde8e8': 'kel-kesehatan' };
ikonLepas = (ik, w, bg, kecil) => wadahIkon(ik, HEX_KEL[bg] || 'kel-penyesuaian', 'wadah-bulat', kecil);
const kelIkon = (ik, kel, kecil) => wadahIkon(ik, kel, 'wadah-bulat', kecil);
PRIO[5] = ['Wajib', 'var(--prio-wajib-latar)', 'var(--prio-wajib-teks)']; PRIO[4] = ['Penting', 'var(--prio-penting-latar)', 'var(--prio-penting-teks)']; PRIO[3] = ['Berguna', 'var(--prio-berguna-latar)', 'var(--prio-berguna-teks)']; PRIO[2] = ['Keinginan', 'var(--prio-keinginan-latar)', 'var(--prio-keinginan-teks)']; PRIO[1] = ['Tunda', 'var(--prio-tunda-latar)', 'var(--prio-tunda-teks)'];
bangunKat();

/* ---------- input uang: titik ribuan, tombol X, batas 15 digit ---------- */
const UCB = {};
// PC / laptop tanpa layar sentuh: nominal catat cepat tidak bisa diketik dari keyboard, hanya lewat kalkulator
const ukuranUang = (d) => (d >= 14 ? 'ukuran-mikro' : d >= 12 ? 'ukuran-kecil' : d >= 10 ? 'ukuran-sedang' : '');
function uangHTML(key, val, o) {
  o = o || {}; const d = val ? String(Math.round(val)).length : 0;
  return '<div class="input-uang-bungkus" data-bg="' + key + '"><span class="prefix-rp">Rp</span><input type="text" ' + (key === 'nominal' ? 'readonly inputmode="none"' : 'inputmode="numeric"') + ' autocomplete="off" class="input-uang ' + ukuranUang(d) + '" data-uang="' + key + '"' + (o.name ? ' name="' + o.name + '"' : '') + (o.id ? ' id="' + o.id + '"' : '') + ' placeholder="0" value="' + (val ? titik(val) : '') + '" aria-label="' + esc(o.label || 'Nominal rupiah') + '"><button type="button" class="tombol-hapus-semua" data-a="hapusUang" data-k="' + key + '" aria-label="Hapus semua angka">' + IC.x + '</button></div>' +
    '<div class="info-batas-uang' + (d >= 13 ? '' : ' sembunyi') + '" data-batas="' + key + '"><span>Maks Rp 999.999.999.999.999 (15 digit)</span><span data-hitung="' + key + '">' + d + '/15 digit</span></div><div class="pesan-galat sembunyi" data-galat="' + key + '" role="alert">' + IC.info + '<span>Angka terlalu besar (maksimal 15 digit)</span></div>';
}
function setUang(el, digits, galat, diam) {
  digits = String(digits).replace(/\D/g, '').replace(/^0+(?=\d)/, '');
  let besar = galat || false; if (digits.length > 15) { digits = digits.slice(0, 15); besar = true; }
  el.value = digits ? titik(+digits) : '';
  ['ukuran-mikro', 'ukuran-kecil', 'ukuran-sedang'].forEach((c) => el.classList.remove(c)); const u = ukuranUang(digits.length); if (u) el.classList.add(u);
  const k = el.dataset.uang, root = el.closest('.input-uang-bungkus'); const par = root ? root.parentElement : document;
  const h = par.querySelector('[data-hitung="' + k + '"]'); if (h) h.textContent = digits.length + '/15 digit';
  const bt = par.querySelector('[data-batas="' + k + '"]'); if (bt) bt.classList.toggle('sembunyi', digits.length < 13);
  const g = par.querySelector('[data-galat="' + k + '"]'); if (g) { g.classList.toggle('sembunyi', !besar); clearTimeout(g.t); if (besar) g.t = setTimeout(() => g.classList.add('sembunyi'), 3000); }
  if (root) root.classList.toggle('is-galat', besar);
  if (UCB[k] && !diam) UCB[k](+digits || 0, digits);
  return digits;
}
document.addEventListener('input', (e) => { const el = e.target; if (el.matches && el.matches('[data-uang]')) setUang(el, el.value); }, true);

/* ---------- kolom tanggal ---------- */
function teksTgl(v, ph) {
  if (!v) return ph || 'Pilih tanggal'; const d = new Date(v + 'T00:00'); if (isNaN(d)) return ph || 'Pilih tanggal';
  const isi = d.getDate() + ' ' + BLN[d.getMonth()] + (d.getFullYear() === new Date().getFullYear() ? '' : ' ' + d.getFullYear()), kini = hariIni();
  return v === kini ? 'Hari ini, ' + isi : v === tambahHari(kini, -1) ? 'Kemarin, ' + isi : HARI[d.getDay()] + ', ' + isi;
}
const IKT = SV('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>');
function tglHTML(v, o) {
  o = o || {}; const ph = o.ph || 'Pilih tanggal';
  return '<span class="tgl-kotak' + (v ? '' : ' kosong-tgl') + '"><span class="tgl-teks" data-ph="' + esc(ph) + '">' + esc(teksTgl(v, ph)) + '</span>' + IKT + '<input type="date" value="' + esc(v || '') + '"' + (o.i ? ' data-i="' + o.i + '"' : '') + (o.name ? ' name="' + o.name + '"' : '') + ' aria-label="' + esc(o.label || 'Tanggal') + '"></span>';
}
['input', 'change'].forEach((ev) => document.addEventListener(ev, (e) => { const k = e.target.closest && e.target.closest('.tgl-kotak'); if (!k) return; const t = k.querySelector('.tgl-teks'); t.textContent = teksTgl(e.target.value, t.dataset.ph); k.classList.toggle('kosong-tgl', !e.target.value); }));
const saklar = (aksi, nyala, teks, ket, data) => '<button type="button" class="sakelar-baris" role="switch" aria-checked="' + !!nyala + '" data-a="' + aksi + '"' + (data || '') + '><span class="isi"><span class="nama">' + teks + '</span>' + (ket ? '<span class="catatan-kecil">' + ket + '</span>' : '') + '</span><span class="sakelar-toggle" aria-checked="' + !!nyala + '"></span></button>';

/* ---------- entitas ---------- */
const JENIS_ENT = [['pribadi', 'Pribadi / keluarga (bukan usaha)'], ['usaha', 'Usaha'], ['proyek', 'Proyek (target dana total, tidak masuk jatah harian)']];
const optEnt = () => ENTS().map((e) => [e.id, e.nama]);
const sakelarEnt = () => { const ids = ['semua'].concat(ENTS().map((e) => e.id)); const banyak = ids.length > 4; return '<div class="sakelar-entitas' + (banyak ? ' gulir' : '') + '" role="group" aria-label="Entitas"' + (banyak ? '' : ' style="grid-template-columns:repeat(' + ids.length + ',1fr)"') + '>' + ids.map((k) => '<button type="button" data-a="setEnt" data-k="' + k + '" aria-pressed="' + (DB.ent === k) + '">' + esc(namaEnt(k)) + '</button>').join('') + '</div>'; };
const lencanaEnt = (e) => '<span class="lencana ' + (jenisEnt(e) === 'usaha' ? 'lencana-entitas-usaha' : 'lencana-entitas-pribadi') + '">' + esc(namaEnt(e)) + '</span>';
A.setEnt = (el) => { DB.ent = el.dataset.k; simpan(); ulang(); };
A.hapusUang = (el) => { const i = document.querySelector('[data-uang="' + el.dataset.k + '"]'); if (i) { setUang(i, ''); i.focus(); } };

/* ---------- tab bar kaca ---------- */
gambarTab = function (aktif) {
  $('#tab').innerHTML = '<div class="bilah-tab-bungkus"><nav class="bilah-tab" aria-label="Navigasi utama">' + TAB.filter(Boolean).map((t) => '<a href="#' + t[0] + '" class="tab-item"' + (t[0] === aktif ? ' aria-current="page"' : '') + '><svg viewBox="0 0 24 24" aria-hidden="true">' + t[2] + '</svg>' + t[1] + '</a>').join('') + '</nav><a href="#" class="tombol-tambah-melayang" data-a="tambah" aria-label="Catat transaksi">' + IC.plus + '</a></div>';
};
toast = function (m, jenis) { const t = $('#toast'); t.textContent = m; t.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => (t.hidden = true), 2600); };

/* ---------- format angka panjang ---------- */
const kelasAngka = (n) => { const d = String(Math.round(Math.abs(n))).length; return d >= 14 ? 'angka-panjang-3' : d >= 12 ? 'angka-panjang-2' : d >= 10 ? 'angka-panjang-1' : ''; };
const rpJt = (n) => n >= 1e6 && n < 1e9 ? 'Rp ' + (n / 1e6).toFixed(1).replace('.', ',') + ' Jt' : rpK(n);
const rpK = (n) => { const a = Math.abs(n); if (DB.sembunyi) return 'Rp •••'; if (a >= 1e12) return (n < 0 ? '−' : '') + 'Rp ' + (a / 1e12).toFixed(2).replace('.', ',') + ' T'; if (a >= 1e9) return (n < 0 ? '−' : '') + 'Rp ' + (a / 1e9).toFixed(2).replace('.', ',') + ' M'; return rpAsli(n); };

A.keArahPiutang = () => { LIAB.arah = 'piutang'; location.hash = '#liabilitas'; };
A.pihakLain = () => bukaCatat({ tipe: 'subsidi' });

/* ---------- penyimpanan nota (foto) ---------- */
const notaTulis = (id, v) => { if (SIMPAN.idb) { try { SIMPAN.idb.transaction('kv', 'readwrite').objectStore('kv').put(v, 'nota-' + id); } catch (e) {} } };
const notaHapus = (id) => { if (SIMPAN.idb) { try { SIMPAN.idb.transaction('kv', 'readwrite').objectStore('kv').delete('nota-' + id); } catch (e) {} } };
const notaBaca = (id) => new Promise((res) => { if (!SIMPAN.idb) return res(''); try { const q = SIMPAN.idb.transaction('kv').objectStore('kv').get('nota-' + id); q.onsuccess = () => res(q.result || ''); q.onerror = () => res(''); } catch (e) { res(''); } });
const notaSemua = () => new Promise((res) => { const o = {}; if (!SIMPAN.idb) return res(o); try { const st = SIMPAN.idb.transaction('kv').objectStore('kv'); const q = st.openCursor(); q.onsuccess = () => { const c = q.result; if (!c) return res(o); if (String(c.key).startsWith('nota-')) o[c.key] = c.value; c.continue(); }; q.onerror = () => res(o); } catch (e) { res(o); } });
function kecilkanFoto(file) { return new Promise((res) => { const r = new FileReader(); r.onload = () => { const im = new Image(); im.onload = () => { const s = Math.min(1, 1280 / Math.max(im.width, im.height)); const c = document.createElement('canvas'); c.width = Math.round(im.width * s); c.height = Math.round(im.height * s); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); res(c.toDataURL('image/jpeg', 0.72)); }; im.onerror = () => res(''); im.src = r.result; }; r.onerror = () => res(''); r.readAsDataURL(file); }); }

/* ---------- CATAT CEPAT ---------- */
const OPK = /[+\u2212\u00d7\u00f7]/;
const kelBoleh = () => (CT.tipe === 'pendapatan' ? ['masuk', 'netral'] : CT.tipe === 'liab' ? ['utang'] : CT.tipe === 'subsidi' ? ['keluar', 'netral'] : ['keluar', 'utang', 'netral']);
function katLiab(aksi) { const f = (fn) => KAT_LIST.find(fn); if (aksi === 'utang_masuk') return f((c) => c.sub.startsWith('Penerimaan')); if (aksi === 'utang_bayar') return f((c) => c.sub.startsWith('Pelunasan') && !/bunga|denda|provisi/i.test(c.t)); if (aksi === 'piutang_terima') return f((c) => /terima pelunasan piutang/i.test(c.t)); return f((c) => c.sub === 'Piutang' && !/terima|dihapus/i.test(c.t)); }
bukaCatat = function (awal) {
  const ent = entAktifDef();
  const akunDef = (DB.akun.find((a) => a.ent === ent && a.jenis !== 'kredit' && a.jenis !== 'tunai') || DB.akun.find((a) => a.ent === ent) || DB.akun[1] || DB.akun[0]).id;
  Object.keys(CT).forEach((k) => delete CT[k]);
  Object.assign(CT, { id: null, tipe: 'beban', aksi: '', e: '', kat: '', akun: akunDef, ke: '', tgl: hariIni(), jam: jamKini(), prio: 0, pajak: '', ket: '', pihak: '', janji: '', biaya: '', ent, kembali: '', sumber: '', pjkSub: 'belum', nota: '', nolabel: '', taAda: false, biayaPrio: 5, yakin: false, hapusYakin: false, busy: false, dupe: false }, awal || {});
  if (CT.tipe === 'liab' && !CT.aksi) { CT.aksi = 'utang_masuk'; const c = katLiab(CT.aksi); if (c && !CT.kat) CT.kat = c.k; }
  if (!CT.kembali) CT.kembali = CT.akun;
  if (CT.tipe === 'mutasi' && !CT.ke) CT.ke = (DB.akun.find((a) => a.id !== CT.akun) || {}).id || '';
  gambarCatat();
};
const chipPrio = (grup, val) => '<div class="deret-prioritas">' + [5, 4, 3, 2, 1].map((p) => '<button type="button" class="chip-prio ' + ['', 'prio-tunda', 'prio-keinginan', 'prio-berguna', 'prio-penting', 'prio-wajib'][p] + '" data-a="' + grup + '" data-p="' + p + '" aria-pressed="' + (val === p) + '">' + PRIO[p][0] + '</button>').join('') + '</div>';
function bagNota() {
  return CT.nota ? '<div class="bidang"><img class="sheet-nota" alt="Foto nota" src="' + CT.nota + '"><div class="aksi-baris"><button type="button" class="tombol tombol-garis" data-a="gantiNota">' + IC.kamera + ' Ganti foto</button><button type="button" class="tombol tombol-bahaya" data-a="hapusNota">Hapus foto</button></div></div>'
    : '<div class="aksi-baris"><button type="button" class="tombol tombol-garis" data-a="ambilKamera">' + IC.kamera + ' Foto nota</button><button type="button" class="tombol tombol-garis" data-a="ambilGaleri">' + IC.foto + ' Dari galeri</button></div>' + (CT.notaAda ? '<div class="catatan-kecil">Memuat foto nota…</div>' : '<div class="catatan-kecil">Opsional. Foto disimpan hanya di perangkat ini.</div>');
}
// akun dikelompokkan per entitas; entitas yang sedang dipilih tampil paling atas
function opsAkun(sel, filter) {
  const L = DB.akun.filter(filter || (() => true)); const E = ENTS().map((e) => e.id).sort((a, b) => (b === CT.ent) - (a === CT.ent));
  const o = (a) => '<option value="' + a.id + '"' + (a.id === sel ? ' selected' : '') + '>' + esc(a.nama) + ' \u00b7 ' + rp(saldoAkun(a.id)) + '</option>';
  if (E.length < 2) return L.map(o).join('');
  return E.map((e) => { const x = L.filter((a) => (a.ent || 'pribadi') === e); return x.length ? '<optgroup label="' + esc(namaEnt(e)) + '">' + x.map(o).join('') + '</optgroup>' : ''; }).join('');
}
const bidang = (label, isi, ops) => '<div class="bidang"><span class="label-bidang">' + label + (ops ? ' <span class="label-opsional">' + ops + '</span>' : '') + '</span>' + isi + '</div>';
const teksEks = (e) => (OPK.test(e) ? e.replace(/\d+/g, (m) => titik(+m)).replace(/([+\u2212\u00d7\u00f7])/g, ' $1 ') : '');
const teksSimpan = (n) => (n ? 'Simpan ' + rpAsli(n) : 'Simpan');
const TUTS = [['AC', 'tombol-kalk-hapus-semua', 'Hapus semua'], ['DEL', '', 'Hapus satu angka'], ['\u00f7', 'tombol-kalk-op', 'Bagi'], ['\u00d7', 'tombol-kalk-op', 'Kali'], ['7'], ['8'], ['9'], ['\u2212', 'tombol-kalk-op', 'Kurang'], ['4'], ['5'], ['6'], ['+', 'tombol-kalk-op', 'Tambah'], ['1'], ['2'], ['3'], ['=', 'tombol-kalk-ok tinggi-2', 'Hitung'], ['0'], ['00'], ['000']];
function gambarCatat() {
  const c = KAT[CT.kat], n = Math.min(hitung(CT.e), MAXU), tipe = CT.tipe, liab = tipe === 'liab', sub = tipe === 'subsidi', beri = CT.aksi === 'utang_masuk' || CT.aksi === 'piutang_keluar';
  const T = [['beban', 'Keluar'], ['pendapatan', 'Masuk'], ['mutasi', 'Pindah'], ['liab', 'Lainnya']];
  const banyakEnt = ENTS().length > 1;
  const g = c ? (KEL_GRUP[c.g] || ['kel-penyesuaian', 'wadah-bulat']) : ['kel-penyesuaian', 'wadah-bulat'];
  const kemarin = tambahHari(hariIni(), -1);

  // ---- kiri: nominal + tuts
  const entSw = banyakEnt && tipe !== 'mutasi' ? '<div class="sakelar-entitas' + (ENTS().length > 3 ? ' gulir' : '') + '"' + (ENTS().length > 3 ? '' : ' style="grid-template-columns:repeat(' + ENTS().length + ',1fr)"') + ' role="group" aria-label="Entitas">' + ENTS().map((e) => '<button type="button" data-a="entCT" data-k="' + e.id + '" aria-pressed="' + (CT.ent === e.id) + '">' + esc(e.nama) + '</button>').join('') + '</div>' : '';
  const kiri = entSw + '<div class="ct-nominal">' + uangHTML('nominal', n, { id: 'nominal' }) + '<div class="kalkulator-ekspresi" id="kalk-ekspresi">' + esc(teksEks(CT.e)) + '</div></div>' +
    '<div class="kisi-kalkulator">' + TUTS.map(([k, cl, al]) => '<button type="button" class="tombol-kalk ' + (cl || '') + '" data-a="kalkCT" data-k="' + k + '" aria-label="' + (al || k) + '">' + (k === 'DEL' ? IK_DEL : k) + '</button>').join('') + '</div>';

  // ---- kanan: rincian
  const sering = !c && !liab ? seringDipakai(5) : [];
  const jenis = bidang(sub ? 'Untuk apa' : 'Jenis transaksi', '<button type="button" class="picker-baris" data-a="pilihKat"><span class="picker-kiri">' + (c ? wadahIkon(c.ik, g[0], g[1], true) : wadahIkon('Lain-lain', 'kel-penyesuaian', 'wadah-bulat', true)) + '<span class="picker-teks"><span class="picker-nilai">' + (c ? esc(c.t) : 'Pilih jenis') + '</span><span class="teks-redup">' + (c ? esc(c.g + ' \u00b7 ' + c.sub) : 'Cari atau pilih dari daftar') + '</span></span></span>' + IC.kanan + '</button>' +
    (sering.length ? '<div class="deret-chip rapat-chip">' + sering.map((x) => '<button type="button" class="chip" data-a="pilihKatItem" data-k="' + esc(x.k) + '">' + esc(x.t) + '</button>').join('') + '</div>' : ''));
  const tgl = '<div class="bidang"><span class="label-bidang label-dua"><span>Tanggal</span>' + (CT.tgl === kemarin ? '<button type="button" class="tautan-kecil" data-a="setTgl" data-v="' + hariIni() + '">Hari ini</button>' : '<button type="button" class="tautan-kecil" data-a="setTgl" data-v="' + kemarin + '">Kemarin</button>') + '</span>' + tglHTML(CT.tgl, { i: 'tglCT' }) + '</div>';
  const akunLabel = tipe === 'pendapatan' || CT.aksi === 'utang_masuk' || CT.aksi === 'piutang_terima' ? 'Masuk ke akun' : 'Dari akun';
  const akun = bidang(akunLabel, '<select class="input-pilih" data-c="akunCT" aria-label="' + akunLabel + '">' + opsAkun(CT.akun) + '</select>');
  const ket = bidang('Keterangan', '<input type="text" class="input-teks" data-i="ketCT" value="' + esc(CT.ket) + '" placeholder="Catatan singkat, nomor nota">', 'boleh kosong');
  let kanan = '', detail = '';
  if (tipe === 'mutasi') {
    const lintas = entAkun(CT.akun) !== entAkun(CT.ke);
    kanan = '<div class="kisi-2">' + bidang('Dari akun', '<select class="input-pilih" data-c="akunCT" aria-label="Dari akun">' + opsAkun(CT.akun) + '</select>') + bidang('Ke akun', '<select class="input-pilih" data-c="keCT" aria-label="Ke akun">' + opsAkun(CT.ke) + '</select>') + '</div>' +
      (lintas ? '<div class="kartu-info">' + IC.info + '<span>' + esc(infoMutasi(CT.akun, CT.ke)) + '. Bukan pendapatan atau beban.</span></div>' : '') +
      '<div class="kisi-2">' + bidang('Biaya admin', uangHTML('biaya', hitung(CT.biaya || ''), { label: 'Biaya admin' }), 'boleh kosong') + tgl + '</div>' + ket;
    detail = bidang('Prioritas biaya admin', chipPrio('biayaPrioCT', CT.biayaPrio)) + '<div class="catatan-kecil">Biaya admin otomatis tercatat sebagai beban terpisah dan ikut terhapus bila catatan ini dihapus.</div>';
  } else if (liab) {
    kanan = bidang(CT.aksi === 'utang_masuk' ? 'Pinjam dari siapa' : CT.aksi === 'utang_bayar' ? 'Bayar ke siapa' : CT.aksi === 'piutang_keluar' ? 'Dipinjamkan ke siapa' : 'Diterima dari siapa', '<input type="text" class="input-teks" data-i="pihakCT" autocomplete="off" value="' + esc(CT.pihak) + '" placeholder="Nama orang atau lembaga"><div id="saranPihak" class="deret-chip rapat-chip"></div>') +
      '<div id="sisaPihak"></div><div class="kisi-2">' + akun + tgl + '</div>' +
      (beri ? bidang('Jatuh tempo', tglHTML(CT.janji, { i: 'janjiCT', ph: 'Tanpa jatuh tempo', label: 'Jatuh tempo' }) + '<div class="deret-chip rapat-chip">' + [['Tanpa', ''], ['Gajian', tglGajian()], ['+7 hari', tambahHari(CT.tgl, 7)], ['+30 hari', tambahHari(CT.tgl, 30)]].map(([l, v]) => '<button type="button" class="chip" data-a="janjiCT" data-v="' + v + '" aria-pressed="' + (CT.janji === v) + '">' + l + '</button>').join('') + '</div>') : '') +
      (CT.aksi === 'utang_masuk' ? titipanBlok() : '') + ket;
    detail = jenis + (beri ? bidang(CT.aksi === 'utang_masuk' ? 'Nanti dibayar dari akun' : 'Nanti kembali ke akun', '<select class="input-pilih" data-c="kembaliCT" aria-label="Akun pengembalian">' + opsAkun(CT.kembali || CT.akun) + '</select>') : '');
  } else {
    kanan = jenis;
    if (sub) kanan += '<div class="kisi-2">' + bidang('Dibayar oleh', '<input type="text" class="input-teks" data-c="sumberCT" list="dlPihak" value="' + esc(CT.sumber) + '" placeholder="mis. Orang tua, kantor"><datalist id="dlPihak">' + [...new Set(DB.tx.map((t) => t.sumber || t.pihak).filter(Boolean))].map((p) => '<option value="' + esc(p) + '">').join('') + '</datalist>') + tgl + '</div><div class="catatan-kecil">Saldo akunmu tidak berubah, karena yang membayar orang lain.</div>';
    else kanan += '<div class="kisi-2">' + akun + tgl + '</div>';
    kanan += ket;
    if (tipe === 'beban') kanan += saklar('asetCT', CT.pajak === 'H', 'Barang tahan lama', 'Dicatat sebagai aset, bukan beban. Mis. kulkas, laptop, emas.') + (CT.pajak === 'H' ? asetBlok() : '');
    if (sub) detail += bidang('Status pajak', '<div class="segmen" role="group">' + [['belum', 'Belum tahu'], ['bukan', 'Bukan objek'], ['objek', 'Objek PPh']].map(([k, l]) => '<button type="button" data-a="pjkSubCT" data-k="' + k + '" aria-pressed="' + (CT.pjkSub === k) + '">' + l + '</button>').join('') + '</div>');
    if (tipe !== 'pendapatan') detail += bidang('Prioritas', chipPrio('prioCT', CT.prio));
    detail += bidang('Jenis pajak', '<div class="deret-chip rapat-chip">' + ['P', 'B', 'Z', 'H', 'I', 'N'].map((p) => '<button type="button" class="chip" data-a="pajakCT" data-p="' + p + '" aria-pressed="' + (CT.pajak === p) + '">' + PAJAK[p] + '</button>').join('') + '</div>');
    if (tipe === 'beban' && (DB.meter || []).length) detail += meterBlok();
  }
  detail = labelBlok() + '<div id="bagNota" class="bidang"><span class="label-bidang">Foto nota</span>' + bagNota() + '</div>' + detail;
  const isiDet = [parseLabel(CT.label).join(', '), CT.nota || CT.notaAda ? 'ada foto' : '', !liab && tipe !== 'mutasi' && tipe !== 'pendapatan' && CT.prio && PRIO[CT.prio] ? PRIO[CT.prio][0] : '', !liab && tipe !== 'mutasi' ? PAJAK[CT.pajak] || '' : ''].filter(Boolean).join(' \u00b7 ');
  kanan += '<details id="lanjutCT" class="lipat"' + (CT.lanjut ? ' open' : '') + '><summary><span class="isi"><span class="nama">Detail lain</span><span class="catatan-kecil">' + esc(isiDet || 'Label, foto nota' + (tipe === 'mutasi' || liab ? '' : ', prioritas, pajak')) + '</span></span><svg class="svg-i" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></summary><div class="lipat-isi">' + detail + '</div></details>';
  if (CT.id) {
    const ber = DB.berulang.find((b) => b.src === CT.id);
    kanan += '<div class="aksi-baris">' + (ber ? '<button type="button" class="tombol tombol-sekunder" data-a="hentiBerulang">Hentikan berulang (tgl ' + ber.hari + ')</button>' : '<button type="button" class="tombol tombol-sekunder" data-a="jadikanBerulang" id="btnBerulang">Jadikan berulang</button>') + '<button type="button" class="tombol tombol-bahaya" data-a="hapusTx">' + (CT.hapusYakin ? 'Ketuk lagi untuk hapus' : 'Hapus') + '</button></div>';
  }
  const h = '<div class="pegangan"></div><div class="lb-atas"><button data-a="tutup">Batal</button><b>' + (CT.id ? 'Ubah transaksi' : 'Catat transaksi') + '</b><span style="width:48px"></span></div><div class="badan ct">' +
    '<div class="pilihan-tipe-gulir" role="tablist">' + T.map(([k, l]) => '<button type="button" role="tab" data-a="tipeCT" data-k="' + k + '" aria-selected="' + (tipe === k || (k === 'liab' && sub)) + '">' + l + '</button>').join('') + '</div>' +
    (terkunci(CT.tgl) ? '<div class="kartu-peringatan">' + IC.info + '<span>' + BULAN[+CT.tgl.slice(5, 7) - 1] + ' sudah ditutup, jadi tidak bisa disimpan. Buka bulannya di Jurnal, atau ganti tanggal.</span></div>' : '') +
    (CT.dupe ? '<div class="kartu-peringatan" role="alert">' + IC.info + '<span><b>Mirip transaksi yang baru dicatat.</b> Kalau memang benar, ketuk Simpan sekali lagi.</span></div>' : '') +
    (liab || sub ? lainSeg() : '') + '<div class="ct-dua"><div class="ct-kol">' + kiri + '</div><div class="ct-kol">' + kanan + '</div></div></div>' +
    '<div class="kaki-lembar">' + (CT.id ? '' : '<button type="button" class="tombol tombol-sekunder" id="btnSimpanLagi" data-a="simpanLagi">Simpan &amp; catat lagi</button>') + '<button type="button" class="tombol tombol-utama" id="btnSimpanTx" data-a="simpanTx">' + teksSimpan(n) + '</button></div>';
  const lama = $('#lembarIsi .badan.ct'), gulir = lama ? lama.scrollTop : 0;
  bukaLembar(h, true); $('#lembar').classList.add('lebar'); const b = $('#lembarIsi .badan'); if (b && gulir) b.scrollTop = gulir;
  UCB.nominal = (nn, dg) => { CT.e = dg; CT.dupe = false; segarNom(); };
  UCB.biaya = (nn, dg) => { CT.biaya = dg; };
}
const IK_DEL = SV('<path d="M9 5h11a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H9l-6-7z"/><path d="M12 9.5l5 5M17 9.5l-5 5"/>');
A.setTgl = (el) => { CT.tgl = el.dataset.v; gambarCatat(); };
function segarNom(galat) {
  const el = $('#nominal'); if (!el) return; const n = Math.min(hitung(CT.e), MAXU);
  setUang(el, n ? String(n) : '', galat, true);
  const ek = $('#kalk-ekspresi'); if (ek) ek.textContent = teksEks(CT.e);
  const bs = $('#btnSimpanTx'); if (bs) bs.textContent = teksSimpan(n);
}
A.kalkCT = (el) => {
  const x = el.dataset.k; let e = CT.e || ''; let galat = false;
  if (x === 'AC') e = '';
  else if (x === 'DEL') e = e.slice(0, -1);
  else if (x === '=') { if (OPK.test(e)) { const r = hitung(e); if (r > MAXU) { galat = true; e = String(MAXU); } else e = String(r); } }
  else if (OPK.test(x)) { if (!e) return; e = OPK.test(e.slice(-1)) ? e.slice(0, -1) + x : e + x; }
  else { const nx = (e + x).replace(/(^|[+\u2212\u00d7\u00f7])0+(?=\d)/g, '$1'); const last = nx.split(OPK).pop(); if (last.length > 15) { galat = true; } else e = nx; }
  CT.e = e.slice(0, 80); CT.dupe = false; segarNom(galat);
};

/* ---------- aksi catat ---------- */
pilihKatCT = function (k) {
  const c = KAT[k]; CT.kat = k; const a = aksiDariKat(c);
  if (CT.tipe === 'subsidi') { /* tetap subsidi */ }
  else if (c.a === 'masuk' || (c.a === 'netral' && CT.tipe === 'pendapatan')) CT.tipe = 'pendapatan';
  else if (c.a === 'utang') { if (a === 'beban') CT.tipe = 'beban'; else { CT.tipe = 'liab'; CT.aksi = a; } }
  else if (CT.tipe !== 'pendapatan') CT.tipe = 'beban';
  const u = DB.pakai[k] || {};
  CT.pajak = c.pj === 'U' ? '' : c.pj; CT.prio = u.prio || c.pr || 3;
  if (u.akun && akunById(u.akun) && CT.tipe !== 'liab') CT.akun = u.akun;
  if (CT.tipe === 'liab' && !CT.janji && (CT.aksi === 'utang_masuk' || CT.aksi === 'piutang_keluar') && /gajian/i.test(c.t)) CT.janji = tglGajian();
  CT.dupe = false; gambarCatat();
};
function otomatisAkunBayar() {
  if (CT.tipe !== 'liab' || !CT.pihak.trim() || (CT.aksi !== 'utang_bayar' && CT.aksi !== 'piutang_terima')) return;
  const P = bukuPihak(); const p = P[(CT.aksi === 'utang_bayar' ? 'utang' : 'piutang') + '|' + CT.pihak.trim()]; if (!p) return;
  const l = p.pinjam.find((x) => x.sisa > 0 && x.tx.kembali); if (l && akunById(l.tx.kembali)) { CT.akun = l.tx.kembali; const s = $('[data-c="akunCT"]'); if (s) s.value = CT.akun; }
}
Object.assign(A, {
  tipeCT: (el) => {
    const k = el.dataset.k; CT.tipe = k; CT.dupe = false;
    if (k === 'liab') { CT.aksi = CT.aksi || 'utang_masuk'; const c = KAT[CT.kat]; if (!c || c.a !== 'utang') { const d = katLiab(CT.aksi); CT.kat = d ? d.k : ''; } else CT.aksi = aksiDariKat(c); }
    else { CT.aksi = ''; if (CT.kat) { const c = KAT[CT.kat]; const ok = k === 'pendapatan' ? (c.a === 'masuk' || c.a === 'netral') : k === 'mutasi' ? false : (c.a === 'keluar' || c.a === 'netral' || (c.a === 'utang' && k === 'beban' && aksiDariKat(c) === 'beban')); if (!ok) CT.kat = ''; } }
    if (k === 'mutasi' && (!CT.ke || CT.ke === CT.akun)) CT.ke = (DB.akun.find((a) => a.id !== CT.akun) || {}).id || '';
    if (k !== 'mutasi' && k !== 'subsidi' && !CT.id && entAkun(CT.akun) !== CT.ent) { const a = DB.akun.find((x) => x.ent === CT.ent && x.jenis !== 'kredit'); if (a) CT.akun = a.id; }
    gambarCatat();
  },
  aksiCT: (el) => { CT.aksi = el.dataset.k; const d = katLiab(CT.aksi); CT.kat = d ? d.k : ''; CT.janji = ''; CT.dupe = false; otomatisAkunBayar(); gambarCatat(); },
  entCT: (el) => { CT.ent = el.dataset.k; const a = akunById(CT.akun); if (!a || a.ent !== CT.ent) { const x = DB.akun.find((z) => z.ent === CT.ent && z.jenis !== 'kredit'); if (x) { CT.akun = x.id; if (!CT.kembali || entAkun(CT.kembali) !== CT.ent) CT.kembali = x.id; } } gambarCatat(); },
  pjkSubCT: (el) => { CT.pjkSub = el.dataset.k; gambarCatat(); },
  biayaPrioCT: (el) => { CT.biayaPrio = +el.dataset.p; gambarCatat(); },
  ambilKamera: () => $('#fileKamera').click(), ambilGaleri: () => $('#fileNota').click(), gantiNota: () => $('#fileNota').click(),
  hapusNota: () => { CT.nota = ''; CT.notaAda = false; CT.notaHapus = true; const b = $('#bagNota'); if (b) b.innerHTML = '<span class="label-bidang">Foto nota <span class="label-opsional">(opsional)</span></span>' + bagNota(); },
  hentiBerulang: () => { DB.berulang = DB.berulang.filter((b) => b.src !== CT.id); simpan(); toast('Berulang dihentikan'); gambarCatat(); },
  jadikanBerulang: (el) => {
    if (CT.busy) return; const t = DB.tx.find((x) => x.id === CT.id); if (!t) return;
    if (DB.berulang.some((b) => b.src === t.id)) { toast('Sudah berulang'); return; }
    CT.busy = true; if (el) { el.disabled = true; el.textContent = 'Menyimpan…'; }
    const { id, tgl, jam, dibuat, berulang, nota, ...tpl } = t; DB.berulang.push({ id: uid(), src: t.id, hari: +t.tgl.slice(8, 10), mulai: tambahHari(t.tgl, 1), terakhir: t.tgl.slice(0, 7), tx: tpl });
    simpan(); CT.busy = false; toast('Akan tercatat otomatis tiap tanggal ' + +t.tgl.slice(8, 10)); gambarCatat();
  },
  hapusTx: () => { if (!CT.hapusYakin) { CT.hapusYakin = true; gambarCatat(); return toast('Ketuk Hapus sekali lagi untuk menghapus'); } const id = CT.id; DB.tx.filter((t) => t.id === id || t.tautan === id).forEach((t) => notaHapus(t.id)); DB.tx = DB.tx.filter((t) => t.id !== id && t.tautan !== id); DB.berulang = DB.berulang.filter((b) => b.src !== id); simpan(); tutupLembar(); toast('Dihapus'); ulang(); },
  lihatTx: (el) => {
    const t = DB.tx.find((x) => x.id === el.dataset.id); if (!t) return; const link = DB.tx.find((x) => x.tautan === t.id);
    if (t.tautan) { const u = DB.tx.find((x) => x.id === t.tautan); if (u) { A.lihatTx({ dataset: { id: u.id } }); return; } }
    bukaCatat({ id: t.id, tipe: t.tipe, aksi: t.aksi || '', e: String(t.n), kat: t.kat || '', akun: t.akun || '', ke: t.ke || '', tgl: t.tgl, jam: t.jam, prio: t.prio || 0, pajak: t.pajak || '', ket: t.ket || '', label: (t.label || []).join(', '), pihak: t.pihak || '', janji: t.janji || '', ent: t.ent || entAkun(t.akun), kembali: t.kembali || t.akun || '', sumber: t.sumber || '', pjkSub: t.pjkSub || 'belum', biaya: link ? String(link.n) : '', biayaPrio: link ? link.prio || 5 : 5, notaAda: !!t.nota, meter: t.meter || '', angkaMeter: angkaMeterTx(t.id), titipan: !!t.titipan, umur: umurAsetTx(t.id) });
    if (t.nota) notaBaca(t.id).then((v) => { if (CT.id === t.id && v) { CT.nota = v; CT.notaAda = true; const b = $('#bagNota'); if (b) b.innerHTML = '<span class="label-bidang">Foto nota <span class="label-opsional">(opsional)</span></span>' + bagNota(); } });
  },
  simpanTx: () => simpanTxBaru(),
  simpanLagi: () => simpanTxBaru(true),
});
document.addEventListener('change', (e) => {
  const el = e.target, k = el.dataset && el.dataset.c; if (!k) return; const v = el.value;
  if (k === 'akunCT') { CT.akun = v; if (CT.tipe === 'liab' && (CT.aksi === 'utang_masuk' || CT.aksi === 'piutang_keluar')) CT.kembali = v; CT.dupe = false; if (CT.tipe === 'mutasi' || CT.tipe === 'liab') gambarCatat(); }
  else if (k === 'keCT') { CT.ke = v; gambarCatat(); } else if (k === 'kembaliCT') CT.kembali = v; else if (k === 'sumberCT') CT.sumber = v;
});
document.addEventListener('input', (e) => { const el = e.target; if (el.dataset && el.dataset.c === 'sumberCT') CT.sumber = el.value; if (el.dataset && el.dataset.i === 'pihakCT') { clearTimeout(otomatisAkunBayar.t); otomatisAkunBayar.t = setTimeout(otomatisAkunBayar, 300); } });
const kePhoto = async (e) => { const f = e.target.files[0]; e.target.value = ''; if (!f) return; const v = await kecilkanFoto(f); if (!v) return toast('Foto tidak bisa dibaca'); CT.nota = v; CT.notaAda = true; CT.notaHapus = false; const b = $('#bagNota'); if (b) b.innerHTML = '<span class="label-bidang">Foto nota <span class="label-opsional">(opsional)</span></span>' + bagNota(); };
$('#fileNota').addEventListener('change', kePhoto); $('#fileKamera').addEventListener('change', kePhoto);

function simpanTxBaru(lagi) {
  if (CT.busy) return; const n = Math.min(hitung(CT.e), MAXU);
  if (!n) return toast('Isi nominal dulu');
  if (CT.tipe === 'mutasi') { if (!CT.ke || CT.ke === CT.akun) return toast('Pilih akun tujuan yang berbeda'); }
  else if (!CT.kat) return toast('Pilih jenis transaksi');
  if (CT.tipe === 'liab' && !CT.aksi) return toast('Pilih jenis liabilitas');
  if (CT.tipe === 'liab' && !CT.pihak.trim()) return toast('Isi nama pihak');
  if (CT.tipe === 'subsidi' && !CT.sumber.trim()) return toast('Isi siapa yang membayar');
  const t = { id: CT.id || uid(), tipe: CT.tipe, n, tgl: CT.tgl, jam: CT.jam, ket: CT.ket.trim(), label: parseLabel(CT.label), dibuat: Date.now() };
  if (CT.tipe !== 'subsidi') t.akun = CT.akun;
  if (CT.tipe === 'mutasi') t.ke = CT.ke; else { t.kat = CT.kat; t.pajak = CT.tipe === 'liab' ? 'U' : CT.pajak; t.ent = CT.ent; }
  if (CT.tipe === 'beban' || CT.tipe === 'subsidi') t.prio = CT.prio || 3;
  if (CT.tipe === 'beban' && CT.meter) t.meter = CT.meter;
  if (CT.tipe === 'liab' && CT.aksi === 'utang_masuk' && CT.titipan) t.titipan = true;
  if (CT.tipe === 'liab') { t.aksi = CT.aksi; t.pihak = CT.pihak.trim(); if (CT.janji) t.janji = CT.janji; t.kembali = CT.kembali || CT.akun; t.ent = entAkun(CT.akun); }
  if (CT.tipe === 'subsidi') { t.sumber = CT.sumber.trim(); t.pjkSub = CT.pjkSub; t.pihak = t.sumber; }
  if (!CT.id) {
    const ganda = DB.tx.find((x) => x.n === n && x.akun === t.akun && x.kat === t.kat && x.tgl === t.tgl && Math.abs(x.dibuat - t.dibuat) < 10 * 60e3);
    if (ganda && !CT.yakin) { CT.yakin = true; CT.dupe = true; gambarCatat(); return; }
  }
  CT.busy = true;
  const i = DB.tx.findIndex((x) => x.id === t.id); if (i >= 0) { const lama = DB.tx[i]; ['akun', 'kembali', 'sumber', 'pjkSub', 'janji', 'prio', 'ke', 'meter', 'titipan'].forEach((k) => { if (!(k in t)) delete lama[k]; }); DB.tx[i] = Object.assign(lama, t); } else DB.tx.push(t);
  const biaya = Math.min(hitung(CT.biaya || ''), MAXU); const lama = DB.tx.find((x) => x.tautan === t.id);
  if (CT.tipe === 'mutasi' && biaya > 0) {
    const kb = KAT_LIST.find((c) => c.t === 'Biaya transfer antarbank') || KAT_LIST.find((c) => c.sub === 'Biaya bank');
    const b = { tipe: 'beban', n: biaya, akun: CT.akun, tgl: CT.tgl, jam: CT.jam, kat: kb.k, pajak: 'I', prio: CT.biayaPrio || 5, ent: entAkun(CT.akun), ket: 'Biaya admin mutasi', tautan: t.id };
    if (lama) Object.assign(lama, b); else DB.tx.push(Object.assign({ id: uid(), dibuat: Date.now() }, b));
  } else if (lama) DB.tx = DB.tx.filter((x) => x !== lama);
  if (CT.nota) { notaTulis(t.id, CT.nota); const x = DB.tx.find((z) => z.id === t.id); x.nota = true; } else if (CT.notaHapus) { notaHapus(t.id); const x = DB.tx.find((z) => z.id === t.id); delete x.nota; }
  simpanBacaMeter(t); sinkronAset(t);
  if (t.kat && t.tipe !== 'subsidi') { const u = DB.pakai[t.kat] || { n: 0 }; u.n++; if (t.akun) u.akun = t.akun; if (t.prio) u.prio = t.prio; DB.pakai[t.kat] = u; }
  simpan(); CT.busy = false;
  if (lagi) { const kp = { tipe: CT.tipe, tgl: t.tgl, ent: CT.ent, akun: CT.akun }; if (CT.tipe === 'liab') kp.aksi = CT.aksi; bukaCatat(kp); const b = $('#lembarIsi .badan'); if (b) b.scrollTop = 0; toast('Tersimpan. Lanjut catat berikutnya'); } else { tutupLembar(); toast('Tersimpan'); }
  ulang();
  if (t.tipe === 'beban') cekAnggaran(t);
}

/* ---------- JURNAL & baris transaksi ---------- */
const namaAsli = namaTx;
namaTx = function (t) {
  if (t.tipe === 'subsidi') { const c = KAT[t.kat]; return (c ? c.t : 'Transaksi') + ' · dibayar ' + (t.sumber || 'pihak lain'); }
  if (t.tipe === 'liab') return AKSI[t.aksi] + (t.pihak ? ' \u00b7 ' + t.pihak : ''); // nama pihak selalu terlihat
  return namaAsli(t);
};
const LBL_TIPE = { beban: 'Beban', pendapatan: 'Pendapatan', mutasi: 'Mutasi', subsidi: 'Pihak lain' };
function jenisMutasi(x, y) { const a = entAkun(x), b = entAkun(y); if (a === b) return 'mutasi'; const ja = jenisEnt(a), jb = jenisEnt(b); if (ja === 'usaha' && jb === 'pribadi') return 'prive'; if (ja === 'pribadi' && jb === 'usaha') return 'setoran'; return 'antar'; }
function labelMutasi(t) { return { mutasi: 'Mutasi', prive: 'Prive', setoran: 'Setoran modal', antar: 'Mutasi antar entitas' }[jenisMutasi(t.akun, t.ke)]; }
function infoMutasi(x, y) { const j = jenisMutasi(x, y), a = namaEnt(entAkun(x)), b = namaEnt(entAkun(y)); return j === 'prive' ? 'Tercatat sebagai Prive (diambil dari ' + a + ')' : j === 'setoran' ? 'Tercatat sebagai Setoran modal ke ' + b : 'Mutasi antar entitas: ' + a + ' ke ' + b; }
nilaiTx = function (t) {
  if (t.tipe === 'mutasi') return '<span class="angka-v">' + rp(t.n) + '</span>';
  if (t.tipe === 'subsidi') return '<span class="angka-v" style="color:var(--warna-subsidi-teks)">' + rp(t.n) + '</span>';
  const plus = t.tipe === 'pendapatan' || t.aksi === 'utang_masuk' || t.aksi === 'piutang_terima';
  return '<span class="angka-v ' + (plus ? 'plus' : 'minus') + '">' + rpT(plus ? t.n : -t.n) + '</span>';
};
barisTx = function (t, kanan) {
  const c = KAT[t.kat]; const ik = t.tipe === 'mutasi' ? wadahIkon('Transfer', 'kel-keuangan-bank', 'wadah-lingkaran', true) : ikon(t.kat, true);
  const tag = t.tipe === 'mutasi' ? labelMutasi(t) : t.tipe === 'liab' ? (t.aksi.startsWith('utang') ? 'Liabilitas' : 'Piutang') : LBL_TIPE[t.tipe];
  const akunNm = t.susutAset ? 'Otomatis' : t.tipe === 'subsidi' ? 'Tanpa akun' : (akunById(t.akun) || {}).nama || '';
  const e = entTx(t);
  const meta = [akunNm, t.jam].filter(Boolean).map(esc).join(' • ') + (t.ket ? ' • ' + esc(t.ket) : '');
  return '<button type="button" class="baris-tx' + (t.tipe === 'subsidi' ? ' subsidi' : '') + (t.tautan ? ' terhubung' : '') + '" data-a="lihatTx" data-id="' + t.id + '">' + ik +
    '<span class="isi"><span class="judul">' + esc(namaTx(t)) + '</span><span class="meta"><span>' + meta + '</span></span><span class="meta"><span class="tag-l">' + tag + '</span>' + (e && DB.ent === 'semua' ? lencanaEnt(e) : '') + (t.label || []).map((l) => '<span class="tag-l tag-label">' + esc(l) + '</span>').join('') + (t.prio && (t.tipe === 'beban' || t.tipe === 'subsidi') ? '<span class="lencana ' + ['', 'prio-tunda', 'prio-keinginan', 'prio-berguna', 'prio-penting', 'prio-wajib'][t.prio] + '">' + PRIO[t.prio][0] + '</span>' : '') +
    (t.tipe === 'subsidi' ? '<span class="lencana lencana-subsidi">' + ({ belum: 'Pajak belum ditentukan', bukan: 'Bukan objek PPh', objek: 'Objek PPh' }[t.pjkSub || 'belum']) + '</span>' : '') + (t.tautan ? '<span class="lencana lencana-terhubung">Tertaut</span>' : '') + (t.nota ? '<span class="lencana lencana-nota">Nota</span>' : '') + (DB.berulang.some((b) => b.src === t.id) ? '<span class="lencana lencana-berulang">Berulang</span>' : '') + '</span></span>' + (kanan || nilaiTx(t)) + '</button>';
};
const rincianHari = (arr) => {
  const sm = (f) => arr.filter(f).reduce((a, t) => a + t.n, 0);
  const R = [['Beban', sm(isBeban), 'minus'], ['Pendapatan', sm((t) => t.tipe === 'pendapatan'), 'plus'], ['Beri piutang', sm((t) => t.aksi === 'piutang_keluar'), 'minus'], ['Terima piutang', sm((t) => t.aksi === 'piutang_terima'), 'plus'], ['Terima utang', sm((t) => t.aksi === 'utang_masuk'), 'plus'], ['Bayar utang', sm((t) => t.aksi === 'utang_bayar'), 'minus']].filter((r) => r[1]);
  return R.length ? '<div class="rinci-hari">' + R.map((r) => '<span class="rh"><i>' + r[0] + '</i><b class="' + r[2] + '">' + rp(r[1]) + '</b></span>').join('') + '</div>' : '';
};
function isiJurnal() {
  const q = (JUR.q || '').trim().toLowerCase(), p = JUR.y + '-' + pad2(JUR.m + 1);
  let tx = q ? TXE() : txBulan(JUR.y, JUR.m);
  if (JUR.f !== 'semua') tx = tx.filter((t) => t.tipe === JUR.f);
  if (q) { const dg = q.replace(/[^\d]/g, ''); tx = tx.filter((t) => (namaTx(t) + ' ' + (t.ket || '') + ' ' + ((KAT[t.kat] || {}).t || '') + ' ' + ((KAT[t.kat] || {}).sub || '') + ' ' + ((akunById(t.akun) || {}).nama || '') + ' ' + (t.label || []).join(' ')).toLowerCase().includes(q) || (dg.length > 1 && /^[\d.,\s]+$/.test(q) && String(t.n).includes(dg))); }
  tx.sort((a, b) => (b.tgl + b.jam + b.dibuat).localeCompare(a.tgl + a.jam + a.dibuat));
  const total = tx.length; if (q) tx = tx.slice(0, 150);
  const per = {}; tx.forEach((t) => (per[t.tgl] = per[t.tgl] || []).push(t));
  const tp = q ? [] : txBulan(JUR.y, JUR.m).filter((t) => t.tipe !== 'mutasi' && t.tipe !== 'subsidi' && !t.pajak);
  return (q ? cariExtra() + '<div class="catatan-kecil" style="padding:0 4px">' + (total ? total + ' transaksi cocok di semua bulan' : '') + '</div>' : '') +
    (!q && terkunci(p + '-01') ? '<div class="kartu-peringatan tengah"><span class="isi"><b>' + BULAN[JUR.m] + ' sudah ditutup.</b> Transaksinya tidak bisa diubah.</span><button class="pil kecil" data-a="togTutup" data-p="' + p + '">Buka</button></div>' : '') +
    (tp.length ? '<div class="catatan-kecil" style="padding:0 4px">' + tp.length + ' transaksi belum punya jenis pajak.</div>' : '') +
    (tx.length ? Object.entries(per).map(([tg, arr]) => '<div><div class="hdr-hari"><b>' + (tg === hariIni() ? 'Hari ini, ' : tg === tambahHari(hariIni(), -1) ? 'Kemarin, ' : HARI[new Date(tg + 'T00:00').getDay()] + ', ') + tglPendek(tg) + (tg.slice(0, 4) !== String(new Date().getFullYear()) ? ' ' + tg.slice(0, 4) : '') + '</b></div>' + rincianHari(arr) + '<div class="kartu kartu-tanpa-pad">' + arr.map((t) => barisTx(t)).join('') + '</div></div>').join('')
      : '<div class="kosong"><div class="kosong-wadah">' + IC.plus + '</div><b>' + (q ? 'Tidak ada transaksi yang cocok' : JUR.f !== 'semua' ? 'Tidak ada catatan jenis ini di ' + BULAN[JUR.m] : 'Belum ada transaksi di ' + BULAN[JUR.m]) + '</b>' + (q ? '' : '<button class="tombol tombol-utama" data-a="tambah">Catat transaksi</button>') + '</div>');
}
LAYAR.jurnal = () => {
  const F = [['semua', 'Semua'], ['beban', 'Keluar'], ['pendapatan', 'Masuk'], ['mutasi', 'Pindah'], ['liab', 'Utang & piutang'], ['subsidi', 'Dibayar pihak lain']];
  return '<header class="hdr"><h1>Jurnal</h1>' + pilihBulan('bulanJur', JUR) + '</header>' + sakelarEnt() +
    '<input class="input-teks kapsul" type="search" placeholder="Cari semua: kulkas, MM, 25000" value="' + esc(JUR.q) + '" data-i="cariJur" autocomplete="off" aria-label="Cari transaksi">' +
    '<div class="deret-chip satu-baris">' + F.map(([k, n]) => '<button type="button" class="chip" data-a="filterJur" data-k="' + k + '" aria-pressed="' + (JUR.f === k) + '">' + n + '</button>').join('') + '</div>' +
    '<div id="jurIsi" class="tumpuk">' + isiJurnal() + '</div>';
};
const pilihBulan = (aksi, o) => '<div class="pilih-bulan"><button class="ikon-btn" data-a="' + aksi + '" data-d="-1" aria-label="Bulan sebelumnya">' + IC.kiri + '</button><b>' + BLN[o.m] + ' ' + o.y + '</b><button class="ikon-btn" data-a="' + aksi + '" data-d="1" aria-label="Bulan berikutnya">' + IC.kanan + '</button></div>';

/* ---------- tambahan di laporan & pajak ---------- */
const skorAsli = skorSPT;
skorSPT = function (y) { const r = skorAsli(y); const sub = TXE().filter((t) => t.tipe === 'subsidi' && t.tgl.startsWith(y + '-')); if (sub.length) { r.cek.push(['Status pajak subsidi pihak lain ditentukan', sub.every((t) => t.pjkSub && t.pjkSub !== 'belum')]); r.skor = Math.round(r.cek.filter((c) => c[1]).length / r.cek.length * 100); } return r; };
const pajakAsli = LAYAR.pajak;
LAYAR.pajak = () => {
  let h = pajakAsli(); if (PJK.tab !== 'spt') return h; const y = PJK.y;
  const sub = TXE().filter((t) => t.tipe === 'subsidi' && t.tgl.startsWith(y + '-')); if (!sub.length) return h;
  const per = {}; sub.forEach((t) => { const k = t.sumber || 'Pihak lain'; const o = per[k] || (per[k] = { n: 0, st: t.pjkSub || 'belum' }); o.n += t.n; });
  const ST = { belum: ['Belum ditentukan', 'pajak-belum'], bukan: ['Bukan objek', 'pajak-bukan'], objek: ['Objek PPh', 'pajak-objek'] };
  const kartu = '<div class="kartu"><h2 class="judul-bagian">Dibayar pihak lain ' + y + '</h2><div class="catatan-kecil" style="margin:4px 0 8px">Dicatat terpisah dari penghasilan. Ketuk status untuk mengubah per sumber.</div>' + Object.entries(per).map(([k, o]) => '<div class="r"><span>' + esc(k) + '<br><button class="lencana ' + ST[o.st][1] + '" data-a="ubahPjkSub" data-s="' + esc(k) + '">' + ST[o.st][0] + '</button></span><b>' + rp(o.n) + '</b></div>').join('') + '</div>';
  return h.replace('<button class="tombol" data-a="eksporPajak">', kartu + '<button class="tombol" data-a="eksporPajak">');
};
A.ubahPjkSub = (el) => { const s = el.dataset.s; const urut = ['belum', 'bukan', 'objek']; const sub = DB.tx.filter((t) => t.tipe === 'subsidi' && (t.sumber || 'Pihak lain') === s); const skr = (sub[0] || {}).pjkSub || 'belum'; const baru = urut[(urut.indexOf(skr) + 1) % 3]; sub.forEach((t) => (t.pjkSub = baru)); simpan(); ulang(); };

/* ---------- form lembar baru (input uang) ---------- */
formLembar = function (judul, fields, onSimpan, ekstra) {
  const polos = (f) => !f.num || f.type === 'password' || ['tahun', 'pin'].includes(f.n);
  bukaLembar('<div class="pegangan"></div><div class="lb-atas"><button data-a="tutup">Batal</button><b>' + esc(judul) + '</b><span style="width:48px"></span></div><div class="badan">' +
    fields.map((f) => f.pilih ? '<div class="bidang"><label class="label-bidang">' + f.l + '</label><select class="input-pilih" name="' + f.n + '">' + f.pilih.map(([v, t]) => '<option value="' + esc(v) + '"' + (String(f.v) === String(v) ? ' selected' : '') + '>' + esc(t) + '</option>').join('') + '</select></div>'
      : f.type === 'date' ? '<div class="bidang"><span class="label-bidang">' + f.l + '</span>' + tglHTML(f.v || '', { name: f.n, label: f.l, ph: f.ph }) + '</div>'
      : polos(f) ? '<div class="bidang"><label class="label-bidang">' + f.l + '</label><input class="input-teks" name="' + f.n + '" value="' + esc(f.v ?? '') + '"' + (f.num ? ' inputmode="numeric"' : '') + (f.type ? ' type="' + f.type + '"' : '') + ' placeholder="' + esc(f.ph || '') + '"></div>'
        : '<div class="bidang"><label class="label-bidang">' + f.l + '</label>' + uangHTML('f_' + f.n, Math.abs(angka(f.v)), { name: f.n, label: f.l }) + '</div>').join('') +
    '<div class="pesan-galat sembunyi" id="galatForm" role="alert"></div><button class="tombol tombol-utama tombol-penuh besar-t" data-a="simpanForm">Simpan</button>' + (ekstra || '') + '</div>');
  formLembar.cb = onSimpan;
};
const OPT_TANDA = [['+', 'Saldo (uang tersedia)'], ['-', 'Utang / saldo kurang']];
A.tambahAkun = () => formLembar('Tambah akun', [{ l: 'Nama', n: 'nama', ph: 'mis. BRI, OVO, Kartu kredit BCA' }, { l: 'Jenis', n: 'jenis', v: 'bank', pilih: Object.entries(JENIS_AKUN) }, { l: 'Entitas', n: 'ent', v: entAktifDef(), pilih: optEnt() }, { l: 'Saldo awal (' + tglPendek(DB.mulai) + ')', n: 'saldo', num: 1 }, { l: 'Jenis saldo', n: 'tanda', v: '+', pilih: OPT_TANDA }], (f) => { if (!f.nama.trim()) return 'Isi nama'; DB.akun.push({ id: uid(), nama: f.nama.trim(), jenis: f.jenis, ent: f.ent, saldoAwal: (f.tanda === '-' ? -1 : 1) * angka(f.saldo) }); });
A.ubahAkun = (el) => { const a = akunById(el.dataset.id); formLembar('Ubah akun', [{ l: 'Nama', n: 'nama', v: a.nama }, { l: 'Jenis', n: 'jenis', v: a.jenis, pilih: Object.entries(JENIS_AKUN) }, { l: 'Entitas', n: 'ent', v: a.ent || 'pribadi', pilih: optEnt() }, { l: 'Saldo awal (' + tglPendek(DB.mulai) + ')', n: 'saldo', v: Math.abs(a.saldoAwal || 0), num: 1 }, { l: 'Jenis saldo', n: 'tanda', v: (a.saldoAwal || 0) < 0 ? '-' : '+', pilih: OPT_TANDA }], (f) => { a.nama = f.nama.trim() || a.nama; a.jenis = f.jenis; a.ent = f.ent; a.saldoAwal = (f.tanda === '-' ? -1 : 1) * angka(f.saldo); }, DB.tx.some((t) => t.akun === a.id || t.ke === a.id) ? '' : '<button class="tombol tombol-bahaya tombol-penuh" data-a="hapusAkun" data-id="' + a.id + '">Hapus akun</button>'); };
formAset = function (a) {
  formLembar(a.id ? 'Ubah aset' : 'Tambah aset', [{ l: 'Nama', n: 'nama', v: a.nama, ph: 'mis. Emas Antam 10 gram' }, { l: 'Jenis', n: 'jenis', v: a.jenis || 'Emas', pilih: JENIS_ASET.map((j) => [j, j]) }, { l: 'Entitas', n: 'ent', v: a.ent || entAktifDef(), pilih: optEnt() }, { l: 'Harga perolehan', n: 'perolehan', v: a.perolehan, num: 1 }, { l: 'Tahun perolehan', n: 'tahun', v: a.tahun, num: 1 }, { l: 'Nilai sekarang', n: 'nilai', v: a.nilai, num: 1 }],
    (f) => { if (!f.nama.trim()) return 'Isi nama'; const o = a.id ? a : { id: uid() }; Object.assign(o, { nama: f.nama.trim(), jenis: f.jenis, ent: f.ent, perolehan: angka(f.perolehan), tahun: f.tahun.trim(), nilai: angka(f.nilai) || angka(f.perolehan) }); if (!a.id) DB.aset.push(o); },
    a.id ? '<button class="tombol tombol-bahaya tombol-penuh" data-a="hapusAset" data-id="' + a.id + '">Hapus</button>' : '');
};
A.aturBatas = () => formLembar('Batas belanja keinginan', [{ l: 'Per bulan', n: 'v', v: DB.batasKeinginan || '', num: 1 }], (f) => { DB.batasKeinginan = Math.min(angka(f.v), MAXU); });
A.aturAnggaran = () => { const L = DB.ent === 'semua' ? ENTS() : DB.ent === '*pribadi' ? ENTS().filter((e) => e.jenis === 'pribadi') : [entObj(DB.ent)].filter(Boolean); formLembar('Anggaran beban bulanan', L.map((e) => ({ l: (e.proyek ? 'Target total \u00b7 ' : 'Per bulan \u00b7 ') + esc(e.nama), n: 'e_' + e.id, v: anggE(e.id) || '', num: 1 })), (f) => { DB.anggE = DB.anggE || {}; L.forEach((e) => { DB.anggE[e.id] = Math.min(angka(f['e_' + e.id]), MAXU); }); }); };
A.simpanForm = async () => { if (A.simpanForm.busy) return; A.simpanForm.busy = true; try { const f = {}; $('#lembarIsi').querySelectorAll('[name]').forEach((i) => (f[i.name] = i.value)); const g = await formLembar.cb(f); if (typeof g === 'string') { const w = $('#galatForm'); if (w) { w.textContent = g; w.classList.remove('sembunyi'); } else toast(g); return; } simpan(); tutupLembar(); ulang(); } finally { A.simpanForm.busy = false; } };

/* ---------- "sanggup beli?" dengan input uang ---------- */
const analisAsli = LAYAR.analis;
LAYAR.analis = () => analisAsli().replace('<input class="isian" inputmode="numeric" placeholder="Harga, mis. 15000000" id="tanyaN">', '<div>' + uangHTML('tanyaN', 0, { id: 'tanyaN', label: 'Harga' }) + '</div>');

/* ---------- DANA DARURAT ---------- */
const JENIS_DD = { tunai: ['Tunai', 'Uang saku'], tabungan: ['Tabungan', 'Tabungan'], deposito: ['Deposito', 'Deposito'], saham: ['Saham & reksa dana', 'Reksa dana'], emas: ['Emas', 'Emas'], lain: ['Lainnya', 'Barang berharga'] };
const nilaiWadah = (w) => (w.akun && akunById(w.akun) ? Math.max(0, saldoAkun(w.akun)) : +w.jumlah || 0);
function hitungDana() {
  const dd = DB.dd; const e = DB.ent; DB.ent = '*pribadi'; let m; try { m = metrik(); } finally { DB.ent = e; }
  const kebutuhan = dd.kebutuhan > 0 ? dd.kebutuhan : Math.round(m.wajib); const target = kebutuhan * dd.bulan;
  const wadah = dd.wadah.map((w) => Object.assign({}, w, { nilai: nilaiWadah(w) })); const total = wadah.reduce((s, w) => s + w.nilai, 0);
  const likuid = wadah.filter((w) => ['tunai', 'tabungan'].includes(w.jenis)).reduce((s, w) => s + w.nilai, 0);
  return { kebutuhan, target, wadah, total, likuid, bulanCukup: kebutuhan ? total / kebutuhan : 0, otomatis: !(dd.kebutuhan > 0) };
}
LAYAR.dana = () => {
  const back = kembali('#menu', 'Menu');
  if (DB.ent !== 'semua' && jenisEnt(DB.ent) === 'usaha') return back + '<header class="hdr"><h1>Dana darurat</h1></header>' + sakelarEnt() + '<div class="kosong"><div class="kosong-wadah">' + IC.info + '</div><b>Khusus Pribadi</b><div class="catatan-kecil">Dana darurat tidak ditampilkan untuk ' + esc(namaEnt(DB.ent)) + '. Ganti ke entitas pribadi atau Semua.</div><button class="tombol tombol-utama" data-a="setEnt" data-k="' + entPribadiDef() + '">Lihat ' + esc(namaEnt(entPribadiDef())) + '</button></div>';
  const d = hitungDana(); const pct = d.target ? Math.min(100, d.total / d.target * 100) : 0; const kurang = Math.max(0, d.target - d.total);
  const warna = ['var(--kel-pendapatan-teks)', 'var(--kel-transportasi-teks)', 'var(--kel-investasi-aset-teks)', 'var(--kel-hiburan-teks)', 'var(--kel-makan-luar-teks)', 'var(--kel-keuangan-bank-teks)'];
  let acc = 0; const seg = d.total ? d.wadah.filter((w) => w.nilai > 0).map((w, i) => { const a = acc / d.total * 360; acc += w.nilai; return warna[i % 6] + ' ' + a.toFixed(1) + 'deg ' + (acc / d.total * 360).toFixed(1) + 'deg'; }).join(',') : 'var(--warna-permukaan-2) 0 360deg';
  return back + '<header class="hdr"><div><div class="tgl">Pribadi • target ' + DB.dd.bulan + ' bulan</div><h1>Dana darurat</h1></div></header>' +
    '<section class="kartu-hero"><span class="hero-label">Terkumpul</span><div class="hero-angka ' + kelasAngka(d.total) + '">' + rp(d.total) + '</div><div class="progres-trek"><div class="progres-isi" style="width:' + pct + '%;background:var(--warna-hero-teks)"></div></div><div class="hero-kaki"><div class="hero-sub"><span class="hero-sub-label">Target</span><span class="hero-sub-nilai">' + rp(d.target) + '</span></div><div class="hero-sub"><span class="hero-sub-label">' + (kurang ? 'Kurang' : 'Status') + '</span><span class="hero-sub-nilai">' + (kurang ? rp(kurang) : 'Tercapai') + '</span></div></div></section>' +
    '<section class="kartu"><div class="baris-j"><b>Kebutuhan bulanan</b><button class="chip" data-a="aturDana">Atur</button></div><div class="angka-sedang angka">' + rp(d.kebutuhan) + '</div><div class="catatan-kecil">' + (d.otomatis ? 'Dihitung otomatis dari beban Wajib dan Penting ±30 hari. ' : 'Diisi manual. ') + 'Dana setara <b>' + desimal(d.bulanCukup) + ' bulan</b> kebutuhan.</div></section>' +
    (d.total && d.likuid < d.kebutuhan * Math.min(3, DB.dd.bulan) ? '<div class="kartu-peringatan" style="background:var(--warna-peringatan-latar);border-color:var(--warna-peringatan-garis);color:var(--warna-peringatan)">' + IC.info + '<span>Bagian yang cepat cair (tunai + tabungan) baru ' + rp(d.likuid) + '. Idealnya minimal 3 bulan kebutuhan (' + rp(d.kebutuhan * 3) + ') ada di tunai atau tabungan; saham dan reksa dana bisa turun saat darurat.</span></div>' : '') +
    '<div class="baris-j"><h2 class="judul-bagian">Alokasi</h2><button class="chip" data-a="tambahWadah">+ Tambah wadah</button></div>' +
    (d.wadah.length ? '<section class="kartu" style="display:flex;gap:16px;align-items:center;flex-wrap:wrap"><div class="donat" style="background:conic-gradient(' + seg + ')"><span class="tengah">' + Math.round(pct) + '%</span></div><div class="legenda-list">' + d.wadah.map((w, i) => '<div class="legenda-item"><span style="display:flex;gap:6px;align-items:center"><i class="titik-warna" style="background:' + warna[i % 6] + '"></i>' + esc(w.nama) + '</span><span class="angka">' + (d.total ? Math.round(w.nilai / d.total * 100) : 0) + '%</span></div>').join('') + '</div></section>' +
      '<section class="kartu kartu-tanpa-pad">' + d.wadah.map((w) => '<button class="baris-akun" style="width:100%;text-align:left" data-a="ubahWadah" data-id="' + w.id + '">' + kelIkon((JENIS_DD[w.jenis] || JENIS_DD.lain)[1], 'kel-keuangan-bank', true) + '<span class="isi"><b>' + esc(w.nama) + '</b><span class="teks-redup">' + (JENIS_DD[w.jenis] || ['Lainnya'])[0] + (w.akun ? ' • ikut saldo ' + esc((akunById(w.akun) || {}).nama || '') : '') + '</span></span><span class="angka-v">' + rp(w.nilai) + '</span></button>').join('') + '</section>' +
      '<button class="tombol tombol-sekunder tombol-penuh" data-a="pindahDana">Pindahkan antar wadah</button>'
      : '<div class="kosong"><div class="kosong-wadah">' + IC.plus + '</div><b>Belum ada wadah</b><div class="catatan-kecil">Bagi dana darurat ke tunai, tabungan, deposito, saham atau reksa dana, emas, dan lainnya.</div><button class="tombol tombol-utama" data-a="tambahWadah">Tambah wadah pertama</button></div>');
};
const optJenisDD = Object.entries(JENIS_DD).map(([k, v]) => [k, v[0]]);
const optAkunDD = [['', 'Isi manual']].concat(DB.akun.map((a) => [a.id, 'Ikut saldo ' + a.nama]));
Object.assign(A, {
  aturDana: () => formLembar('Target dana darurat', [{ l: 'Jumlah bulan target', n: 'bulan', v: DB.dd.bulan, pilih: [3, 6, 9, 12, 18, 24].map((x) => [x, x + ' bulan']) }, { l: 'Kebutuhan bulanan (kosongkan untuk otomatis)', n: 'keb', v: DB.dd.kebutuhan || '', num: 1 }], (f) => { DB.dd.bulan = +f.bulan; DB.dd.kebutuhan = Math.min(angka(f.keb), MAXU); }),
  tambahWadah: () => formLembar('Tambah wadah', [{ l: 'Nama wadah', n: 'nama', ph: 'mis. Deposito BCA, Emas Antam' }, { l: 'Jenis', n: 'jenis', v: 'tabungan', pilih: optJenisDD }, { l: 'Jumlah', n: 'jumlah', num: 1 }, { l: 'Sumber saldo', n: 'akun', v: '', pilih: [['', 'Isi manual']].concat(DB.akun.map((a) => [a.id, 'Ikut saldo ' + a.nama])) }], (f) => { if (!f.nama.trim()) return 'Isi nama wadah'; DB.dd.wadah.push({ id: uid(), nama: f.nama.trim(), jenis: f.jenis, jumlah: angka(f.jumlah), akun: f.akun || '' }); }),
  ubahWadah: (el) => { const w = DB.dd.wadah.find((x) => x.id === el.dataset.id); formLembar('Ubah wadah', [{ l: 'Nama wadah', n: 'nama', v: w.nama }, { l: 'Jenis', n: 'jenis', v: w.jenis, pilih: optJenisDD }, { l: 'Jumlah', n: 'jumlah', v: w.jumlah, num: 1 }, { l: 'Sumber saldo', n: 'akun', v: w.akun || '', pilih: [['', 'Isi manual']].concat(DB.akun.map((a) => [a.id, 'Ikut saldo ' + a.nama])) }], (f) => { if (!f.nama.trim()) return 'Isi nama wadah'; Object.assign(w, { nama: f.nama.trim(), jenis: f.jenis, jumlah: angka(f.jumlah), akun: f.akun || '' }); }, '<button class="tombol tombol-bahaya tombol-penuh" data-a="hapusWadah" data-id="' + w.id + '">Hapus wadah</button>'); },
  hapusWadah: (el) => { DB.dd.wadah = DB.dd.wadah.filter((x) => x.id !== el.dataset.id); simpan(); tutupLembar(); ulang(); },
  pindahDana: () => { const man = DB.dd.wadah.filter((w) => !w.akun); if (man.length < 2) return toast('Perlu minimal 2 wadah isi manual'); const o = man.map((w) => [w.id, w.nama + ' • ' + rp(w.jumlah)]); formLembar('Pindahkan dana', [{ l: 'Dari wadah', n: 'dari', v: man[0].id, pilih: o }, { l: 'Ke wadah', n: 'ke', v: man[1].id, pilih: o }, { l: 'Jumlah', n: 'n', num: 1 }], (f) => { if (f.dari === f.ke) return 'Pilih wadah yang berbeda'; const a = DB.dd.wadah.find((x) => x.id === f.dari), b = DB.dd.wadah.find((x) => x.id === f.ke); const n = angka(f.n); if (!n) return 'Isi jumlah'; if (n > a.jumlah) return 'Melebihi isi wadah asal'; a.jumlah -= n; b.jumlah = (+b.jumlah || 0) + n; }); },
});

/* ---------- REKAP BULANAN & EXCEL ---------- */
const REK = { y: new Date().getFullYear(), m: new Date().getMonth() };
function dataRekap() {
  const tx = txBulan(REK.y, REK.m); const pend = jumlah(tx, (t) => t.tipe === 'pendapatan'), beb = jumlah(tx, isBeban), sub = jumlah(tx, (t) => t.tipe === 'subsidi');
  const grup = {}; tx.filter(isBeban).forEach((t) => { const k = (KAT[t.kat] || {}).g || 'Lain'; grup[k] = (grup[k] || 0) + t.n; });
  const prio = [5, 4, 3, 2, 1].map((p) => [PRIO[p][0], jumlah(tx, (t) => isBeban(t) && (t.prio || 3) === p)]);
  const akhir = REK.y + '-' + pad2(REK.m + 1) + '-' + pad2(hariDalamBulan(REK.y, REK.m)); const p = posisi(akhir);
  const akun = AKN().map((a) => { let m = 0, k = 0; tx.forEach((t) => efek(t).forEach(([ak, v]) => { if (ak === a.id) { if (v > 0) m += v; else k -= v; } })); return [a.nama, namaEnt(a.ent || 'pribadi'), m, k, saldoAkun(a.id, akhir)]; });
  return { tx, pend, beb, sub, grup: Object.entries(grup).sort((a, b) => b[1] - a[1]), prio, akhir, p, akun };
}
LAYAR.rekap = () => {
  const d = dataRekap(); const tot = d.beb || 1;
  return kembali('#menu', 'Menu') + '<header class="hdr"><div><h1>Rekap bulanan</h1></div><div style="display:flex;gap:6px;align-items:center"><button class="ikon-btn" data-a="bulanRek" data-d="-1" aria-label="Bulan sebelumnya">' + IC.kiri + '</button><b style="min-width:76px;text-align:center">' + BLN[REK.m] + ' ' + REK.y + '</b><button class="ikon-btn" data-a="bulanRek" data-d="1" aria-label="Bulan berikutnya">' + IC.kanan + '</button></div></header>' + sakelarEnt() +
    '<section class="kartu-hero"><span class="hero-label">Surplus ' + BULAN[REK.m] + '</span><div class="hero-angka ' + kelasAngka(d.pend - d.beb) + '">' + rp(d.pend - d.beb) + '</div><div class="hero-kaki"><div class="hero-sub"><span class="hero-sub-label">Pendapatan</span><span class="hero-sub-nilai">' + rp(d.pend) + '</span></div><div class="hero-sub"><span class="hero-sub-label">Beban</span><span class="hero-sub-nilai">' + rp(d.beb) + '</span></div></div></section>' +
    (d.sub ? '<div class="kartu-subsidi" style="background:var(--warna-subsidi-latar);border-color:var(--warna-subsidi-garis);color:var(--warna-subsidi-teks)"><span>Di luar itu, <b>' + rp(d.sub) + '</b> dibayar pihak lain.</span></div>' : '') +
    '<section class="kartu"><h2 class="judul-bagian">Beban per kelompok</h2>' + (d.grup.length ? '<table class="tabel-tetap"><tbody>' + d.grup.map(([k, v]) => '<tr><td>' + esc(k) + '</td><td>' + rp(v) + ' <span class="teks-redup">' + Math.round(v / tot * 100) + '%</span></td></tr>').join('') + '</tbody></table>' : '<div class="catatan-kecil">Belum ada beban.</div>') + '</section>' +
    '<section class="kartu"><h2 class="judul-bagian">Beban per prioritas</h2><table class="tabel-tetap"><tbody>' + d.prio.map(([k, v]) => '<tr><td>' + k + '</td><td>' + rp(v) + '</td></tr>').join('') + '</tbody></table></section>' +
    '<section class="kartu"><h2 class="judul-bagian">Per akun</h2><table class="tabel-tetap"><thead><tr><th>Akun</th><th>Saldo akhir</th></tr></thead><tbody>' + d.akun.map((a) => '<tr><td>' + esc(a[0]) + ' <span class="teks-redup">' + a[1] + '</span></td><td>' + rp(a[4]) + '</td></tr>').join('') + '</tbody></table></section>' +
    '<section class="kartu"><h2 class="judul-bagian">Posisi akhir ' + BULAN[REK.m] + '</h2><div class="r"><span>Kas &amp; bank</span><b>' + rp(d.p.kas) + '</b></div><div class="r"><span>Aset lain</span><b>' + rp(d.p.asetLain) + '</b></div><div class="r"><span>Piutang</span><b>' + rp(d.p.piutang) + '</b></div><div class="r"><span>Utang</span><b>' + rp(-d.p.utang) + '</b></div><div class="r"><span>Kartu kredit &amp; paylater</span><b>' + rp(d.p.kredit) + '</b></div><div class="r"><b>Ekuitas akhir bulan</b><b>' + rp(d.p.ekuitas) + '</b></div><div class="r"><span>Jumlah transaksi</span><b>' + d.tx.length + '</b></div></section>' + rekapTambahan(d) +
    '<div class="aksi-baris"><button class="tombol tombol-utama" data-a="eksporXlsx">Ekspor Excel (.xlsx)</button><button class="tombol tombol-sekunder" data-a="eksporRekapCsv">CSV</button><button class="tombol tombol-sekunder" data-a="cetakRekap">Simpan PDF / cetak</button></div>';
};
A.bulanRek = (el) => { REK.m += +el.dataset.d; if (REK.m < 0) { REK.m = 11; REK.y--; } if (REK.m > 11) { REK.m = 0; REK.y++; } ulang(); };
function rekapTambahan(d) {
  const L = Object.values(bukuPihak(d.akhir)).filter((p) => p.sisa > 0).sort((a, b) => b.sisa - a.sisa); if (!L.length) return '';
  return '<section class="kartu"><h2 class="judul-bagian">Utang &amp; piutang per pihak</h2>' + L.map((p) => '<div class="r"><span>' + esc(p.pihak) + ' <span class="teks-redup">' + (p.arah === 'utang' ? 'utang' : 'piutang') + '</span></span><b>' + rp(p.arah === 'utang' ? -p.sisa : p.sisa) + '</b></div>').join('') + '</section>';
}
A.cetakRekap = () => window.print();
const barisJurnal = (tx) => [['Tanggal', 'Jam', 'Jenis', 'Entitas', 'Kelompok', 'Transaksi', 'Akun', 'Ke akun', 'Pihak / sumber', 'Masuk', 'Keluar', 'Prioritas', 'Jenis pajak', 'Keterangan']].concat(tx.slice().sort((a, b) => (a.tgl + a.jam).localeCompare(b.tgl + b.jam)).map((t) => { const c = KAT[t.kat] || {}; const plus = t.tipe === 'pendapatan' || t.aksi === 'utang_masuk' || t.aksi === 'piutang_terima'; return [t.tgl, t.jam, t.tipe === 'liab' ? AKSI[t.aksi] : t.tipe === 'mutasi' ? labelMutasi(t) : LBL_TIPE[t.tipe], t.tipe === 'mutasi' ? '' : namaEnt(entTx(t)), c.g || '', c.t || '', (akunById(t.akun) || {}).nama || '', (akunById(t.ke) || {}).nama || '', t.pihak || t.sumber || '', plus || t.tipe === 'mutasi' ? t.n : '', plus || t.tipe === 'mutasi' ? '' : t.n, t.prio ? PRIO[t.prio][0] : '', PAJAK[t.pajak] || (t.tipe === 'subsidi' ? { belum: 'Subsidi: belum ditentukan', bukan: 'Subsidi: bukan objek', objek: 'Subsidi: objek PPh' }[t.pjkSub || 'belum'] : ''), t.ket || '']; }));
A.eksporRekapCsv = () => { const d = dataRekap(); unduh('RY-FINANCE-rekap-' + REK.y + '-' + pad2(REK.m + 1) + '.csv', '\ufeff' + barisJurnal(d.tx).map((r) => r.map(csvSel).join(';')).join('\n'), 'text/csv'); };
/* penulis xlsx mini (zip tanpa kompresi) */
const CRC_T = (() => { const t = []; for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
const crc32 = (b) => { let c = -1; for (let i = 0; i < b.length; i++) c = CRC_T[(c ^ b[i]) & 255] ^ (c >>> 8); return (c ^ -1) >>> 0; };
function zipSimpan(files) {
  const enc = new TextEncoder(); const bagian = [], pusat = []; let off = 0;
  files.forEach(([nama, isi]) => {
    const nm = enc.encode(nama), data = enc.encode(isi), crc = crc32(data);
    const lh = new DataView(new ArrayBuffer(30)); lh.setUint32(0, 0x04034b50, true); lh.setUint16(4, 20, true); lh.setUint16(6, 0x0800, true); lh.setUint16(8, 0, true); lh.setUint16(10, 0, true); lh.setUint16(12, 0x21, true); lh.setUint32(14, crc, true); lh.setUint32(18, data.length, true); lh.setUint32(22, data.length, true); lh.setUint16(26, nm.length, true); lh.setUint16(28, 0, true);
    bagian.push(new Uint8Array(lh.buffer), nm, data);
    const ch = new DataView(new ArrayBuffer(46)); ch.setUint32(0, 0x02014b50, true); ch.setUint16(4, 20, true); ch.setUint16(6, 20, true); ch.setUint16(8, 0x0800, true); ch.setUint16(12, 0, true); ch.setUint16(14, 0x21, true); ch.setUint32(16, crc, true); ch.setUint32(20, data.length, true); ch.setUint32(24, data.length, true); ch.setUint16(28, nm.length, true); ch.setUint32(42, off, true);
    pusat.push(new Uint8Array(ch.buffer), nm); off += 30 + nm.length + data.length;
  });
  const ukPusat = pusat.reduce((s, x) => s + x.length, 0); const e = new DataView(new ArrayBuffer(22)); e.setUint32(0, 0x06054b50, true); e.setUint16(8, files.length, true); e.setUint16(10, files.length, true); e.setUint32(12, ukPusat, true); e.setUint32(16, off, true);
  return new Blob(bagian.concat(pusat, [new Uint8Array(e.buffer)]), { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
}
const xmlEsc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '');
const kolom = (i) => { let s = ''; i++; while (i > 0) { const m = (i - 1) % 26; s = String.fromCharCode(65 + m) + s; i = Math.floor((i - 1) / 26); } return s; };
function buatXlsx(sheets) {
  const sx = sheets.map((sh) => '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><cols>' + (sh.lebar || []).map((w, i) => '<col min="' + (i + 1) + '" max="' + (i + 1) + '" width="' + w + '" customWidth="1"/>').join('') + '</cols><sheetData>' + sh.rows.map((r, ri) => '<row r="' + (ri + 1) + '">' + r.map((v, ci) => { if (v === '' || v == null) return ''; const ref = kolom(ci) + (ri + 1); if (typeof v === 'number') return '<c r="' + ref + '" s="2"><v>' + v + '</v></c>'; return '<c r="' + ref + '" t="inlineStr"' + (ri === 0 || (sh.tebal && sh.tebal.includes(ri)) ? ' s="1"' : '') + '><is><t xml:space="preserve">' + xmlEsc(v) + '</t></is></c>'; }).join('') + '</row>').join('') + '</sheetData></worksheet>');
  const files = [
    ['[Content_Types].xml', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>' + sheets.map((_, i) => '<Override PartName="/xl/worksheets/sheet' + (i + 1) + '.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>').join('') + '</Types>'],
    ['_rels/.rels', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>'],
    ['xl/workbook.xml', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>' + sheets.map((sh, i) => '<sheet name="' + xmlEsc(sh.nama.slice(0, 31)) + '" sheetId="' + (i + 1) + '" r:id="rId' + (i + 1) + '"/>').join('') + '</sheets></workbook>'],
    ['xl/_rels/workbook.xml.rels', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' + sheets.map((_, i) => '<Relationship Id="rId' + (i + 1) + '" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet' + (i + 1) + '.xml"/>').join('') + '<Relationship Id="rId' + (sheets.length + 1) + '" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>'],
    ['xl/styles.xml', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><numFmts count="1"><numFmt numFmtId="164" formatCode="#,##0"/></numFmts><fonts count="2"><font><sz val="11"/><name val="Arial"/></font><font><b/><sz val="11"/><name val="Arial"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="3"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1"/><xf numFmtId="164" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/></cellXfs></styleSheet>'],
  ].concat(sx.map((x, i) => ['xl/worksheets/sheet' + (i + 1) + '.xml', x]));
  return zipSimpan(files);
}
A.eksporXlsx = () => {
  const d = dataRekap(); const nm = BULAN[REK.m] + ' ' + REK.y;
  const ring = [['Rekap ' + nm + ' • ' + namaEnt(DB.ent), ''], ['Pendapatan', d.pend], ['Beban', d.beb], ['Surplus', d.pend - d.beb], ['Dibayar pihak lain (terpisah)', d.sub], ['Ekuitas akhir bulan', d.p.ekuitas], ['Jumlah transaksi', d.tx.length], ['', ''], ['Beban per kelompok', 'Nilai']].concat(d.grup.map(([k, v]) => [k, v])).concat([['', ''], ['Beban per prioritas', 'Nilai']]).concat(d.prio);
  const b = buatXlsx([{ nama: 'Ringkasan', rows: ring, lebar: [38, 20], tebal: [8, ring.length - 6] }, { nama: 'Jurnal', rows: barisJurnal(d.tx), lebar: [12, 8, 14, 12, 26, 30, 18, 18, 20, 14, 14, 12, 22, 30] }, { nama: 'Akun', rows: [['Akun', 'Entitas', 'Masuk', 'Keluar', 'Saldo akhir']].concat(d.akun), lebar: [24, 12, 16, 16, 18] }]);
  const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'RY-FINANCE-rekap-' + REK.y + '-' + pad2(REK.m + 1) + '.xlsx'; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500); toast('File Excel dibuat');
};

/* ---------- PENGATURAN ---------- */
/* ---------- kelola entitas ---------- */
const kartuEnt = () => '<div class="kartu"><div class="catatan-kecil" style="margin-bottom:8px">Pembukuan terpisah untuk pribadi, keluarga, atau usaha.</div>' +
  ENTS().map((e) => '<div class="r"><div><b>' + esc(e.nama) + '</b><div class="catatan-kecil">' + (e.jenis === 'usaha' ? 'Usaha' : 'Pribadi / keluarga') + ' • ' + DB.akun.filter((a) => a.ent === e.id).length + ' akun</div></div><button class="pil kecil" data-a="ubahEnt" data-id="' + esc(e.id) + '">Ubah</button></div>').join('') +
  '<button class="tombol tombol-sekunder tombol-penuh" data-a="tambahEnt" style="margin-top:12px">Tambah entitas</button></div>';
const cekNamaEnt = (nm, selfId) => { if (!nm) return 'Isi nama'; if (ENTS().some((e) => e.id !== selfId && e.nama.toLowerCase() === nm.toLowerCase())) return 'Nama entitas sudah dipakai'; return ''; };
A.tambahEnt = () => formLembar('Tambah entitas', [{ l: 'Nama', n: 'nama', ph: 'mis. Keluarga, Toko Ibu, Kos-kosan' }, { l: 'Jenis', n: 'jenis', v: 'usaha', pilih: JENIS_ENT }], (f) => { const nm = f.nama.trim(); const g = cekNamaEnt(nm); if (g) return g; if (ENTS().length >= 12) return 'Maksimal 12 entitas'; DB.entitas.push(f.jenis === 'proyek' ? { id: 'e' + uid(), nama: nm, jenis: 'pribadi', proyek: true } : { id: 'e' + uid(), nama: nm, jenis: f.jenis }); });
A.ubahEnt = (el) => { const e = entObj(el.dataset.id); if (!e) return; formLembar('Ubah entitas', [{ l: 'Nama', n: 'nama', v: e.nama }, { l: 'Jenis', n: 'jenis', v: e.proyek ? 'proyek' : e.jenis, pilih: JENIS_ENT }], (f) => { const nm = f.nama.trim(); const g = cekNamaEnt(nm, e.id); if (g) return g; e.nama = nm; if (f.jenis === 'proyek') { e.jenis = 'pribadi'; e.proyek = true; } else { e.jenis = f.jenis; delete e.proyek; } }, ENTS().length > 1 ? '<button class="tombol tombol-bahaya tombol-penuh" data-a="hapusEnt" data-id="' + esc(e.id) + '">Hapus entitas</button>' : ''); };
A.hapusEnt = (el) => {
  const e = entObj(el.dataset.id); if (!e || ENTS().length < 2) return; const lain = ENTS().filter((x) => x.id !== e.id); tutupLembar();
  formLembar('Hapus ' + e.nama, [{ l: 'Pindahkan semua akun, aset, dan transaksi ke', n: 'ke', v: lain[0].id, pilih: lain.map((x) => [x.id, x.nama]) }], (f) => {
    const ke = f.ke; const pindah = (o) => { if (o && o.ent === e.id) o.ent = ke; };
    DB.akun.forEach(pindah); DB.aset.forEach(pindah); DB.tx.forEach(pindah); (DB.berulang || []).forEach((b) => pindah(b.tx));
    DB.entitas = DB.entitas.filter((x) => x.id !== e.id); if (DB.ent === e.id) DB.ent = 'semua';
  }, '<div class="catatan-kecil" style="margin-top:8px">Entitas ' + esc(e.nama) + ' dihapus. Data tidak hilang, hanya dipindah ke entitas pilihan.</div>');
};

/* ---------- jatah harian: pilih kategori yang dihitung + pindah catatan antar buku ---------- */
const GRUP_HARIAN = ['Belanja bulanan', 'Makan & minum di luar', 'Transportasi', 'Rumah & tagihan', 'Kesehatan', 'Pendidikan & anak', 'Belanja pribadi', 'Hiburan & gaya hidup', 'Sosial, keluarga & ibadah'];
const kartuHarian = () => '<div class="kartu"><div class="catatan-kecil">Yang menyala dihitung ke jatah harian Pribadi. Matikan tagihan dan belanja besar.</div>' +
  KATALOG.filter((g) => GRUP_HARIAN.includes(g.n)).map((g) => '<div class="bidang" style="margin-top:14px"><span class="label-bidang">' + esc(g.n) + '</span><div class="deret-chip rapat-chip">' + g.s.map((x) => '<button type="button" class="chip" data-a="togHarian" data-k="' + esc(g.n + '|' + x.n) + '" aria-pressed="' + harianSub(g.n + '|' + x.n) + '">' + esc(x.n) + '</button>').join('') + '</div></div>').join('') + '</div>';
A.togHarian = (el) => { DB.jatahSub = DB.jatahSub || {}; const k = el.dataset.k; DB.jatahSub[k] = !harianSub(k); simpan(); ulang(); };
const kartuPindah = () => ENTS().length > 1 ? '<div class="kartu"><h2>Pindahkan catatan antar entitas</h2><div class="sub" style="margin:6px 0 10px">Contoh: tagihan listrik dan air yang dulu dicatat di proyek rumah, pindah ke Pribadi. Saldo akun tidak berubah.</div><button class="tombol tombol-sekunder tombol-penuh" data-a="pindahBuku">Pindahkan catatan</button></div>' : '';
A.pindahBuku = () => {
  const subs = []; KATALOG.forEach((g) => { if (g.a !== 'masuk') g.s.forEach((x) => subs.push([g.n + '|' + x.n, g.n + ' \u00b7 ' + x.n])); });
  const dari = DB.ent && DB.ent !== 'semua' && DB.ent !== '*pribadi' ? DB.ent : (ENTS().find((e) => e.proyek) || ENTS()[0]).id;
  formLembar('Pindahkan catatan', [{ l: 'Dari entitas', n: 'dari', v: dari, pilih: optEnt() }, { l: 'Kategori', n: 'sub', v: '', pilih: [['', 'Semua kategori']].concat(subs) }, { l: 'Mulai tanggal', n: 'tgl', v: DB.mulai, type: 'date' }, { l: 'Ke entitas', n: 'ke', v: entPribadiDef(), pilih: optEnt() }], (f) => {
    if (f.dari === f.ke) return 'Pilih dua entitas yang berbeda';
    let n = 0; DB.tx.forEach((t) => { if ((t.tipe !== 'beban' && t.tipe !== 'pendapatan') || entTx(t) !== f.dari || t.tgl < (f.tgl || '0000')) return; if (f.sub) { const c = KAT[t.kat]; if (!c || c.g + '|' + c.sub !== f.sub) return; } t.ent = f.ke; n++; });
    setTimeout(() => toast(n + ' catatan dipindah ke ' + namaEnt(f.ke)), 300);
  });
};
/* ---------- cadangan lengkap (termasuk foto nota) ---------- */
A.cadangan = async () => { DB.cadTgl = Date.now(); simpan(); const nota = await notaSemua(); const d = JSON.parse(JSON.stringify(DB)); d._nota = nota; unduh('RY-FINANCE-cadangan.json', JSON.stringify(d), 'application/json'); toast('Cadangan dibuat. Di Files pilih file lama, lalu Ganti'); ulang(); };
document.addEventListener('change', async (e) => {
  if (!e.target || e.target.id !== 'fileImpor') return; e.stopImmediatePropagation();
  const f = e.target.files[0]; e.target.value = ''; if (!f) return;
  try { const d = JSON.parse(await f.text()); if (!d.v || !Array.isArray(d.tx)) throw 0; const nota = d._nota || {}; delete d._nota; snapBuat('sebelum-pulih'); DB = migrasi(Object.assign(dbBaru(), d)); Object.entries(nota).forEach(([k, v]) => notaTulis(k.replace(/^nota-/, ''), v)); bangunKat(); simpan(); toast('Dipulihkan: ' + DB.tx.length + ' transaksi'); ulang(); } catch (x) { toast('File cadangan tidak valid'); }
}, true);

/* ---------- PIN ---------- */
kunci = async function () {
  if (!DB.pin) return; const k = $('#kunci'); k.hidden = false; let pin = '', salah = false;
  const gam = () => { k.innerHTML = '<div class="logo">RY FINANCE</div><div class="catatan-kecil">Masukkan PIN</div><div class="pin-titik-deret" aria-label="PIN terisi ' + pin.length + ' angka">' + Array.from({ length: Math.max(4, pin.length) }, (_, i) => '<span class="pin-titik' + (salah ? ' galat' : i < pin.length ? ' terisi' : '') + '"></span>').join('') + '</div><div class="pin-papan">' + ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'OK', '0', '\u232b'].map((x) => '<button type="button" class="pin-tombol' + (x === 'OK' ? ' aksi' : '') + '" data-pin="' + x + '">' + x + '</button>').join('') + '</div>'; };
  const coba = async () => { try { if (await hashPin(pin) === DB.pin) { k.hidden = true; k.innerHTML = ''; } else { salah = true; gam(); toast('PIN salah'); setTimeout(() => { pin = ''; salah = false; gam(); }, 600); } } catch (e) { k.hidden = true; } };
  k.onclick = (e) => { const b = e.target.closest('[data-pin]'); if (!b) return; const x = b.dataset.pin; if (x === 'OK') { if (pin.length >= 4) coba(); } else if (x === '\u232b') pin = pin.slice(0, -1); else if (pin.length < 8) pin += x; gam(); };
  gam();
};

/* ---------- ONBOARDING ---------- */
const ONB = { l: 0 };
function onbGambar() {
  const L = [
    ['Selamat datang', 'Catat semua uang masuk dan keluar dengan cepat. Hitungannya mengikuti cara pembukuan: pendapatan, beban, aset, liabilitas, dan ekuitas.', 'Data hanya tersimpan di perangkat ini. Tidak ada server, tidak ada akun.'],
    ['Pisahkan per entitas', 'Setiap akun dan transaksi punya entitas (Pribadi, Usaha, Keluarga, dan lain-lain). Sakelar di bagian atas memilih tampilan. Tambah atau kurangi entitas di Pengaturan.', 'Perpindahan uang antara usaha dan pribadi otomatis tercatat sebagai Prive atau Setoran modal, bukan pendapatan atau beban.'],
    ['Amankan dengan PIN', 'Pasang PIN agar catatan tidak terbuka orang lain. Bisa dilewati dan dipasang nanti di Pengaturan.', 'Mulai dari menu Akun: isi saldo awal tiap akun per tanggal mulai pembukuan.'],
  ][ONB.l];
  bukaLembar('<div class="pegangan"></div><div class="badan" style="padding-top:var(--sp-5)"><div class="pin-titik-deret" aria-hidden="true">' + [0, 1, 2].map((i) => '<span class="pin-titik' + (i <= ONB.l ? ' terisi' : '') + '"></span>').join('') + '</div><h1 class="judul-layar" style="text-align:center">' + L[0] + '</h1><p class="teks-sekunder" style="text-align:center">' + L[1] + '</p><div class="kartu-info" style="background:var(--warna-info-latar);border-color:var(--warna-info-garis);color:var(--warna-info-teks)">' + IC.info + '<span>' + L[2] + '</span></div>' +
    (ONB.l < 2 ? '<button class="tombol tombol-utama tombol-penuh" data-a="onbLanjut" style="min-height:52px">Lanjut</button>' : '<button class="tombol tombol-utama tombol-penuh" data-a="onbPin" style="min-height:52px">Pasang PIN</button><button class="tombol tombol-sekunder tombol-penuh" data-a="onbMulai">Lewati, mulai mencatat</button>') + '</div>', true);
}
A.onbLanjut = () => { ONB.l++; onbGambar(); };
A.onbMulai = () => { tutupLembar(); };
A.onbPin = () => { tutupLembar(); A.aturPin(); };
function mulaiV2() { if (!DB.onb && !DB.tx.length) { DB.onb = true; simpan(); ONB.l = 0; onbGambar(); } }
mulai();

/* ---------- anggaran per kelompok ---------- */
const KEL_BEBAN = () => Object.keys(KEL_GRUP).filter((g) => !['Pendapatan', 'Liabilitas & piutang', 'Jurnal penyesuaian'].includes(g));
const belanjaKel = (g, y, m) => { const p = y + '-' + pad2(m + 1); return DB.tx.filter((t) => String(t.tgl).startsWith(p) && isBeban(t) && (KAT[t.kat] || {}).g === g).reduce((s, t) => s + t.n, 0); };
LAYAR.kelompok = () => {
  const d = new Date(), y = d.getFullYear(), m = d.getMonth(); DB.angKel = DB.angKel || {};
  const L = KEL_BEBAN().map((g) => { const b = DB.angKel[g] || 0, s = belanjaKel(g, y, m); return { g, b, s, pct: b ? s / b * 100 : 0 }; });
  const ada = L.filter((x) => x.b).sort((a, b) => b.pct - a.pct), tdk = L.filter((x) => !x.b && x.s).sort((a, b) => b.s - a.s), kos = L.filter((x) => !x.b && !x.s);
  const baris = (x) => {
    const w = x.pct >= 100 ? 'var(--warna-keluar)' : x.pct >= 80 ? 'var(--warna-peringatan)' : 'var(--warna-aksen)';
    const ket = x.b ? (x.s > x.b ? 'Lewat ' + rp(x.s - x.b) : 'Sisa ' + rp(x.b - x.s)) + ' \u00b7 ' + Math.round(x.pct) + '%' : 'Belum ada batas';
    return '<button type="button" data-a="aturKel" data-g="' + esc(x.g) + '" style="display:block;width:100%;text-align:left;background:none;border:none;color:inherit;font:inherit;padding:12px 16px;border-top:0.5px solid rgba(127,127,127,.2)"><div style="display:flex;justify-content:space-between;gap:8px"><b>' + esc(x.g) + '</b><span>' + rp(x.s) + (x.b ? ' / ' + rp(x.b) : '') + '</span></div>' +
      (x.b ? '<div style="height:8px;border-radius:4px;background:rgba(127,127,127,.2);margin:8px 0 4px"><div style="height:8px;border-radius:4px;width:' + Math.min(100, x.pct) + '%;background:' + w + '"></div></div>' : '') + '<div class="sub">' + ket + '</div></button>';
  };
  return kembali('#menu', 'Menu') + '<div class="atas"><h1>Anggaran kelompok</h1><span class="sub">' + BLN[m] + ' ' + y + ' \u00b7 semua entitas</span></div>' +
    '<div class="kartu rapat"><div style="padding:14px 16px 8px"><div class="sub">Ketuk kelompok untuk mengatur batas sebulan. Kamu diberi tahu saat terpakai 80% dan saat lewat.</div></div>' + ada.concat(tdk, kos).map(baris).join('') + '</div>';
};
A.aturKel = (el) => { const g = el.dataset.g; DB.angKel = DB.angKel || {}; formLembar('Anggaran \u00b7 ' + g, [{ l: 'Batas per bulan (0 = hapus batas)', n: 'v', v: DB.angKel[g] || '', num: 1 }], (f) => { const n = angka(f.v); if (n > 0) DB.angKel[g] = n; else delete DB.angKel[g]; }); };
const cekAngAsli = cekAnggaran;
cekAnggaran = function (t) {
  cekAngAsli(t);
  const g = (KAT[t.kat] || {}).g, b = (DB.angKel || {})[g]; if (!b || !isBeban(t)) return;
  const s = belanjaKel(g, +t.tgl.slice(0, 4), +t.tgl.slice(5, 7) - 1), sb = s - t.n;
  if (s > b && sb <= b) setTimeout(() => toast(g + ' melewati anggaran bulan ini: ' + rp(s) + ' dari ' + rp(b)), 4800);
  else if (s >= b * 0.8 && sb < b * 0.8) setTimeout(() => toast(g + ' sudah 80% dari anggaran: ' + rp(s) + ' dari ' + rp(b)), 4800);
};

/* ---------- rekonsiliasi saldo ---------- */
LAYAR.rekon = () => kembali('#menu', 'Menu') + '<div class="atas"><h1>Cocokkan saldo</h1></div><div class="kartu rapat"><div style="padding:14px 16px 8px"><div class="sub">Ketuk akun, lalu isi saldo aslinya. Selisihnya dicatat otomatis sebagai penyesuaian.</div></div>' +
  DB.akun.map((a) => '<button type="button" data-a="rekonAkun" data-id="' + a.id + '" style="display:block;width:100%;text-align:left;background:none;border:none;color:inherit;font:inherit;padding:12px 16px;border-top:0.5px solid rgba(127,127,127,.2)"><div style="display:flex;justify-content:space-between;gap:8px"><b>' + esc(a.nama) + '</b><span>' + rp(saldoAkun(a.id)) + '</span></div><div class="sub">' + esc(namaEnt(a.ent || 'pribadi')) + ' \u00b7 ' + (a.rekonTgl ? 'dicocokkan ' + tglPendek(a.rekonTgl) : 'belum pernah dicocokkan') + '</div></button>').join('') + '</div>';
A.rekonAkun = (el) => {
  const a = akunById(el.dataset.id); if (!a) return; const kr = a.jenis === 'kredit';
  formLembar('Cocokkan \u00b7 ' + a.nama, [{ l: (kr ? 'Sisa tagihan / utang asli sekarang' : 'Saldo asli sekarang') + ' (app: ' + rpAsli(kr ? -saldoAkun(a.id) : saldoAkun(a.id)) + ')', n: 'asli', num: 1 }], (f) => {
    if (!String(f.asli || '').trim()) return 'Isi saldo asli';
    const app = saldoAkun(a.id), asli = (kr ? -1 : 1) * angka(f.asli), sel = asli - app;
    a.rekonTgl = hariIni();
    if (!sel) { toast('Saldo ' + a.nama + ' sudah cocok'); return; }
    const c = KAT[sel < 0 ? 'Jurnal penyesuaian|Penyesuaian|Selisih kas kurang' : 'Jurnal penyesuaian|Penyesuaian|Selisih kas lebih']; if (!c) return 'Jenis penyesuaian tidak ditemukan';
    DB.tx.push({ id: uid(), tipe: sel < 0 ? 'beban' : 'pendapatan', n: Math.abs(sel), tgl: hariIni(), jam: jamKini(), akun: a.id, kat: c.k, pajak: 'N', prio: sel < 0 ? 3 : undefined, ent: entAkun(a.id), ket: 'Rekonsiliasi: app ' + rpAsli(app) + ', asli ' + rpAsli(asli), dibuat: Date.now() });
    toast('Selisih ' + rpAsli(Math.abs(sel)) + ' dicatat sebagai penyesuaian');
  });
};

/* ---------- saran nama pihak + rincian per akun ---------- */
function isiSaranPihak() {
  const el = $('#saranPihak'); if (!el) return;
  const inp = $('[data-i="pihakCT"]'); const q = (inp ? inp.value : CT.pihak || '').trim().toLowerCase();
  const arah = String(CT.aksi).startsWith('utang') ? 'utang' : 'piutang';
  let L = Object.values(bukuPihak()).filter((p) => p.arah === arah);
  L = L.filter((p) => (q ? p.pihak.toLowerCase().includes(q) : p.sisa > 0) && p.pihak.toLowerCase() !== q);
  L.sort((a, b) => (+b.pihak.toLowerCase().startsWith(q) - +a.pihak.toLowerCase().startsWith(q)) || b.sisa - a.sisa);
  el.innerHTML = L.slice(0, 6).map((p) => '<button type="button" class="chip" data-a="pilihPihak" data-n="' + esc(p.pihak) + '" style="white-space:nowrap">' + esc(p.pihak) + ' \u00b7 ' + (p.sisa > 0 ? (arah === 'utang' ? 'utang ' : 'piutang ') + rp(p.sisa) : 'lunas') + '</button>').join('');
}
const gambarCatatAsli = gambarCatat;
gambarCatat = function () { gambarCatatAsli.apply(this, arguments); isiSaranPihak(); };
A.pilihPihak = (el) => { CT.pihak = el.dataset.n; const inp = $('[data-i="pihakCT"]'); if (inp) inp.value = CT.pihak; otomatisAkunBayar(); isiSaranPihak(); };
document.addEventListener('input', (e) => { if (e.target.dataset && e.target.dataset.i === 'pihakCT') isiSaranPihak(); });
const pihakAsli2 = LAYAR.pihak;
LAYAR.pihak = (arg) => {
  const [arah, nama, aid] = arg; if (!aid) return pihakAsli2(arg);
  const p = bukuPihak()[arah + '|' + nama], a = akunById(aid);
  if (!p || !a) return kembali('#liabilitas', 'Kembali') + '<div class="kosong">Tidak ada data.</div>';
  const L = p.pinjam.filter((l) => l.tx.akun === aid).sort((x, y) => (y.sisa > 0) - (x.sisa > 0));
  const sisa = L.reduce((s, l) => s + l.sisa, 0), awal = L.reduce((s, l) => s + l.awal, 0);
  const st = stPinjam;
  return kembali('#pihak/' + arah + '/' + encodeURIComponent(nama), nama) + '<div class="atas"><div><div class="sub">' + esc(nama) + ' \u00b7 ' + (arah === 'utang' ? 'utang' : 'piutang') + ' lewat akun</div><h1>' + esc(a.nama) + '</h1></div></div>' +
    '<div class="navy" style="background:' + (arah === 'utang' ? '#5c1a13' : '#0f4a26') + '"><div class="sub">Sisa di ' + esc(a.nama) + '</div><div class="besar">' + rp(sisa) + '</div><div class="baris-j sub" style="margin-top:6px"><span>' + (arah === 'utang' ? 'Dipinjam ' : 'Dipinjamkan ') + rp(awal) + '</span><span>' + L.length + ' transaksi</span></div></div>' +
    '<div class="kartu rapat">' + L.map((l) => { const s = st(l); const by = p.bayar.reduce((r, b) => r.concat(b.alok.filter(([t]) => t === l.tx).map(([, x]) => tglPendek(b.tx.tgl) + ' ' + rp(x))), []);
      return '<button type="button" data-a="lihatTx" data-id="' + l.tx.id + '" style="display:flex;width:100%;gap:12px;align-items:flex-start;justify-content:space-between;text-align:left;background:none;border:0;border-bottom:1px solid var(--warna-garis);padding:14px 16px;font:inherit;color:inherit"><span style="flex:1;min-width:0;display:flex;flex-direction:column;gap:4px"><b style="font-size:16px">' + tglPendek(l.tx.tgl) + (l.tx.ket ? ' \u00b7 ' + esc(l.tx.ket) : '') + '</b><span class="sub">Pinjam ' + rp(l.awal) + ' \u00b7 sisa ' + rp(l.sisa) + '</span>' + (l.tx.janji ? '<span class="sub">Jatuh tempo ' + tglPendek(l.tx.janji) + '</span>' : '') + (by.length ? '<span class="sub">Dibayar: ' + by.join(', ') + '</span>' : '') + '</span><span style="flex:none;padding:3px 10px;border-radius:999px;font-size:12px;font-weight:700;background:' + s[1] + ';color:' + s[2] + '">' + s[0] + '</span></button>'; }).join('') + '</div>' +
    '<div class="sub" style="padding:0 6px">Pembayaran melunasi pinjaman yang paling lama dulu.</div>';
};

/* ---------- grafik di Analis: donat beban, batang bulanan, tren saldo bersih ---------- */
const GR = { y: new Date().getFullYear(), m: new Date().getMonth(), g: '', v: 'beban' }; const AN = { t: 'ringkas' };
A.bulanGr = (el) => { let m = GR.m + +el.dataset.d, y = GR.y; if (m < 0) { m = 11; y--; } if (m > 11) { m = 0; y++; } GR.m = m; GR.y = y; GR.g = ''; ulang(); };
A.pilihGrp = (el) => { GR.g = GR.g === el.dataset.g ? '' : el.dataset.g; ulang(); };
function grafikHTML() {
  const warna = warnaKel;
  const tb = txBulan(GR.y, GR.m).filter(isBeban); const per = {};
  tb.forEach((t) => { const k = (KAT[t.kat] || {}).g || 'Tanpa kelompok'; per[k] = (per[k] || 0) + t.n; });
  const ge = Object.entries(per).sort((a, b) => b[1] - a[1]); const tot = ge.reduce((s, [, v]) => s + v, 0);
  let sd = -Math.PI / 2; const r = 52, c = 64;
  const paths = ge.map(([k, v]) => {
    const a = v / tot * Math.PI * 2, a0 = sd, a1 = sd + a - (ge.length > 1 ? 0.03 : 0); sd += a; const w = GR.g === k ? 24 : 18; const at = ' data-a="pilihGrp" data-g="' + esc(k) + '" stroke-width="' + w + '" fill="none" style="cursor:pointer;stroke:' + warna(k) + '"';
    return ge.length === 1 ? '<circle cx="64" cy="64" r="52"' + at + '/>' : '<path d="M' + (c + r * Math.cos(a0)).toFixed(1) + ' ' + (c + r * Math.sin(a0)).toFixed(1) + 'A52 52 0 ' + (a1 - a0 > Math.PI ? 1 : 0) + ' 1 ' + (c + r * Math.cos(a1)).toFixed(1) + ' ' + (c + r * Math.sin(a1)).toFixed(1) + '"' + at + '/>';
  }).join('');
  const donat = '<svg class="donat-svg" viewBox="0 0 128 128" role="img" aria-label="Beban per kelompok">' + (paths || '<circle cx="64" cy="64" r="52" stroke="rgba(127,127,127,.2)" stroke-width="18" fill="none"/>') + '<text x="64" y="60" text-anchor="middle" font-size="9" fill="currentColor" opacity=".6">Beban</text><text x="64" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">' + (DB.sembunyi ? '•••' : (tot >= 1e6 ? (tot / 1e6).toFixed(1).replace('.', ',') + ' jt' : Math.round(tot / 1000) + ' rb')) + '</text></svg>';
  const legenda = ge.length ? ge.map(([k, v]) => '<button type="button" data-a="pilihGrp" data-g="' + esc(k) + '" style="display:flex;gap:6px;align-items:center;width:100%;background:none;border:none;color:inherit;font:inherit;font-size:.8125rem;min-height:32px;padding:3px 0;text-align:left' + (GR.g === k ? ';font-weight:700' : '') + '"><i style="width:10px;height:10px;border-radius:3px;background:' + warna(k) + ';flex:none"></i><span style="flex:1;min-width:0">' + esc(k) + '</span><span>' + rp(v) + '</span><span class="sub" style="min-width:32px;text-align:right">' + Math.round(v / tot * 100) + '%</span></button>').join('') : '<span class="sub">Belum ada beban bulan ini.</span>';
  const rinci = GR.g ? '<div class="kartu rapat"><div style="padding:12px 16px 0"><div class="baris-j"><b>' + esc(GR.g) + '</b><button type="button" class="pil" data-a="pilihGrp" data-g="' + esc(GR.g) + '">Tutup</button></div></div>' + (tb.filter((t) => ((KAT[t.kat] || {}).g || 'Tanpa kelompok') === GR.g).sort((a, b) => (b.tgl + b.jam).localeCompare(a.tgl + a.jam)).map(barisTx).join('') || '<div class="kosong">Tidak ada.</div>') + '</div>' : '';
  const kartuDonat = '<div class="kartu"><div class="baris-j"><h2>Beban per kelompok</h2><span style="display:flex;gap:6px;align-items:center"><button type="button" class="ikon-btn" data-a="bulanGr" data-d="-1" aria-label="Bulan sebelumnya">' + IC.kiri + '</button><b style="min-width:62px;text-align:center;font-size:13px">' + BLN[GR.m] + ' ' + GR.y + '</b><button type="button" class="ikon-btn" data-a="bulanGr" data-d="1" aria-label="Bulan berikutnya">' + IC.kanan + '</button></span></div><div style="display:flex;gap:12px;align-items:center;margin-top:10px">' + donat + '<div style="flex:1;min-width:0">' + legenda + '</div></div><div class="sub" style="margin-top:6px">Ketuk irisan atau nama kelompok untuk melihat transaksinya.</div></div>' + rinci;
  // batang 12 bulan
  const base = new Date(), awal = DB.mulai.slice(0, 7); const B = [];
  for (let k = 11; k >= 0; k--) { const d = new Date(base.getFullYear(), base.getMonth() - k, 1), y = d.getFullYear(), m = d.getMonth(); if (y + '-' + pad2(m + 1) < awal) continue; const a = txBulan(y, m); B.push({ y, m, p: jumlah(a, (t) => t.tipe === 'pendapatan'), b: jumlah(a, isBeban) }); }
  B.forEach((x) => (x.s = x.p - x.b));
  const hi = Math.max(1, ...B.flatMap((x) => [x.p, x.b])), lo = Math.min(0, ...B.map((x) => x.s)); const Y = (v) => 10 + (hi - v) / (hi - lo) * 110; const slot = 336 / Math.max(1, B.length), bw = Math.min(22, slot / 2.6);
  const bar = '<svg class="svg-chart" viewBox="0 0 336 150" role="img" aria-label="Pendapatan dan beban per bulan"><path d="M0 ' + Y(0).toFixed(1) + 'H336" stroke="rgba(127,127,127,.35)"/>' +
    B.map((x, i) => { const cx = slot * i + slot / 2; return '<rect x="' + (cx - bw - 1).toFixed(1) + '" y="' + Y(x.p).toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + Math.max(0, Y(0) - Y(x.p)).toFixed(1) + '" rx="3" style="fill:var(--grafik-pendapatan)"/><rect x="' + (cx + 1).toFixed(1) + '" y="' + Y(x.b).toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + Math.max(0, Y(0) - Y(x.b)).toFixed(1) + '" rx="3" style="fill:var(--grafik-beban)"/><text x="' + cx.toFixed(1) + '" y="144" font-size="9" text-anchor="middle" fill="currentColor" opacity=".6">' + BLN[x.m] + '</text>'; }).join('') +
    (B.length > 1 ? '<polyline points="' + B.map((x, i) => (slot * i + slot / 2).toFixed(1) + ',' + Y(x.s).toFixed(1)).join(' ') + '" fill="none" style="stroke:var(--grafik-ekuitas)" stroke-width="2"/>' : '') + B.map((x, i) => '<circle cx="' + (slot * i + slot / 2).toFixed(1) + '" cy="' + Y(x.s).toFixed(1) + '" r="3" style="fill:var(--grafik-ekuitas)"/>').join('') + '</svg>';
  const tabel = B.slice().reverse().map((x) => '<div class="r"><span>' + BLN[x.m] + ' ' + x.y + '</span><b style="font-size:12px"><span class="plus">' + rp(x.p) + '</span> \u00b7 <span class="minus">' + rp(x.b) + '</span> \u00b7 ' + rp(x.s) + '</b></div>').join('');
  const kartuBar = '<div class="kartu"><h2>Pendapatan vs beban per bulan</h2>' + bar + '<div class="sub"><span style="color:var(--grafik-pendapatan)">\u25a0 Pendapatan</span> &nbsp; <span style="color:var(--grafik-beban)">\u25a0 Beban</span> &nbsp; <span style="color:var(--grafik-ekuitas)">\u25cf Surplus</span></div><div style="margin-top:10px"><div class="sub">Bulan \u00b7 pendapatan \u00b7 beban \u00b7 surplus</div>' + tabel + '</div></div>';
  // tren saldo bersih
  const E = B.map((x) => { const akhir = x.y + '-' + pad2(x.m + 1) + '-' + pad2(hariDalamBulan(x.y, x.m)); const s = akhir > hariIni() ? hariIni() : akhir; return { m: x.m, v: s < DB.mulai ? null : posisi(s).ekuitas }; }).filter((x) => x.v !== null);
  let kartuE = '';
  if (E.length) {
    const emin = Math.min(0, ...E.map((x) => x.v)), emax = Math.max(1, ...E.map((x) => x.v)), sl = 330 / E.length; const YE = (v) => 100 - (v - emin) / (emax - emin || 1) * 90; const pt = E.map((x, i) => [(sl * i + sl / 2 + 3).toFixed(1), YE(x.v).toFixed(1)]);
    kartuE = '<div class="kartu"><div class="baris-j"><h2>Tren saldo bersih</h2><b>' + rp(E[E.length - 1].v) + '</b></div><svg class="svg-chart" viewBox="0 0 336 125" role="img" aria-label="Tren saldo bersih"><path d="M0 100H336M0 55H336M0 10H336" stroke="rgba(127,127,127,.15)"/>' + (pt.length > 1 ? '<polyline points="' + pt.map((p) => p.join(',')).join(' ') + '" fill="none" style="stroke:var(--grafik-ekuitas)" stroke-width="2.5"/>' : '') + pt.map((p) => '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3.5" style="fill:var(--grafik-ekuitas)"/>').join('') + E.map((x, i) => '<text x="' + pt[i][0] + '" y="120" font-size="9" text-anchor="middle" fill="currentColor" opacity=".6">' + BLN[x.m] + '</text>').join('') + '</svg><div class="sub">Saldo bersih = aset (kas, piutang, aset lain) dikurangi liabilitas, akhir tiap bulan.</div></div>';
  }
  return { beban: kartuDonat, bulanan: kartuBar, saldo: kartuE || '<div class="kosong">Belum ada data.</div>' }[GR.v] || kartuDonat;
}
const analisGr = LAYAR.analis;
A.tabAnalis = (el) => { AN.t = el.dataset.t; ulang(); window.scrollTo(0, 0); };
A.viewGr = (el) => { GR.v = el.dataset.v; GR.g = ''; ulang(); };
function ringkasBulan() {
  const d = new Date(), y = d.getFullYear(), m = d.getMonth(), py = m ? y : y - 1, pm = m ? m - 1 : 11;
  const a = txBulan(y, m), b = txBulan(py, pm); const pen = jumlah(a, (t) => t.tipe === 'pendapatan'), be = jumlah(a, isBeban), bl = jumlah(b, isBeban);
  const per = {}; a.filter(isBeban).forEach((t) => { const k = (KAT[t.kat] || {}).g || 'Tanpa kelompok'; per[k] = (per[k] || 0) + t.n; });
  const top = Object.entries(per).sort((x, z) => z[1] - x[1]).slice(0, 3);
  const dl = bl ? Math.round((be - bl) / bl * 100) : null;
  return '<div class="kartu"><h2>Ringkasan ' + BLN[m] + ' ' + y + '</h2><div style="margin-top:6px"><div class="r"><span>Pendapatan</span><b>' + rp(pen) + '</b></div><div class="r"><span>Beban</span><b>' + rp(-be) + '</b></div><div class="r"><b>Surplus (defisit)</b><b>' + rp(pen - be) + '</b></div><div class="r"><span>Beban ' + BLN[pm] + '</span><b>' + rp(bl) + (dl === null ? '' : ' <span class="sub">(' + (dl > 0 ? '+' : '') + dl + '%)</span>') + '</b></div></div>' +
    (top.length ? '<div class="sub" style="margin-top:10px">Beban terbesar</div>' + top.map(([k, v]) => '<div class="r"><span>' + esc(k) + '</span><b>' + rp(v) + ' <span class="sub">' + Math.round(v / be * 100) + '%</span></b></div>').join('') : '') + '</div>';
}
LAYAR.analis = () => {
  const h = analisGr(); const i = h.indexOf('<div class="navy">'), j = h.indexOf('<div class="kartu"><h2>Tanya: sanggup beli?');
  if (i < 0 || j < 0) return h;
  const head = h.slice(0, i), sehat = h.slice(i, j), saran = h.slice(j);
  const tab = '<div class="seg kaca" style="grid-template-columns:repeat(3,minmax(0,1fr))">' + [['ringkas', 'Ringkasan'], ['grafik', 'Grafik'], ['saran', 'Saran']].map(([k, n]) => '<button class="' + (AN.t === k ? 'on' : '') + '" data-a="tabAnalis" data-t="' + k + '">' + n + '</button>').join('') + '</div>';
  let isi;
  if (AN.t === 'grafik') isi = '<div class="chips">' + [['beban', 'Kelompok'], ['bulanan', 'Per bulan'], ['saldo', 'Saldo']].map(([k, n]) => '<button class="pil' + (GR.v === k ? ' on' : '') + '" data-a="viewGr" data-v="' + k + '">' + n + '</button>').join('') + '</div>' + grafikHTML();
  else if (AN.t === 'saran') isi = saranData() + saran;
  else isi = ringkasBulan() + sehat;
  return head + tab + isi;
};


/* ---------- meter listrik & air ---------- */
const satuanMeter = (j) => (j === 'listrik' ? 'kWh' : 'm\u00b3');
const angkaMeterNum = (v) => { let s = String(v == null ? '' : v).trim().replace(/\s/g, ''); if (!s) return null; if (s.includes(',')) s = s.replace(/\./g, '').replace(',', '.'); else if (/^\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, ''); const n = parseFloat(s); return isNaN(n) ? null : n; };
const fmtAng = (n) => n.toLocaleString('id-ID', { maximumFractionDigits: 2 });
const bacaUrut = (m) => (m.baca || []).slice().sort((a, b) => a.tgl.localeCompare(b.tgl) || a.angka - b.angka);
const meterById = (id) => (DB.meter || []).find((m) => m.id === id);
const namaMeter = (m) => m.nama + ' \u00b7 ' + (m.jenis === 'listrik' ? 'Listrik' : 'Air') + (m.no ? ' \u00b7 ' + m.no : '');
function angkaMeterTx(id) { for (const m of DB.meter || []) { const b = (m.baca || []).find((x) => x.tx === id); if (b) return String(b.angka).replace('.', ','); } return ''; }
function simpanBacaMeter(t) {
  (DB.meter || []).forEach((m) => { m.baca = (m.baca || []).filter((b) => b.tx !== t.id); });
  const m = meterById(t.meter); if (!m) return; const ang = angkaMeterNum(CT.angkaMeter); if (ang === null) return;
  m.baca.push({ id: uid(), tgl: t.tgl, angka: ang, tx: t.id });
}
function meterBlok() {
  const m = meterById(CT.meter);
  return '<div class="bidang"><span class="label-bidang">Tagihan air untuk</span><select class="input-pilih" data-c="meterCT"><option value="">Bukan tagihan air</option>' + DB.meter.map((x) => '<option value="' + x.id + '"' + (CT.meter === x.id ? ' selected' : '') + '>' + esc(namaMeter(x)) + '</option>').join('') + '</select></div>' +
    (m ? '<div class="bidang"><label class="label-bidang">Angka meter sekarang (' + satuanMeter(m.jenis) + ') <span class="label-opsional">(opsional)</span></label><input type="text" inputmode="decimal" class="input-teks" data-i="angkaMeterCT" value="' + esc(CT.angkaMeter || '') + '" placeholder="mis. 12345"></div>' : '');
}
document.addEventListener('change', (e) => { const el = e.target; if (el.dataset && el.dataset.c === 'meterCT') { CT.meter = el.value; if (!CT.meter) CT.angkaMeter = ''; gambarCatat(); } });
document.addEventListener('input', (e) => { const el = e.target; if (el.dataset && el.dataset.i === 'angkaMeterCT') CT.angkaMeter = el.value; });

function pemakaian(m, i, B) { if (i <= 0) return null; const u = B[i].angka - B[i - 1].angka; const h = Math.round((new Date(B[i].tgl) - new Date(B[i - 1].tgl)) / 864e5); return { u, h }; }
LAYAR.meter = ([id]) => {
  DB.meter = DB.meter || [];
  const m = id ? meterById(id) : null;
  if (id && !m) return kembali('#meter', 'Meter') + '<div class="kosong">Meter tidak ditemukan.</div>';
  if (!m) {
    return kembali('#menu', 'Menu') + '<div class="atas"><h1>Meter air</h1><button class="pil pil-aksi" data-a="tambahMeter">+ Meter</button></div>' +
      (DB.meter.length ? DB.meter.map((x) => { const B = bacaUrut(x), n = B.length, u = n > 1 ? pemakaian(x, n - 1, B) : null; return '<a class="kartu" href="#meter/' + x.id + '" style="text-decoration:none;color:inherit;display:block"><div class="baris-j"><b>' + esc(x.nama) + '</b><span class="sub">' + (x.jenis === 'listrik' ? 'Listrik' : 'Air') + '</span></div><div class="sub">' + (x.no ? 'No ' + esc(x.no) + ' \u00b7 ' : '') + (x.hari ? 'tagihan tiap tgl ' + x.hari : 'tanpa pengingat') + '</div><div style="margin-top:6px">' + (n ? '<b>' + fmtAng(B[n - 1].angka) + ' ' + satuanMeter(x.jenis) + '</b> <span class="sub">(' + tglPendek(B[n - 1].tgl) + ')</span>' + (u ? '<div class="sub">Pakai ' + fmtAng(u.u) + ' ' + satuanMeter(x.jenis) + ' dalam ' + u.h + ' hari</div>' : '') : '<span class="sub">Belum ada bacaan meter.</span>') + '</div></a>'; }).join('')
        : '<div class="kosong">Belum ada meter air. Ketuk + untuk menambah, mis. Rumah Medan.</div>') +
      '<div class="sub" style="padding:0 6px">Tiap tagihan dan bacaan menempel ke satu meter, jadi tidak tertukar antar rumah.</div>';
  }
  const B = bacaUrut(m), S = satuanMeter(m.jenis);
  const tg = DB.tx.filter((t) => t.meter === m.id).sort((a, b) => (b.tgl + b.jam).localeCompare(a.tgl + a.jam));
  const baris = B.map((b, i) => ({ b, u: pemakaian(m, i, B) })).reverse();
  return kembali('#meter', 'Meter') + '<div class="atas"><div><div class="sub">' + (m.jenis === 'listrik' ? 'Listrik' : 'Air') + (m.no ? ' \u00b7 No ' + esc(m.no) : '') + '</div><h1>' + esc(m.nama) + '</h1></div></div>' +
    '<div class="grid2"><button class="tombol" data-a="tambahBaca" data-id="' + m.id + '">Tambah bacaan</button><button class="tombol sek" data-a="catatMeter" data-id="' + m.id + '">Catat tagihan</button></div>' +
    '<button class="tombol sek" data-a="ubahMeter" data-id="' + m.id + '" style="width:100%">Ubah meter</button>' +
    '<h2 class="judul" style="padding:4px 4px 0">Bacaan meter</h2><div class="kartu rapat">' + (baris.length ? baris.map(({ b, u }) => '<button class="tx tx2" data-a="ubahBaca" data-m="' + m.id + '" data-b="' + b.id + '"><span style="min-width:0"><span class="n">' + tglPendek(b.tgl) + ' \u00b7 ' + fmtAng(b.angka) + ' ' + S + '</span><span class="m">' + (u ? 'Pakai ' + fmtAng(u.u) + ' ' + S + ' dalam ' + u.h + ' hari' : 'Bacaan pertama') + (b.tx ? ' \u00b7 dari tagihan' : '') + '</span></span><span></span></button>').join('') : '<div class="kosong">Belum ada bacaan.</div>') + '</div>' +
    '<h2 class="judul" style="padding:4px 4px 0">Tagihan</h2><div class="kartu rapat">' + (tg.length ? tg.map((t) => { const i = B.findIndex((b) => b.tx === t.id), u = i > 0 ? pemakaian(m, i, B) : null; return '<button class="tx tx2" data-a="lihatTx" data-id="' + t.id + '"><span style="min-width:0"><span class="n">' + tglPendek(t.tgl) + ' \u00b7 ' + rp(t.n) + '</span><span class="m">' + (u && u.u > 0 ? 'Pakai ' + fmtAng(u.u) + ' ' + S + ' \u00b7 \u2248 ' + rp(Math.round(t.n / u.u)) + ' per ' + S : (t.ket ? esc(t.ket) : 'Tanpa bacaan meter')) + '</span></span><span></span></button>'; }).join('') : '<div class="kosong">Belum ada tagihan tertaut.</div>') + '</div>';
};
const formMeter = (m) => formLembar(m ? 'Ubah meter air' : 'Tambah meter air', [{ l: 'Lokasi', n: 'nama', v: m ? m.nama : '', ph: 'mis. Rumah Medan' }, { l: 'Nomor meter / ID pelanggan', n: 'no', v: m ? m.no : '' }, { l: 'Tanggal tagihan tiap bulan, 1-28 (kosong = tanpa pengingat)', n: 'hari', v: m && m.hari ? m.hari : '', ph: 'mis. 20' }], (f) => {
  const nama = f.nama.trim(); if (!nama) return 'Isi lokasi';
  if ((DB.meter || []).some((x) => x !== m && x.nama.toLowerCase() === nama.toLowerCase())) return 'Meter dengan lokasi itu sudah ada';
  const h = parseInt(f.hari, 10); const hari = h >= 1 && h <= 28 ? h : 0;
  if (m) Object.assign(m, { nama, jenis: 'air', no: f.no.trim(), hari }); else { DB.meter = DB.meter || []; DB.meter.push({ id: uid(), nama, jenis: 'air', no: f.no.trim(), hari, baca: [] }); }
}, m && !(m.baca || []).length && !DB.tx.some((t) => t.meter === m.id) ? '<button class="tombol tombol-bahaya tombol-penuh" data-a="hapusMeter" data-id="' + m.id + '">Hapus meter</button>' : '');
A.tambahMeter = () => formMeter(null);
A.ubahMeter = (el) => formMeter(meterById(el.dataset.id));
A.hapusMeter = (el) => { DB.meter = (DB.meter || []).filter((x) => x.id !== el.dataset.id); simpan(); tutupLembar(); location.hash = '#meter'; ulang(); };
const formBaca = (m, b) => formLembar((b ? 'Ubah bacaan' : 'Tambah bacaan') + ' \u00b7 ' + m.nama, [{ l: 'Tanggal', n: 'tgl', type: 'date', v: b ? b.tgl : hariIni() }, { l: 'Angka meter (' + satuanMeter(m.jenis) + ')', n: 'angka', v: b ? String(b.angka).replace('.', ',') : '', ph: 'mis. 12345' }], (f) => {
  const a = angkaMeterNum(f.angka); if (a === null) return 'Isi angka meter'; if (!f.tgl) return 'Isi tanggal';
  m.baca = m.baca || []; if (b) { b.tgl = f.tgl; b.angka = a; } else m.baca.push({ id: uid(), tgl: f.tgl, angka: a });
}, b ? '<button class="tombol tombol-bahaya tombol-penuh" data-a="hapusBaca" data-m="' + m.id + '" data-b="' + b.id + '">Hapus bacaan</button>' : '');
A.tambahBaca = (el) => formBaca(meterById(el.dataset.id), null);
A.ubahBaca = (el) => { const m = meterById(el.dataset.m); formBaca(m, (m.baca || []).find((x) => x.id === el.dataset.b)); };
A.hapusBaca = (el) => { const m = meterById(el.dataset.m); m.baca = (m.baca || []).filter((x) => x.id !== el.dataset.b); simpan(); tutupLembar(); ulang(); };
A.catatMeter = (el) => { const m = meterById(el.dataset.id); if (!m) return; const re = m.jenis === 'listrik' ? /listrik|pln/i : /pdam|air (bersih|ledeng|pam)|^air$/i; const c = KAT_LIST.find((k) => k.a === 'keluar' && re.test(k.t)) || KAT_LIST.find((k) => re.test(k.t)); bukaCatat({ tipe: 'beban', meter: m.id, kat: c ? c.k : '', prio: 5, pajak: 'I' }); };
/* ---------- aset tahan lama + penyusutan otomatis ---------- */
PAJAK.H = 'Aset (harta)'; if (!JENIS_ASET.includes('Perabot & rumah')) JENIS_ASET.push('Perabot & rumah');
function umurAsetTx(id) { const a = DB.aset.find((x) => x.tx === id); return a ? String((a.umurBln || 0) / 12).replace('.', ',') : ''; }
function asetBlok() {
  const u = CT.umur == null || CT.umur === '' ? asetBawaan(CT.kat).umur : CT.umur;
  return bidang('Umur pakai (tahun)', '<input type="text" inputmode="decimal" class="input-teks" data-i="umurCT" value="' + esc(u) + '" placeholder="mis. 4"><div class="catatan-kecil">Nilainya turun otomatis tiap akhir bulan selama umur ini. Isi 0 untuk barang yang tidak susut, seperti emas atau tanah.</div>');
}
document.addEventListener('input', (e) => { const el = e.target; if (el.dataset && el.dataset.i === 'umurCT') CT.umur = el.value; });
function hapusSusut(id) { DB.tx = DB.tx.filter((t) => t.susutAset !== id); }
function jalankanSusut() {
  betulkanInvestasi(); const kini = hariIni(); let n = 0; const kat = KAT['Jurnal penyesuaian|Penyesuaian|Penyusutan aset']; if (!kat) return;
  for (const a of DB.aset) {
    if (!(a.umurBln > 0) || !a.tglBeli || !(a.perolehan > 0)) continue;
    const bulanan = Math.round(a.perolehan / a.umurBln); let [y, m] = a.tglBeli.slice(0, 7).split('-').map(Number), akum = 0;
    for (let i = 0; i < a.umurBln; i++) {
      const tgl = y + '-' + pad2(m) + '-' + pad2(hariDalamBulan(y, m - 1)); if (tgl > kini) break;
      const jml = i === a.umurBln - 1 ? a.perolehan - akum : Math.min(bulanan, a.perolehan - akum); akum += jml;
      const sid = 'susut-' + a.id + '-' + y + '-' + pad2(m);
      if (jml > 0 && !DB.tx.some((t) => t.id === sid)) { DB.tx.push({ id: sid, tipe: 'beban', n: jml, tgl, jam: '23:59', kat: kat.k, pajak: 'N', prio: 3, ent: a.ent || 'pribadi', ket: 'Penyusutan ' + a.nama, susutAset: a.id, dibuat: Date.now() }); n++; }
      m++; if (m > 12) { m = 1; y++; }
    }
    const baru = Math.max(0, a.perolehan - akum); if (a.nilai !== baru) { a.nilai = baru; n++; }
  }
  if (n) simpan();
}
function sinkronAset(t) {
  const lama = DB.aset.find((a) => a.tx === t.id);
  if (!(t.tipe === 'beban' && t.pajak === 'H')) { if (lama) { DB.aset = DB.aset.filter((a) => a !== lama); hapusSusut(lama.id); } return; }
  const bw = asetBawaan(t.kat), u = angkaMeterNum(CT.umur), umur = Math.max(0, Math.round((u === null ? bw.umur : u) * 12));
  const o = lama || { id: uid(), tx: t.id, jenis: bw.jenis };
  Object.assign(o, { nama: (t.ket || (KAT[t.kat] || {}).t || 'Aset').trim(), ent: t.ent || entAkun(t.akun), perolehan: t.n, tahun: String(t.tgl).slice(0, 4), tglBeli: t.tgl, umurBln: umur });
  if (!lama) { o.nilai = t.n; DB.aset.push(o); }
  hapusSusut(o.id); jalankanSusut(); if (!(umur > 0)) o.nilai = t.n;
}
const lihatAsliS = A.lihatTx;
A.lihatTx = (el) => { const t = DB.tx.find((x) => x.id === el.dataset.id); if (t && t.susutAset) return toast('Dihitung otomatis dari daftar Aset. Ubah umurnya di sana.'); lihatAsliS(el); };
const hapusTxAsli = A.hapusTx;
A.hapusTx = (el) => { const sudah = CT.hapusYakin, id = CT.id; hapusTxAsli(el); if (sudah) { const a = DB.aset.find((x) => x.tx === id); if (a) { DB.aset = DB.aset.filter((x) => x !== a); hapusSusut(a.id); simpan(); ulang(); } } };
const hapusAsetAsli = A.hapusAset;
A.hapusAset = (el) => { hapusSusut(el.dataset.id); hapusAsetAsli(el); };
formAset = function (a) {
  formLembar(a.id ? 'Ubah aset' : 'Tambah aset', [{ l: 'Nama', n: 'nama', v: a.nama, ph: 'mis. Emas Antam 10 gram' }, { l: 'Jenis', n: 'jenis', v: a.jenis || 'Emas', pilih: JENIS_ASET.map((j) => [j, j]) }, { l: 'Entitas', n: 'ent', v: a.ent || entAktifDef(), pilih: optEnt() }, { l: 'Harga perolehan', n: 'perolehan', v: a.perolehan, num: 1 }, { l: 'Tanggal perolehan', n: 'tglBeli', type: 'date', v: a.tglBeli || '' }, { l: 'Nilai sekarang (diisi otomatis bila disusutkan)', n: 'nilai', v: a.nilai, num: 1 }, { l: 'Umur manfaat, tahun (0 = tidak disusutkan)', n: 'umur', v: a.umurBln ? String(a.umurBln / 12).replace('.', ',') : '0', ph: 'mis. 4' }],
    (f) => {
      if (!f.nama.trim()) return 'Isi nama'; const u = angkaMeterNum(f.umur) || 0, umur = Math.round(u * 12);
      if (umur > 0 && !f.tglBeli) return 'Isi tanggal perolehan untuk penyusutan';
      const o = a.id ? a : { id: uid() };
      Object.assign(o, { nama: f.nama.trim(), jenis: f.jenis, ent: f.ent, perolehan: angka(f.perolehan), tglBeli: f.tglBeli || '', tahun: f.tglBeli ? f.tglBeli.slice(0, 4) : (o.tahun || ''), umurBln: umur, nilai: angka(f.nilai) || angka(f.perolehan) });
      if (!a.id) DB.aset.push(o); hapusSusut(o.id); if (umur > 0) { o.nilai = o.perolehan; jalankanSusut(); }
    },
    a.id ? '<button class="tombol tombol-bahaya tombol-penuh" data-a="hapusAset" data-id="' + a.id + '">Hapus</button>' : '');
};

/* ---------- uang titipan (LP) + batas aman ---------- */
function titipanPihak(n) { return DB.tx.some((t) => t.titipan && (t.pihak || '').trim().toLowerCase() === String(n || '').trim().toLowerCase()); }
function titipanBlok() { return saklar('titipanCT', CT.titipan, 'Uang titipan, bukan uang saya', 'Untuk uang yang dikirim orang lain ke rekeningmu, mis. dari bos LP.'); }
A.titipanCT = () => { CT.titipan = !CT.titipan; gambarCatat(); };
const pilihPihakAsli = A.pilihPihak;
A.pilihPihak = (el) => { pilihPihakAsli(el); if (CT.aksi === 'utang_masuk' && titipanPihak(el.dataset.n)) { CT.titipan = true; gambarCatat(); } };
function uangSaya() {
  const p = posisi(), kini = hariIni(), batas = tambahHari(kini, 7); let titip = 0, tempo = 0;
  for (const x of Object.values(bukuPihak())) {
    if (x.arah !== 'utang') continue;
    for (const l of x.pinjam) { if (l.sisa <= 0) continue; if (l.tx.titipan) titip += l.sisa; else if (l.tx.janji && l.tx.janji <= batas) tempo += l.sisa; }
  }
  const d = new Date(), akh = hariDalamBulan(d.getFullYear(), d.getMonth()), pre = kini.slice(0, 7);
  for (const b of DB.berulang) {
    if (!b.tx || b.tx.tipe !== 'beban') continue; const hr = Math.min(b.hari, akh), tg = pre + '-' + pad2(hr);
    if (tg >= kini && tg <= batas && b.terakhir !== pre) tempo += b.tx.n;
  }
  return { kas: p.kas, titip, tempo, saya: p.kas - titip, aman: p.kas - titip - tempo };
}
/* ---------- form Catat lebih simpel: Keluar / Masuk / Pindah / Lainnya ---------- */
function lainSeg() {
  const L = [['utang_masuk', 'Terima pinjaman'], ['utang_bayar', 'Bayar utang'], ['piutang_keluar', 'Beri piutang'], ['piutang_terima', 'Terima pelunasan'], ['subsidi', 'Dibayar pihak lain']];
  return '<div class="deret-chip rapat-chip" role="group" aria-label="Jenis catatan lain">' + L.map(([k, l]) => '<button type="button" class="chip" data-a="lainCT" data-k="' + k + '" aria-pressed="' + (k === 'subsidi' ? CT.tipe === 'subsidi' : CT.tipe === 'liab' && CT.aksi === k) + '">' + l + '</button>').join('') + '</div>';
}
A.lainCT = (el) => { const k = el.dataset.k; if (k === 'subsidi') return A.tipeCT({ dataset: { k: 'subsidi' } }); if (CT.tipe !== 'liab') A.tipeCT({ dataset: { k: 'liab' } }); A.aksiCT({ dataset: { k } }); };
A.asetCT = () => { const def = (KAT[CT.kat] || {}).pj; CT.pajak = CT.pajak === 'H' ? (def && def !== 'H' ? def : 'I') : 'H'; gambarCatat(); };
document.addEventListener('toggle', (e) => { if (e.target && e.target.id === 'lanjutCT') CT.lanjut = e.target.open; }, true);


/* ---------- Menu (fitur) terpisah dari Home dan Pengaturan ---------- */
IC.atur = SV('<circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>');
// [tautan, nama, ikon, warna, aksi, penjelasan]. Nama dipakai juga sebagai kunci pintasan, jangan diganti.
const MENU = [['Uangmu', [
  ['#akun', 'Akun', 'Kartu kredit', 'kel-keuangan-bank', '', 'Saldo tunai, bank, e-wallet, kredit'],
  ['#liabilitas', 'Liabilitas', 'Pinjam uang', 'kel-liabilitas-piutang', 'keArahUtang', 'Utang yang harus kamu bayar'],
  ['#liabilitas', 'Piutang', 'Terima piutang', 'kel-pendapatan', 'keArahPiutang', 'Uangmu yang dipinjam orang'],
  ['#aset', 'Aset', 'Emas', 'kel-investasi-aset', '', 'Emas, kendaraan, perabot, investasi'],
  ['#target', 'Target tabungan', 'Tabungan', 'kel-hiburan', '', 'Nabung untuk tujuan tertentu'],
  ['#dana', 'Dana darurat', 'Dokter', 'kel-kesehatan', '', 'Cadangan 6 bulan kebutuhan']]],
['Laporan', [
  ['#laporan', 'Laporan', 'Saham', 'kel-transportasi', '', 'Laba rugi, neraca, arus kas setahun'],
  ['#rekap', 'Rekap & Excel', 'Buku', 'kel-pendidikan-anak', '', 'Per bulan, bisa Excel dan PDF'],
  ['#gaya', 'Gaya hidup', 'Belanja online', 'kel-belanja-pribadi', '', 'Mana yang perlu diturunkan'],
  ['#prioritas', 'Prioritas', 'Cek lab', 'kel-makan-luar', '', 'Beban wajib sampai yang bisa ditunda'],
  ['#label', 'Label', 'Promosi', 'kel-usaha-lp', '', 'Total per label, mis. Ampera'],
  ['#pajak', 'Pajak', 'Lapor SPT', 'kel-pajak-negara', '', 'Kesiapan SPT dan lampiran']]],
['Pengatur otomatis', [
  ['#ingat', 'Pengingat tagihan', 'Jangka pendek', 'kel-rumah-tagihan', '', 'Diingatkan 3 hari sebelum jatuh tempo'],
  ['#berulang', 'Berulang', 'Langganan', 'kel-hiburan', '', 'Tercatat sendiri tiap bulan'],
  ['#kelompok', 'Anggaran kelompok', 'Penyesuaian', 'kel-penyesuaian', '', 'Batas belanja per kelompok'],
  ['#meter', 'Meter air', 'Air', 'kel-keuangan-bank', '', 'Pemakaian dan tagihan tiap rumah']]],
['Alat', [
  ['#rekon', 'Cocokkan saldo', 'Rekonsiliasi', 'kel-pajak-negara', '', 'Samakan dengan saldo asli'],
  ['#tutup', 'Tutup bulan', 'Deposito', 'kel-penyesuaian', '', 'Kunci bulan yang sudah beres'],
  ['#', 'Pihak lain', 'Kado', 'kel-sosial-ibadah', 'pihakLain', 'Catat belanja yang dibayar orang lain'],
  ['#pengaturan', 'Pengaturan', 'Servis', 'kel-penyesuaian', '', 'Anggaran, entitas, PIN, cadangan']]]];
A.keArahUtang = () => { LIAB.arah = 'utang'; location.hash = '#liabilitas'; };
LAYAR.menu = () => kembali('#ikhtisar', 'Ikhtisar') + '<header class="hdr"><h1>Menu</h1></header>' +
  MENU.map(([j, L]) => '<section class="tumpuk"><h2 class="judul-bagian">' + esc(j) + '</h2><div class="kartu kartu-tanpa-pad daftar-menu">' + L.map(([href, n, ik, kel, da, ket]) => '<a class="baris-akun" href="' + href + '"' + (da ? ' data-a="' + da + '"' : '') + '>' + kelIkon(ik, kel, true) + '<span class="isi"><b>' + esc(n) + '</b><span class="teks-redup">' + esc(ket) + '</span></span>' + IC.kanan + '</a>').join('') + '</div></section>').join('');

/* ---------- pintasan Home yang bisa diatur ---------- */
const FITUR = {}; MENU.forEach(([, L]) => L.forEach((x) => (FITUR[x[1]] = x)));
const PINTAS_DEF = ['Liabilitas', 'Piutang', 'Aset']; const PINTAS_MAX = 10;
const daftarPintas = () => [...new Set((Array.isArray(DB.pintas) ? DB.pintas : PINTAS_DEF).map((n) => (n === 'Laporan bulanan' ? 'Rekap & Excel' : n)))].filter((n) => FITUR[n]);
function pintHTML() {
  const L = daftarPintas().map((n) => FITUR[n]).concat([['#menu', 'Semua menu', 'Penyesuaian', 'kel-penyesuaian']]);
  return L.map(([href, n, ik, kel, da]) => { const nonaktif = n === 'Dana darurat' && DB.ent !== 'semua' && jenisEnt(DB.ent) === 'usaha'; return '<a href="' + href + '" class="pintasan-item"' + (da ? ' data-a="' + da + '"' : '') + (nonaktif ? ' aria-disabled="true"' : '') + '>' + kelIkon(ik, kel, true) + esc(n) + (nonaktif ? '<span class="lencana lencana-entitas-pribadi">Khusus Pribadi</span>' : '') + '</a>'; }).join('');
}
let PINT = [];
function gambarPintasChip() { const w = $('#pintasWadah'); if (!w) return; w.querySelectorAll('[data-n]').forEach((b) => b.setAttribute('aria-pressed', PINT.includes(b.dataset.n))); const c = $('#pintasHitung'); if (c) c.textContent = PINT.length + ' dari ' + PINTAS_MAX + ' slot terpakai'; }
A.aturPintas = () => {
  PINT = daftarPintas().slice();
  bukaLembar('<div class="pegangan"></div><div class="lb-atas"><button data-a="tutup">Batal</button><b>Pintasan</b><span style="width:48px"></span></div><div class="badan"><div class="catatan-kecil">Pilih sampai ' + PINTAS_MAX + ' fitur. Urutannya mengikuti urutan kamu mengetuk.</div><div id="pintasWadah">' +
    MENU.map(([j, L]) => '<div class="bidang"><span class="label-bidang">' + esc(j) + '</span><div class="deret-chip">' + L.map((x) => '<button type="button" class="chip" data-a="togPintas" data-n="' + esc(x[1]) + '" aria-pressed="' + PINT.includes(x[1]) + '">' + esc(x[1]) + '</button>').join('') + '</div></div>').join('') +
    '</div><div class="catatan-kecil" id="pintasHitung"></div><button class="tombol tombol-utama tombol-penuh" data-a="simpanPintas" style="min-height:52px">Simpan</button><button class="tombol tombol-sekunder tombol-penuh" data-a="resetPintas" style="margin-top:8px">Kembalikan bawaan</button></div>');
  gambarPintasChip();
};
A.togPintas = (el) => { const n = el.dataset.n, i = PINT.indexOf(n); if (i >= 0) PINT.splice(i, 1); else if (PINT.length >= PINTAS_MAX) return toast('Maksimal ' + PINTAS_MAX + ' pintasan'); else PINT.push(n); gambarPintasChip(); };
A.resetPintas = () => { PINT = PINTAS_DEF.slice(); gambarPintasChip(); };
A.simpanPintas = () => { DB.pintas = PINT.slice(); simpan(); tutupLembar(); ulang(); toast('Pintasan disimpan'); };
/* ---------- cari semua (di Jurnal): semua bulan + aset + pihak ---------- */
function cariExtra() {
  const q = (JUR.q || '').trim().toLowerCase(); if (!q) return '';
  const aset = (DB.aset || []).filter((a) => ((a.nama || a.jenis || '') + ' ' + (a.jenis || '')).toLowerCase().includes(q));
  let pihak = []; try { pihak = [].concat(Object.values(bukuPihak())).flat().filter((p) => p.pihak && p.pihak.toLowerCase().includes(q)); } catch (e) {}
  let h = '<div class="catatan-kecil">Mencari di semua bulan.</div>';
  if (aset.length) h += '<div class="kartu"><h2>Aset cocok</h2>' + aset.map((a) => '<div class="r"><span>' + esc(a.nama || a.jenis) + '</span><b class="angka">' + rp(a.nilai || 0) + '</b></div>').join('') + '</div>';
  if (pihak.length) h += '<div class="kartu"><h2>Pihak cocok</h2>' + pihak.map((p) => '<a class="r" style="text-decoration:none;color:inherit" href="#pihak/' + p.arah + '/' + encodeURIComponent(p.pihak) + '"><span>' + esc(p.pihak) + ' · ' + (p.arah === 'piutang' ? 'piutang' : 'utang') + '</span><b class="angka">' + rp(p.sisa) + '</b></a>').join('') + '</div>';
  return h;
}


/* ---------- Target tabungan: layar sendiri (#target), lewat Menu ---------- */
const targetById = (id) => (DB.target || []).find((x) => x.id === id);
const terkumpul = (g) => (g.dana || []).reduce((a, d) => a + d.n, 0);
const hariT = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
function sisaBulan(tgl) { const n = new Date(), t = new Date(tgl + 'T00:00:00'); const b = (t.getFullYear() - n.getFullYear()) * 12 + t.getMonth() - n.getMonth() + (t.getDate() >= n.getDate() ? 0 : -1); return Math.max(0, b); }
function infoTarget(g) {
  const k = terkumpul(g), sisa = Math.max(0, g.jumlah - k), pct = g.jumlah ? Math.min(100, Math.round(k / g.jumlah * 100)) : 0, bln = sisaBulan(g.tgl);
  const lewat = g.tgl < hariT() && sisa > 0;
  return { k, sisa, pct, bln, lewat, perBln: sisa > 0 ? (bln > 0 ? Math.ceil(sisa / bln / 1000) * 1000 : sisa) : 0, selesai: sisa === 0 };
}
const batangT = (p, w) => '<div style="height:10px;border-radius:99px;background:var(--warna-permukaan-2);overflow:hidden;margin:10px 0 6px"><div style="height:100%;width:' + p + '%;background:' + (w || 'var(--warna-aksen)') + ';border-radius:99px"></div></div>';
LAYAR.target = ([id]) => {
  const g = id && targetById(id);
  if (g) {
    const i = infoTarget(g), D = (g.dana || []).slice().sort((a, b) => (b.tgl + b.id).localeCompare(a.tgl + a.id));
    return kembali('#target', 'Target') + '<div class="atas"><h1>' + esc(g.nama) + '</h1><button class="pil" data-a="ubahTarget" data-id="' + g.id + '">Ubah</button></div>' +
      '<div class="kartu"><div class="sub">Terkumpul</div><div style="font-size:30px;font-weight:700" class="angka">' + rp(i.k) + '</div>' + batangT(i.pct) +
      '<div class="r"><span>Target</span><b class="angka">' + rp(g.jumlah) + '</b></div><div class="r"><span>Tanggal tujuan</span><b>' + tglPendek(g.tgl) + ' ' + g.tgl.slice(0, 4) + '</b></div><div class="r"><span>Kurang</span><b class="angka">' + rp(i.sisa) + '</b></div>' +
      (i.selesai ? '<div class="kartu-peringatan" style="margin-top:10px">Target tercapai.</div>' : '<div class="r"><span>Sisihkan per bulan</span><b class="angka">' + rp(i.perBln) + '</b></div>' + (i.lewat ? '<div class="catatan-kecil">Tanggal tujuan sudah lewat. Ubah tanggal bila perlu.</div>' : '<div class="catatan-kecil">' + i.bln + ' bulan lagi sampai tanggal tujuan.</div>')) + '</div>' +
      '<div style="display:flex;gap:8px"><button class="tombol tombol-utama" style="flex:1" data-a="danaTarget" data-id="' + g.id + '" data-m="1">Tambah dana</button><button class="tombol tombol-sekunder" style="flex:1" data-a="danaTarget" data-id="' + g.id + '" data-m="-1">Tarik dana</button></div>' +
      '<div class="kartu"><h2>Riwayat</h2>' + (D.length ? D.map((d) => '<div class="r"><span>' + tglPendek(d.tgl) + (d.ket ? ' · ' + esc(d.ket) : '') + '</span><b class="angka" style="color:' + (d.n < 0 ? 'var(--warna-keluar)' : 'var(--warna-masuk)') + '">' + (d.n < 0 ? '-' : '+') + rp(Math.abs(d.n)) + '</b></div>').join('') : '<div class="sub">Belum ada dana.</div>') + '</div>';
  }
  const L = DB.target || [];
  return kembali('#menu', 'Menu') + '<div class="atas"><h1>Target tabungan</h1><button class="pil pil-aksi" data-a="tambahTarget">+ Target</button></div>' +
    '<div class="catatan-kecil">Dana di sini hanya penanda. Saldo akunmu tidak berubah.</div>' +
    (L.length ? L.map((g) => { const i = infoTarget(g); return '<a class="kartu tumpuk" href="#target/' + g.id + '"><div class="baris-j"><b>' + esc(g.nama) + '</b><span class="lencana ' + (i.selesai ? 'status-lunas' : i.lewat ? 'status-belum' : 'lencana-berulang') + '">' + (i.selesai ? 'Tercapai' : i.lewat ? 'Lewat tanggal' : i.pct + '%') + '</span></div><div class="progres-trek"><div class="progres-isi" style="width:' + i.pct + '%"></div></div><div class="baris-j teks-redup"><span>' + rp(i.k) + ' dari ' + rp(g.jumlah) + '</span><span>' + (i.selesai ? '' : rp(i.perBln) + ' per bulan') + '</span></div></a>'; }).join('')
      : '<div class="kosong"><b>Belum ada target</b><button class="tombol tombol-utama" data-a="tambahTarget">Buat target</button></div>');
};
const formTarget = (g) => formLembar(g ? 'Ubah target' : 'Target baru', [{ l: 'Nama', n: 'nama', v: g ? g.nama : '', ph: 'mis. Perabot Ampera' }, { l: 'Jumlah target', n: 'jumlah', num: 1, v: g ? g.jumlah : '' }, { l: 'Tanggal tujuan', n: 'tgl', type: 'date', v: g ? g.tgl : '' }], (f) => {
  const nama = f.nama.trim(), jumlah = angka(f.jumlah); if (!nama) return 'Isi nama'; if (jumlah <= 0) return 'Isi jumlah'; if (!f.tgl) return 'Isi tanggal tujuan';
  if (g) Object.assign(g, { nama, jumlah, tgl: f.tgl }); else { DB.target = DB.target || []; DB.target.push({ id: uid(), nama, jumlah, tgl: f.tgl, dana: [] }); }
}, g ? '<button class="tombol tombol-bahaya tombol-penuh" data-a="hapusTarget" data-id="' + g.id + '">Hapus target</button>' : '');
A.tambahTarget = () => formTarget(null);
A.ubahTarget = (el) => formTarget(targetById(el.dataset.id));
A.hapusTarget = (el) => { DB.target = (DB.target || []).filter((x) => x.id !== el.dataset.id); simpan(); tutupLembar(); location.hash = '#target'; ulang(); };
A.danaTarget = (el) => { const g = targetById(el.dataset.id), m = +el.dataset.m; formLembar(m > 0 ? 'Tambah dana' : 'Tarik dana', [{ l: 'Jumlah', n: 'n', num: 1, v: '' }, { l: 'Tanggal', n: 'tgl', type: 'date', v: hariT() }, { l: 'Catatan (opsional)', n: 'ket', v: '' }], (f) => {
  const n = angka(f.n); if (n <= 0) return 'Isi jumlah'; if (m < 0 && n > terkumpul(g)) return 'Melebihi dana terkumpul';
  g.dana = g.dana || []; g.dana.push({ id: uid(), tgl: f.tgl || hariT(), n: m * n, ket: f.ket.trim() });
}); };


/* ---------- Label transaksi ---------- */
const parseLabel = (v) => [...new Set(String(v || '').split(',').map((x) => x.trim()).filter(Boolean))];
const semuaLabel = () => { const m = {}; DB.tx.forEach((t) => (t.label || []).forEach((l) => { const k = l.toLowerCase(); (m[k] = m[k] || { nama: l, tx: [] }).tx.push(t); })); return m; };
function labelBlok() {
  const ada = parseLabel(CT.label).map((x) => x.toLowerCase());
  const sar = Object.values(semuaLabel()).sort((a, b) => b.tx.length - a.tx.length).slice(0, 8);
  return '<div class="bidang"><label class="label-bidang">Label <span class="label-opsional">pisahkan dengan koma</span></label><input type="text" class="input-teks" data-i="labelCT" autocomplete="off" value="' + esc(CT.label || '') + '" placeholder="mis. Ampera, Tahun baru">' +
    (sar.length ? '<div class="deret-chip" style="margin-top:6px">' + sar.map((x) => '<button type="button" class="chip" data-a="pilihLabel" data-n="' + esc(x.nama) + '" aria-pressed="' + ada.includes(x.nama.toLowerCase()) + '">' + esc(x.nama) + '</button>').join('') + '</div>' : '') + '</div>';
}
document.addEventListener('input', (e) => { const i = e.target.closest && e.target.closest('[data-i="labelCT"]'); if (i) CT.label = i.value; });
A.pilihLabel = (el) => {
  const L = parseLabel(CT.label), n = el.dataset.n, k = L.findIndex((x) => x.toLowerCase() === n.toLowerCase());
  if (k >= 0) L.splice(k, 1); else L.push(n);
  CT.label = L.join(', '); const inp = $('[data-i="labelCT"]'); if (inp) inp.value = CT.label;
  const ada = L.map((x) => x.toLowerCase()); document.querySelectorAll('[data-a="pilihLabel"]').forEach((b) => b.setAttribute('aria-pressed', ada.includes(b.dataset.n.toLowerCase())));
};
LAYAR.label = ([nama]) => {
  const M = semuaLabel();
  if (nama) {
    const g = M[nama.toLowerCase()]; if (!g) return kembali('#label', 'Label') + '<div class="kosong"><b>Label tidak ditemukan</b></div>';
    const tx = g.tx.slice().sort((a, b) => (b.tgl + b.jam).localeCompare(a.tgl + a.jam));
    const be = tx.filter(isBeban).reduce((s, t) => s + t.n, 0), pe = tx.filter((t) => t.tipe === 'pendapatan').reduce((s, t) => s + t.n, 0);
    return kembali('#label', 'Label') + '<div class="atas"><h1>' + esc(g.nama) + '</h1></div><div class="kartu"><div class="sub">Total beban</div><div style="font-size:30px;font-weight:700" class="angka">' + rp(be) + '</div>' +
      (pe ? '<div class="r"><span>Pendapatan berlabel</span><b class="angka">' + rp(pe) + '</b></div>' : '') + '<div class="r"><span>Jumlah transaksi</span><b>' + tx.length + '</b></div></div>' +
      '<section class="kartu kartu-tanpa-pad">' + tx.map((t) => barisTx(t)).join('') + '</section>';
  }
  const L = Object.values(M).map((g) => ({ g, be: g.tx.filter(isBeban).reduce((s, t) => s + t.n, 0) })).sort((a, b) => b.be - a.be);
  return kembali('#menu', 'Menu') + '<div class="atas"><h1>Label</h1></div><div class="catatan-kecil">Total beban per label, misalnya semua belanja untuk Ampera.</div>' +
    (L.length ? '<section class="kartu kartu-tanpa-pad">' + L.map(({ g, be }) => '<a class="baris-akun" href="#label/' + encodeURIComponent(g.nama) + '"><span class="isi"><b>' + esc(g.nama) + '</b><span class="teks-redup">' + g.tx.length + ' transaksi</span></span><span class="angka-v">' + rp(be) + '</span>' + IC.kanan + '</a>').join('') + '</section>' : '<div class="kosong"><b>Belum ada label</b><div class="catatan-kecil">Isi kolom Label di \u201cDetail lain\u201d saat mencatat.</div></div>');
};

LAYAR.pdf = (x) => LAYAR.rekap(x); // tautan lama

/* ---------- Tutup bulan (kunci angka) ---------- */
const terkunci = (tgl) => (DB.tutup || []).includes(String(tgl).slice(0, 7));
const simpanTxAsli14 = simpanTxBaru;
simpanTxBaru = function (lagi) {
  if (terkunci(CT.tgl)) return toast('Bulan ' + String(CT.tgl).slice(0, 7) + ' sudah ditutup. Buka dulu di Menu > Tutup bulan');
  if (CT.id) { const o = DB.tx.find((x) => x.id === CT.id); if (o && terkunci(o.tgl)) return toast('Transaksi ini ada di bulan yang ditutup'); }
  return simpanTxAsli14(lagi);
};
const hapusTx14 = A.hapusTx;
A.hapusTx = (el) => { const o = DB.tx.find((x) => x.id === CT.id); if (o && terkunci(o.tgl)) return toast('Transaksi ini ada di bulan yang ditutup'); return hapusTx14(el); };
function bulanDaftar() {
  const S = new Set((DB.tutup || [])); DB.tx.forEach((t) => S.add(String(t.tgl).slice(0, 7)));
  return [...S].sort().reverse();
}
LAYAR.tutup = () => {
  const L = bulanDaftar(), kini = hariIni().slice(0, 7);
  return kembali('#menu', 'Menu') + '<header class="hdr"><h1>Tutup bulan</h1></header><div class="catatan-kecil">Bulan yang ditutup tidak bisa ditambah, diubah, atau dihapus isinya, jadi laporannya tidak berubah lagi. Bisa dibuka kapan saja.</div>' +
    '<section class="kartu">' + saklar('autoTutup', DB.autoTutup, 'Tutup otomatis', 'Setelah 3 hari kerja di bulan berikutnya') + '</section>' +
    '<section class="kartu rapat-r">' + (L.length ? L.map((p) => { const [y, m] = p.split('-'), k = terkunci(p); return '<div class="r"><span>' + BULAN[+m - 1] + ' ' + y + (p === kini ? ' <span class="teks-redup">berjalan</span>' : k ? ' <span class="lencana status-lunas">Ditutup</span>' : '') + '</span><button class="pil kecil" data-a="togTutup" data-p="' + p + '">' + (k ? 'Buka' : 'Tutup') + '</button></div>'; }).join('') : '<div class="catatan-kecil">Belum ada transaksi.</div>') + '</section>';
};
A.togTutup = (el) => { const p = el.dataset.p; DB.tutup = DB.tutup || []; const i = DB.tutup.indexOf(p); if (i >= 0) DB.tutup.splice(i, 1); else DB.tutup.push(p); simpan(); ulang(); toast(i >= 0 ? 'Bulan dibuka' : 'Bulan ditutup'); };
A.autoTutup = () => { DB.autoTutup = !DB.autoTutup; if (DB.autoTutup) tutupOtomatis(); simpan(); ulang(); };
const LIBUR_TETAP = ['01-01', '05-01', '06-01', '08-17', '12-25'];
function hariKerjaLewat(p) { // hari kerja (Sen-Jum, bukan libur tetap) yang sudah selesai di bulan setelah p
  let [y, m] = p.split('-').map(Number); m++; if (m > 12) { m = 1; y++; }
  const n = new Date(), awal = new Date(y, m - 1, 1), hari = new Date(n.getFullYear(), n.getMonth(), n.getDate()); let c = 0;
  for (let d = new Date(awal); d < hari; d.setDate(d.getDate() + 1)) { const w = d.getDay(), k = String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); if (w !== 0 && w !== 6 && !LIBUR_TETAP.includes(k)) c++; }
  return c;
}
function tutupOtomatis() { if (!DB.autoTutup) return; const kini = hariIni().slice(0, 7); DB.tutup = DB.tutup || []; bulanDaftar().forEach((p) => { if (p < kini && !DB.tutup.includes(p) && !(DB.tutupBuka || []).includes(p) && hariKerjaLewat(p) >= 3) DB.tutup.push(p); }); }
const togTutup14 = A.togTutup;
A.togTutup = (el) => { const p = el.dataset.p; DB.tutupBuka = DB.tutupBuka || []; if ((DB.tutup || []).includes(p)) { if (!DB.tutupBuka.includes(p)) DB.tutupBuka.push(p); } else DB.tutupBuka = DB.tutupBuka.filter((x) => x !== p); togTutup14(el); };
setTimeout(() => { try { if (DB.autoTutup) { tutupOtomatis(); simpan(); } } catch (e) {} }, 800);

/* ---------- Pengingat tagihan ---------- */
const ingatBy = (id) => (DB.ingat || []).find((x) => x.id === id);
LAYAR.ingat = () => {
  const L = (DB.ingat || []).slice().sort((a, b) => a.hari - b.hari), pre = hariIni().slice(0, 7);
  return kembali('#menu', 'Menu') + '<header class="hdr"><h1>Pengingat tagihan</h1><button class="pil pil-aksi" data-a="tambahIngat">+ Pengingat</button></header><div class="catatan-kecil">Muncul di Ikhtisar 3 hari sebelum jatuh tempo, hilang setelah kamu ketuk Sudah bayar.</div>' +
    (L.length ? '<section class="kartu kartu-tanpa-pad">' + L.map((x) => '<button type="button" class="baris-akun" data-a="ubahIngat" data-id="' + x.id + '">' + kelIkon('Jangka pendek', 'kel-rumah-tagihan', true) + '<span class="isi"><b>' + esc(x.nama) + '</b><span class="teks-redup">Tiap tanggal ' + x.hari + (x.n ? ' \u00b7 ' + rp(x.n) : '') + '</span></span>' + (x.lunas === pre ? '<span class="lencana status-lunas">Sudah bayar</span>' : '') + IC.kanan + '</button>').join('') + '</section>' : '<div class="kosong"><b>Belum ada pengingat</b><button class="tombol tombol-utama" data-a="tambahIngat">Buat pengingat</button></div>');
};
const formIngat = (x) => formLembar(x ? 'Ubah pengingat' : 'Pengingat baru', [{ l: 'Nama', n: 'nama', v: x ? x.nama : '', ph: 'mis. SPayLater' }, { l: 'Tanggal jatuh tempo tiap bulan, 1-28', n: 'hari', v: x ? x.hari : '', ph: 'mis. 25' }, { l: 'Perkiraan nominal (opsional)', n: 'n', num: 1, v: x && x.n ? x.n : '' }], (f) => {
  const nama = f.nama.trim(), h = parseInt(f.hari, 10); if (!nama) return 'Isi nama'; if (!(h >= 1 && h <= 28)) return 'Tanggal 1-28';
  const n = angka(f.n); if (x) Object.assign(x, { nama, hari: h, n }); else { DB.ingat = DB.ingat || []; DB.ingat.push({ id: uid(), nama, hari: h, n, lunas: '' }); }
}, x ? '<button class="tombol tombol-bahaya tombol-penuh" data-a="hapusIngat" data-id="' + x.id + '">Hapus pengingat</button>' : '');
A.tambahIngat = () => formIngat(null);
A.ubahIngat = (el) => formIngat(ingatBy(el.dataset.id));
A.hapusIngat = (el) => { DB.ingat = (DB.ingat || []).filter((x) => x.id !== el.dataset.id); simpan(); tutupLembar(); ulang(); };
A.lunasIngat = (el) => { const x = ingatBy(el.dataset.id); if (x) { x.lunas = hariIni().slice(0, 7); simpan(); ulang(); toast('Ditandai sudah bayar'); } };
/* ---------- Saran realistis dari data sendiri ---------- */
function saranData() {
  const n = new Date(), y = n.getFullYear(), m = n.getMonth(), hr = n.getDate(), hbln = hariDalamBulan(y, m);
  const ent = (t) => cocokEnt(t);
  const bulanData = [];
  for (let k = 1; k <= 3; k++) { const d = new Date(y, m - k, 1), p = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0'); const tx = DB.tx.filter((t) => ent(t) && String(t.tgl).startsWith(p) && isBeban(t)); if (tx.length) bulanData.push({ p, tx, hari: hariDalamBulan(d.getFullYear(), d.getMonth()) }); }
  const kartu = (h) => '<div class="kartu">' + h + '</div>';
  if (!bulanData.length) return kartu('<h2>Saran dari datamu</h2><div class="sub">Belum cukup data. Saran muncul setelah ada beban tercatat di bulan sebelumnya. Makin banyak bulan, makin akurat.</div>');
  const pre = y + '-' + String(m + 1).padStart(2, '0'), kini = DB.tx.filter((t) => ent(t) && String(t.tgl).startsWith(pre) && isBeban(t));
  const grp = (tx) => { const o = {}; tx.forEach((t) => { const g = (KAT[t.kat] || {}).g || 'Lainnya'; o[g] = (o[g] || 0) + t.n; }); return o; };
  const rata = {}; bulanData.forEach((b) => { const o = grp(b.tx); Object.keys(o).forEach((g) => (rata[g] = (rata[g] || 0) + o[g])); }); Object.keys(rata).forEach((g) => (rata[g] /= bulanData.length));
  const sk = grp(kini), frak = hr / hbln, S = [];
  Object.keys(sk).forEach((g) => { const patokan = (rata[g] || 0) * frak; if (patokan > 0 && sk[g] > patokan * 1.2 && sk[g] - patokan >= 50000) S.push({ g, lebih: sk[g] - patokan, pct: Math.round((sk[g] / patokan - 1) * 100), hingga: sk[g] }); });
  S.sort((a, b) => b.lebih - a.lebih);
  const totalRata = bulanData.reduce((s, b) => s + b.tx.reduce((a, t) => a + t.n, 0) / b.hari, 0) / bulanData.length;
  const sisaHari = hbln - hr + 1;
  let h = '<h2>Saran dari datamu</h2><div class="sub" style="margin-bottom:8px">Dibandingkan dengan rata-rata ' + bulanData.length + ' bulan terakhirmu sendiri.</div>';
  h += S.slice(0, 3).map((x) => '<div class="r" style="align-items:flex-start"><span><b>' + esc(x.g) + '</b><br><span class="sub">Sudah ' + rp(x.hingga) + ', sekitar ' + rp(x.lebih) + ' (' + x.pct + '%) di atas kebiasaanmu sampai tanggal ini. Coba kurangi sedikit sisa bulan ini.</span></span></div>').join('') || '<div class="sub">Belum ada kelompok yang menonjol. Pengeluaranmu masih sesuai kebiasaan.</div>';
  h += '<div class="r" style="margin-top:8px"><span>Beban harian biasanya</span><b class="angka">' + rp(Math.round(totalRata)) + '</b></div><div class="sub">Patokan realistis untuk ' + sisaHari + ' hari sisa bulan ini: ' + rp(Math.round(totalRata * sisaHari)) + ' bila mengikuti kebiasaan.</div>';
  h += '<a href="#gaya" class="tombol tombol-sekunder tombol-penuh" style="margin-top:10px;text-align:center;text-decoration:none">Lihat pembagian gaya hidup</a>';
  if (bulanData.length < 2) h += '<div class="catatan-kecil">Baru ' + bulanData.length + ' bulan data. Saran makin akurat setelah 2-3 bulan.</div>';
  return kartu(h);
}


/* ---------- Pembagian gaya hidup (#gaya): turun / aman / ada ruang per kelompok ---------- */
const GY = { y: new Date().getFullYear(), m: new Date().getMonth() };
A.bulanGy = (el) => { GY.m += +el.dataset.d; if (GY.m < 0) { GY.m = 11; GY.y--; } if (GY.m > 11) { GY.m = 0; GY.y++; } ulang(); };
LAYAR.gaya = () => {
  const n = new Date(), berjalan = GY.y === n.getFullYear() && GY.m === n.getMonth(), hbln = hariDalamBulan(GY.y, GY.m), frak = berjalan ? n.getDate() / hbln : 1;
  const grp = (tx) => { const o = {}; tx.forEach((t) => { const g = (KAT[t.kat] || {}).g || 'Lainnya'; o[g] = (o[g] || 0) + t.n; }); return o; };
  const ambil = (y, m) => { const p = y + '-' + String(m + 1).padStart(2, '0'); return DB.tx.filter((t) => cocokEnt(t) && String(t.tgl).startsWith(p) && isBeban(t)); };
  const bln = []; for (let k = 1; k <= 3; k++) { const d = new Date(GY.y, GY.m - k, 1), tx = ambil(d.getFullYear(), d.getMonth()); if (tx.length) bln.push(grp(tx)); }
  const kini = grp(ambil(GY.y, GY.m)), total = Object.values(kini).reduce((a, b) => a + b, 0);
  const rata = {}; bln.forEach((o) => Object.keys(o).forEach((g) => (rata[g] = (rata[g] || 0) + o[g] / bln.length)));
  const G = [...new Set([...Object.keys(kini), ...Object.keys(rata)])].map((g) => { const k = kini[g] || 0, pat = (rata[g] || 0) * frak; let st = 'Belum ada pembanding', w = 'var(--warna-teks-redup)';
    if (bln.length && pat > 0) { const r = k / pat; if (r > 1.2 && k - pat >= 50000) { st = 'Turunkan'; w = 'var(--warna-keluar)'; } else if (r < 0.8 && pat - k >= 50000) { st = 'Ada ruang'; w = 'var(--warna-masuk)'; } else { st = 'Aman'; w = 'var(--warna-aksen)'; } } else if (bln.length && k > 0) { st = 'Baru muncul'; }
    return { g, k, pat, st, w, pct: total ? Math.round(k / total * 100) : 0 }; }).filter((x) => x.k > 0 || x.pat > 0).sort((a, b) => b.k - a.k);
  return kembali('#analis', 'Analis') + '<header class="hdr"><h1>Gaya hidup</h1><div style="display:flex;gap:6px;align-items:center"><button class="ikon-btn" data-a="bulanGy" data-d="-1" aria-label="Bulan sebelumnya">' + IC.kiri + '</button><b style="min-width:84px;text-align:center">' + BLN[GY.m] + ' ' + GY.y + '</b><button class="ikon-btn" data-a="bulanGy" data-d="1" aria-label="Bulan berikutnya">' + IC.kanan + '</button></div></header>' +
    '<div class="catatan-kecil">' + (bln.length ? 'Dibandingkan dengan rata-rata ' + bln.length + ' bulan sebelumnya' + (berjalan ? ', proporsional sampai tanggal ini.' : '.') : 'Belum ada bulan sebelumnya untuk dibandingkan.') + '</div>' +
    bagiKartu(GY.y, GY.m, frak) +
    (G.length ? '<div class="kartu">' + G.map((x) => '<div style="padding:10px 0;border-bottom:1px solid var(--warna-garis)"><div class="r" style="border:0;padding:0"><b>' + esc(x.g) + '</b><span style="color:' + x.w + ';font-weight:600;font-size:13px">' + x.st + '</span></div>' + batangT(Math.min(100, x.pct), x.w) + '<div class="r" style="border:0;padding:0"><span class="angka">' + rp(x.k) + ' · ' + x.pct + '%</span><span class="sub">' + (x.pat ? 'biasanya ' + rp(Math.round(x.pat)) : '') + '</span></div></div>').join('') + '</div>' : '<div class="kosong"><b>Belum ada beban di bulan ini</b></div>');
};
/* ---------- Pembagian uang bulanan (persen) di layar Gaya hidup ---------- */
const POS_KEB = ['Belanja bulanan', 'Transportasi', 'Rumah & tagihan', 'Kesehatan', 'Pendidikan & anak', 'Pajak & negara', 'Keuangan & bank'];
const POS_SEN = ['Makan & minum di luar', 'Belanja pribadi', 'Hiburan & gaya hidup', 'Sosial, keluarga & ibadah'];
const bagiAtur = () => DB.bagi || { k: 50, t: 20, s: 30 };
function bagiKartu(y, m, frak) {
  const B = bagiAtur(), p = y + '-' + String(m + 1).padStart(2, '0'), tx = DB.tx.filter((t) => cocokEnt(t) && String(t.tgl).startsWith(p));
  const masuk = tx.filter((t) => t.tipe === 'pendapatan').reduce((a, t) => a + t.n, 0), bb = tx.filter(isBeban);
  const kebut = bb.filter((t) => POS_KEB.includes((KAT[t.kat] || {}).g)).reduce((a, t) => a + t.n, 0), seneng = bb.filter((t) => POS_SEN.includes((KAT[t.kat] || {}).g)).reduce((a, t) => a + t.n, 0);
  const head = '<div class="r" style="border:0;padding:0"><h2>Pembagian uang bulanan</h2><button class="pil" data-a="aturBagi">' + B.k + '/' + B.t + '/' + B.s + '</button></div>';
  if (!masuk) return '<div class="kartu">' + head + '<div class="sub">Belum ada pendapatan di bulan ini, jadi jatah belum bisa dihitung. Atur persen: kebutuhan / tabungan / senang-senang.</div></div>';
  const jk = masuk * B.k / 100, jt = masuk * B.t / 100, js = masuk * B.s / 100, tab = masuk - kebut - seneng;
  const baris = (nama, jatah, pakai, pesan, warna) => '<div style="padding:8px 0"><div class="r" style="border:0;padding:0"><b>' + nama + '</b><span style="color:' + warna + ';font-weight:600;font-size:13px">' + pesan + '</span></div>' + batangT(jatah ? Math.min(100, Math.round(Math.max(pakai, 0) / jatah * 100)) : 0, warna) + '<div class="r" style="border:0;padding:0"><span class="angka">' + rp(Math.max(pakai, 0)) + '</span><span class="sub">jatah ' + rp(Math.round(jatah)) + '</span></div></div>';
  const rk = kebut / (jk * frak || 1), rs = seneng / (js * frak || 1);
  const pk = rk > 1 ? ['Kebutuhan lewat jatah', 'var(--warna-keluar)'] : rk < 0.7 ? ['Bisa ditambah ke tabungan', 'var(--warna-masuk)'] : ['Sesuai jatah', 'var(--warna-aksen)'];
  const ps = rs > 1 ? ['Gaya hidup lewat, turunkan', 'var(--warna-keluar)'] : rs < 0.7 ? ['Masih longgar', 'var(--warna-masuk)'] : ['Sesuai jatah', 'var(--warna-aksen)'];
  const pt = tab >= jt * frak ? ['Tabungan sesuai target', 'var(--warna-masuk)'] : ['Kurang ' + rp(Math.round(jt * frak - tab)), 'var(--warna-keluar)'];
  return '<div class="kartu">' + head + '<div class="sub">Dari pendapatan ' + rp(masuk) + ' bulan ini. Tabungan = pendapatan dikurangi kebutuhan dan senang-senang.</div>' +
    baris('Kebutuhan ' + B.k + '%', jk, kebut, pk[0], pk[1]) + baris('Tabungan ' + B.t + '%', jt, tab, pt[0], pt[1]) + baris('Senang-senang ' + B.s + '%', js, seneng, ps[0], ps[1]) + '<button class="tombol tombol-sekunder tombol-penuh" data-a="previewBagi" style="margin-top:6px">Jadikan batas anggaran kelompok</button></div>';
}
A.aturBagi = () => { const B = bagiAtur(); formLembar('Pembagian uang bulanan', [{ l: 'Kebutuhan (%)', n: 'k', v: B.k }, { l: 'Tabungan (%)', n: 't', v: B.t }, { l: 'Senang-senang (%)', n: 's', v: B.s }], (f) => {
  const k = parseInt(f.k, 10), t = parseInt(f.t, 10), s2 = parseInt(f.s, 10); if ([k, t, s2].some((x) => !(x >= 0 && x <= 100))) return 'Isi angka 0-100'; if (k + t + s2 !== 100) return 'Total harus 100 (sekarang ' + (k + t + s2) + ')';
  DB.bagi = { k, t, s: s2 };
}, '<div class="catatan-kecil">Kebutuhan: belanja bulanan, transportasi, rumah &amp; tagihan, kesehatan, pendidikan, pajak, bank. Senang-senang: makan di luar, belanja pribadi, hiburan, sosial.</div>'); };


/* persen -> batas anggaran per kelompok */
function hitungBagiAng() {
  const B = bagiAtur(), n = new Date(); let basis = 0, asal = '';
  for (let k = 0; k <= 3 && !basis; k++) { const d = new Date(n.getFullYear(), n.getMonth() - k, 1), p = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0'); basis = DB.tx.filter((t) => t.tipe === 'pendapatan' && String(t.tgl).startsWith(p)).reduce((a, t) => a + t.n, 0); asal = BLN[d.getMonth()] + ' ' + d.getFullYear(); }
  if (!basis) return null;
  const rata = (g) => { let tot = 0; for (let k = 1; k <= 3; k++) { const d = new Date(n.getFullYear(), n.getMonth() - k, 1); tot += belanjaKel(g, d.getFullYear(), d.getMonth()); } return tot / 3; };
  const hasil = [];
  [[POS_KEB, B.k], [POS_SEN, B.s]].forEach(([gs, persen]) => { const jatah = basis * persen / 100, w = gs.map(rata), sum = w.reduce((a, b) => a + b, 0); gs.forEach((g, i) => hasil.push([g, Math.round((sum > 0 ? jatah * w[i] / sum : jatah / gs.length) / 1000) * 1000])); });
  return { basis, asal, hasil };
}
A.previewBagi = () => {
  const r = hitungBagiAng(); if (!r) return toast('Belum ada pendapatan untuk dihitung');
  bukaLembar('<div class="pegangan"></div><div class="lb-atas"><button data-a="tutup">Batal</button><b>Batas anggaran</b><span style="width:48px"></span></div><div class="badan"><div class="catatan-kecil">Dari pendapatan ' + esc(r.asal) + ' (' + rp(r.basis) + '). Jatah tiap pos dibagi ke kelompok sesuai kebiasaan belanjamu 3 bulan terakhir, atau rata bila belum ada data. Batas lama di kelompok ini akan diganti. Kelompok tanpa riwayat belanja tidak diberi batas.</div><div class="kartu">' + r.hasil.filter((x) => x[1] > 0).map(([g, n]) => '<div class="r"><span>' + esc(g) + '</span><b class="angka">' + rp(n) + '</b></div>').join('') + '</div><button class="tombol tombol-utama tombol-penuh" data-a="terapkanBagi" style="min-height:52px">Terapkan</button></div>');
};
A.terapkanBagi = () => { const r = hitungBagiAng(); if (!r) return; DB.angKel = DB.angKel || {}; r.hasil.forEach(([g, n]) => { if (n > 0) DB.angKel[g] = n; }); simpan(); tutupLembar(); ulang(); toast('Batas anggaran kelompok diperbarui'); };

/* Safari iPad bisa menggeser sheet ke samping saat fokus: kunci scroll horizontal */
document.addEventListener('scroll', (e) => { const t = e.target; if (t && t.nodeType === 1 && t.scrollLeft && (t.classList.contains('badan') || t.classList.contains('lembar-isi') || t.id === 'lembar')) t.scrollLeft = 0; }, true);

/* ==================== IKHTISAR (HOME) ==================== */
const HOME = { semua: false };
A.semuaPerhatian = () => { HOME.semua = !HOME.semua; ulang(); };
const kataTempo = (h) => (h < 0 ? 'Lewat ' + -h + ' hari' : h === 0 ? 'Jatuh tempo hari ini' : 'Jatuh tempo ' + h + ' hari lagi');
// semua hal yang menunggu tindakan dikumpulkan di satu kartu, yang paling mendesak di atas
function perluPerhatian() {
  const kini = hariIni(), d = new Date(), pre = kini.slice(0, 7), hr = d.getDate(), akhir = hariDalamBulan(d.getFullYear(), d.getMonth()), L = [];
  Object.values(bukuPihak()).forEach((x) => { if (!(x.sisa > 0) || !x.janji) return; const u = selisihHari(kini, x.janji); if (u <= 3) L.push({ u, ik: x.arah === 'utang' ? 'Bayar utang' : 'Terima piutang', kel: x.arah === 'utang' ? 'kel-liabilitas-piutang' : 'kel-pendapatan', j: (x.arah === 'utang' ? 'Bayar ' : 'Tagih ') + x.pihak, s: kataTempo(u) + ' \u00b7 ' + rp(x.sisa), href: '#pihak/' + x.arah + '/' + encodeURIComponent(x.pihak) }); });
  (DB.ingat || []).forEach((x) => { const u = Math.min(x.hari, akhir) - hr; if (x.lunas !== pre && u <= 3) L.push({ u, ik: 'Jangka pendek', kel: 'kel-rumah-tagihan', j: x.nama, s: kataTempo(u) + (x.n ? ' \u00b7 ' + rp(x.n) : ''), a: ['lunasIngat', x.id, 'Sudah bayar'] }); });
  (DB.meter || []).forEach((m) => { if (!m.hari) return; const u = Math.min(m.hari, akhir) - hr; if (u <= 3 && !DB.tx.some((t) => t.meter === m.id && String(t.tgl).startsWith(pre))) L.push({ u, ik: 'Air', kel: 'kel-keuangan-bank', j: 'Air ' + m.nama, s: 'Tagihan tanggal ' + m.hari + ' belum dicatat', a: ['catatMeter', m.id, 'Catat'] }); });
  const cad = DB.cadTgl ? Math.floor((Date.now() - DB.cadTgl) / 864e5) : null;
  if (DB.tx.length && (cad === null || cad >= 7)) L.push({ u: 90, ik: 'Deposito', kel: 'kel-penyesuaian', j: 'Simpan cadangan', s: cad === null ? 'Belum pernah. Data hanya ada di perangkat ini.' : 'Terakhir ' + cad + ' hari lalu', a: ['cadangan', '', 'Simpan'] });
  return L.sort((a, b) => a.u - b.u);
}
function kartuPerhatian() {
  const L = perluPerhatian(); if (!L.length) return ''; const tampil = HOME.semua ? L : L.slice(0, 3);
  return '<section class="kartu kartu-tanpa-pad perhatian"><div class="kepala-kartu"><h2 class="judul-bagian">Perlu dilakukan</h2><span class="hitung">' + L.length + '</span></div>' + tampil.map((x) => { const isi = kelIkon(x.ik, x.kel, true) + '<span class="isi"><b>' + esc(x.j) + '</b><span class="teks-redup' + (x.u < 0 ? ' minus' : '') + '">' + esc(x.s) + '</span></span>'; return x.href ? '<a class="baris-akun" href="' + x.href + '">' + isi + IC.kanan + '</a>' : '<div class="baris-akun">' + isi + '<button type="button" class="pil kecil" data-a="' + x.a[0] + '" data-id="' + esc(x.a[1]) + '">' + x.a[2] + '</button></div>'; }).join('') +
    (L.length > 3 ? '<button type="button" class="baris-lagi" data-a="semuaPerhatian">' + (HOME.semua ? 'Ringkas' : 'Lihat ' + (L.length - 3) + ' lagi') + '</button>' : '') + '</section>';
}
function kartuRekening() {
  const u = uangSaya(); if (!(u.titip > 0)) return '';
  const R = (a, b, t) => '<div class="r"><span>' + (t ? '<b>' + a + '</b>' : a) + '</span><b>' + rp(b) + '</b></div>';
  return '<details class="kartu lipat" ' + (HOME.rek ? 'open' : '') + ' id="rekHome"><summary><span class="isi"><span class="nama">Aman dipakai</span><span class="catatan-kecil">Di luar uang titipan' + (u.tempo ? ' dan tagihan 7 hari' : '') + '</span></span><b class="angka-v' + (u.aman < 0 ? ' minus' : '') + '">' + rp(u.aman) + '</b><svg class="svg-i" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></summary><div class="lipat-isi rapat-r">' + R('Total saldo', u.kas) + R('Uang titipan orang lain', -u.titip) + R('Uang saya', u.saya, 1) + (u.tempo ? R('Tagihan 7 hari ke depan', -u.tempo) : '') + '</div></details>';
}
document.addEventListener('toggle', (e) => { if (e.target && e.target.id === 'rekHome') HOME.rek = e.target.open; }, true);
function kartuJatah() {
  if (entProyek(DB.ent)) return kartuProyek();
  const now = new Date(), kini = hariIni(), sisaHari = hariDalamBulan(now.getFullYear(), now.getMonth()) - now.getDate() + 1;
  const tb = txBulan(now.getFullYear(), now.getMonth()).filter(isBeban).filter(masukJatah), sebelum = jumlah(tb, (t) => t.tgl < kini), hi = jumlah(tb, (t) => t.tgl === kini);
  if (!ANG()) return '<section class="kartu tumpuk"><h2 class="judul-bagian">Jatah hari ini</h2><div class="catatan-kecil">Isi anggaran sebulan, nanti jatah belanja per hari dihitung sendiri.</div><button class="pil" data-a="aturAnggaran" style="align-self:flex-start">Isi anggaran</button></section>';
  const jatah = Math.max(0, (ANG() - sebelum) / sisaHari), lewat = hi > jatah;
  return '<a href="#harian" class="kartu tumpuk"><div class="baris-j"><h2 class="judul-bagian">Jatah hari ini</h2>' + IC.kanan + '</div><div class="angka-besar' + (lewat ? ' minus' : '') + '"><span class="kata">' + (lewat ? 'Lewat' : 'Sisa') + '</span> ' + rp(Math.abs(jatah - hi)) + '</div><div class="progres-trek"><div class="progres-isi" style="width:' + (jatah ? Math.min(100, hi / jatah * 100) : hi ? 100 : 0) + '%;background:var(' + (lewat ? '--warna-keluar' : '--warna-aksen') + ')"></div></div><div class="catatan-kecil">Terpakai ' + rp(hi) + ' dari ' + rp(jatah) + '</div></a>';
}
LAYAR.ikhtisar = () => {
  const now = new Date(), kini = hariIni(), p = posisi(), awalBln = kini.slice(0, 8) + '01', akhirLalu = tambahHari(awalBln, -1);
  const pl = akhirLalu >= DB.mulai ? posisi(akhirLalu) : null, sel = pl ? p.ekuitas - pl.ekuitas : 0;
  const tb = txBulan(now.getFullYear(), now.getMonth()), pend = jumlah(tb, (t) => t.tipe === 'pendapatan'), beb = jumlah(tb, isBeban), sub = jumlah(tb, (t) => t.tipe === 'subsidi');
  const kepala = '<header class="hdr"><div><div class="tgl">' + tglPanjang(kini) + '</div><h1>RY FINANCE</h1></div><span class="pilih-bulan"><button class="ikon-btn" data-a="sembunyi" aria-label="' + (DB.sembunyi ? 'Tampilkan' : 'Sembunyikan') + ' nominal">' + (DB.sembunyi ? IC.mataX : IC.mata) + '</button><a href="#pengaturan" class="ikon-btn" aria-label="Pengaturan">' + IC.atur + '</a></span></header>' + sakelarEnt();
  const hero = '<section class="kartu-hero" aria-label="Ekuitas bersih"><div class="baris-j"><span class="hero-label">Ekuitas bersih</span>' + (pl ? '<span class="hero-pill ' + (sel >= 0 ? 'naik' : 'turun') + '">' + (sel >= 0 ? '\u25b2 ' : '\u25bc ') + (DB.sembunyi ? '\u2022\u2022\u2022' : rpK(Math.abs(sel))) + ' bulan ini</span>' : '') + '</div><div class="hero-angka ' + kelasAngka(p.ekuitas) + '">' + rp(p.ekuitas) + '</div><div class="hero-kaki"><a class="hero-sub" href="#aset"><span class="hero-sub-label">Total aset</span><span class="hero-sub-nilai">' + rp(p.aset) + '</span></a><a class="hero-sub" href="#liabilitas" data-a="keArahUtang"><span class="hero-sub-label">Total liabilitas</span><span class="hero-sub-nilai">' + rp(p.liab) + '</span></a></div></section>';
  if (!DB.tx.length) return kepala + hero + '<section class="kartu kartu-tanpa-pad"><div class="kepala-kartu"><h2 class="judul-bagian">Mulai di sini</h2></div><a class="baris-akun" href="#akun">' + kelIkon('Kartu kredit', 'kel-keuangan-bank', true) + '<span class="isi"><b>1. Isi saldo awal akun</b><span class="teks-redup">Ketuk akunnya, lalu Ubah</span></span>' + IC.kanan + '</a><button type="button" class="baris-akun" data-a="tambah">' + kelIkon('Gaji', 'kel-pendapatan', true) + '<span class="isi"><b>2. Catat transaksi pertama</b><span class="teks-redup">Atau ketuk tombol + kapan saja</span></span>' + IC.kanan + '</button><button type="button" class="baris-akun" data-a="aturAnggaran">' + kelIkon('Penyesuaian', 'kel-penyesuaian', true) + '<span class="isi"><b>3. Isi anggaran bulanan</b><span class="teks-redup">Supaya jatah harian muncul</span></span>' + IC.kanan + '</button></section>';
  const AK = AKN().map((a) => [a, saldoAkun(a.id)]), isi = AK.filter(([, s]) => s), tampil = (isi.length ? isi : AK).slice(0, 5), jenisAkun = { tunai: 'Tunai', bank: 'Bank', ewallet: 'E-wallet', kredit: 'Kredit' };
  const musimSPT = [11, 0, 1, 2].includes(now.getMonth()), skor = musimSPT ? skorSPT(now.getMonth() === 11 ? now.getFullYear() : now.getFullYear() - 1).skor : 0;
  return kepala + hero + kartuPerhatian() +
    '<div class="dua-kolom"><a href="#rekap" class="kartu tumpuk"><div class="baris-j"><h2 class="judul-bagian">' + BULAN[now.getMonth()] + '</h2>' + IC.kanan + '</div><div class="rapat-r"><div class="r"><span>Pendapatan</span><b class="plus">' + rp(pend) + '</b></div><div class="r"><span>Beban</span><b class="minus">' + rp(beb) + '</b></div><div class="r"><span>Surplus</span><b>' + rp(pend - beb) + '</b></div></div>' + (sub ? '<div class="catatan-kecil">Di luar itu, ' + rp(sub) + ' dibayar pihak lain.</div>' : '') + '</a>' + kartuJatah() + '</div>' +
    kartuRekening() +
    '<div class="tumpuk"><div class="baris-j"><h2 class="judul-bagian">Pintasan</h2><button type="button" class="tautan-kecil" data-a="aturPintas">Ubah</button></div><nav class="kisi-pintasan" aria-label="Pintasan">' + pintHTML() + '</nav></div>' +
    '<div class="tumpuk"><div class="baris-j"><h2 class="judul-bagian">Akun</h2><a href="#akun" class="tautan-kecil">Lihat semua (' + AK.length + ')</a></div><section class="kartu kartu-tanpa-pad">' + (tampil.length ? tampil.map(([a, s]) => '<a class="baris-akun" href="#buku/' + a.id + '">' + kelIkon(a.jenis === 'tunai' ? 'Gaji' : a.jenis === 'kredit' ? 'Kartu kredit' : a.jenis === 'ewallet' ? 'Isi e-wallet' : 'Biaya admin', 'kel-keuangan-bank', true) + '<span class="isi"><b>' + esc(a.nama) + '</b><span class="teks-redup">' + jenisAkun[a.jenis] + (DB.ent === 'semua' && ENTS().length > 1 ? ' \u00b7 ' + esc(namaEnt(a.ent || 'pribadi')) : '') + '</span></span><span class="angka-v' + (s < 0 ? ' minus' : '') + '">' + rp(s) + '</span></a>').join('') : '<div class="baris-akun"><span class="teks-redup">Belum ada akun di entitas ini.</span></div>') + '</section></div>' +
    (musimSPT ? '<a href="#pajak" class="kartu baris-lebar"><span class="donat kecil" style="background:conic-gradient(var(--warna-aksen) ' + skor * 3.6 + 'deg,var(--warna-permukaan-2) 0)"><span class="tengah">' + skor + '%</span></span><span class="isi"><b>Kesiapan SPT</b><span class="catatan-kecil">Lengkapi bukti, harta, dan utang sebelum lapor</span></span>' + IC.kanan + '</a>' : '');
};

/* ==================== PENGATURAN: daftar, lalu satu layar per topik ==================== */
A.talanganSaklar = () => { DB.talanganOff = !DB.talanganOff; simpan(); ulang(); };
const PENG = {
  anggaran: ['Anggaran & gajian', 'Penyesuaian', 'kel-penyesuaian', () => (ANG('semua') ? rp(ANG('semua')) + ' per bulan' : 'Belum diisi') + ' \u00b7 gajian tanggal ' + DB.gajian, () => {
    DB.anggE = DB.anggE || {}; ENTS().forEach((e) => { UCB['setAng_' + e.id] = (n) => { DB.anggE[e.id] = n; simpan(); }; }); UCB.setBatas = (n) => { DB.batasKeinginan = n; simpan(); };
    return '<section class="kartu tumpuk-lega">' + ENTS().map((e) => bidang((e.proyek ? 'Target dana proyek' : 'Anggaran belanja harian sebulan') + ' \u00b7 ' + esc(e.nama), uangHTML('setAng_' + e.id, anggE(e.id), { label: 'Anggaran ' + e.nama }))).join('') + bidang('Batas belanja keinginan sebulan', uangHTML('setBatas', DB.batasKeinginan || 0, { label: 'Batas belanja keinginan' }), 'boleh kosong') + '</section>' +
      '<section class="kartu"><div class="kisi-2">' + bidang('Tanggal gajian', '<input class="input-teks" inputmode="numeric" value="' + DB.gajian + '" data-i="setGajian">') + bidang('Mulai pembukuan', tglHTML(DB.mulai, { i: 'setMulai' })) + '</div></section><div class="catatan-kecil">Perubahan langsung tersimpan.</div>'; }],
  harian: ['Jatah harian', 'Belanja dapur', 'kel-belanja-bulanan', () => 'Pilih belanja yang dihitung ke jatah', () => kartuHarian()],
  entitas: ['Entitas', 'Properti', 'kel-usaha-lp', () => ENTS().map((e) => e.nama).join(', '), () => kartuEnt() + (ENTS().some((e) => e.jenis === 'usaha') ? '<section class="kartu">' + saklar('talanganSaklar', !DB.talanganOff, 'Talangi otomatis', 'Kalau akun usaha minus, kekurangannya dicatat sebagai uang pribadimu yang dipinjam usaha.') + '</section>' : '') + kartuPindah()],
  tampilan: ['Tampilan & keamanan', 'Kacamata', 'kel-transportasi', () => (DB.pin ? 'PIN aktif' : 'PIN belum dipasang'), () => '<section class="kartu kartu-saklar">' + saklar('sembunyi', DB.sembunyi, 'Sembunyikan nominal', 'Semua angka jadi titik-titik') + saklar('aturPin', !!DB.pin, 'Kunci PIN', DB.pin ? 'Diminta tiap app dibuka' : '4 sampai 8 angka') + '</section><section class="kartu kartu-tanpa-pad"><button type="button" class="baris-akun" data-a="aturPintas">' + kelIkon('Penyesuaian', 'kel-penyesuaian', true) + '<span class="isi"><b>Pintasan di Ikhtisar</b><span class="teks-redup">' + esc(daftarPintas().join(', ')) + '</span></span>' + IC.kanan + '</button></section>'],
  cadangan: ['Cadangan & data', 'Deposito', 'kel-pajak-negara', () => (DB.cadTgl ? 'Terakhir disimpan ' + tglPendek(isoTgl(new Date(DB.cadTgl))) : 'Belum pernah disimpan'), () => '<section class="kartu tumpuk"><h2 class="judul-bagian">File cadangan</h2><div class="catatan-kecil">Data hanya ada di perangkat ini. Simpan filenya ke iCloud Drive minimal seminggu sekali, juga sebelum ganti iPad atau menghapus app.</div><div class="kisi-2"><button class="tombol tombol-utama" data-a="cadangan">Simpan cadangan</button><button class="tombol tombol-sekunder" data-a="impor">Pulihkan dari file</button></div></section>' +
    '<section class="kartu tumpuk"><h2 class="judul-bagian">Salinan harian di perangkat</h2><div class="catatan-kecil">Dibuat sendiri tiap hari, disimpan ' + SNAP.maks + ' hari. Berguna kalau salah hapus.</div><div class="rapat-r">' + (SNAP.daftar.length ? SNAP.daftar.slice(0, 7).map((x) => '<div class="r"><span>' + esc(x.k === 'sebelum-pulih' ? 'Sebelum dipulihkan' : tglPendek(x.k) + ' ' + x.k.slice(0, 4)) + ' <span class="teks-redup">' + x.n + ' transaksi</span></span><button class="pil kecil" data-a="snapPulih" data-k="' + esc(x.k) + '">Pulihkan</button></div>').join('') : '<div class="catatan-kecil">Belum ada. Muncul setelah ada data.</div>') + '</div></section>' +
    '<section class="kartu tumpuk"><h2 class="judul-bagian">Ekspor</h2><div class="kisi-2"><button class="tombol tombol-sekunder" data-a="eksporCSV">Semua jurnal (CSV)</button><a class="tombol tombol-sekunder" href="#rekap">Rekap Excel / PDF</a></div></section>'],
  siri: ['Catat lewat Siri', 'Musik', 'kel-hiburan', () => 'Ucapkan \u201ccatat 25 ribu makan\u201d', () => '<section class="kartu tumpuk"><h2 class="judul-bagian">Cara memasang</h2><ol class="langkah"><li>Buka app Pintasan (Shortcuts), buat pintasan baru.</li><li>Tambah aksi \u201cMinta Masukan\u201d (teks).</li><li>Tambah aksi \u201cBuka URL\u201d, isi alamat di bawah.</li><li>Beri nama \u201cCatat uang\u201d, lalu panggil lewat Siri.</li></ol><code class="kode">' + esc(location.origin + location.pathname) + '#catat?q=[Masukan]</code></section>'],
};
LAYAR.pengaturan = ([k]) => {
  if (k && PENG[k]) return kembali('#pengaturan', 'Pengaturan') + '<header class="hdr"><h1>' + esc(PENG[k][0]) + '</h1></header>' + PENG[k][4]();
  return kembali('#ikhtisar', 'Ikhtisar') + '<header class="hdr"><h1>Pengaturan</h1></header><section class="kartu kartu-tanpa-pad">' + Object.entries(PENG).map(([id, x]) => '<a class="baris-akun" href="#pengaturan/' + id + '">' + kelIkon(x[1], x[2], true) + '<span class="isi"><b>' + esc(x[0]) + '</b><span class="teks-redup">' + esc(x[3]()) + '</span></span>' + IC.kanan + '</a>').join('') + '</section><div class="catatan-kecil versi">RY FINANCE \u00b7 rilis ryf-38 \u00b7 ' + DB.tx.length + ' transaksi</div>';
};

/* ==================== LAPORAN: empat bagian ==================== */
LAP.t = 'laba'; A.tabLap = (el) => { LAP.t = el.dataset.t; ulang(); };
const segTab = (aksi, pilih, L, ket) => '<div class="segmen" role="tablist" aria-label="' + (ket || 'Bagian') + '">' + L.map(([k, n]) => '<button type="button" role="tab" data-a="' + aksi + '" data-t="' + k + '" data-k="' + k + '" aria-selected="' + (pilih === k) + '">' + n + '</button>').join('') + '</div>';
LAYAR.laporan = () => {
  const y = LAP.y, tx = TXE().filter((t) => t.tgl.startsWith(y + '-')), kini = hariIni(), akhir = y + '-12-31' < kini ? y + '-12-31' : kini;
  const R = (a, b, t) => '<div class="r"><span>' + (t ? '<b>' + a + '</b>' : a) + '</span><b>' + rp(b) + '</b></div>';
  const tahun = []; for (let t = +DB.mulai.slice(0, 4); t <= new Date().getFullYear(); t++) tahun.push(t);
  const h = kembali('#menu', 'Menu') + '<header class="hdr"><h1>Laporan ' + y + '</h1>' + (tahun.length > 1 ? '<div class="deret-chip satu-baris">' + tahun.map((t) => '<button class="chip" data-a="tahunLap" data-y="' + t + '" aria-pressed="' + (t === y) + '">' + t + '</button>').join('') + '</div>' : '') + '</header>' + sakelarEnt() + segTab('tabLap', LAP.t, [['laba', 'Laba rugi'], ['neraca', 'Neraca'], ['arus', 'Arus kas'], ['besar', 'Terbesar']]);
  if (LAP.t === 'neraca') {
    const p = posisi(akhir), bln = []; for (let m = 0; m < 12; m++) { const a = y + '-' + pad2(m + 1) + '-' + pad2(hariDalamBulan(y, m)); if (a < DB.mulai || a.slice(0, 7) > kini.slice(0, 7)) continue; bln.push([BLN[m], posisi(a > kini ? kini : a).ekuitas]); }
    const mx = Math.max(1, ...bln.map((x) => Math.abs(x[1])));
    return h + '<div class="dua-kolom"><section class="kartu"><h2 class="judul-bagian">Aset</h2><div class="rapat-r">' + R('Kas &amp; bank', p.kas) + R('Piutang', p.piutang) + R('Aset lain', p.asetLain) + R('Total aset', p.aset, 1) + '</div></section><section class="kartu"><h2 class="judul-bagian">Liabilitas &amp; ekuitas</h2><div class="rapat-r">' + R('Utang', p.utang) + R('Kartu kredit &amp; paylater', Math.max(0, -p.kredit)) + R('Ekuitas', p.ekuitas) + R('Total', p.utang + Math.max(0, -p.kredit) + p.ekuitas, 1) + '</div></section></div>' +
      '<div class="catatan-kecil">Posisi per ' + tglPendek(akhir) + ' ' + y + '.</div><section class="kartu tumpuk"><h2 class="judul-bagian">Ekuitas tiap akhir bulan</h2>' + (bln.length ? bln.map(([n, v]) => '<div class="batang-baris"><span>' + n + '</span><div class="progres-trek"><div class="progres-isi" style="width:' + Math.abs(v) / mx * 100 + '%;background:var(' + (v < 0 ? '--warna-keluar' : '--grafik-ekuitas') + ')"></div></div><b class="angka">' + rp(v) + '</b></div>').join('') : '<div class="catatan-kecil">Belum ada data.</div>') + '</section>';
  }
  if (LAP.t === 'arus') {
    const P = {}; ENTS().forEach((e) => (P[e.id] = { tot: 0 }));
    DB.tx.filter((t) => String(t.tgl).startsWith(y + '-')).forEach((t) => {
      let k; if (t.tipe === 'pendapatan') k = 'Pendapatan'; else if (t.tipe === 'beban') k = isBeban(t) || t.susutAset ? 'Beban' : 'Beli aset'; else if (t.tipe === 'liab') k = 'Utang & piutang';
      else if (t.tipe === 'mutasi') { if (entAkun(t.akun) === entAkun(t.ke)) return; k = { prive: 'Prive', setoran: 'Setoran modal', antar: 'Mutasi antar entitas' }[jenisMutasi(t.akun, t.ke)]; } else return;
      efek(t).forEach(([ak, v]) => { const o = P[entAkun(ak)]; if (o) { o[k] = (o[k] || 0) + v; o.tot += v; } });
    });
    const ES = ENTS().filter((e) => DB.ent === 'semua' || entCocokF(DB.ent, e.id));
    const ak = AKN().map((a) => { let m = 0, k = 0; tx.forEach((t) => efek(t).forEach(([i, v]) => { if (i === a.id) { if (v > 0) m += v; else k -= v; } })); return [a, m, k]; }).filter((x) => x[1] || x[2]);
    return h + '<div class="dua-kolom">' + ES.map((e) => { const o = P[e.id]; return '<section class="kartu"><h2 class="judul-bagian">' + esc(e.nama) + '</h2><div class="rapat-r">' + ['Pendapatan', 'Beban', 'Beli aset', 'Utang & piutang', 'Prive', 'Setoran modal', 'Mutasi antar entitas'].filter((k) => o[k]).map((k) => R(k.replace('&', '&amp;'), o[k])).join('') + R('Perubahan saldo', o.tot, 1) + '</div></section>'; }).join('') + '</div>' +
      '<section class="kartu"><h2 class="judul-bagian">Per akun</h2><div class="rapat-r">' + (ak.length ? ak.map(([a, m, k]) => '<div class="r"><span>' + esc(a.nama) + '</span><span class="dua-angka"><b class="plus">+ ' + rp(m) + '</b><b class="minus">\u2212 ' + rp(k) + '</b></span></div>').join('') : '<div class="catatan-kecil">Belum ada uang bergerak.</div>') + '</div></section>';
  }
  if (LAP.t === 'besar') { const top = tx.filter((t) => isBeban(t) && !t.susutAset).sort((a, b) => b.n - a.n).slice(0, 15); return h + '<section class="kartu kartu-tanpa-pad">' + (top.length ? top.map((t) => barisTx(t)).join('') : '<div class="kosong">Belum ada beban.</div>') + '</section>'; }
  const J = (f) => jumlah(tx, f), pend = J((t) => t.tipe === 'pendapatan' && t.pajak === 'P'), pendL = J((t) => t.tipe === 'pendapatan' && t.pajak !== 'P'), sub = J((t) => t.tipe === 'subsidi');
  const bu = J((t) => isBeban(t) && t.pajak === 'B'), bw = J((t) => isBeban(t) && (t.prio || 3) >= 4 && t.pajak !== 'B'), bk = J((t) => isBeban(t) && (t.prio || 3) <= 3 && t.pajak !== 'B');
  const g = {}; tx.filter(isBeban).forEach((t) => { const k = (KAT[t.kat] || {}).g || 'Lain'; g[k] = (g[k] || 0) + t.n; }); const ge = Object.entries(g).sort((a, b) => b[1] - a[1]), tot = ge.reduce((s, x) => s + x[1], 0) || 1;
  const B = BLN.map((n, m) => { const a = tx.filter((t) => +t.tgl.slice(5, 7) === m + 1); return [n, jumlah(a, (t) => t.tipe === 'pendapatan'), jumlah(a, isBeban), y + '-' + pad2(m + 1)]; }).filter((x) => x[3] >= DB.mulai.slice(0, 7) && x[3] <= kini.slice(0, 7)), mx = Math.max(1, ...B.flatMap((x) => [x[1], x[2]]));
  return h + '<section class="kartu"><h2 class="judul-bagian">Laba rugi</h2><div class="rapat-r">' + R('Pendapatan usaha &amp; kerja', pend) + (pendL ? R('Pendapatan lain-lain', pendL) : '') + (bu ? R('Beban usaha', -bu) : '') + R('Beban kebutuhan (wajib &amp; penting)', -bw) + R('Beban gaya hidup', -bk) + (sub ? R('Pendapatan tidak langsung', sub) + R('Beban dibayar pihak lain', -sub) : '') + R(pend + pendL - bu - bw - bk < 0 ? 'Defisit' : 'Surplus', pend + pendL - bu - bw - bk, 1) + '</div></section>' +
    '<section class="kartu tumpuk"><h2 class="judul-bagian">Pendapatan dan beban per bulan</h2>' + (B.length ? B.map(([n, p, b]) => '<div class="batang-baris dua"><span>' + n + '</span><div><div class="progres-trek"><div class="progres-isi" style="width:' + p / mx * 100 + '%;background:var(--grafik-pendapatan)"></div></div><div class="progres-trek"><div class="progres-isi" style="width:' + b / mx * 100 + '%;background:var(--grafik-beban)"></div></div></div><span class="dua-angka"><b class="plus">' + rp(p) + '</b><b class="minus">' + rp(b) + '</b></span></div>').join('') : '<div class="catatan-kecil">Belum ada data.</div>') + '</section>' +
    '<section class="kartu tumpuk"><h2 class="judul-bagian">Beban per kelompok</h2>' + (ge.length ? ge.map(([k, v]) => '<div><div class="baris-j teks-md"><span>' + esc(k) + '</span><span class="angka">' + rp(v) + ' <span class="teks-redup">' + Math.round(v / tot * 100) + '%</span></span></div><div class="progres-trek"><div class="progres-isi" style="width:' + v / ge[0][1] * 100 + '%;background:' + warnaKel(k) + '"></div></div></div>').join('') : '<div class="catatan-kecil">Belum ada beban.</div>') + '</section>';
};

/* ---------- catat utang/piutang: sisa pihak + isi semua ---------- */
function isiSisaPihak() {
  const w = $('#sisaPihak'); if (!w) return; const bayar = CT.aksi === 'utang_bayar', p = (bayar || CT.aksi === 'piutang_terima') && bukuPihak()[(bayar ? 'utang' : 'piutang') + '|' + CT.pihak.trim()];
  w.innerHTML = p && p.sisa > 0 && !CT.id ? '<div class="kartu-info tengah"><span class="isi">Sisa ' + (bayar ? 'utang ke ' : 'piutang ') + esc(p.pihak) + ' <b>' + rp(p.sisa) + '</b>. Kalau sebagian, yang terlama lunas dulu.</span><button type="button" class="pil kecil" data-a="isiSisa" data-n="' + p.sisa + '">Lunasi semua</button></div>' : '';
}
A.isiSisa = (el) => { CT.e = el.dataset.n; segarNom(); };
const gambarCatatB = gambarCatat;
gambarCatat = function () { gambarCatatB.apply(this, arguments); isiSisaPihak(); };
const pilihPihakB = A.pilihPihak;
A.pilihPihak = (el) => { pilihPihakB(el); isiSisaPihak(); };
document.addEventListener('input', (e) => { if (e.target.dataset && e.target.dataset.i === 'pihakCT') isiSisaPihak(); });

/* ---------- aset: umur dan jenis bawaan menurut barangnya ---------- */
// emas, saham, deposito, tanah, dan koleksi tidak disusutkan; bangunan 20, mobil 8, motor dan perabot 4 tahun
function asetBawaan(kat) {
  const c = KAT[kat] || {}, t = String(c.t || '').toLowerCase(), J = (re, j) => (re.test(t) ? j : '');
  const jenis = J(/emas|perhiasan/, 'Emas') || J(/saham|rdn/, 'Saham') || J(/reksa/, 'Reksa dana') || J(/obligasi|sbn/, 'Obligasi') || J(/deposito/, 'Deposito') || J(/kripto/, 'Kripto') || J(/tanah/, 'Tanah') || J(/rumah$|apartemen|ruko|renovasi/, 'Properti') || J(/motor|mobil|kendaraan/, 'Kendaraan') || J(/koleksi/, 'Barang berharga') || J(/usaha/, 'Modal usaha') || (c.sub === 'Beli investasi' ? 'Modal usaha' : c.sub === 'Gadget' || c.sub === 'Peralatan usaha' ? 'Elektronik' : 'Perabot & rumah');
  const umur = c.sub === 'Beli investasi' || /tanah|koleksi|uang muka/.test(t) ? 0 : c.sub === 'Beli aset besar' ? (/motor/.test(t) ? 4 : /mobil/.test(t) ? 8 : 20) : 4;
  return { jenis, umur };
}
// sekali jalan: investasi yang terlanjur disusutkan 4 tahun oleh versi lama dikembalikan ke harga perolehan
function betulkanInvestasi() {
  if (DB.fixInv) return; let n = 0;
  DB.aset.forEach((a) => { const t = a.tx && DB.tx.find((x) => x.id === a.tx); if (!t || a.umurBln !== 48) return; const b = asetBawaan(t.kat); if (b.umur) return; a.umurBln = 0; a.jenis = b.jenis; hapusSusut(a.id); a.nilai = a.perolehan; n++; });
  DB.fixInv = 1; if (n) { simpan(); setTimeout(() => toast(n + ' investasi tidak lagi disusutkan'), 900); }
}

/* ---------- talangan pribadi untuk akun usaha yang minus (otomatis) ---------- */
function talanganOtomatis(t) {
  if (DB.talanganOff) return 0;
  const pr = DB.akun.find((a) => jenisEnt(a.ent) === 'pribadi' && a.jenis !== 'kredit' && a.jenis !== 'tunai') || DB.akun.find((a) => jenisEnt(a.ent) === 'pribadi' && a.jenis !== 'kredit'); if (!pr) return 0;
  const kP = katLiab('piutang_keluar'), kU = katLiab('utang_masuk'); if (!kP || !kU) return 0;
  let tot = 0;
  DB.akun.filter((a) => jenisEnt(a.ent) === 'usaha' && a.jenis !== 'kredit').forEach((a) => {
    const s = saldoAkun(a.id); if (!(s < 0)) return; const n = Math.round(-s), id = uid(), karena = t && (t.akun === a.id || t.ke === a.id) ? t.id : '', tgl = t && !terkunci(t.tgl) ? t.tgl : hariIni(), jam = jamKini();
    DB.tx.push({ id: id + 'u', tipe: 'liab', aksi: 'utang_masuk', pihak: 'Pribadi', n, akun: a.id, kembali: a.id, kat: kU.k, pajak: 'U', tgl, jam, ent: a.ent, ket: 'Talangan pribadi (otomatis)', talang: karena || '-', dibuat: Date.now() });
    DB.tx.push({ id: id + 'p', tipe: 'liab', aksi: 'piutang_keluar', pihak: namaEnt(a.ent), n, akun: pr.id, kembali: pr.id, kat: kP.k, pajak: 'U', tgl, jam, ent: pr.ent, ket: 'Talangan untuk ' + a.nama + ' (otomatis)', talang: karena || '-', dibuat: Date.now() });
    tot += n;
  });
  return tot;
}
// dua sisi talangan (usaha dan pribadi) selalu berubah bersama
const pasanganTalang = (t) => (t && t.talang ? DB.tx.find((x) => x.id === t.id.slice(0, -1) + (t.id.endsWith('u') ? 'p' : 'u')) : null);
const buangTalangan = (id) => { DB.tx = DB.tx.filter((x) => x.talang !== id); };
const simpanTalangan = simpanTxBaru;
simpanTxBaru = function (lagi) {
  const id = CT.id, ada = new Set(DB.tx.map((x) => x.id)), r = simpanTalangan(lagi), baru = DB.tx.find((x) => !ada.has(x.id) && !x.tautan && !x.susutAset);
  const t = id ? (CT.id !== id || $('#lembar').hidden ? DB.tx.find((x) => x.id === id) : null) : baru; if (!t) return r; // tidak jadi tersimpan
  const ps = pasanganTalang(t); if (ps) { ps.n = t.n; ps.tgl = t.tgl; }
  if (id) buangTalangan(id);
  const n = talanganOtomatis(t); if (n || id) { simpan(); ulang(); } if (n) toast('Akun usaha kurang ' + rpAsli(n) + '. Dicatat sebagai talangan pribadimu.');
  return r;
};
const hapusTalangan = A.hapusTx;
A.hapusTx = (el) => { const id = CT.id, ps = pasanganTalang(DB.tx.find((x) => x.id === id)); hapusTalangan(el); if (ps && !DB.tx.some((x) => x.id === id)) { DB.tx = DB.tx.filter((x) => x !== ps); simpan(); ulang(); } if (!DB.tx.some((x) => x.id === id) && DB.tx.some((x) => x.talang === id)) { buangTalangan(id); simpan(); ulang(); } };
