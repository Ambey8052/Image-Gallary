import { useEffect, useMemo } from 'react';

function UploadSection({
  title,
  file,
  submitting,
  error,
  message,
  onTitleChange,
  onFileChange,
  onSubmit,
}) {
  const previewUrl = useMemo(() => (file ? URL.createObjectURL(file) : ''), [file]);

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  return (
    <div className="border-t border-black/5 bg-paper p-6 sm:p-10 lg:border-l lg:border-t-0">
      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <label className="mb-2 block text-sm font-medium text-ink/80" htmlFor="title">
            Title
          </label>
          <input
            id="title"
            value={title}
            onChange={(event) => onTitleChange(event.target.value)}
            placeholder="A quiet afternoon"
            className="w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm outline-none transition focus:border-clay focus:ring-2 focus:ring-clay/15"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-ink/80" htmlFor="image">
            Image file
          </label>
          <input
            id="image"
            type="file"
            accept="image/*"
            onChange={(event) => onFileChange(event.target.files?.[0] || null)}
            className="block w-full cursor-pointer rounded-2xl border border-dashed border-black/15 bg-white px-4 py-3 text-sm text-ink/70 file:mr-4 file:rounded-full file:border-0 file:bg-ink file:px-4 file:py-2 file:text-sm file:text-white hover:file:bg-clay"
          />
        </div>

        {previewUrl ? (
          <div className="overflow-hidden rounded-3xl border border-black/10 bg-white">
            <img src={previewUrl} alt="Preview" className="h-56 w-full object-cover" />
          </div>
        ) : (
          <div className="flex h-56 items-center justify-center rounded-3xl border border-dashed border-black/10 bg-white text-sm text-ink/45">
            Preview appears here
          </div>
        )}

        {error ? <p className="text-sm text-red-700">{error}</p> : null}
        {message ? <p className="text-sm text-moss">{message}</p> : null}

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex w-full items-center justify-center rounded-2xl bg-ink px-5 py-3 text-sm font-medium text-white transition hover:bg-[#2d3748] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? 'Uploading...' : 'Add to gallery'}
        </button>
      </form>
    </div>
  );
}

export default UploadSection;
