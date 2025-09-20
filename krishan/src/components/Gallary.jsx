import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

// Automatically import all images from gallery folder
const images = require.context("../assets/gallary", false, /\.(jpg|jpeg|png)$/);

function Gallery() {
  const { t } = useTranslation();

  // Convert imported images into array of objects
  const products = images.keys().map((key, index) => ({
    id: index + 1,
    image: images(key),
  }));

  return (
    <div className="bg-white">
      <div className="mx-auto max-w-2xl px-4 py-[95px] sm:px-12 sm:py-28 lg:max-w-7xl lg:px-9">
        <h2 className="text-3xl font-bold tracking-tight text-gray-900">
          {t("nav3")}
        </h2>

        <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
          {products.map((product) => (
            <div className="group relative" key={product.id}>
              {/* Image container */}
              <div className="aspect-h-1 aspect-w-1 w-full overflow-hidden rounded-md bg-gray-200 lg:h-80 transition-opacity duration-300 group-hover:opacity-80">
                <Link to={"/GalleryPage"}>
                  <img
                    className="h-full w-full object-cover object-center"
                    src={product.image}
                    alt={`Gallery ${product.id}`}
                  />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Gallery;
