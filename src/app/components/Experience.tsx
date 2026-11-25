export function Experience() {
  return (
    <section className="px-6 py-24 bg-black/30">
      <div className="max-w-4xl mx-auto">
        <div className="bg-gradient-to-br from-cyan-500/10 to-transparent border border-cyan-500/20 rounded-2xl p-12">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="h-12 w-1 bg-cyan-500"></div>
              <h2 className="text-4xl md:text-5xl tracking-tight">Experience</h2>
            </div>

            <p className="text-xl text-gray-300 leading-relaxed">
              5+ years building for the web. I started in an agency, making marketing websites alongside SEO and paid
              media teams, and now build and run products end to end &mdash; the API and its database, the front end on
              top, the Android app in the store, and the pipeline that deploys all three.
            </p>

            <p className="text-lg text-gray-400 leading-relaxed">
              That includes the parts nobody sees until they break: migrations that run before the server starts,
              health checks that catch a database which can read but not write, dependencies pinned so a routine
              rebuild cannot change the code underneath you, and release signing that refuses to produce an unsigned
              build.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
