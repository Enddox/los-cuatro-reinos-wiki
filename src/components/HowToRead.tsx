const STEPS = [
  {
    numeral: 'I',
    title: 'Rango y zona',
    text: 'Común, Raro, Épico o Alpha. Cada criatura pertenece a la zona volcánica-desértica o a la ártica; el número de artículo sigue el orden general.',
  },
  {
    numeral: 'II',
    title: 'Cooldown',
    text: 'Turnos que tarda una habilidad en volver a estar disponible después de usarla. Si el manuscrito no indica una cifra, el artículo muestra «Cooldown: sin dato».',
  },
  {
    numeral: 'III',
    title: 'Habilidades',
    text: 'Qué hace la criatura en combate y qué estados puede causar: quemadura, veneno, sangrado, congelación, aturdimiento y otros. Las pasivas aparecen marcadas como «Pasiva».',
  },
  {
    numeral: 'IV',
    title: 'Botín',
    text: 'Materiales que deja al caer, con su nivel de rareza. Los que el manuscrito no clasifica aparecen como «Drop».',
  },
];

export function HowToRead() {
  return (
    <section className="how-to" id="como-leer" aria-labelledby="how-to-title">
      <div className="container">
        <header className="section-heading section-heading--split">
          <div>
            <p className="eyebrow">Guía de lectura</p>
            <h2 id="how-to-title">Cómo leer un artículo</h2>
          </div>
          <p className="section-heading__lead">
            Todos los artículos usan la misma estructura: rango, zona, cooldown, habilidades y
            botín. Estos cuatro datos bastan para comparar criaturas de un vistazo.
          </p>
        </header>

        <ol className="how-to__grid">
          {STEPS.map((step) => (
            <li key={step.numeral} className="how-to__item">
              <span className="how-to__top">
                <span className="how-to__numeral" aria-hidden="true">
                  {step.numeral}
                </span>
                <span className="how-to__rule" aria-hidden="true" />
              </span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
