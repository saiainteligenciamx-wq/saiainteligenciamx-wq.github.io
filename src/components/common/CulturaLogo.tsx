import ImageWithFallback from "./ImageWithFallback";

/** Row logo. Uses public/images/cultura.png, or text until that file exists. */
export default function CulturaLogo() {
  return (
    <span className="record-thumbnail record-logo">
      <ImageWithFallback
        src="/images/cultura.png"
        alt=""
        fallback={
          <span className="record-logo-text">
            CULTURA
            <small>SECRETARÍA DE CULTURA</small>
          </span>
        }
      />
    </span>
  );
}
