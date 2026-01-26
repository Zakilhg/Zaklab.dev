export default function Home() {
  return (
    <>
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            Building fast, modern web experiences.
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-black/70 dark:text-white/70">
            I’m Zak, a full-stack developer focused on scalable, user-friendly apps.
          </p>
        </div>
      </section>

      <section id="projects" className="py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold">Projects</h2>
          <p className="mt-2 text-black/70 dark:text-white/70">
            Featured work goes here.
          </p>
        </div>
      </section>

      <section id="about" className="py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold">About</h2>
          <p className="mt-2 text-black/70 dark:text-white/70">
            Short story and strengths go here.
          </p>
        </div>
      </section>

      <section id="contact" className="py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold">Contact</h2>
          <p className="mt-2 text-black/70 dark:text-white/70">
            Email + links go here.
          </p>
        </div>
      </section>
    </>
  );
}
