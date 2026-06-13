function HeroSection() {
  return (
    <div className="flex flex-col justify-between p-6 sm:p-10">
      <div className="max-w-xl space-y-4">
        <p className="text-sm uppercase tracking-[0.25em] text-clay">Image Gallery</p>
        <h1 className="text-4xl font-semibold leading-tight text-ink sm:text-5xl">
          Upload a photo, give it a name, and keep the gallery tidy.
        </h1>
        <p className="max-w-lg text-sm leading-6 text-ink/70 sm:text-base">
          A simple MERN gallery with storage on the backend, MongoDB records for each upload, and a calm layout that works on phones and larger screens.
        </p>
      </div>
      <div className="mt-8 flex flex-wrap gap-3 text-sm text-ink/70">
        <span className="rounded-full bg-sand px-4 py-2">Express API</span>
        <span className="rounded-full bg-sand px-4 py-2">MongoDB</span>
        <span className="rounded-full bg-sand px-4 py-2">Tailwind UI</span>
      </div>
    </div>
  );
}

export default HeroSection;
