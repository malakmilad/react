import Seo from "../Components/Seo";

const Gallery = () => {
  const seoData = {
    title: "Gallery",
    description: "this is the Gallery description",
    type: "Gallery type",
    name: "Gallery",
  };
  return (
    <>
      <Seo
        title={seoData.title}
        description={seoData.description}
        name={seoData.name}
        type={seoData.type}
      ></Seo>

      <h1>Gallery</h1>
    </>
  );
};
export default Gallery;
