import { buildImageUrl } from '../../lib/api';

function GalleryCard({ image, onDelete }) {
  return (
    <article className="group overflow-hidden rounded-[1.75rem] border border-black/5 bg-white shadow-soft">
      <div className="aspect-[4/3] overflow-hidden bg-sand">
        <img
          src={buildImageUrl(image.imagePath)}
          alt={image.title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex items-start justify-between gap-3 p-4">
        <div className="space-y-1">
          <h3 className="text-base font-medium text-ink">{image.title}</h3>
          <p className="text-xs uppercase tracking-[0.2em] text-ink/45">
            {new Date(image.createdAt).toLocaleDateString()}
          </p>
        </div>
        <button
          type="button"
          onClick={() => onDelete(image)}
          className="rounded-full border border-black/10 px-3 py-1 text-xs font-medium text-ink/65 transition hover:border-clay hover:text-clay"
        >
          Delete
        </button>
      </div>
    </article>
  );
}

export default GalleryCard;
