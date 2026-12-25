export default function ChristmasDecoration() {
  return (
    <div className="christmas-decoration" aria-hidden="true">
      {Array.from({ length: 24 }, (_, index) => (
        <span
          key={index}
          className="snowflake"
          style={{
            left: `${(index * 37) % 100}%`,
            animationDelay: `${-(index * 0.31) % 8}s`,
            animationDuration: `${5.5 + (index % 5) * 0.7}s`,
          }}
        >
          *
        </span>
      ))}
    </div>
  );
}
