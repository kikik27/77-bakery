import { FAQ_ITEMS, ORDER_STEPS, buildWaLink } from '../data/bakery';
import { WhatsAppIcon } from './WhatsAppIcon';

export function OrderStepsSection() {
  return (
    <section className="order-sec" id="cara-order" aria-labelledby="cara-order-heading">
      <div className="wrap">
        <div className="order-head">
          <p className="eyebrow">Mudah &amp; Langsung ke Dapur</p>
          <h2 id="cara-order-heading">Cara Ordernya Gampang</h2>
        </div>

        <div className="steps">
          {ORDER_STEPS.map((step) => (
            <div key={step.num} className="step">
              <div className="num" aria-hidden="true">
                {step.num}
              </div>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </div>
          ))}
        </div>

        <div className="cta-center">
          <a
            className="btn"
            href={buildWaLink()}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon />
            Pesan Sekarang via WhatsApp
          </a>
        </div>

        <div className="faq-box" id="faq" aria-labelledby="faq-heading">
          <div className="faq-head">
            <h3 id="faq-heading">Pertanyaan yang Sering Ditanyakan</h3>
            <p>Info singkat soal pre-order, pengiriman COD Rambipuji, dan pesanan acara.</p>
          </div>
          <div className="faq-list">
            {FAQ_ITEMS.map((item, idx) => (
              <details key={item.id} className="faq-item" open={idx === 0}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
