import { useState } from "react";
import {
  FiSmartphone,
  FiCode,
  FiMail,
  FiGlobe,
  FiMaximize2,
} from "react-icons/fi";

import ScreenshotLightbox from "./ScreenshotLightbox";

import servicesImage from "../assets/projects/kiddle-carpentry/services-desktop.png";
import galleryImage from "../assets/projects/kiddle-carpentry/gallery-desktop.png";
import lightboxImage from "../assets/projects/kiddle-carpentry/gallery-lightbox.png";
import aboutImage from "../assets/projects/kiddle-carpentry/about-desktop.png";
import contactImage from "../assets/projects/kiddle-carpentry/contact-mobile.jpeg";

import "./KiddleCarpentryDesign.css";

function KiddleCarpentryDesign() {
  const [selectedImage, setSelectedImage] = useState(null);

  const screenshots = [
    {
      image: servicesImage,
      caption: "Services page",
    },
    {
      image: galleryImage,
      caption: "Filterable project gallery",
    },
    {
      image: lightboxImage,
      caption: "Interactive image lightbox",
    },
    {
      image: aboutImage,
      caption: "The person behind the business",
    },
    {
      image: contactImage,
      caption: "Mobile contact experience",
    },
  ];
  const galleryImages = screenshots.slice(1, 3);
  const connectImages = screenshots.slice(3, 5);

  const activeGallery = galleryImages.some(
    (item) => item.image === selectedImage?.image,
  )
    ? galleryImages
    : connectImages.some((item) => item.image === selectedImage?.image)
      ? connectImages
      : [];
  const renderScreenshot = (index, alt, mobile = false) => (
    <figure className={`kc-design-image ${mobile ? "kc-contact-image" : ""}`}>
      <button
        type="button"
        className="kc-screenshot-button"
        onClick={() => setSelectedImage(screenshots[index])}
        aria-label={`Enlarge ${screenshots[index].caption}`}
      >
        <img src={screenshots[index].image} alt={alt} loading="lazy" />

        <span className="kc-expand-icon">
          <FiMaximize2 aria-hidden="true" />
        </span>
      </button>

      <figcaption>{screenshots[index].caption}</figcaption>
    </figure>
  );
  const features = [
    {
      icon: FiSmartphone,
      title: "Responsive design",
      description: "Desktop, tablet and mobile",
    },
    {
      icon: FiCode,
      title: "React Router",
      description: "Seamless page navigation",
    },
    {
      icon: FiMail,
      title: "Web3Forms",
      description: "Integrated customer enquiries",
    },
    {
      icon: FiGlobe,
      title: "Cloudflare Pages",
      description: "Website hosting and deployment",
    },
  ];

  return (
    <section className="kc-design">
      <div className="kc-design-inner">
        <p className="kc-section-label">// DESIGN & DEVELOPMENT</p>

        <h2>
          Designed to showcase the work<span>.</span>
        </h2>

        <p className="kc-design-intro">
          A straightforward customer journey, from discovering the business and
          exploring previous projects to making an enquiry.
        </p>

        {/* DISCOVER */}

        <div className="kc-design-card kc-discover-card">
          <div className="kc-design-content">
            <p className="kc-design-label">// DISCOVER</p>

            <h3>Clear, accessible services.</h3>

            <p>
              A dedicated services page helps potential customers quickly
              understand the range of work offered and identify the services
              relevant to their needs.
            </p>

            <p>
              Clear descriptions, supporting photography and consistent
              navigation make it easy to explore the business without
              overwhelming the visitor with information.
            </p>
          </div>

          {renderScreenshot(0, "Kiddle Carpentry and Roofing services page")}
        </div>

        {/* EXPLORE */}

        <div className="kc-design-card kc-explore-card">
          <p className="kc-design-label">// EXPLORE</p>

          <h3>Letting the craftsmanship speak for itself.</h3>

          <p>
            Photography is central to the website. I developed a filterable
            project gallery, allowing visitors to explore previous work across
            roofing, carpentry, kitchens and outdoor structures.
          </p>

          <p>
            An interactive lightbox allows customers to enlarge individual
            photographs and take a closer look at the craftsmanship and
            attention to detail.
          </p>

          <div className="kc-gallery-grid">
            {renderScreenshot(1, "Project gallery with category filters")}

            {renderScreenshot(
              2,
              "Enlarged project photograph in the interactive lightbox",
            )}
          </div>
        </div>

        {/* CONNECT */}

        <div className="kc-design-card kc-connect-card">
          <p className="kc-design-label">// CONNECT</p>

          <h3>Building trust. Making contact simple.</h3>

          <p>
            For an independent local business, trust and personal relationships
            are particularly important. I created an About Us page that
            introduces David, his experience and the person behind the
            craftsmanship.
          </p>

          <p>
            A responsive contact form, integrated using Web3Forms, provides a
            straightforward way for potential customers to get in touch directly
            from the website.
          </p>

          <div className="kc-connect-grid">
            {renderScreenshot(
              3,
              "About Us page introducing David and his experience",
            )}

            {renderScreenshot(
              4,
              "Responsive customer enquiry form on mobile",
              true,
            )}
          </div>
        </div>

        {/* TECHNICAL FEATURES */}

        <div className="kc-technical-card">
          <p className="kc-section-label">// UNDER THE HOOD</p>

          <h3>Built for a modern web experience.</h3>

          <div className="kc-technical-grid">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div className="kc-technical-item" key={feature.title}>
                  <Icon aria-hidden="true" />

                  <h4>{feature.title}</h4>

                  <p>{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <ScreenshotLightbox
        selectedImage={selectedImage}
        onClose={() => setSelectedImage(null)}
        images={activeGallery}
        onImageChange={setSelectedImage}
      />
    </section>
  );
}

export default KiddleCarpentryDesign;
