import { BAKERY_INFO, TESTIMONIALS } from '../data/bakery';

export function TestimonialsSection() {
  return (
    <section className="testi" id="testimoni" aria-labelledby="testimoni-heading">
      <div className="wrap">
        <h2 id="testimoni-heading">Kata yang Sudah Coba</h2>
        <div className="testi-grid">
          <div className="testi-photo">
            <img
              src={BAKERY_INFO.testimonialPhoto}
              alt="Roll abon 77 Bakery dari dekat"
              width={520}
              height={390}
              loading="lazy"
              decoding="async"
            />
          </div>
          <div>
            {TESTIMONIALS.map((item) => (
              <blockquote key={item.id}>
                <p>{item.quote}</p>
                <footer>{item.author}</footer>
              </blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
