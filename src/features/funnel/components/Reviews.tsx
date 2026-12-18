'use client';

import { REVIEWS } from "../content";
import { useLanguage } from "../language";

/** The 3 Google reviews. Quotes stay as written (French), in both languages. */
export const Reviews = () => {
  const { t } = useLanguage();
  return (
    <section>
      <h2 className="mt-8 mb-[18px] text-center font-display text-2xl font-extrabold text-heading min-[700px]:mt-10 min-[700px]:text-[28px]">
        {t.reviewsTitle}
      </h2>
      <div className="grid grid-cols-1 gap-4 min-[700px]:grid-cols-3">
        {REVIEWS.map((review) => (
          <figure key={review.author} className="card p-5">
            <div aria-label="5/5" className="tracking-[2px] text-star">★★★★★</div>
            <blockquote lang="fr" dir="ltr" className="my-2 text-start text-[15px]">
              {review.text}
            </blockquote>
            <figcaption className="text-[13.5px] text-muted">
              <b className="text-foreground">{review.author}</b> · {t.googleReview}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
};
