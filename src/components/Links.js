import farmer from "../assets/farmer.png";
import projects from "../assets/project.png";
import membership from "../assets/membership.png";
export default function Links(){
    return(
        <div className="bg-white mx-5 rounded-2xl h-auto p-5" data-aos="zoom-out-down">
            <h1 className="text-center font-bold text-4xl">Quick Links</h1>
        <div className="">
            <div className="flex w-30 gap-100 mx-20">
                <img src={farmer}></img>
                <img src={projects}></img>
                <img src={membership}></img>
            </div>
            <div className="flex gap-100 mx-15">
                <p className="font-bold text-2xl text-red-600">5000+<br></br>
                <span className="text-lg">farmers benefited</span></p>
                <p className="font-bold text-2xl text-green-700">28+<br></br> <span className="text-lg">Projects Completed</span></p>
                <p className="font-bold text-2xl text-blue-600">8<br></br> <span className="text-lg">Membership</span></p>
            </div>
            </div>
            <br></br>
            <br></br>
            <div className="flex gap-80">
                <a href="" className="border-2 w-120 h-10 text-xl text-center font-bold underline text-white bg-blue-500">Tenders ✔️</a>
                <a href="" className="border-2 w-120 h-10 text-xl text-center font-bold underline text-white bg-green-600">Membership ✔️</a>
                <a href="" className="border-2 w-120 h-10 text-xl text-center font-bold underline text-white bg-red-600">Farmer Services ✔️</a>
            </div>
        </div>
    );
};