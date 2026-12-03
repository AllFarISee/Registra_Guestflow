export default function ImageSlot({ src, alt = "", className = "" }) {

  return (
    <div className={"relative overflow-hidden " + className}>
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setFailed(true)}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
    </div>
  );
}
