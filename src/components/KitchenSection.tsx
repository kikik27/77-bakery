import { BAKERY_INFO } from '../data/bakery';

export function KitchenSection() {
  return (
    <section className="fancy" aria-labelledby="dapur-heading">
      <div className="wrap">
        <h2 id="dapur-heading">
          Nggak neko-neko.
          <br />
          Yang penting enak.
        </h2>
        <p className="sub">
          Kami bakery rumahan di Rambipuji, belum punya toko fisik. Rotinya dipanggang mengikuti pesanan yang masuk, jadi yang kamu terima selalu yang baru matang pagi itu.
        </p>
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
              Lagi dipanggang di oven kami
              <span>Video asli dari dapur 77 Bakery</span>
            </div>
          </div>

          <div className="feats">
            <div className="feat blue">
              <div className="ic" aria-hidden="true">🧑‍🍳</div>
              <h3>Dipanggang Sesuai Pesanan</h3>
              <p>Nggak nyetok lama-lama. Pesanan masuk, baru kami panggang.</p>
            </div>
            <div className="feat purple">
              <div className="ic" aria-hidden="true">🌅</div>
              <h3>Ready Tiap Pagi</h3>
              <p>Pre-order dulu, pagi harinya roti sudah siap diambil atau diantar.</p>
            </div>
            <div className="feat pinkc">
              <div className="ic" aria-hidden="true">💸</div>
              <h3>Bisa COD</h3>
              <p>Bayar pas rotinya sampai. Praktis buat bekal sekolah dan camilan di rumah.</p>
            </div>
            <div className="feat photo">
              <img
                src={BAKERY_INFO.kitchenPhoto}
                alt="Roti sobek wijen 77 Bakery dalam kemasan"
                width={380}
                height={260}
                loading="lazy"
                decoding="async"
              />
              <span>Roti Sobek Wijen</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
