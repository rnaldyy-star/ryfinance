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
    '<div class="info-batas-uang"><span>Maks Rp 999.999.999.999.999 (15 digit)</span><span data-hitung="' + key + '">' + d + '/15 digit</span></div><div class="pesan-galat sembunyi" data-galat="' + key + '" role="alert">' + IC.info + '<span>Angka terlalu besar (maksimal 15 digit)</span></div>';
}
function setUang(el, digits, galat, diam) {
  digits = String(digits).replace(/\D/g, '').replace(/^0+(?=\d)/, '');
  let besar = galat || false; if (digits.length > 15) { digits = digits.slice(0, 15); besar = true; }
  el.value = digits ? titik(+digits) : '';
  ['ukuran-mikro', 'ukuran-kecil', 'ukuran-sedang'].forEach((c) => el.classList.remove(c)); const u = ukuranUang(digits.length); if (u) el.classList.add(u);
  const k = el.dataset.uang, root = el.closest('.input-uang-bungkus'); const par = root ? root.parentElement : document;
  const h = par.querySelector('[data-hitung="' + k + '"]'); if (h) h.textContent = digits.length + '/15 digit';
  const g = par.querySelector('[data-galat="' + k + '"]'); if (g) { g.classList.toggle('sembunyi', !besar); clearTimeout(g.t); if (besar) g.t = setTimeout(() => g.classList.add('sembunyi'), 3000); }
  if (root) root.classList.toggle('is-galat', besar);
  if (UCB[k] && !diam) UCB[k](+digits || 0, digits);
  return digits;
}
document.addEventListener('input', (e) => { const el = e.target; if (el.matches && el.matches('[data-uang]')) setUang(el, el.value); }, true);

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

/* ---------- IKHTISAR ---------- */
LAYAR.ikhtisar = () => {
  const now = new Date(), kini = hariIni(); const p = posisi();
  const awalBln = now.getFullYear() + '-' + pad2(now.getMonth() + 1) + '-01'; const akhirLalu = tambahHari(awalBln, -1);
  const pl = akhirLalu >= DB.mulai ? posisi(akhirLalu) : null; const sel = pl ? p.ekuitas - pl.ekuitas : 0;
  const tb = txBulan(now.getFullYear(), now.getMonth()); const pend = jumlah(tb, (t) => t.tipe === 'pendapatan'), beb = jumlah(tb, isBeban), sub = jumlah(tb, (t) => t.tipe === 'subsidi');
  const P = bukuPihak(); const jatuh = Object.values(P).filter((x) => x.sisa > 0 && x.janji && selisihHari(kini, x.janji) <= 3).sort((a, b) => a.janji.localeCompare(b.janji));
  const kosongHariIni = !TXE().some((t) => t.tgl === kini);
  const skor = skorSPT(now.getFullYear()).skor; const hariDl = hariDalamBulan(now.getFullYear(), now.getMonth()), sisaHari = hariDl - now.getDate() + 1;
  const tbJ = tb.filter(isBeban).filter(masukJatah); const sebelum = jumlah(tbJ, (t) => t.tgl < kini), hi = jumlah(tbJ, (t) => t.tgl === kini);
  const jatah = ANG() > 0 ? Math.max(0, (ANG() - sebelum) / sisaHari) : 0; const pctJ = jatah ? Math.min(100, hi / jatah * 100) : 0;
  const pint = [['liabilitas', 'Liabilitas', 'Pinjam uang', 'kel-liabilitas-piutang'], ['piutang', 'Piutang', 'Terima piutang', 'kel-pendapatan'], ['prioritas', 'Prioritas', 'Cek lab', 'kel-kesehatan'], ['aset', 'Aset', 'Emas', 'kel-investasi-aset'], ['pajak', 'Pajak', 'Lapor SPT', 'kel-pajak-negara'], ['laporan', 'Laporan', 'Saham', 'kel-transportasi'], ['dana', 'Dana darurat', 'Deposito', 'kel-keuangan-bank'], ['rekap', 'Rekap', 'Penyesuaian', 'kel-penyesuaian'], ['akun', 'Akun', 'Kartu kredit', 'kel-keuangan-bank'], ['pihaklain', 'Pihak lain', 'Kado', 'kel-hiburan'], ['berulang', 'Berulang', 'Langganan', 'kel-hiburan'], ['pengaturan', 'Atur', 'Penyesuaian', 'kel-penyesuaian']];
  const pintBlok = pint.map(([h, n, ik, kel]) => { const nonaktif = h === 'dana' && DB.ent !== 'semua' && jenisEnt(DB.ent) === 'usaha'; const href = h === 'piutang' ? '#liabilitas' : h === 'pihaklain' ? '#' : '#' + h; return '<a href="' + href + '" class="pintasan-item"' + (h === 'pihaklain' ? ' data-a="pihakLain"' : '') + (h === 'piutang' ? ' data-a="keArahPiutang"' : '') + (nonaktif ? ' aria-disabled="true"' : '') + '>' + kelIkon(ik, kel, true) + n + (nonaktif ? '<span class="lencana lencana-entitas-pribadi">Khusus Pribadi</span>' : '') + '</a>'; }).join('');
  const jenisAkun = { tunai: 'Tunai', bank: 'Bank', ewallet: 'E-wallet', kredit: 'Kredit' };
  return '<header class="hdr"><div><div class="tgl">' + tglPanjang(kini) + '</div><h1>RY FINANCE</h1></div><button class="ikon-btn" data-a="sembunyi" aria-label="' + (DB.sembunyi ? 'Tampilkan' : 'Sembunyikan') + ' nominal">' + (DB.sembunyi ? IC.mataX : IC.mata) + '</button></header>' + sakelarEnt() +
    (kosongHariIni ? '<button class="kartu" data-a="tambah" style="display:flex;gap:12px;align-items:center;text-align:left;width:100%">' + kelIkon('Jangka pendek', 'kel-usaha-lp') + '<div><b>Hari ini belum ada catatan</b><div class="catatan-kecil">Ketuk untuk mencatat sekarang.</div></div></button>' : '') +
    '<section class="kartu-hero" aria-label="Ekuitas bersih"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><span class="hero-label">Ekuitas bersih • ' + namaEnt(DB.ent) + '</span>' + (pl ? '<span class="hero-pill ' + (sel >= 0 ? 'naik' : 'turun') + '">' + (sel >= 0 ? '▲ ' : '▼ ') + (DB.sembunyi ? '•••' : rpK(Math.abs(sel))) + ' vs bulan lalu</span>' : '') + '</div>' +
    '<div class="hero-angka ' + kelasAngka(p.ekuitas) + '">' + rp(p.ekuitas) + '</div><div class="hero-kaki"><div class="hero-sub"><span class="hero-sub-label">Total aset</span><span class="hero-sub-nilai">' + rp(p.aset) + '</span></div><div class="hero-sub"><span class="hero-sub-label">Total liabilitas</span><span class="hero-sub-nilai">' + rp(-p.liab) + '</span></div></div></section>' +
    '<section class="kartu"><div class="baris-j"><h2 class="judul-bagian">' + BULAN[now.getMonth()] + ' ' + now.getFullYear() + '</h2><span class="teks-redup">Arus kas</span></div><div class="kisi-3 arus" style="margin-top:10px"><div><div class="teks-redup">Pendapatan</div><b class="angka plus">' + rpK(pend) + '</b></div><div><div class="teks-redup">Beban</div><b class="angka minus">' + rpK(beb) + '</b></div><div><div class="teks-redup">Surplus</div><b class="angka">' + rpK(pend - beb) + '</b></div></div>' +
    (sub ? '<div class="kartu-subsidi" style="margin-top:10px"><span>Dibayar pihak lain (terpisah dari pendapatan): <b>' + rp(sub) + '</b>. Cek status pajaknya di Pajak.</span></div>' : '') + '</section>' +
    (entProyek(DB.ent) ? kartuProyek() : ('<a href="#harian" class="kartu kartu-jatah' + (jatah && hi > jatah ? ' is-lewat' : '') + '"><div class="baris-j"><b>Jatah hari ini</b><span class="lencana lencana-berulang">' + (DB.ent === 'semua' ? 'Gabungan' : namaEnt(DB.ent)) + '</span></div>' +
    (ANG() ? '<div class="angka-besar angka">' + rp(Math.max(0, jatah - hi)) + ' <span class="teks-redup" style="font-weight:500">sisa dari ' + rp(jatah) + '</span></div><div class="progres-trek"><div class="progres-isi" style="width:' + pctJ + '%;background:' + (hi > jatah ? 'var(--warna-keluar)' : 'var(--warna-aksen)') + '"></div></div><div class="catatan-kecil">Terpakai ' + rp(hi) + ' (' + Math.round(pctJ) + '%).</div>' : '<div class="catatan-kecil">Belum ada anggaran bulanan. Atur di Pengaturan agar jatah harian muncul.</div>') + '</a>')) +
    (jatuh.length ? '<section class="kartu kartu-tanpa-pad">' + jatuh.map((x) => '<a class="baris-akun" href="#pihak/' + x.arah + '/' + encodeURIComponent(x.pihak) + '">' + kelIkon(x.arah === 'utang' ? 'Bayar utang' : 'Terima piutang', 'kel-liabilitas-piutang') + '<span class="isi"><b>' + (x.arah === 'utang' ? 'Bayar ke ' : 'Tagih ') + esc(x.pihak) + '</b><span class="teks-redup">Jatuh tempo ' + tglPendek(x.janji) + (x.janji < kini ? ' • lewat' : '') + '</span></span><span class="angka-v">' + rp(x.sisa) + '</span></a>').join('') + '</section>' : '') +
    '<nav class="kisi-pintasan" aria-label="Pintasan">' + pintBlok + '</nav>' +
    '<div class="baris-j"><h2 class="judul-bagian">Akun</h2><a href="#akun" style="color:var(--warna-aksen);font-weight:600;font-size:var(--fs-md)">Semua</a></div>' +
    '<section class="kartu kartu-tanpa-pad">' + (AKN().length ? AKN().map((a) => '<a class="baris-akun" href="#buku/' + a.id + '">' + kelIkon(a.jenis === 'tunai' ? 'Gaji' : a.jenis === 'kredit' ? 'Kartu kredit' : a.jenis === 'ewallet' ? 'Isi e-wallet' : 'Biaya admin', 'kel-keuangan-bank', true) + '<span class="isi"><b>' + esc(a.nama) + '</b><span class="teks-redup">' + jenisAkun[a.jenis] + ' • ' + namaEnt(a.ent || 'pribadi') + '</span></span><span class="angka-v">' + rp(saldoAkun(a.id)) + '</span></a>').join('') : '<div class="baris-akun"><span class="teks-redup">Belum ada akun di entitas ini.</span></div>') + '</section>' +
    '<a href="#pajak" class="kartu" style="display:flex;gap:14px;align-items:center"><span class="donat kecil" style="width:56px;height:56px;background:conic-gradient(var(--warna-aksen) ' + skor * 3.6 + 'deg,var(--warna-permukaan-2) 0)"><span class="tengah" style="inset:0;z-index:2;font-size:12px">' + skor + '%</span></span><span style="flex:1"><b>Siap SPT ' + now.getFullYear() + '</b><span class="catatan-kecil" style="display:block">Lengkapi bukti, harta, dan utang.</span></span>' + IC.kanan + '</a>';
};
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
  Object.assign(CT, { id: null, tipe: 'beban', aksi: '', e: '', kat: '', akun: akunDef, ke: '', tgl: hariIni(), jam: jamKini(), prio: 0, pajak: '', ket: '', pihak: '', janji: '', biaya: '', ent, kembali: '', sumber: '', pjkSub: 'belum', nota: '', notaAda: false, biayaPrio: 5, yakin: false, hapusYakin: false, busy: false, dupe: false }, awal || {});
  if (CT.tipe === 'liab' && !CT.aksi) { CT.aksi = 'utang_masuk'; const c = katLiab(CT.aksi); if (c && !CT.kat) CT.kat = c.k; }
  if (!CT.kembali) CT.kembali = CT.akun;
  if (CT.tipe === 'mutasi' && !CT.ke) CT.ke = (DB.akun.find((a) => a.id !== CT.akun) || {}).id || '';
  gambarCatat();
};
const opsAkun = (sel, filter) => DB.akun.filter(filter || (() => true)).map((a) => '<option value="' + a.id + '"' + (a.id === sel ? ' selected' : '') + '>' + esc(a.nama) + ' (' + namaEnt(a.ent || 'pribadi') + ') • ' + rp(saldoAkun(a.id)) + '</option>').join('');
const chipPrio = (grup, val) => '<div class="deret-prioritas">' + [5, 4, 3, 2, 1].map((p) => '<button type="button" class="chip-prio ' + ['', 'prio-tunda', 'prio-keinginan', 'prio-berguna', 'prio-penting', 'prio-wajib'][p] + '" data-a="' + grup + '" data-p="' + p + '" aria-pressed="' + (val === p) + '">' + PRIO[p][0] + '</button>').join('') + '</div>';
function bagNota() {
  return CT.nota ? '<div class="bidang"><img class="sheet-nota" alt="Foto nota" src="' + CT.nota + '"><div class="aksi-baris"><button type="button" class="tombol tombol-garis" data-a="gantiNota">' + IC.kamera + ' Ganti foto</button><button type="button" class="tombol tombol-bahaya" data-a="hapusNota">Hapus foto</button></div></div>'
    : '<div class="aksi-baris"><button type="button" class="tombol tombol-garis" data-a="ambilKamera">' + IC.kamera + ' Foto nota</button><button type="button" class="tombol tombol-garis" data-a="ambilGaleri">' + IC.foto + ' Dari galeri</button></div>' + (CT.notaAda ? '<div class="catatan-kecil">Memuat foto nota…</div>' : '<div class="catatan-kecil">Opsional. Foto disimpan hanya di perangkat ini.</div>');
}
function gambarCatat() {
  const c = KAT[CT.kat]; const n = Math.min(hitung(CT.e), MAXU); const tipe = CT.tipe;
  const T = [['beban', 'Beban'], ['pendapatan', 'Pendapatan'], ['mutasi', 'Mutasi'], ['liab', 'Liabilitas'], ['subsidi', 'Pihak lain']];
  const pihakList = '<datalist id="dlPihak">' + [...new Set(DB.tx.map((t) => t.pihak || t.sumber).filter(Boolean))].map((p) => '<option value="' + esc(p) + '">').join('') + '</datalist>';
  const entSw = '<div class="bidang"><span class="label-bidang">Entitas</span><div class="sakelar-entitas' + (ENTS().length > 3 ? ' gulir' : '') + '"' + (ENTS().length > 3 ? '' : ' style="grid-template-columns:repeat(' + ENTS().length + ',1fr)"') + ' role="group">' + ENTS().map((e) => e.id).map((k) => '<button type="button" data-a="entCT" data-k="' + k + '" aria-pressed="' + (CT.ent === k) + '">' + esc(namaEnt(k)) + '</button>').join('') + '</div></div>';
  const g = c ? (KEL_GRUP[c.g] || ['kel-penyesuaian', 'wadah-bulat']) : ['kel-penyesuaian', 'wadah-bulat'];
  const pilihJenis = '<div class="bidang"><span class="label-bidang">Jenis transaksi <span class="teks-redup">(kelas ' + ({ beban: 'Beban', pendapatan: 'Pendapatan', liab: 'Liabilitas / Piutang', subsidi: 'Beban dibayar pihak lain' }[tipe] || '') + ')</span></span><button type="button" class="picker-baris" data-a="pilihKat"><span class="picker-kiri">' + (c ? wadahIkon(c.ik, g[0], g[1], true) : wadahIkon('Transfer', 'kel-penyesuaian', 'wadah-bulat', true)) + '<span class="picker-teks"><span class="picker-nilai">' + (c ? esc(c.t) : 'Pilih jenis transaksi') + '</span><span class="teks-redup">' + (c ? esc(c.g + ' • ' + c.sub) : 'Ketuk untuk mencari atau menambah jenis baru') + '</span></span></span>' + IC.kanan + '</button></div>';
  const akunLabel = tipe === 'pendapatan' || CT.aksi === 'utang_masuk' || CT.aksi === 'piutang_terima' ? 'Masuk ke akun' : 'Dari akun';
  let h = '<div class="pegangan"></div><div class="lb-atas"><button data-a="tutup">Batal</button><b>' + (CT.id ? 'Ubah transaksi' : 'Catat cepat') + '</b><span style="width:48px"></span></div><div class="badan">' +
    '<div class="pilihan-tipe-gulir" role="tablist">' + T.map(([k, l]) => '<button type="button" role="tab" data-a="tipeCT" data-k="' + k + '" aria-selected="' + (tipe === k) + '">' + l + '</button>').join('') + '</div>' +
    (CT.dupe ? '<div class="kartu-peringatan" style="background:var(--warna-peringatan-latar);border-color:var(--warna-peringatan-garis);color:var(--warna-peringatan)" role="alert">' + IC.info + '<div><b>Kemungkinan transaksi ganda</b><div class="catatan-kecil" style="color:inherit">Mirip transaksi yang baru dicatat. Ketuk Simpan sekali lagi bila memang benar.</div></div></div>' : '') +
    (tipe !== 'mutasi' ? entSw : '') +
    '<div class="bidang"><label class="label-bidang" for="nominal">Nominal (rupiah bulat)</label>' + uangHTML('nominal', n, { id: 'nominal' }) + '</div>' +
    '<div class="kalkulator"><div class="kalkulator-ekspresi" id="kalk-ekspresi">' + (OPK.test(CT.e) ? esc(CT.e.replace(/\d+/g, (m) => titik(+m))) : 'Ketuk angka untuk hitung cepat') + '</div><div class="kisi-kalkulator">' +
    [['X', 'tombol-kalk-hapus-semua', 'Hapus semua'], ['DEL', '', 'Hapus satu angka'], ['\u00f7', 'tombol-kalk-op'], ['\u00d7', 'tombol-kalk-op'], ['7'], ['8'], ['9'], ['\u2212', 'tombol-kalk-op'], ['4'], ['5'], ['6'], ['+', 'tombol-kalk-op'], ['1'], ['2'], ['3'], ['=', 'tombol-kalk-ok'], ['0'], ['00'], ['000'], ['AC', 'tombol-kalk-hapus-semua', 'Hapus semua']].map(([k, cl, al]) => '<button type="button" class="tombol-kalk ' + (cl || '') + '" data-a="kalkCT" data-k="' + k + '" aria-label="' + (al || k) + '">' + (k === 'DEL' ? '\u232b' : k) + '</button>').join('') + '</div></div>';
  if (tipe === 'mutasi') {
    const lintas = entAkun(CT.akun) !== entAkun(CT.ke);
    h += '<div class="bidang"><label class="label-bidang">Dari akun</label><select class="input-pilih" data-c="akunCT">' + opsAkun(CT.akun) + '</select></div><div class="bidang"><label class="label-bidang">Ke akun</label><select class="input-pilih" data-c="keCT">' + opsAkun(CT.ke) + '</select></div>' +
      (lintas ? '<div class="kartu-info" style="background:var(--warna-info-latar);border-color:var(--warna-info-garis);color:var(--warna-info-teks)">' + IC.info + '<div><b>' + infoMutasi(CT.akun, CT.ke) + '</b><div class="catatan-kecil" style="color:inherit">Perpindahan antar entitas bukan pendapatan atau beban.</div></div></div>' : '') +
      '<div class="kartu" style="display:flex;flex-direction:column;gap:12px"><div class="baris-j"><span class="label-bidang">Biaya admin mutasi <span class="label-opsional">(opsional)</span></span><span class="lencana lencana-terhubung">Tertaut</span></div>' + uangHTML('biaya', hitung(CT.biaya || ''), { label: 'Biaya admin' }) +
      '<div class="bidang"><span class="teks-redup">Prioritas biaya admin (bawaan: Wajib)</span>' + chipPrio('biayaPrioCT', CT.biayaPrio) + '</div><p class="catatan-kecil">Otomatis jadi baris Beban terpisah (Keuangan &amp; bank → biaya administrasi). Mengubah atau menghapus mutasi ikut mengubah atau menghapus beban ini.</p></div>';
  } else if (tipe === 'liab') {
    const A4 = [['utang_masuk', 'Utang +'], ['utang_bayar', 'Bayar utang'], ['piutang_keluar', 'Piutang +'], ['piutang_terima', 'Terima']];
    h += '<div class="segmen" role="group">' + A4.map(([k, l]) => '<button type="button" data-a="aksiCT" data-k="' + k + '" aria-pressed="' + (CT.aksi === k) + '">' + l + '</button>').join('') + '</div>' + pilihJenis +
      '<div class="bidang"><label class="label-bidang">Pihak (orang / lembaga)</label><input type="text" class="input-teks" data-i="pihakCT" list="dlPihak" value="' + esc(CT.pihak) + '" placeholder="mis. Supplier Jaya Acc / Budi Santoso">' + pihakList + '</div>' +
      '<div class="kisi-2"><div class="bidang"><label class="label-bidang">' + akunLabel + '</label><select class="input-pilih" data-c="akunCT">' + opsAkun(CT.akun) + '</select></div><div class="bidang"><label class="label-bidang">' + (CT.aksi === 'utang_masuk' ? 'Akun pengembalian' : CT.aksi === 'piutang_keluar' ? 'Akun terima kembali' : 'Akun kembali') + '</label><select class="input-pilih" data-c="kembaliCT">' + opsAkun(CT.kembali || CT.akun) + '</select></div></div>' +
      '<div class="catatan-kecil">Contoh: pinjam ke BCA, dikembalikan juga dari BCA. Satu pihak boleh punya banyak pinjaman, masing-masing punya akun sendiri.</div>';
    if (CT.aksi === 'utang_masuk' || CT.aksi === 'piutang_keluar') {
      h += '<div class="bidang"><label class="label-bidang">Jatuh tempo</label><input type="date" class="input-teks" value="' + CT.janji + '" data-i="janjiCT"><div class="deret-chip">' + [['Gajian', tglGajian()], ['+7 hari', tambahHari(CT.tgl, 7)], ['+30 hari', tambahHari(CT.tgl, 30)], ['Tanpa', '']].map(([l, v]) => '<button type="button" class="chip" data-a="janjiCT" data-v="' + v + '" aria-pressed="' + (CT.janji === v) + '">' + l + '</button>').join('') + '</div></div>';
    } else h += '<div class="kartu-info" style="background:var(--warna-info-latar);border-color:var(--warna-info-garis);color:var(--warna-info-teks)">' + IC.info + '<span class="catatan-kecil" style="color:inherit">Pelunasan sebagian otomatis dialokasikan <b>FIFO</b> (pinjaman tertua dilunasi dulu). Akun pembayaran terisi dari akun pengembalian pinjaman tertua.</span></div>';
  } else {
    h += pilihJenis;
    if (tipe === 'subsidi') {
      h += '<div class="kartu-subsidi" style="background:var(--warna-subsidi-latar);border-color:var(--warna-subsidi-garis);color:var(--warna-subsidi-teks)">' + IC.info + '<span>Dicatat sebagai Beban sekaligus Pendapatan tidak langsung. Tidak menggerakkan saldo akun mana pun.</span></div>' +
        '<div class="bidang"><label class="label-bidang">Dibayar oleh (sumber)</label><input type="text" class="input-teks" data-c="sumberCT" list="dlPihak" value="' + esc(CT.sumber) + '" placeholder="mis. Orang tua / Kantor / Asuransi">' + pihakList + '</div>' +
        '<div class="bidang"><span class="label-bidang">Status pajak subsidi</span><div class="segmen" role="group">' + [['belum', 'Belum ditentukan'], ['bukan', 'Bukan objek'], ['objek', 'Objek PPh']].map(([k, l]) => '<button type="button" data-a="pjkSubCT" data-k="' + k + '" aria-pressed="' + (CT.pjkSub === k) + '">' + l + '</button>').join('') + '</div><div class="catatan-kecil">Bisa diubah per sumber. Dilaporkan terpisah di Pajak.</div></div>';
    } else {
      h += '<div class="bidang"><label class="label-bidang">' + akunLabel + '</label><select class="input-pilih" data-c="akunCT">' + opsAkun(CT.akun) + '</select></div>';
    }
    if (tipe === 'beban' || tipe === 'subsidi') h += '<div class="bidang"><span class="label-bidang">Prioritas</span>' + chipPrio('prioCT', CT.prio) + '</div>';
    h += '<div class="bidang"><span class="label-bidang">Jenis pajak</span><div class="deret-chip">' + ['P', 'B', 'Z', 'H', 'I', 'N'].map((p) => '<button type="button" class="chip" data-a="pajakCT" data-p="' + p + '" aria-pressed="' + (CT.pajak === p) + '">' + PAJAK[p] + '</button>').join('') + '</div></div>';
  }
  h += '<div class="bidang"><label class="label-bidang">Tanggal</label><input type="date" class="input-teks" value="' + CT.tgl + '" data-i="tglCT"></div>' +
    '<div class="bidang"><label class="label-bidang">Keterangan <span class="label-opsional">(opsional)</span></label><input type="text" class="input-teks" data-i="ketCT" value="' + esc(CT.ket) + '" placeholder="Nomor nota, catatan singkat"></div>' +
    '<div class="bidang" id="bagNota"><span class="label-bidang">Foto nota <span class="label-opsional">(opsional)</span></span>' + bagNota() + '</div>';
  if (CT.id) {
    const ber = DB.berulang.find((b) => b.src === CT.id);
    h += '<div class="aksi-baris">' + (ber ? '<div class="kartu-info" style="flex:1 1 100%;background:var(--warna-aksen-latar);border-color:var(--warna-aksen);color:var(--warna-aksen)"><span><b>Berulang aktif</b> tiap tanggal ' + ber.hari + '. <button type="button" class="tombol tombol-halus" data-a="hentiBerulang" style="min-height:32px;padding:0 6px">Hentikan</button></span></div>' : '<button type="button" class="tombol tombol-sekunder" data-a="jadikanBerulang" id="btnBerulang">Jadikan berulang</button>') + '<button type="button" class="tombol tombol-bahaya" data-a="hapusTx">' + (CT.hapusYakin ? 'Ketuk lagi untuk hapus' : 'Hapus') + '</button></div>';
  }
  h += '<button type="button" class="tombol tombol-utama tombol-penuh" id="btnSimpanTx" data-a="simpanTx" style="min-height:52px">Simpan · ' + rpAsli(n) + '</button></div>';
  const lama = $('#lembarIsi .badan'); const gulir = lama ? lama.scrollTop : 0;
  bukaLembar(h, true); const b = $('#lembarIsi .badan'); if (b && gulir) b.scrollTop = gulir;
  UCB.nominal = (nn, dg) => { CT.e = dg; CT.dupe = false; const ek = $('#kalk-ekspresi'); if (ek) ek.textContent = 'Ketuk angka untuk hitung cepat'; const bs = $('#btnSimpanTx'); if (bs) bs.textContent = 'Simpan · ' + rpAsli(nn); };
  UCB.biaya = (nn, dg) => { CT.biaya = dg; };
}
function segarNom(galat) {
  const el = $('#nominal'); if (!el) return; const n = Math.min(hitung(CT.e), MAXU);
  setUang(el, n ? String(n) : '', galat, true);
  const ek = $('#kalk-ekspresi'); if (ek) ek.textContent = OPK.test(CT.e) ? CT.e.replace(/\d+/g, (m) => titik(+m)) : 'Ketuk angka untuk hitung cepat';
  const bs = $('#btnSimpanTx'); if (bs) bs.textContent = 'Simpan · ' + rpAsli(n);
}
A.kalkCT = (el) => {
  const x = el.dataset.k; let e = CT.e || ''; let galat = false;
  if (x === 'X' || x === 'AC') e = '';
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
    bukaCatat({ id: t.id, tipe: t.tipe, aksi: t.aksi || '', e: String(t.n), kat: t.kat || '', akun: t.akun || '', ke: t.ke || '', tgl: t.tgl, jam: t.jam, prio: t.prio || 0, pajak: t.pajak || '', ket: t.ket || '', pihak: t.pihak || '', janji: t.janji || '', ent: t.ent || entAkun(t.akun), kembali: t.kembali || t.akun || '', sumber: t.sumber || '', pjkSub: t.pjkSub || 'belum', biaya: link ? String(link.n) : '', biayaPrio: link ? link.prio || 5 : 5, notaAda: !!t.nota });
    if (t.nota) notaBaca(t.id).then((v) => { if (CT.id === t.id && v) { CT.nota = v; CT.notaAda = true; const b = $('#bagNota'); if (b) b.innerHTML = '<span class="label-bidang">Foto nota <span class="label-opsional">(opsional)</span></span>' + bagNota(); } });
  },
  simpanTx: () => simpanTxBaru(),
});
document.addEventListener('change', (e) => {
  const el = e.target, k = el.dataset && el.dataset.c; if (!k) return; const v = el.value;
  if (k === 'akunCT') { CT.akun = v; if (CT.tipe === 'liab' && (CT.aksi === 'utang_masuk' || CT.aksi === 'piutang_keluar')) CT.kembali = v; CT.dupe = false; if (CT.tipe === 'mutasi' || CT.tipe === 'liab') gambarCatat(); }
  else if (k === 'keCT') { CT.ke = v; gambarCatat(); } else if (k === 'kembaliCT') CT.kembali = v; else if (k === 'sumberCT') CT.sumber = v;
});
document.addEventListener('input', (e) => { const el = e.target; if (el.dataset && el.dataset.c === 'sumberCT') CT.sumber = el.value; if (el.dataset && el.dataset.i === 'pihakCT') { clearTimeout(otomatisAkunBayar.t); otomatisAkunBayar.t = setTimeout(otomatisAkunBayar, 300); } });
const kePhoto = async (e) => { const f = e.target.files[0]; e.target.value = ''; if (!f) return; const v = await kecilkanFoto(f); if (!v) return toast('Foto tidak bisa dibaca'); CT.nota = v; CT.notaAda = true; CT.notaHapus = false; const b = $('#bagNota'); if (b) b.innerHTML = '<span class="label-bidang">Foto nota <span class="label-opsional">(opsional)</span></span>' + bagNota(); };
$('#fileNota').addEventListener('change', kePhoto); $('#fileKamera').addEventListener('change', kePhoto);

function simpanTxBaru() {
  if (CT.busy) return; const n = Math.min(hitung(CT.e), MAXU);
  if (!n) return toast('Isi nominal dulu');
  if (CT.tipe === 'mutasi') { if (!CT.ke || CT.ke === CT.akun) return toast('Pilih akun tujuan yang berbeda'); }
  else if (!CT.kat) return toast('Pilih jenis transaksi');
  if (CT.tipe === 'liab' && !CT.aksi) return toast('Pilih jenis liabilitas');
  if (CT.tipe === 'liab' && !CT.pihak.trim()) return toast('Isi nama pihak');
  if (CT.tipe === 'subsidi' && !CT.sumber.trim()) return toast('Isi siapa yang membayar');
  const t = { id: CT.id || uid(), tipe: CT.tipe, n, tgl: CT.tgl, jam: CT.jam, ket: CT.ket.trim(), dibuat: Date.now() };
  if (CT.tipe !== 'subsidi') t.akun = CT.akun;
  if (CT.tipe === 'mutasi') t.ke = CT.ke; else { t.kat = CT.kat; t.pajak = CT.tipe === 'liab' ? 'U' : CT.pajak; t.ent = CT.ent; }
  if (CT.tipe === 'beban' || CT.tipe === 'subsidi') t.prio = CT.prio || 3;
  if (CT.tipe === 'liab') { t.aksi = CT.aksi; t.pihak = CT.pihak.trim(); if (CT.janji) t.janji = CT.janji; t.kembali = CT.kembali || CT.akun; t.ent = entAkun(CT.akun); }
  if (CT.tipe === 'subsidi') { t.sumber = CT.sumber.trim(); t.pjkSub = CT.pjkSub; t.pihak = t.sumber; }
  if (!CT.id) {
    const ganda = DB.tx.find((x) => x.n === n && x.akun === t.akun && x.kat === t.kat && x.tgl === t.tgl && Math.abs(x.dibuat - t.dibuat) < 10 * 60e3);
    if (ganda && !CT.yakin) { CT.yakin = true; CT.dupe = true; gambarCatat(); return; }
  }
  CT.busy = true;
  const i = DB.tx.findIndex((x) => x.id === t.id); if (i >= 0) { const lama = DB.tx[i]; ['akun', 'kembali', 'sumber', 'pjkSub', 'janji', 'prio', 'ke'].forEach((k) => { if (!(k in t)) delete lama[k]; }); DB.tx[i] = Object.assign(lama, t); } else DB.tx.push(t);
  const biaya = Math.min(hitung(CT.biaya || ''), MAXU); const lama = DB.tx.find((x) => x.tautan === t.id);
  if (CT.tipe === 'mutasi' && biaya > 0) {
    const kb = KAT_LIST.find((c) => c.t === 'Biaya transfer antarbank') || KAT_LIST.find((c) => c.sub === 'Biaya bank');
    const b = { tipe: 'beban', n: biaya, akun: CT.akun, tgl: CT.tgl, jam: CT.jam, kat: kb.k, pajak: 'I', prio: CT.biayaPrio || 5, ent: entAkun(CT.akun), ket: 'Biaya admin mutasi', tautan: t.id };
    if (lama) Object.assign(lama, b); else DB.tx.push(Object.assign({ id: uid(), dibuat: Date.now() }, b));
  } else if (lama) DB.tx = DB.tx.filter((x) => x !== lama);
  if (CT.nota) { notaTulis(t.id, CT.nota); const x = DB.tx.find((z) => z.id === t.id); x.nota = true; } else if (CT.notaHapus) { notaHapus(t.id); const x = DB.tx.find((z) => z.id === t.id); delete x.nota; }
  if (t.kat && t.tipe !== 'subsidi') { const u = DB.pakai[t.kat] || { n: 0 }; u.n++; if (t.akun) u.akun = t.akun; if (t.prio) u.prio = t.prio; DB.pakai[t.kat] = u; }
  simpan(); CT.busy = false; tutupLembar(); toast('Tersimpan'); ulang();
  if (t.tipe === 'beban') cekAnggaran(t);
}

/* ---------- JURNAL & baris transaksi ---------- */
const namaAsli = namaTx;
namaTx = function (t) {
  if (t.tipe === 'subsidi') { const c = KAT[t.kat]; return (c ? c.t : 'Transaksi') + ' · dibayar ' + (t.sumber || 'pihak lain'); }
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
barisTx = function (t) {
  const c = KAT[t.kat]; const ik = t.tipe === 'mutasi' ? wadahIkon('Transfer', 'kel-keuangan-bank', 'wadah-lingkaran', true) : ikon(t.kat, true);
  const tag = t.tipe === 'mutasi' ? labelMutasi(t) : t.tipe === 'liab' ? (t.aksi.startsWith('utang') ? 'Liabilitas' : 'Piutang') : LBL_TIPE[t.tipe];
  const akunNm = t.tipe === 'subsidi' ? 'Tanpa akun' : (akunById(t.akun) || {}).nama || '';
  const e = entTx(t);
  const meta = [akunNm, t.jam].filter(Boolean).map(esc).join(' • ') + (t.ket ? ' • ' + esc(t.ket) : '');
  return '<button type="button" class="baris-tx' + (t.tipe === 'subsidi' ? ' subsidi' : '') + (t.tautan ? ' terhubung' : '') + '" data-a="lihatTx" data-id="' + t.id + '">' + ik +
    '<span class="isi"><span class="judul">' + esc(namaTx(t)) + '</span><span class="meta"><span>' + meta + '</span></span><span class="meta"><span class="tag-l">' + tag + '</span>' + (e && DB.ent === 'semua' ? lencanaEnt(e) : '') + (t.prio && (t.tipe === 'beban' || t.tipe === 'subsidi') ? '<span class="lencana ' + ['', 'prio-tunda', 'prio-keinginan', 'prio-berguna', 'prio-penting', 'prio-wajib'][t.prio] + '">' + PRIO[t.prio][0] + '</span>' : '') +
    (t.tipe === 'subsidi' ? '<span class="lencana lencana-subsidi">' + ({ belum: 'Pajak belum ditentukan', bukan: 'Bukan objek PPh', objek: 'Objek PPh' }[t.pjkSub || 'belum']) + '</span>' : '') + (t.tautan ? '<span class="lencana lencana-terhubung">Tertaut</span>' : '') + (t.nota ? '<span class="lencana lencana-nota">Nota</span>' : '') + (DB.berulang.some((b) => b.src === t.id) ? '<span class="lencana lencana-berulang">Berulang</span>' : '') + '</span></span>' + nilaiTx(t) + '</button>';
};
LAYAR.jurnal = () => {
  let tx = txBulan(JUR.y, JUR.m);
  if (JUR.f !== 'semua') tx = tx.filter((t) => t.tipe === JUR.f);
  if (JUR.q) { const q = JUR.q.toLowerCase(); tx = tx.filter((t) => (namaTx(t) + ' ' + (t.ket || '') + ' ' + t.n + ' ' + ((KAT[t.kat] || {}).sub || '')).toLowerCase().includes(q)); }
  tx.sort((a, b) => (b.tgl + b.jam + b.dibuat).localeCompare(a.tgl + a.jam + a.dibuat));
  const per = {}; tx.forEach((t) => (per[t.tgl] = per[t.tgl] || []).push(t));
  const tanpaPajak = txBulan(JUR.y, JUR.m).filter((t) => t.tipe !== 'mutasi' && t.tipe !== 'subsidi' && !t.pajak).length;
  const F = [['semua', 'Semua'], ['pendapatan', 'Pendapatan'], ['beban', 'Beban'], ['mutasi', 'Mutasi'], ['liab', 'Liabilitas'], ['subsidi', 'Pihak lain']];
  return '<header class="hdr"><h1>Jurnal</h1><div style="display:flex;gap:6px;align-items:center"><button class="ikon-btn" data-a="bulanJur" data-d="-1" aria-label="Bulan sebelumnya">' + IC.kiri + '</button><b style="min-width:84px;text-align:center">' + BLN[JUR.m] + ' ' + JUR.y + '</b><button class="ikon-btn" data-a="bulanJur" data-d="1" aria-label="Bulan berikutnya">' + IC.kanan + '</button></div></header>' + sakelarEnt() +
    '<input class="input-teks" type="search" placeholder="Cari jenis, catatan, nominal" value="' + esc(JUR.q) + '" data-i="cariJur" style="border-radius:999px">' +
    '<div class="deret-chip" style="flex-wrap:nowrap;overflow-x:auto">' + F.map(([k, n]) => '<button type="button" class="chip" style="white-space:nowrap" data-a="filterJur" data-k="' + k + '" aria-pressed="' + (JUR.f === k) + '">' + n + '</button>').join('') + '</div>' +
    (tanpaPajak ? '<div class="kartu-peringatan" style="background:var(--warna-peringatan-latar);border-color:var(--warna-peringatan-garis);color:var(--warna-peringatan)">' + tanpaPajak + ' transaksi belum punya jenis pajak.</div>' : '') +
    (Object.keys(per).length ? Object.entries(per).map(([tg, arr]) => { const net = arr.reduce((s, t) => s + (t.tipe === 'pendapatan' ? t.n : isBeban(t) ? -t.n : 0), 0); return '<div><div class="hdr-hari"><b>' + tglPanjang(tg).split(', ')[0] + ', ' + tglPendek(tg) + '</b><span class="angka">' + rp(net) + '</span></div><div class="kartu kartu-tanpa-pad">' + arr.map(barisTx).join('') + '</div></div>'; }).join('')
      : '<div class="kosong"><div class="kosong-wadah">' + IC.plus + '</div><b>Belum ada transaksi di bulan ini</b><button class="tombol tombol-utama" data-a="tambah">Catat transaksi</button></div>');
};

/* ---------- tambahan di laporan & pajak ---------- */
const lapAsli = LAYAR.laporan;
LAYAR.laporan = () => {
  let h = lapAsli(); const y = LAP.y; const s = jumlah(TXE().filter((t) => t.tgl.startsWith(y + '-')), (t) => t.tipe === 'subsidi');
  if (s) h = h.replace('<div class="r"><b>Surplus (defisit) bersih</b>', '<div class="r"><span>Pendapatan tidak langsung (dibayar pihak lain)</span><b>' + rp(s) + '</b></div><div class="r"><span>Beban dibayar pihak lain</span><b>' + rp(-s) + '</b></div><div class="r"><b>Surplus (defisit) bersih</b>');
  return h.replace('<div class="grid2"><button class="tombol" data-a="eksporCSV">Ekspor jurnal (CSV)</button>', '<div class="grid2"><a class="tombol tombol-utama" href="#rekap">Rekap bulanan &amp; Excel</a>').replace('<button class="tombol sek" data-a="cadangan">Cadangan lengkap</button></div>', '<button class="tombol tombol-sekunder" data-a="eksporCSV">Ekspor CSV</button></div>');
};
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
      : polos(f) ? '<div class="bidang"><label class="label-bidang">' + f.l + '</label><input class="input-teks" name="' + f.n + '" value="' + esc(f.v ?? '') + '"' + (f.num ? ' inputmode="numeric"' : '') + (f.type ? ' type="' + f.type + '"' : '') + ' placeholder="' + esc(f.ph || '') + '"></div>'
        : '<div class="bidang"><label class="label-bidang">' + f.l + '</label>' + uangHTML('f_' + f.n, Math.abs(angka(f.v)), { name: f.n, label: f.l }) + '</div>').join('') +
    '<button class="tombol tombol-utama tombol-penuh" data-a="simpanForm" style="min-height:52px">Simpan</button>' + (ekstra || '') + '</div>');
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
A.simpanForm = async () => { if (A.simpanForm.busy) return; A.simpanForm.busy = true; try { const f = {}; $('#lembarIsi').querySelectorAll('[name]').forEach((i) => (f[i.name] = i.value)); const g = await formLembar.cb(f); if (typeof g === 'string') return toast(g); simpan(); tutupLembar(); ulang(); } finally { A.simpanForm.busy = false; } };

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
  const back = '<a href="#ikhtisar" class="kembali-t">' + IC.kiri + ' Ikhtisar</a>';
  if (DB.ent !== 'semua' && jenisEnt(DB.ent) === 'usaha') return back + '<header class="hdr"><h1>Dana darurat</h1></header>' + sakelarEnt() + '<div class="kosong"><div class="kosong-wadah">' + IC.info + '</div><b>Khusus Pribadi</b><div class="catatan-kecil">Dana darurat tidak ditampilkan untuk ' + esc(namaEnt(DB.ent)) + '. Ganti ke entitas pribadi atau Semua.</div><button class="tombol tombol-utama" data-a="setEnt" data-k="' + entPribadiDef() + '">Lihat ' + esc(namaEnt(entPribadiDef())) + '</button></div>';
  const d = hitungDana(); const pct = d.target ? Math.min(100, d.total / d.target * 100) : 0; const kurang = Math.max(0, d.target - d.total);
  const warna = ['var(--kel-pendapatan-teks)', 'var(--kel-transportasi-teks)', 'var(--kel-investasi-aset-teks)', 'var(--kel-hiburan-teks)', 'var(--kel-makan-luar-teks)', 'var(--kel-keuangan-bank-teks)'];
  let acc = 0; const seg = d.total ? d.wadah.filter((w) => w.nilai > 0).map((w, i) => { const a = acc / d.total * 360; acc += w.nilai; return warna[i % 6] + ' ' + a.toFixed(1) + 'deg ' + (acc / d.total * 360).toFixed(1) + 'deg'; }).join(',') : 'var(--warna-permukaan-2) 0 360deg';
  return back + '<header class="hdr"><div><div class="tgl">Pribadi • target ' + DB.dd.bulan + ' bulan</div><h1>Dana darurat</h1></div></header>' +
    '<section class="kartu-hero"><span class="hero-label">Terkumpul</span><div class="hero-angka ' + kelasAngka(d.total) + '">' + rp(d.total) + '</div><div class="progres-trek"><div class="progres-isi" style="width:' + pct + '%;background:var(--warna-hero-teks)"></div></div><div class="hero-kaki"><div class="hero-sub"><span class="hero-sub-label">Target</span><span class="hero-sub-nilai">' + rp(d.target) + '</span></div><div class="hero-sub"><span class="hero-sub-label">' + (kurang ? 'Kurang' : 'Status') + '</span><span class="hero-sub-nilai">' + (kurang ? rp(kurang) : 'Tercapai') + '</span></div></div></section>' +
    '<section class="kartu"><div class="baris-j"><b>Kebutuhan bulanan</b><button class="chip" data-a="aturDana">Atur</button></div><div class="angka-sedang angka">' + rp(d.kebutuhan) + '</div><div class="catatan-kecil">' + (d.otomatis ? 'Dihitung otomatis dari beban Wajib dan Penting ±30 hari. ' : 'Diisi manual. ') + 'Dana setara <b>' + d.bulanCukup.toFixed(1) + ' bulan</b> kebutuhan.</div></section>' +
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
  return '<a href="#laporan" class="kembali-t">' + IC.kiri + ' Laporan</a><header class="hdr"><div><div class="tgl">' + namaEnt(DB.ent) + '</div><h1>Rekap bulanan</h1></div><div style="display:flex;gap:6px;align-items:center"><button class="ikon-btn" data-a="bulanRek" data-d="-1" aria-label="Bulan sebelumnya">' + IC.kiri + '</button><b style="min-width:76px;text-align:center">' + BLN[REK.m] + ' ' + REK.y + '</b><button class="ikon-btn" data-a="bulanRek" data-d="1" aria-label="Bulan berikutnya">' + IC.kanan + '</button></div></header>' + sakelarEnt() +
    '<section class="kartu-hero"><span class="hero-label">Surplus ' + BULAN[REK.m] + '</span><div class="hero-angka ' + kelasAngka(d.pend - d.beb) + '">' + rp(d.pend - d.beb) + '</div><div class="hero-kaki"><div class="hero-sub"><span class="hero-sub-label">Pendapatan</span><span class="hero-sub-nilai">' + rp(d.pend) + '</span></div><div class="hero-sub"><span class="hero-sub-label">Beban</span><span class="hero-sub-nilai">' + rp(d.beb) + '</span></div></div></section>' +
    (d.sub ? '<div class="kartu-subsidi" style="background:var(--warna-subsidi-latar);border-color:var(--warna-subsidi-garis);color:var(--warna-subsidi-teks)">Dibayar pihak lain: <b>' + rp(d.sub) + '</b> (terpisah dari pendapatan dan beban di atas)</div>' : '') +
    '<section class="kartu"><h2 class="judul-bagian">Beban per kelompok</h2>' + (d.grup.length ? '<table class="tabel-tetap"><tbody>' + d.grup.map(([k, v]) => '<tr><td>' + esc(k) + '</td><td>' + rp(v) + ' <span class="teks-redup">' + Math.round(v / tot * 100) + '%</span></td></tr>').join('') + '</tbody></table>' : '<div class="catatan-kecil">Belum ada beban.</div>') + '</section>' +
    '<section class="kartu"><h2 class="judul-bagian">Beban per prioritas</h2><table class="tabel-tetap"><tbody>' + d.prio.map(([k, v]) => '<tr><td>' + k + '</td><td>' + rp(v) + '</td></tr>').join('') + '</tbody></table></section>' +
    '<section class="kartu"><h2 class="judul-bagian">Per akun</h2><table class="tabel-tetap"><thead><tr><th>Akun</th><th>Saldo akhir</th></tr></thead><tbody>' + d.akun.map((a) => '<tr><td>' + esc(a[0]) + ' <span class="teks-redup">' + a[1] + '</span></td><td>' + rp(a[4]) + '</td></tr>').join('') + '</tbody></table></section>' +
    '<section class="kartu"><div class="r"><span>Ekuitas akhir bulan</span><b>' + rp(d.p.ekuitas) + '</b></div><div class="r"><span>Jumlah transaksi</span><b>' + d.tx.length + '</b></div></section>' +
    '<div class="aksi-baris"><button class="tombol tombol-utama" data-a="eksporXlsx">Ekspor Excel (.xlsx)</button><button class="tombol tombol-sekunder" data-a="eksporRekapCsv">CSV</button><button class="tombol tombol-sekunder" data-a="cetakRekap">Cetak / PDF</button></div>';
};
A.bulanRek = (el) => { REK.m += +el.dataset.d; if (REK.m < 0) { REK.m = 11; REK.y--; } if (REK.m > 11) { REK.m = 0; REK.y++; } ulang(); };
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
const kartuEnt = () => '<div class="kartu"><h2>Entitas</h2><div class="sub" style="margin:6px 0 10px">Pisahkan pembukuan per pihak: pribadi, keluarga, usaha. Tambah atau kurangi sesuai kebutuhan.</div>' +
  ENTS().map((e) => '<div class="baris-j" style="padding:8px 0;border-top:1px solid var(--warna-garis)"><div><b>' + esc(e.nama) + '</b><div class="catatan-kecil">' + (e.jenis === 'usaha' ? 'Usaha' : 'Pribadi / keluarga') + ' • ' + DB.akun.filter((a) => a.ent === e.id).length + ' akun</div></div><button class="chip" data-a="ubahEnt" data-id="' + esc(e.id) + '">Ubah</button></div>').join('') +
  '<button class="tombol tombol-utama tombol-penuh" data-a="tambahEnt" style="margin-top:10px">Tambah entitas</button></div>';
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
const kartuHarian = () => '<div class="kartu"><h2>Masuk jatah harian</h2><div class="sub" style="margin:6px 0 10px">Hanya kategori yang menyala dihitung ke jatah harian Pribadi. Belanja keperluan besar dan tagihan sebaiknya dimatikan. Buku proyek tidak pernah dihitung.</div>' +
  KATALOG.filter((g) => GRUP_HARIAN.includes(g.n)).map((g) => '<div class="catatan-kecil" style="margin:10px 0 4px;font-weight:700">' + esc(g.n) + '</div><div>' + g.s.map((x) => '<button type="button" class="sub-harian" data-a="togHarian" data-k="' + esc(g.n + '|' + x.n) + '" aria-pressed="' + harianSub(g.n + '|' + x.n) + '">' + esc(x.n) + '</button>').join('') + '</div>').join('') + '</div>';
A.togHarian = (el) => { DB.jatahSub = DB.jatahSub || {}; const k = el.dataset.k; DB.jatahSub[k] = !harianSub(k); simpan(); ulang(); };
const kartuPindah = () => ENTS().length > 1 ? '<div class="kartu"><h2>Pindahkan catatan antar buku</h2><div class="sub" style="margin:6px 0 10px">Contoh: tagihan listrik dan air yang dulu dicatat di proyek rumah, pindah ke Pribadi. Saldo akun tidak berubah.</div><button class="tombol tombol-sek tombol-penuh" data-a="pindahBuku">Pindahkan catatan</button></div>' : '';
A.pindahBuku = () => {
  const subs = []; KATALOG.forEach((g) => { if (g.a !== 'masuk') g.s.forEach((x) => subs.push([g.n + '|' + x.n, g.n + ' \u00b7 ' + x.n])); });
  const dari = DB.ent && DB.ent !== 'semua' && DB.ent !== '*pribadi' ? DB.ent : (ENTS().find((e) => e.proyek) || ENTS()[0]).id;
  formLembar('Pindahkan catatan antar buku', [{ l: 'Dari buku', n: 'dari', v: dari, pilih: optEnt() }, { l: 'Kategori', n: 'sub', v: '', pilih: [['', 'Semua kategori']].concat(subs) }, { l: 'Mulai tanggal', n: 'tgl', v: DB.mulai, type: 'date' }, { l: 'Ke buku', n: 'ke', v: entPribadiDef(), pilih: optEnt() }], (f) => {
    if (f.dari === f.ke) return 'Pilih dua buku yang berbeda';
    let n = 0; DB.tx.forEach((t) => { if ((t.tipe !== 'beban' && t.tipe !== 'pendapatan') || entTx(t) !== f.dari || t.tgl < (f.tgl || '0000')) return; if (f.sub) { const c = KAT[t.kat]; if (!c || c.g + '|' + c.sub !== f.sub) return; } t.ent = f.ke; n++; });
    setTimeout(() => toast(n + ' catatan dipindah ke ' + namaEnt(f.ke)), 300);
  });
};
const pengAsli = LAYAR.pengaturan;
LAYAR.pengaturan = () => {
  DB.anggE = DB.anggE || {}; ENTS().forEach((e) => { UCB['setAng_' + e.id] = (n) => { DB.anggE[e.id] = n; simpan(); }; }); UCB.setBatas = (n) => { DB.batasKeinginan = n; simpan(); };
  let h = pengAsli();
  h = h.replace(/<label class="lbl" style="margin-top:10px">Anggaran beban per bulan<input[^>]*><\/label>/, ENTS().map((e) => '<div class="bidang" style="margin-top:12px"><span class="label-bidang">' + (e.proyek ? 'Target dana proyek (total) \u00b7 ' : 'Anggaran harian per bulan \u00b7 ') + esc(e.nama) + '</span>' + uangHTML('setAng_' + e.id, anggE(e.id), { label: (e.proyek ? 'Target dana proyek ' : 'Anggaran harian per bulan ') + e.nama }) + '</div>').join(''));
  h = h.replace(/<label class="lbl" style="margin-top:10px">Batas belanja keinginan per bulan<input[^>]*><\/label>/, '<div class="bidang" style="margin-top:12px"><span class="label-bidang">Batas belanja keinginan per bulan</span>' + uangHTML('setBatas', DB.batasKeinginan || 0, { label: 'Batas belanja keinginan' }) + '</div>');
  return h.replace('<div class="kartu"><h2>Cadangan &amp; ekspor</h2>', kartuEnt() + kartuPindah() + kartuHarian() + '<div class="kartu"><h2>Rekap &amp; Excel</h2><div class="sub" style="margin:6px 0 10px">Ringkasan per bulan, ekspor Excel, CSV, dan cetak PDF.</div><a class="tombol tombol-utama tombol-penuh" href="#rekap">Buka rekap bulanan</a></div><div class="kartu"><h2>Cadangan &amp; ekspor</h2>');
};

/* ---------- cadangan lengkap (termasuk foto nota) ---------- */
A.cadangan = async () => { const nota = await notaSemua(); const d = JSON.parse(JSON.stringify(DB)); d._nota = nota; unduh('RY-FINANCE-cadangan-' + hariIni() + '.json', JSON.stringify(d), 'application/json'); };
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
