export default function RegisterStars() {
  const stars = Array.from({ length: 40 });

  return (
    <div className="background-stars">
      {stars.map((_, i) => {
        const size = Math.random() * 15 + 8; 
        const top = Math.random() * 100; 
        const left = Math.random() * 100; 
        const delay = Math.random() * 15; 
        const duration = 10 + Math.random() * 10; 
        const colors = [
          "#ff6ec7", "#ffd36e", "#6effd3", "#ff8c6e", "#9b6eff",
          "#6ea8ff", "#ff4d6d", "#00ff88", "#ffe066", "#ff9ff3",
          "#c56cf0", "#3ae374", "#feca57", "#ff6b6b", "#48dbfb",
          "#5f27cd", "#1dd1a1", "#ff9f43", "#ff4757", "#7bed9f",
        ];
        const color = colors[Math.floor(Math.random() * colors.length)];

        return (
          <span
            key={i}
            className="star"
            style={{
              width: size,
              height: size,
              top: `${top}vh`,
              left: `${left}vw`,
              background: color,
              animationDelay: `${delay}s`,
              animationDuration: `${duration}s`,
            }}
          ></span>
        );
      })}
    </div>
  );
}
