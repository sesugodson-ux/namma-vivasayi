import { IMAGE_FALLBACK } from '../data/mockData';

export default function SafeImage({ src, alt, className = '', ...props }) {
  const handleError = (event) => {
    const image = event.currentTarget;
    if (image.src !== IMAGE_FALLBACK) image.src = IMAGE_FALLBACK;
  };

  return <img src={src || IMAGE_FALLBACK} alt={alt} className={className} onError={handleError} {...props} />;
}
