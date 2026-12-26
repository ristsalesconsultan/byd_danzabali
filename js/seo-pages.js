// Halaman SEO: /promo, /harga, /test-drive, FAQ beranda, dan perbandingan M6 EV vs M6 DM.
// Semua harga/varian diambil dari `M` di js/app.js (satu sumber data). Dipakai browser dan scripts/prerender.js.
// Teks EN ada di atribut data-en (mekanisme yang sama dengan bagian lain website).

// PROMO AKTIF: isi hanya dengan promo yang sudah dikonfirmasi dealer. Contoh format:
//   {judul:"...", isi:"...", berlaku:"1–31 Januari 2027", syarat:"..."}
// Kosong = halaman /promo tidak mengklaim promo apa pun. Setelah mengisi, jalankan: npm run seo:sync
const PROMOS=[];

const PAGE_META={
"promo":{label:"Promo",title:"Promo & Diskon BYD Bali – Cek Penawaran | BYD Arista Denpasar",desc:"Cek promo dan diskon BYD di Bali: harga OTR, estimasi DP & cicilan, serta cara meminta penawaran terbaru dari BYD Arista Denpasar."},
"harga":{label:"Harga BYD Bali",title:"Harga Mobil BYD Bali – Daftar OTR Semua Tipe & Varian",desc:"Daftar harga mobil BYD di Bali (OTR) untuk semua model dan varian, lengkap dengan estimasi DP 20% dan cicilan. BYD Arista Denpasar."},
"test-drive":{label:"Test Drive",title:"Test Drive BYD Bali – Booking Jadwal | BYD Arista Denpasar",desc:"Booking test drive BYD di Bali: pilih model, tanggal, dan waktu. Di showroom BYD Arista Denpasar atau ajukan test drive ke rumah."}};

const xa=s=>String(s).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
const tx=(tag,id,en,attr="")=>`<${tag}${attr?" "+attr:""} data-en="${xa(en)}">${id}</${tag}>`;
const rpEn=n=>"Rp "+Math.round(n).toLocaleString("en-US");
const lnk=(href,id,en,cls="btn ln")=>tx("a",id,en,`class="${cls}" href="${href}"`);
const faq=list=>list.map(f=>`<div class="faq">${tx("h3",f[0],f[1])}${tx("p",f[2],f[3])}</div>`).join("");
const priceNote=()=>tx("p","Harga OTR Bali mengacu pada price list dealer dan dapat berubah sewaktu-waktu. DP dan angsuran merupakan estimasi dan perlu dikonfirmasi kembali.","Bali OTR prices follow the dealer price list and may change at any time. Down payment and installments are estimates and need to be reconfirmed.",'class="note"');
const range=()=>{const a=M.map(m=>cv(m)[1]*1000);return[Math.min(...a),Math.max(...a)]};
const addr="Jl. Gatot Subroto Barat No.99A, Pemecutan Kaja, Kec. Denpasar Utara, Kota Denpasar, Bali 80111";

function homeFaq(){const[lo,hi]=range(),a=M[0],e=est(cv(a),2,.2),names=M.map(bnm).join(", ");
return faq([
["Berapa harga mobil BYD di Bali?","How much is a BYD in Bali?",`Harga OTR Bali mulai ${rp(lo)} hingga ${rp(hi)} (harga awal tiap model, termasuk Denza).`,`Bali OTR prices start from ${rpEn(lo)} up to ${rpEn(hi)} (starting price per model, including Denza).`],
["Apa saja pilihan mobil BYD?","Which BYD models are available?",`${names}.`,`${names}.`],
["Berapa DP dan cicilan mobil BYD?","What are the down payment and installments?",`Contoh ${bnm(a)}: DP 20% ${rp(e.dp)} dan angsuran sekitar ${rp(e.ins)} per bulan untuk 36 bulan. Ini estimasi, bukan persetujuan kredit.`,`Example for ${bnm(a)}: 20% down payment ${rpEn(e.dp)} and about ${rpEn(e.ins)} per month over 36 months. This is an estimate, not a credit approval.`],
["Apa promo BYD terbaru?","What is the latest BYD promo?","Promo berubah dari waktu ke waktu. Lihat halaman Promo atau tanyakan penawaran terbaru lewat WhatsApp 0877-1375-0093.","Promos change over time. See the Promo page or ask for the latest offer on WhatsApp 0877-1375-0093."],
["Bagaimana cara test drive?","How do I book a test drive?","Pilih model, isi data diri, lalu pilih jadwal. Jadwal terkonfirmasi setelah tim dealer membalas pesan WhatsApp Anda.","Choose a model, enter your details, then pick a schedule. It is confirmed once the dealer team replies to your WhatsApp message."],
["Di mana lokasi dealer BYD Arista Bali?","Where is the BYD Arista Bali dealer?",`Showroom BYD Arista Denpasar, ${addr}.`,`Showroom BYD Arista Denpasar, ${addr}.`],
["Apa perbedaan BYD M6 dan M6 DM?","How do the BYD M6 and M6 DM differ?","M6 adalah MPV listrik, sedangkan M6 DM adalah MPV plug-in hybrid. Harga dan spesifikasi tiap varian ada di halaman masing-masing model.","The M6 is an electric MPV, while the M6 DM is a plug-in hybrid MPV. Prices and specifications are on each model page."]])
+`<p>${lnk("/harga","Lihat Daftar Harga","See Price List")} ${lnk("/promo","Info Promo","Promo Info")} ${lnk("/test-drive","Booking Test Drive","Book a Test Drive")}</p>`}

function m6Compare(id){if(id!="m6"&&id!="m6-dm")return"";
const rows=["m6","m6-dm"].flatMap(k=>{const m=find(k);return m.v.map(v=>`<tr><td><a href="/model/${k}">BYD ${m.n}</a></td><td>${v[0]}</td><td>${rp(v[1]*1000)}</td><td>${v[3]} km</td><td>${String(v[4]).replace(".",",")} kWh</td></tr>`)}).join("");
return tx("h2","Perbandingan <b>BYD M6 EV dan M6 DM</b>","<b>BYD M6 EV vs M6 DM</b> comparison",'style="margin-top:56px"')
+tx("p","M6 EV digerakkan listrik penuh. M6 DM adalah plug-in hybrid. Angka jarak tempuh keduanya tidak bisa dibandingkan langsung karena sumber energinya berbeda.","The M6 EV is fully electric. The M6 DM is a plug-in hybrid. Their range figures are not directly comparable because the energy sources differ.",'class="mi"')
+`<div style="overflow-x:auto"><table class="tbl"><thead><tr><th>Model</th><th>Varian</th><th>Harga OTR Bali</th><th>Jarak tempuh</th><th>Baterai</th></tr></thead><tbody>${rows}</tbody></table></div>`}

function pageHtml(id){
const P=PAGE_META[id];if(!P)return"";
const hero=(eb,h1,h1en,lead,leaden,btns)=>`<div class="kv"><div class="wrap"><div class="eyebrow">${eb}</div>${tx("h1",h1,h1en,'class="dh"')}${tx("p",lead,leaden,'class="mi" style="color:#c9cacd"')}${btns}</div></div>`;
const crumb=`<nav class="bc" aria-label="Breadcrumb"><a href="/">Beranda</a><span aria-hidden="true">›</span><span aria-current="page">${P.label}</span></nav>`;
const h2=(a,b)=>tx("h2",a,b,'style="margin-top:56px"');
const waBtn=(msg,a,b)=>tx("a",a,b,`class="btn p" target="_blank" rel="noopener" href="${wa(msg)}"`);
if(id=="harga"){const[lo]=range();
const rows=M.map(m=>m.v.map(v=>{const e=est(v,2,.2);return `<tr><td><a href="/model/${m.id}">${bnm(m)}</a></td><td>${v[0]}</td><td>${m.t}</td><td>${rp(v[1]*1000)}</td><td>${e?rp(e.dp):"–"}</td><td>${e?rp(e.ins)+(e.ind?" (indikatif)":""):"–"}</td></tr>`}).join("")).join("");
return hero("Price list","Harga Mobil <b>BYD Bali</b>","<b>BYD Bali</b> car prices",`Daftar harga OTR Bali semua model dan varian di BYD Arista Denpasar, mulai ${rp(lo)}.`,`Bali OTR price list for every model and variant at BYD Arista Denpasar, from ${rpEn(lo)}.`,waBtn("Halo BYD Arista Denpasar, saya ingin konfirmasi harga OTR Bali terbaru.","Konfirmasi Harga via WhatsApp","Confirm Price via WhatsApp"))
+`<section><div class="wrap">${crumb}${tx("h2","Daftar harga <b>semua varian</b>","Price list for <b>all variants</b>")}<div style="overflow-x:auto"><table class="tbl"><thead><tr><th>Model</th><th>Varian</th><th>Tipe</th><th>Harga OTR Bali</th><th>Est. DP 20%</th><th>Est. angsuran (36 bln)</th></tr></thead><tbody>${rows}</tbody></table></div>${priceNote()}
${h2("Pertanyaan tentang <b>harga BYD</b>","Questions about <b>BYD prices</b>")}${faq([
["Apa arti harga OTR?","What does OTR price mean?","OTR (on the road) adalah harga kendaraan siap jalan dengan surat-surat. Tanyakan rincian komponennya kepada tim dealer sebelum memesan.","OTR (on the road) is the price of a vehicle ready to drive with its papers. Ask the dealer team for the breakdown before ordering."],
["Apakah harga bisa berubah?","Can prices change?","Bisa. Selalu konfirmasi harga terbaru lewat WhatsApp sebelum transaksi.","Yes. Always confirm the latest price on WhatsApp before any transaction."]])}
<p>${lnk("/simulasi-kredit","Hitung Simulasi Kredit","Calculate Credit")} ${lnk("/promo","Info Promo","Promo Info")} ${lnk("/test-drive","Booking Test Drive","Book a Test Drive")}</p></div></section>`}
if(id=="promo"){
const active=PROMOS.length?PROMOS.map(p=>`<div class="faq"><h3>${p.judul}</h3><p>${p.isi}</p><p class="note">Berlaku: ${p.berlaku}. ${p.syarat||""}</p></div>`).join(""):tx("p","Saat ini belum ada program promo atau diskon yang dicantumkan di halaman ini. Hubungi kami untuk menanyakan penawaran yang sedang berlaku beserta syaratnya.","No promo or discount program is currently listed on this page. Contact us to ask about current offers and their terms.",'class="mi"');
const rows=M.map(m=>{const e=est(cv(m),2,.2);return e?`<tr><td><a href="/model/${m.id}">${bnm(m)}</a></td><td>${rp(cv(m)[1]*1000)}</td><td>${rp(e.dp)}</td><td>${rp(e.ins)}${e.ind?" (indikatif)":""}</td></tr>`:""}).join("");
return hero("Promo","Promo <b>BYD Bali</b>","<b>BYD Bali</b> promo","Informasi penawaran BYD di Bali dari BYD Arista Denpasar. Minta promo terbaru sesuai model dan cara pembayaran Anda.","BYD offers in Bali from BYD Arista Denpasar. Ask for the latest promo for your model and payment method.",waBtn("Halo BYD Arista Denpasar, saya ingin tahu promo dan diskon BYD terbaru di Bali.","Tanya Promo via WhatsApp","Ask About Promos on WhatsApp"))
+`<section><div class="wrap">${crumb}${tx("h2","Promo <b>yang berlaku</b>","<b>Current</b> promos")}${active}
${h2("Sudah termasuk <b>dalam harga</b>","<b>Included</b> in the price")}<ul>${tx("li","BYD Dolphin: harga termasuk wall charging.","BYD Dolphin: price includes wall charging.")}${tx("li","BYD Sealion 7 varian Performance: sudah termasuk wall charging.","BYD Sealion 7 Performance: wall charging included.")}${tx("li","BYD Seal varian Performance: sudah termasuk wall charging.","BYD Seal Performance: wall charging included.")}</ul>
${h2("Estimasi <b>DP dan cicilan</b>","<b>Down payment and installment</b> estimates")}<div style="overflow-x:auto"><table class="tbl"><thead><tr><th>Model</th><th>Harga OTR Bali (mulai)</th><th>Est. DP 20%</th><th>Est. angsuran (36 bln)</th></tr></thead><tbody>${rows}</tbody></table></div>${priceNote()}
<p>${lnk("/simulasi-kredit","Hitung Simulasi Kredit","Calculate Credit")} ${lnk("/harga","Lihat Daftar Harga","See Price List")} ${lnk("/test-drive","Booking Test Drive","Book a Test Drive")}</p></div></section>`}
return hero("Test drive","Test Drive <b>BYD Bali</b>","<b>BYD Bali</b> test drive","Coba langsung mobil BYD pilihan Anda di showroom BYD Arista Denpasar, atau ajukan test drive ke rumah.","Try your chosen BYD at the BYD Arista Denpasar showroom, or request a home test drive.",waBtn("Halo BYD Arista Denpasar, saya ingin menjadwalkan test drive BYD.","Tanya via WhatsApp","Ask on WhatsApp"))
+`<section><div class="wrap">${crumb}${tx("h2","Cara <b>booking test drive</b>","How to <b>book a test drive</b>")}<ol>${tx("li","Pilih model dan varian BYD.","Choose a BYD model and variant.")}${tx("li","Isi nama dan nomor WhatsApp.","Enter your name and WhatsApp number.")}${tx("li","Pilih lokasi, tanggal, dan waktu.","Choose location, date and time.")}${tx("li","Kirim pesan WhatsApp yang sudah disiapkan dan tunggu konfirmasi tim dealer.","Send the prepared WhatsApp message and wait for the dealer team to confirm.")}</ol>
${tx("p",`Lokasi showroom: ${addr}.`,`Showroom: ${addr}.`,'class="mi"')}<p>${lnk("/harga","Lihat Daftar Harga","See Price List")} ${lnk("/#dealer","Lihat Lokasi Dealer","View Dealer Location")}</p></div></section><div id="tdslot"></div>`}
