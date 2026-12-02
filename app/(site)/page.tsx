import Link from "next/link";
import TenunBand from "@/components/tenun-band";
import ProgramList from "@/components/program-list";
import FundingPanel from "@/components/funding-panel";
import CountUp from "@/components/bits/count-up";
import SplitText from "@/components/bits/split-text";
import BlurText from "@/components/bits/blur-text";
import DecryptText from "@/components/bits/decrypt-text";
import RotatingText from "@/components/bits/rotating-text";
import Marquee from "@/components/bits/marquee";
import BorderBeam from "@/components/bits/border-beam";
import Magnet from "@/components/bits/magnet";
import SpotlightCard from "@/components/bits/spotlight-card";
import StarBorder from "@/components/bits/star-border";
import GoogleMapsEmbed from "@/components/bits/google-maps-embed";
import Reveal from "@/components/reveal";
import MagneticLink from "@/components/magnetic-link";
import { NewsCard } from "@/components/news";
import HeroStage from "@/components/hero-stage";
import { programs, site, tiers } from "@/lib/content";
import { listSponsors, listBerita } from "@/lib/repo";
import { compactRupiah, formatDate } from "@/lib/format";

export const revalidate = 300;

const programWords = ["pemetaan digital desa", "edukasi lingkungan", "penghijauan", "pengolahan air"];

export default async function Home() {
  const sponsors = await listSponsors();
  const top = sponsors.slice(0, 3);
  const berita = await listBerita();
  const latest = [...berita].sort((a, b) => (a.tanggal < b.tanggal ? 1 : -1)).slice(0, 3);
  const beritaCards = latest.map((b) => ({ ...b, tanggal: formatDate(b.tanggal) }));

  return (
    <>
      <section className="hero">
        <HeroStage />

        <div className="wrap hero__inner">
          <div className="hero__top">
            <span>
              <i className="dot" aria-hidden="true" />
              <DecryptText text="PMKM ARUTALA 2027" />
            </span>
            <span>{site.coords.dms}</span>
            <span>{site.dates.label}</span>
          </div>

          <div>
            <div className="hero__name-mask">
              <h1 className="hero__name">ARUTALA</h1>
            </div>
            <p className="hero__tagline">
              <SplitText text="Menjejak bakti, menjaga lestari." />
            </p>
          </div>

          <div className="hero__grid">
            <div>
              <p className="hero__desc">
                <strong>38 mahasiswa Teknik Lingkungan Universitas Tanjungpura</strong> bekerja selama 15 hari di
                Dusun Sungai Utik, Desa Batu Lintang, Kapuas Hulu. Empat program: pemetaan digital desa, edukasi
                lingkungan, penghijauan, dan penyediaan alat pengolahan air.
              </p>
              <p className="hero__note">
                <span className="mono">Fokus</span>
                <RotatingText words={programWords} />
              </p>
            </div>

            <dl className="hero__data">
              <div>
                <dt>Lokasi</dt>
                <dd>
                  {site.village}, {site.district}
                  <br />
                  {site.regency}, {site.province}
                </dd>
              </div>
              <div>
                <dt>Waktu</dt>
                <dd>{site.dates.label}</dd>
              </div>
              <div>
                <dt>Peserta</dt>
                <dd>
                  {site.participants} mahasiswa, {site.committeeFields} bidang kepanitiaan
                </dd>
              </div>
              <div>
                <dt>Program</dt>
                <dd>{site.programCount} program kerja, 4 divisi</dd>
              </div>
            </dl>
          </div>

          <div className="hero__actions">
            <Magnet strength={0.18}>
              <StarBorder className="rb-star-c" speed={4.5}>
                <Link className="btn btn--primary" href="/sponsor#paket">
                  Lihat paket sponsor
                </Link>
              </StarBorder>
            </Magnet>
            <Magnet strength={0.14}>
              <Link className="btn btn--on-dark" href="/dokumentasi">
                Dokumentasi lapangan
              </Link>
            </Magnet>
            <Magnet strength={0.14}>
              <Link className="btn btn--on-dark" href="/program">
                Empat program kerja
              </Link>
            </Magnet>
          </div>
        </div>

        <div className="hero__scroll" aria-hidden="true">
          <span>Gulir</span>
          <i />
        </div>
        <TenunBand variant="dark" />
      </section>

      <div className="marquee-band">
        <Marquee duration={46}>
          {[
            { strong: "Pendaftaran mitra", label: "empat tingkat dukungan dibuka sampai keberangkatan", href: "/sponsor" },
            { strong: "Kabar terbaru", label: latest[0]?.judul ?? "ruang kabar redaksi humas", href: "/berita" },
            { strong: "Logbook", label: "15 hari dijadwalkan, foto menyusul dari lapangan", href: "/dokumentasi" },
            { strong: "Rumah Betang", label: "ruang temu akhir ekspedisi, di Dusun Sungai Utik", href: "/berita/rumah-betang-temu-akhir" },
          ].map((it) => (
            <Link className="marquee-band__item" href={it.href} key={it.strong}>
              <strong>{it.strong}</strong> <span>{it.label}</span>
            </Link>
          ))}
        </Marquee>
      </div>

      <section className="section section--tight">
        <div className="wrap">
          <div data-reveal className="manifesto">
            <p className="eyebrow">Ringkasan ekspedisi</p>
            <BlurText
              as="h2"
              className="section-title"
              text="Empat kerja lapangan, satu arah: ruang dan air desa yang terurus."
            />
          </div>
          <div className="stats" data-reveal>
            <div className="stat">
              <b><CountUp to={38} pad={2} /></b>
              <span>Mahasiswa peserta</span>
            </div>
            <div className="stat">
              <b><CountUp to={15} pad={2} /></b>
              <span>Hari di lapangan</span>
            </div>
            <div className="stat">
              <b><CountUp to={4} pad={2} /></b>
              <span>Program kerja</span>
            </div>
            <div className="stat">
              <b><CountUp to={2} pad={2} /></b>
              <span>Desa binaan</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="lokasi-judul">
        <div className="wrap">
          <div className="split">
            <div data-reveal>
              <p className="eyebrow">Lokasi kegiatan</p>
              <h2 className="section-title" id="lokasi-judul">
                Hulu Kapuas, di jalan menuju <em>Betung Kerihun.</em>
              </h2>
              <div className="prose" style={{ marginTop: "1.5rem" }}>
                <p>
                  Desa Batu Lintang berada di Kecamatan Embaloh Hulu, Kabupaten Kapuas Hulu. Dusun Sungai Utik di
                  dalamnya dikenal karena Rumah Betang dan pengelolaan hutan adat yang dijaga turun temurun.
                </p>
                <p>
                  Jarak dari Pontianak menempuh jalur darat lintas Kalimantan Barat, dengan bus perintis sebagai
                  moda utama. Perjalanan ini menjadi bagian dari kebutuhan anggaran terbesar dalam proposal.
                </p>
                <p>
                  Tiga persoalan yang dijawab program: data ruang desa yang belum terdigitalisasi, kesadaran
                  pengelolaan sampah dan sanitasi, serta akses air bersih di Desa Sebindang.
                </p>
              </div>
            </div>

            <div data-reveal style={{ display: "grid", gap: "1.25rem" }}>
              <GoogleMapsEmbed
                lat={site.coords.lat}
                lng={site.coords.lng}
                zoom={13}
                title="Citra satelit lokasi kegiatan ARUTALA di Desa Batu Lintang, Kapuas Hulu (Google Maps)"
                caption={`Citra satelit \u00b7 ${site.coords.dms}`}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section section--paper2" aria-labelledby="program-judul">
        <div className="wrap">
          <div className="section-head">
            <div data-reveal>
              <p className="eyebrow">Program kerja</p>
              <h2 className="section-title" id="program-judul">
                Empat program, satu arah: <em>desa yang mandiri.</em>
              </h2>
            </div>
            <p className="lede" data-reveal>
              Setiap program punya indikator keberhasilan yang bisa diperiksa, bukan hanya dokumentasi seremonial.
              Buka tiap baris untuk membaca rincian kegiatan.
            </p>
          </div>

          <ProgramList programs={programs.slice(0, 4)} compact />

          <div style={{ marginTop: "1.75rem" }} data-reveal>
            <Link className="textlink" href="/program">
              Rincian lengkap dan jadwal 15 hari
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--river" aria-labelledby="anggaran-judul">
        <div className="wrap">
          <h2 className="sr-only" id="anggaran-judul">
            Transparansi anggaran
          </h2>
          <FundingPanel />
        </div>
      </section>

      <section className="section" aria-labelledby="paket-judul">
        <div className="wrap">
          <div className="section-head" data-reveal>
            <div>
              <p className="eyebrow">Kemitraan</p>
              <h2 className="section-title" id="paket-judul">
                Empat tingkat dukungan, satu aturan <em>tata letak yang adil.</em>
              </h2>
            </div>
            <p className="lede">
              Posisi dan ukuran logo ditentukan oleh akumulasi nominal dukungan. Sponsor terbesar mendapat slot
              terbesar pada rompi panitia, sisanya berurutan dari kiri atas ke kanan bawah.
            </p>
          </div>

          <div className="tier-list" data-reveal>
            {tiers.map((t) => (
              <div className={`tier tier--${t.name.toLowerCase().replace(/\s+/g, "-")}`} key={t.name}>
                <div>
                  <span className="tier__name">
                    <i className="tier__dot" aria-hidden="true" />
                    {t.name}
                  </span>
                  <span className="tier__range">{t.range}</span>
                </div>
                <p className="tier__fac">{t.facilities.slice(0, 4).join(", ")}.</p>
                <span className="tier__count">{t.facilities.length} fasilitas</span>
              </div>
            ))}
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: ".75rem", marginTop: "1.75rem" }} data-reveal>
            <Magnet strength={0.16}>
              <Link className="btn btn--primary" href="/sponsor#paket">
                Baca paket dan fasilitas
              </Link>
            </Magnet>
            <Link className="btn btn--ghost" href="/sponsor#adopsi">
              Adopsi pos kebutuhan
            </Link>
          </div>

          {top.length > 0 && (
            <div style={{ marginTop: "3.4rem" }}>
              <p className="eyebrow" data-reveal>Pendukung teratas</p>
              <div className="card-grid">
                {top.map((s, i) => (
                  <Reveal key={s.id} delay={i * 90}>
                    <BorderBeam duration={9}>
                      <div className="card">
                        <p className="mono small muted" style={{ margin: 0 }}>
                          Peringkat {i + 1}
                        </p>
                        <p className="display" style={{ fontSize: "1.35rem", margin: ".35rem 0" }}>
                          {s.tampilkan_nama ? s.nama_sponsor : "Sahabat Lestari"}
                        </p>
                        <p className="mono small" style={{ margin: 0 }}>
                          {compactRupiah(s.nominal_akumulasi)}
                        </p>
                      </div>
                    </BorderBeam>
                  </Reveal>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="section section--paper2" aria-labelledby="dok-judul">
        <div className="wrap">
          <div className="split">
            <div data-reveal>
              <p className="eyebrow">Dokumentasi</p>
              <h2 className="section-title" id="dok-judul">
                Arsip lapangan dibuka <em>setelah ekspedisi.</em>
              </h2>
              <p className="lede" style={{ marginTop: "1.25rem" }}>
                Foto dan catatan harian diunggah selama 7 sampai 21 Januari 2027, saat sinyal lapangan
                memungkinkan. Sampai saat itu, halaman dokumentasi hanya memuat jadwal resmi.
              </p>
              <Link className="textlink" href="/dokumentasi" style={{ marginTop: "1.5rem" }}>
                Lihat jadwal dan rencana dokumentasi
              </Link>
            </div>

            <div className="frame-grid" data-reveal>
              <div className="frame">
                <span>Foto lapangan menyusul</span>
                <figcaption>Pra-ekspedisi</figcaption>
              </div>
              <div className="frame">
                <span>Foto lapangan menyusul</span>
                <figcaption>7 sampai 21 Jan 2027</figcaption>
              </div>
              <div className="frame">
                <span>Foto lapangan menyusul</span>
                <figcaption>Laporan dampak</figcaption>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="berita-judul">
        <div className="wrap">
          <div className="section-head">
            <div data-reveal>
              <p className="eyebrow">Ruang kabar</p>
              <h2 className="section-title" id="berita-judul">
                Kabar dari panitia, <em>langsung dari sumbernya.</em>
              </h2>
            </div>
            <p className="lede" data-reveal>
              Ditulis Divisi Humas: persiapan, catatan lapangan, dan kemitraan. Berita baru dari panel
              admin muncul di sini tanpa perlu mengubah kode.
            </p>
          </div>

          {beritaCards.length > 0 && (
            <div className="news-grid">
              {beritaCards.map((n, i) => (
                <Reveal key={n.slug} delay={i * 90}>
                  <SpotlightCard className="news-spot"><NewsCard item={n} /></SpotlightCard>
                </Reveal>
              ))}
            </div>
          )}
          <div style={{ marginTop: "1.9rem", display: "flex", gap: "0.8rem", flexWrap: "wrap" }}>
            <MagneticLink href="/berita" className="btn btn--ghost btn--sm">
              Semua berita
            </MagneticLink>
            <MagneticLink href="/links" className="btn btn--ghost btn--sm" strength={0.16}>
              Kanal resmi
            </MagneticLink>
          </div>
        </div>
      </section>

      <section className="section section--paper2" aria-labelledby="ekosistem-judul">
        <div className="wrap">
          <div data-reveal style={{ maxWidth: "60ch", marginBottom: "2rem" }}>
            <p className="eyebrow">Satu ekosistem</p>
            <h2 className="section-title" id="ekosistem-judul">
              Enam ruang yang <em>saling menghidupi program.</em>
            </h2>
          </div>
          <div className="eco-grid">
            {[
              { t: "Program", p: "Empat kerja nyata dengan indikator yang bisa diperiksa.", d: "Rundown 15 hari, divisi, dan luaran terukur.", h: "/program" },
              { t: "Kemitraan", p: "Tingkatan sponsor adil: logo, fasilitas, dan slot rompi.", d: "Matriks fasilitas dan papan peringkat mitra.", h: "/sponsor" },
              { t: "Berita", p: "Kabar resmi tertulis, bukan berantai dari grup tak jelas.", d: "Kategori Kabar hingga Pasca, dikelola Humas.", h: "/berita" },
              { t: "Dokumentasi", p: "Logbook harian dan bukti foto sebelum-sesudah.", d: "Sinkron dengan status pekerjaan lapangan.", h: "/dokumentasi" },
              { t: "Tautan & Sosial", p: "Semua kanal resmi dalam satu daftar terpelihara.", d: "Instagram, TikTok, WhatsApp, dan proposal.", h: "/links" },
              { t: "Tentang", p: "Anggaran terbuka dan susunan panitia penuh.", d: "Semua angka dari proposal resmi.", h: "/tentang" },
            ].map((c) => (
              <Link key={c.t} href={c.h} className="eco-card" data-tilt>
                <h3>{c.t}</h3>
                <p>{c.p}</p>
                <p className="small muted" style={{ margin: 0 }}>{c.d}</p>
                <span className="eco-card__go">
                  Masuk
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M4 12h15m0 0-6-6m6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                  </svg>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="wrap">
          <TenunBand />
          <div className="cta-row" data-reveal>
            <p>
              Dukung ARUTALA 2027 sebelum keberangkatan <em>7 Januari.</em>
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: ".6rem" }}>
              <Magnet strength={0.16}>
                <Link className="btn btn--primary" href="/sponsor#paket">
                  Jadi mitra
                </Link>
              </Magnet>
              <a className="btn btn--ghost" href={`https://wa.me/${site.whatsapp}`} rel="noopener">
                Hubungi panitia
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
