import About from './About';
import Profile from './Profile';
import'./SectionOne.css'
const SectionOne = () => {
  return (
    <section className="section-one">
      <div className="profile">
        <Profile/>
      </div>
      <div className="about">
        <About/>
      </div>
    </section>
  );
};
export default SectionOne;
