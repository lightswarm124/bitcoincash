interface GraphicsHeroProps {
  title: string;
  description: string;
}

export function GraphicsHero({ title, description }: GraphicsHeroProps) {
  return (
    <section id="fh5co-home" data-section="home" className="hero hero--graphics">
      <div className="hero__background" />
      <div className="hero__inner hero__inner--text">
        <div className="text-wrap">
          <div className="text-inner">
            <h1>{title}</h1>
            <h2>{description}</h2>
          </div>
        </div>
      </div>
      <div className="hero__gap" />
    </section>
  );
}
