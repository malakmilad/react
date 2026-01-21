import Color from "../Components/Color";
import SectionOne from "../Components/Home/SectionOne";
import Title from "../Components/Home/Title";
import Seo from "../Components/Seo";

const Home = () => {
  const seoData = {
    title: "Home",
    description: "this is the Home description",
    type: "Home type",
    name: "Home",
  };
  return (
    <>
      <Seo
        title={seoData.title}
        description={seoData.description}
        name={seoData.name}
        type={seoData.type}
      ></Seo>
      <Title/>
      <Color/>
      <SectionOne/>
    </>
  );
};
export default Home;
