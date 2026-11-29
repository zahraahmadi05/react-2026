import Navbar from "../../components/navbar/Navbar";
import react from "./../../assets/imgs/react.png";

function AboutUs() {
  return (
    <div>
      <Navbar />
      <div className="text-center p-8">
        <img src={react} alt="react" className="w-50 ml-148" />
        <h1 className="text-2xl text-amber-900 font-bold">Know About React</h1>
        <p className="text-lg text-blue-800 font-medium">
          React lets you build user interfaces out of individual pieces called
          components. <br /> Create your own React components like Thumbnail,
          LikeButton, and Video. <br /> Then combine them into entire screens,
          pages, and apps.
        </p>
      </div>
    </div>
  );
}

export default AboutUs;
