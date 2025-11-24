import agriculture from "../assets/agriculture.jpg";
import technology from "../assets/technology.jpg";
import health from "../assets/health.jpeg";
import education from "../assets/education.jpg";
import social from "../assets/socail.png";
import tourism from "../assets/tourism.webp";
export default function Fields() {
  return (
    <div className="bg-white h-80 my-5 mx-5 rounded-2xl"  data-aos="zoom-in">
      <h1 className="font-bold text-3xl text-center">Our key Verticals</h1>
      <div className="flex gap-15 mx-8 my-5">
        <img src={agriculture} className="w-40" alt="Agriculutre"></img>
        <img src={technology} className="w-40"></img>
        <img src={health} className="w-40"></img>
        <img src={education} className="w-40"></img>
        <img src={social} className="w-40"></img>
        <img src={tourism} className="w-40"></img>
      </div>
      <div className="flex gap-18 mx-10 my-3">
        <p className="ml-4 text-center font-bold text-red-600">Agriculture</p>
        <p className="text-center ml-15 font-bold text-red-600">Technology</p>
        <p className="text-center ml-20 w-35 font-bold text-red-600">
          Health & Social Development
        </p>
        <p className="text-center ml-10 w-35 font-bold text-red-600">
          Education & Skill Development
        </p>
        <p className="text-center ml-15 font-bold text-red-600">Social</p>
        <p className="text-center ml-15 font-bold text-red-600">Tourism</p>
      </div>
      <div className="flex justify-center">
      <button className="border-2 cursor-pointer bg-blue-700 text-white font-bold h-10 w-30">
        View More
      </button>
      </div>
    </div>
  );
}
