const firstName = "Sathiya";
const lastName = "Vasudevan";
const letterStagger = 44;
const lineStagger = 90;

export default function AnimatedName() {
  return (
    <h1 className="hero-name__text text-[clamp(3.4rem,8vw,6.8rem)] leading-[0.92]">
      <span className="sr-only">Sathiya Vasudevan.</span>
      <span aria-hidden="true" className="hero-name__line">
        {Array.from(firstName, (letter, index) => (
          <span
            key={index}
            className="hero-name__letter"
            style={{ animationDelay: `${index * letterStagger}ms` }}
          >
            {letter}
          </span>
        ))}
      </span>
      <span aria-hidden="true" className="hero-name__line mt-2 block text-foreground">
        {Array.from(lastName, (letter, index) => (
          <span
            key={index}
            className="hero-name__letter"
            style={{ animationDelay: `${lineStagger + (firstName.length + index) * letterStagger}ms` }}
          >
            {letter}
          </span>
        ))}
        <span
          className="hero-name__letter text-accent-ink"
          style={{ animationDelay: `${lineStagger + (firstName.length + lastName.length) * letterStagger}ms` }}
        >
          .
        </span>
      </span>
    </h1>
  );
}
