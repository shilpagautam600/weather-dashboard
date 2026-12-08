
const technologies = [

  {
    name: "React",
    description:
      "Used to create reusable components and manage application state."
  },

  {
    name: "React Router",
    description:
      "Used for navigation between Home, About, and Contact pages."
  },

  {
    name: "Vite",
    description:
      "Provides a fast development server and production build."
  },

  {
    name: "Open-Meteo API",
    description:
      "Provides current weather information for selected cities."
  },

  {
    name: "Local Storage",
    description:
      "Stores the user's temperature preference."
  }

];

function About() {

  return (

    <section className="panel content">

      <p className="eyebrow">
        ABOUT THE PROJECT
      </p>

      <h1>
        Weather information, clearly presented.
      </h1>

      <p className="lead">
        SkyCast is a responsive weather dashboard
        developed using React. It provides current
        weather information for different cities
        around the world.
      </p>

      <h2>Technology Stack</h2>

      <div className="stack">

        {technologies.map((tech) => (

          <article key={tech.name}>

            <h3>{tech.name}</h3>

            <p>{tech.description}</p>

          </article>

        ))}

      </div>

      <h2>How It Works</h2>

      <p>
        The application retrieves weather data from
        the Open-Meteo API using the selected city's
        geographic coordinates. React state displays
        the received information, while Local Storage
        remembers the selected temperature unit.
      </p>

    </section>

  );

}

export default About;
