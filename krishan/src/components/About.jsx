import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import img1 from '../assets/gallary/22.jpg'
import img2 from '../assets/gallary/25.jpg'





const Footer = () => {
  const { t, } = useTranslation();

  
  return (
    <>
    <>
 
  <div className="container-xxl bg-white py-6" id="about">
    <div className="container mx-auto max-w-2xl px-4 py-[95px] sm:px-12 sm:py-28 lg:max-w-7xl lg:px-9">
      <div className="row g-5">
        <div className="col-lg-6 wow fadeInUp" data-wow-delay="0.1s">
          <div className="d-flex align-items-center mb-5">
            <div className="years flex-shrink-0 text-center me-4">
              <h1 className="display-1 text-[xl] mb-0">15</h1>
              <h5 className="mb-0">{t('year')}</h5>
            </div>
            <h3 className="lh-base mb-0 text-[18px]">
              {t('6')}
              <br />
              {t('7')}
              <br />
              {t('8')}
            </h3>
          </div>
          <p className="mb-4">
          {t('9')}
          </p>
          <p className="mb-3">
            <i className="far fa-check-circle text-[#ff7e54] me-3" />
            {t('6')}
          </p>
          <p className="mb-3">
            <i className="far fa-check-circle text-[#ff7e54] me-3" />
            {t('7')}
          </p>
          <p className="mb-3">
            <i className="far fa-check-circle text-[#ff7e54] me-3" />
            {t('8')}
          </p>
          
          <button type="button" class=" mt-3 text-white bg-[#ff7e54] hover:bg-[#e6704a] focus:ring-4 focus:ring-[#ff7e54] font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 focus:outline-none">
  {/* Read More */} {t('a4')}
</button>        </div>
        <div className="col-lg-6 wow fadeInUp" data-wow-delay="0.5s">
          <div className="row g-3 mb-4">

            <div className="col-sm-6">
              <Link to={'/GalleryPage'}><img className="img-fluid rounded" src={img1} alt="" /></Link>
            </div>
            <div className="col-sm-6">
            <Link to={'/GalleryPage'}><img className="img-fluid rounded" src={img2} alt="" /></Link>
            </div>
            
          </div>
          <div className="d-flex align-items-center mb-3">
            <h5 className="border-end pe-3 me-3 mb-0">
              {/* Satisfied Constituents */} {t('a1')}
            </h5>
            <h2 className="text-[#ff7e54] fw-bold mb-0" data-toggle="counter-up">
              {" "}
              1569
            </h2>
          </div>
          <p className="mb-4">
            {/* Krishan Gahlot ensures satisfied constituents and dedicated service.
            No stet est diam amet diam ipsum clita labore dolor duo clita. */}{t('a3')}
          </p>
          <div className="d-flex align-items-center mb-3">
            <h5 className="border-end pe-3 me-3 mb-0">
              {/* Community Projects Completed */} {t('a1')}
            </h5>
            <h2 className="text-[#ff7e54] fw-bold mb-0" data-toggle="counter-up">
              1234
            </h2>
          </div>
          <p className="mb-0">
            {/* Community projects completed by Krishan Gahlot, amet duo ut dolore
            vero eos. No stet est diam amet diam ipsum clita labore dolor duo
            clita. */}{t('a2')}
          </p>
        </div>
      </div>
    </div>
  </div>

</>

    </>
  );
};


export default Footer;
