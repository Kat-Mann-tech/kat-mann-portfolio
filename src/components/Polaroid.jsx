import "./Polaroid.css";

function Polaroid({ src, alt, caption }) {
  return (
    <div className="polaroid-wrapper">

      {/* DECORATIVE SPARKLES */}

      <span className="polaroid-star star-one" aria-hidden="true">
        ✦
      </span>

      <span className="polaroid-star star-two" aria-hidden="true">
        ✦
      </span>

      <span className="polaroid-star star-three" aria-hidden="true">
        ✧
      </span>

      {/* POLAROID FRAME */}

      <figure className="polaroid">

        <div className="polaroid-tape" aria-hidden="true" />

        <img src={src} alt={alt} />

        <figcaption className="polaroid-caption">
          {caption}
        </figcaption>

      </figure>

    </div>
  );
}

export default Polaroid;