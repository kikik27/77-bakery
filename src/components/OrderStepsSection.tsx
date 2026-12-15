import { ORDER_STEPS, buildWaLink } from '../data/bakery';
import { WhatsAppIcon } from './WhatsAppIcon';

export function OrderStepsSection() {
  return (
    <section className="order-sec" id="cara-order" aria-labelledby="cara-order-heading">
      <div className="wrap">
        <h2 id="cara-order-heading">Cara Ordernya Gampang</h2>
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
            Pesan via WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
