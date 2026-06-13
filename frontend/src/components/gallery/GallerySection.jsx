import GalleryCard from './GalleryCard';

function GallerySection({ images, loading, onDelete }) {
  return (
    <section className="space-y-4">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold text-ink">Gallery</h2>
          <p className="text-sm text-ink/65">Newest uploads appear first.</p>
        </div>
        <p className="text-sm text-ink/55">{images.length} items</p>
      </div>

      {loading ? (
        <div className="rounded-3xl border border-black/5 bg-white/70 p-8 text-sm text-ink/65 shadow-soft">
          Loading gallery...
        </div>
      ) : images.length ? (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {images.map((image) => (
            <GalleryCard key={image._id} image={image} onDelete={onDelete} />
          ))}
        </div>
      ) : (
        <div className="rounded-3xl border border-dashed border-black/10 bg-white/70 p-10 text-center text-sm text-ink/60 shadow-soft">
          No uploads yet. Add the first photo.
        </div>
      )}
    </section>
  );
}

export default GallerySection;
