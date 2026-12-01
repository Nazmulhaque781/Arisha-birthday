import { useState } from "react";
import { Heart, Sparkles } from "lucide-react";

const Letter = ({ onNext }) => {
  const [open, setOpen] = useState(false);

  return (
    <section className="letter-page relative min-h-screen overflow-hidden flex items-center justify-center px-5 py-16">
      {/* Background */}
      <div className="letter-bg" />
      <div className="letter-bg-overlay" />

      {/* Ambient glow */}
      <div className="letter-glow letter-glow-1" />
      <div className="letter-glow letter-glow-2" />

      {/* Floating particles */}
      <span className="letter-particle lp-1">✦</span>
      <span className="letter-particle lp-2">🌸</span>
      <span className="letter-particle lp-3">✧</span>
      <span className="letter-particle lp-4">♡</span>
      <span className="letter-particle lp-5">🌸</span>
      <span className="letter-particle lp-6">✦</span>

      <div className="relative z-10 max-w-3xl w-full text-center">
        {/* ================= INTRO ================= */}

        {!open ? (
          <div className="letter-intro">
            {/* Envelope */}
            <div className="special-envelope">
              <div className="envelope-glow" />

              <div className="envelope">
                <div className="envelope-back" />

                <div className="envelope-paper">
                  <span>For You</span>
                </div>

                <div className="envelope-flap" />

                <div className="envelope-heart">♡</div>
              </div>
            </div>

            <p className="letter-label">A LITTLE NOTE</p>

            <h2 className="letter-title">
              Your birthday deserved
              <span> more than just a simple wish...</span>
            </h2>

            <div className="letter-intro-text">
              <p>So I made you a little something instead —</p>

              <p>
                a few memories, a few wishes,
                <br />
                and some little things I appreciate about our friendship. 🌸
              </p>
            </div>

            <div className="letter-divider">
              <span />
              <Sparkles size={14} />
              <span />
            </div>

            <p className="letter-mystery">
              A little something to make you smile.
              <br />
              <span>Hope you like it.</span>
            </p>

            <p className="letter-ending">
              Because good friends deserve thoughtful wishes. 🤍
            </p>

            <button
              onClick={() => setOpen(true)}
              className="secret-button group"
            >
              <span className="secret-button-glow" />

              <span className="secret-button-icon">💌</span>

              <span>Open the little secret</span>

              <span className="secret-button-arrow">✦</span>
            </button>

            <p className="letter-hint">
              tap gently... there's something waiting inside ✨
            </p>
          </div>
        ) : (
          /* ================= LETTER ================= */

          <div className="letter-open-wrapper">
            {/* Top heart */}
            <div className="letter-reveal-icon">
              <Heart size={27} />
            </div>

            <div className="letter-open-card">
              {/* Decorative elements */}
              <div className="letter-card-spark">✦</div>

              <div className="letter-card-spark second">✧</div>

              <div className="letter-card-flower">🌸</div>

              {/* Heading */}
              <div className="letter-heading">
                <p className="letter-for-you">JUST FOR YOU</p>

                <div className="letter-heading-line">
                  <span />
                  <Sparkles size={13} />
                  <span />
                </div>

                <h2>
                  Dear <span>Aru,</span>
                </h2>
              </div>

              {/* Letter content */}
              <div className="letter-content">
                <p className="letter-opening">
                  First of all, <strong>Happy Birthday!</strong> 🎂🤍
                </p>

                <p>
                  I hope this year brings you lots of happiness, peaceful days,
                  genuine smiles, exciting opportunities, and countless
                  beautiful memories.
                </p>

                <p>
                  May you achieve the things you've been working for, get closer
                  to your dreams, and always find reasons to smile. Even on
                  difficult days, I hope you never lose your confidence or the
                  beautiful energy you carry.
                </p>

                <div className="letter-soft-break">
                  <span>✦</span>
                </div>

                <p>
                  You know, it's actually interesting how some friendships begin
                  with a simple conversation and slowly turn into something
                  worth remembering.
                </p>

                <p>
                  You were my first female friend even before my university
                  journey started. And honestly, I never imagined that such a
                  simple beginning would give me so many memories to look back
                  on.
                </p>

                <p>
                  There was a time when we didn't really get to talk much. Life
                  got busy, things changed, and our conversations became less
                  frequent. But I'm glad that we're talking again.
                </p>

                <p>
                  Sometimes, it's nice to reconnect with someone and realize
                  that there's still room for more conversations, laughter, and
                  new memories.
                </p>

                <p>And I'm genuinely happy about that.</p>

                {/* Little things */}
                <div className="letter-little-things">
                  <p>The little things.</p>

                  <p>Your random reactions.</p>

                  <p>Your funny expressions.</p>

                  <p>
                    The way you make ordinary conversations a little more
                    interesting.
                  </p>

                  <p>And of course, your occasional drama! 😂</p>

                  <p>
                    These are some of the little things that make our friendship
                    fun and memorable.
                  </p>
                </div>

                <div className="letter-soft-break">
                  <span>✦</span>
                </div>

                <p>
                  I may not always say it, but I genuinely appreciate having you
                  as a friend.
                </p>

                <p>
                  I hope we get to share more random conversations, endless
                  laughter, silly jokes, unexpected stories, and plenty of
                  moments that we'll remember someday.
                </p>

                <p>
                  I don't know what the future holds, but I hope we keep this
                  friendship going and continue making good memories along the
                  way.
                </p>

                <div className="letter-soft-break">
                  <span>♡</span>
                </div>

                <p>For now, enjoy your special day to the fullest.</p>

                <p>
                  Eat lots of cake, take beautiful pictures, laugh a little
                  louder, and make some wonderful memories.
                </p>

                <p className="letter-stay">
                  <strong>Stay happy.</strong>
                  <br />
                  <span>Stay confident.</span>
                  <br />
                  <span>
                    Keep smiling and never stop being your amazing self.
                  </span>
                </p>

                <p>
                  And remember, you deserve all the good things life has to
                  offer.
                </p>

                <p className="letter-final-wish">
                  <strong>Happy Birthday once again, Aru!</strong> 🌷
                </p>

                <p>
                  I'm really glad our paths crossed, and even happier that we
                  get to talk and share moments again.
                </p>

                <p className="letter-soft-highlight">
                  Here's to more conversations, more laughter, and many more
                  years of friendship!
                </p>
              </div>

              {/* Signature */}
              <div className="letter-signature">
                <div className="signature-line">
                  <span />
                  <span>✦</span>
                  <span />
                </div>

                <p>
                  A little birthday wish, with lots of appreciation for our
                  friendship,
                </p>

                <span className="signature-name">— Nazmul</span>
              </div>

              {/* Final button */}
              <button onClick={onNext} className="final-letter-button group">
                <span>One last thing...</span>

                <span className="final-letter-icon">🎁</span>

                <span className="final-letter-arrow">→</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Letter;
