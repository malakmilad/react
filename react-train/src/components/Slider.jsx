import image1 from '../assets/ecommerce/capricorn-horoscope-zodiac-online-graphic-concept.jpg';
import image2 from '../assets/ecommerce/showing-cart-trolley-shopping-online-sign-graphic.jpg';
import image3 from '../assets/ecommerce/translator-dictionary-language-interpreter.jpg';

const Slider = () => {
  return (
    <div
      id="carouselExampleControls"
      className="carousel slide"
      data-bs-ride="carousel"
    >
      <div className="carousel-inner">
        <div className="carousel-item active">
          <img style={{height:'600px'}} src={image1} className="d-block w-100"/>
        </div>
        <div className="carousel-item">
          <img style={{height:'600px'}} src={image2} className="d-block w-100"/>
        </div>
        <div className="carousel-item">
          <img style={{height:'600px'}} src={image3} className="d-block w-100"/>
        </div>
      </div>
      <button
        className="carousel-control-prev"
        type="button"
        data-bs-target="#carouselExampleControls"
        data-bs-slide="prev"
      >
        <span className="carousel-control-prev-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Previous</span>
      </button>
      <button
        className="carousel-control-next"
        type="button"
        data-bs-target="#carouselExampleControls"
        data-bs-slide="next"
      >
        <span className="carousel-control-next-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Next</span>
      </button>
    </div>
  );
};
export default Slider;
