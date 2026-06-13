import { useEffect, useState } from 'react';
import HeroSection from './components/HeroSection';
import GallerySection from './components/gallery/GallerySection';
import UploadSection from './components/upload/UploadSection';
import { API_URL } from './lib/api';

function App() {
  const [title, setTitle] = useState('');
  const [file, setFile] = useState(null);
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const loadImages = async () => {
      try {
        setLoading(true);
        const response = await fetch(`${API_URL}/images`);
        const data = await response.json();
        setImages(data);
      } catch (fetchError) {
        setError('Could not load gallery items.');
      } finally {
        setLoading(false);
      }
    };

    loadImages();
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setMessage('');

    if (!title.trim() || !file) {
      setError('Add a title and choose an image.');
      return;
    }

    const formData = new FormData();
    formData.append('title', title.trim());
    formData.append('image', file);

    try {
      setSubmitting(true);
      const response = await fetch(`${API_URL}/images`, {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Upload failed.');
      }

      setImages((currentImages) => [data, ...currentImages]);
      setTitle('');
      setFile(null);
      setMessage('Image added to the gallery.');
    } catch (uploadError) {
      setError(uploadError.message || 'Upload failed.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (image) => {
    const isConfirmed = window.confirm(`Delete ${image.title}?`);

    if (!isConfirmed) {
      return;
    }

    try {
      setError('');
      setMessage('');
      const response = await fetch(`${API_URL}/images/${image._id}`, {
        method: 'DELETE',
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Delete failed.');
      }

      setImages((currentImages) => currentImages.filter((currentImage) => currentImage._id !== image._id));
      setMessage('Image deleted from the gallery.');
    } catch (deleteError) {
      setError(deleteError.message || 'Delete failed.');
    }
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_#f7f3ed,_#efe5d6_55%,_#e5d9c7)] text-ink">
      <main className="mx-auto flex min-h-screen w-full max-w-7xl flex-col gap-8 px-4 py-8 sm:px-6 lg:px-8">
        <section className="overflow-hidden rounded-[2rem] border border-black/5 bg-white/70 shadow-soft backdrop-blur">
          <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
            <HeroSection />
            <UploadSection
              title={title}
              file={file}
              submitting={submitting}
              error={error}
              message={message}
              onTitleChange={setTitle}
              onFileChange={setFile}
              onSubmit={handleSubmit}
            />
          </div>
        </section>

        <GallerySection images={images} loading={loading} onDelete={handleDelete} />
      </main>
    </div>
  );
}

export default App;
