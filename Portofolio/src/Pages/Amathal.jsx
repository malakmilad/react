import Seo from "../Components/Seo";

const Amathal = () => {
  const seoData = {
    title: "Amathal",
    description: "this is the amathal description",
    type: "amathal type",
    name: "Amathal",
  };
  return (
    <>
      <Seo
        title={seoData.title}
        description={seoData.description}
        name={seoData.name}
        type={seoData.type}
      ></Seo>
      <h1>Amathal</h1>
    </>
  );
};
export default Amathal;
