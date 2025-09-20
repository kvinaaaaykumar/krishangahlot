import React from "react";
import { useTranslation } from "react-i18next";

function Community() {
  const { t } = useTranslation();

  return (
    <section className="relative isolate overflow-hidden bg-white px-6 py-[150px] lg:px-8">
      {/* Background gradient */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(45rem_50rem_at_top,theme(colors.indigo.100),white)] opacity-30" />
      <div className="absolute inset-y-0 right-1/2 -z-10 mr-16 w-[200%] origin-bottom-left skew-x-[-30deg] bg-white shadow-xl shadow-indigo-600/10 ring-1 ring-indigo-50 sm:mr-28 lg:mr-0 xl:mr-16 xl:origin-center" />

      {/* Content */}
      <div className="mx-auto max-w-2xl text-center lg:max-w-4xl">
        <figure>
          {/* Avatar */}
          <img
            className="mx-auto h-16 w-16 rounded-full shadow-lg ring-2 ring-indigo-100"
            src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            alt="Community Member"
          />

          {/* Author */}
          <figcaption className="mt-4 flex items-center justify-center gap-2 text-sm sm:text-base">
            <span className="font-bold text-gray-900">{t("a5")}</span>
            <span className="hidden sm:inline text-gray-400">•</span>
            {/* You can add extra detail here if needed */}
          </figcaption>

          {/* Quote */}
          <blockquote className="mt-6 text-base sm:text-lg lg:text-xl font-medium leading-relaxed text-gray-700">
            <p>{t("a6")}</p>
          </blockquote>
        </figure>
      </div>
    </section>
  );
}

export default Community;
