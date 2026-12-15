import { BAKERY_INFO } from '../data/bakery';
import { CodBoxIcon, OvenIcon, SunriseIcon } from './BakeryIcons';

export function KitchenSection() {
  return (
    <section className="fancy" id="dapur" aria-labelledby="dapur-heading">
      <div className="wrap">
        <div className="fancy-head">
          <div>
            <p className="eyebrow">Dapur Rumahan Rambipuji</p>
            <h2 id="dapur-heading">
              Nggak neko-neko.
              <br />
              Yang penting enak.
            </h2>
          </div>
          <p className="sub">
            Kami bakery rumahan di Kecamatan Rambipuji, Kabupaten Jember. Rotinya dipanggang mengikuti pesanan yang masuk, jadi yang sampai ke tanganmu selalu roti baru matang pagi itu, bukan stok lama.
          </p>
        </div>

        <div className="fancy-grid">
          <div className="oven">
            <video
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster={BAKERY_INFO.ovenPoster}
              aria-label="Video roti 77 Bakery sedang dipanggang di oven dapur"
            >
              <source src={BAKERY_INFO.ovenVideo} type="video/mp4" />
            </video>
            <div className="cap">
              <span className="live-dot" aria-hidden="true" />
              <div>
                <strong>Dipanggang langsung di oven kami</strong>
                <span>Video asli dari dapur 77 Bakery</span>
              </div>
            </div>
          </div>

          <div className="feats-col">
            <div className="feats-top">
              <div className="feat blue">
                <div className="ic">
                  <OvenIcon />
                </div>
                <h3>Dipanggang Sesuai Pesanan</h3>
                <p>Tanpa nyetok lama. Pesanan masuk, baru kami adon dan panggang fresh.</p>
              </div>
              <div className="feat purple">
                <div className="ic">
                  <SunriseIcon />
                </div>
                <h3>Ready Tiap Pagi</h3>
                <p>Pre-order hari ini, pagi harinya roti sudah hangat siap diambil atau diantar.</p>
              </div>
            </div>

            <div className="feat pinkc feat-wide">
              <div className="feat-wide-copy">
                <div className="ic">
                  <CodBoxIcon />
                </div>
                <h3>Bisa COD &amp; Kemasan Dus Rapi</h3>
                <p>
                  Bayar di tempat saat roti sampai di Rambipuji. Cocok untuk bekal sekolah, camilan keluarga, hingga pesanan dus acara ratusan pcs.
                </p>
              </div>
              <div className="feat-wide-media">
                <img
                  src={BAKERY_INFO.bolenBoxPhoto}
                  alt={BAKERY_INFO.bolenBoxAlt}
                  width={360}
                  height={280}
                  loading="lazy"
                  decoding="async"
                />
                <span>Bolen dalam Dus Siap Kirim</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
