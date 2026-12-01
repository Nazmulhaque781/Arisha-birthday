const things = [
  {
    id: 1,
    emoji: "🌸",
    mini: "SOMETHING I LIKE",
    title: "That Little Smile",
    text: "You know what? Your smile really makes your pictures look even better. It's one of those little things that can instantly make a moment feel brighter. Keep smiling like that, because it genuinely suits you!",
  },
  {
    id: 2,
    emoji: "✨",
    mini: "YOUR LITTLE HABITS",
    title: "The Way You Are",
    text: "The way you talk, your random reactions, your expressions, and sometimes your funny little moments — these are the things that make you such a fun person to be around. Never lose that natural side of yours!",
  },
  {
    id: 3,
    emoji: "🤍",
    mini: "A FRIENDSHIP THOUGHT",
    title: "Glad We Met",
    text: "It's actually nice how a simple friendship can turn into something worth remembering. From being my first female friend before university started to becoming a close friend, I'm genuinely glad our paths crossed.",
  },
  {
    id: 4,
    emoji: "🌷",
    mini: "JUST BE YOURSELF",
    title: "Your Own Kind of Special",
    text: "You don't need to do anything extra to be memorable. Your personality, your cheerful moments, and the little things that make you who you are — that's what makes you a lovely friend. So keep being the same Arisha!",
  },
];

const Special = ({ onNext }) => {
  return (
    <section className="special-page relative min-h-screen overflow-hidden px-5 py-20">
      {/* ========================================
          BACKGROUND
      ======================================== */}

      <div className="special-bg" />

      <div className="special-overlay" />

      {/* Soft background glows */}
      <div className="special-glow special-glow-1" />
      <div className="special-glow special-glow-2" />
      <div className="special-glow special-glow-3" />

      {/* Floating decorations */}
      <span className="special-float special-float-1">🌸</span>
      <span className="special-float special-float-2">✦</span>
      <span className="special-float special-float-3">✧</span>
      <span className="special-float special-float-4">🌷</span>
      <span className="special-float special-float-5">♡</span>
      <span className="special-float special-float-6">✦</span>

      {/* Tiny background dots */}
      <span className="special-dot special-dot-1" />
      <span className="special-dot special-dot-2" />
      <span className="special-dot special-dot-3" />
      <span className="special-dot special-dot-4" />

      {/* ========================================
          MAIN CONTENT
      ======================================== */}

      <div className="relative z-10 max-w-5xl mx-auto">
        {/* ========================================
            HEADER
        ======================================== */}

        <div className="special-header text-center">
          <div className="special-flower-wrap">
            <div className="special-flower-glow" />

            <span className="special-flower-ring" />

            <span className="special-main-flower">🌷</span>
          </div>

          <div className="special-label">
            <span />
            <p>JUST A FEW THINGS</p>
            <span />
          </div>

          <h2 className="special-title">
            About <span>You</span>
          </h2>

          <p className="special-subtitle">
            Just a few little things
            <br className="hidden md:block" />
            that make you a lovely friend.
          </p>

          <div className="special-divider">
            <span />
            <b>✦</b>
            <span />
          </div>
        </div>

        {/* ========================================
            CARDS
        ======================================== */}

        <div className="special-cards">
          {things.map((thing, index) => (
            <div
              key={thing.id}
              className={`special-card special-card-${index + 1}`}
            >
              {/* Card glow */}
              <div className="special-card-glow" />

              {/* Top shine */}
              <div className="special-card-shine" />

              {/* Number */}
              <div className="special-number">0{thing.id}</div>

              {/* Emoji */}
              <div className="special-icon-wrap">
                <div className="special-icon-ring" />

                <div className="special-icon">{thing.emoji}</div>
              </div>

              {/* Card Content */}
              <div className="special-card-content">
                <p className="special-card-mini">{thing.mini}</p>

                <h3>{thing.title}</h3>

                <div className="special-card-line">
                  <span />
                  <i>✦</i>
                  <span />
                </div>

                <p className="special-card-text">{thing.text}</p>
              </div>

              {/* Corner decoration */}
              <div className="special-card-corner">✧</div>
            </div>
          ))}
        </div>

        {/* ========================================
            LITTLE THOUGHT
        ======================================== */}

        <div className="special-thought">
          <div className="special-thought-line">
            <span />
            <span>✦</span>
            <span />
          </div>

          <p>
            Never change the little things
            <span> that make you who you are. </span>
            Keep being you!
          </p>

          <div className="special-thought-flower">🌸</div>
        </div>

        {/* ========================================
            ENDING CARD
        ======================================== */}

        <div className="special-ending">
          <div className="special-ending-glow" />

          <div className="special-ending-inner">
            <div className="special-ending-icon">💌</div>

            <p className="special-ending-small">ONE MORE THING...</p>

            <h3>
              A little surprise
              <span> is waiting for you.</span>
            </h3>

            <p className="special-ending-text">
              Because a good friend deserves something special. 🌸
            </p>

            <div className="special-ending-divider">
              <span />
              <b>♡</b>
              <span />
            </div>

            <button onClick={onNext} className="special-next-button group">
              <span className="special-button-shine" />

              <span className="special-button-icon">💌</span>

              <span className="special-button-text">
                There's something for you
              </span>

              <span className="special-button-arrow">→</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Special;
