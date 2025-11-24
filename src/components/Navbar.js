import logo from '../assets/logo.png';
import Client2 from '../assets/client (2).png';
import Client3 from '../assets/client (3).png';
import Client4 from '../assets/client (4).png';
import Client6 from '../assets/client (7).png';
import Client7 from '../assets/client (8).jpg';
import AboutSection from './AboutSection';
import "./external_css/Navbar.css";
export default function Navbar() {
  return (
    <div className=" justify-center items-center">
      <div className="logo flex gap-5">
        <img src={logo} alt="Logo" className="h-16" />
        <div>
        <p className='text-lg mt-4 font-bold text-green-700' id='hindifont'><a href='#home'>कृषि उद्यान संस्थान</a></p>
        <p className='text-lg font-bold' id='englishfont'><a href='#home'>AGFL FARMING LIMITED</a></p>
        </div>
        <div className='w-130 h-10 gap-10 flex mt-5 absolute right-20'>
            <img src={Client2} />
            <img src={Client3} />
            <img src={Client4} className='h-10'/>
            <img src={Client6} />
            <img src={Client7} />
        </div>
      </div>
      <hr style={{width: "95%",borderBottom: "1px solid black", margin: "0 auto"}}/>
      <nav className="flex list-none my-3 p-4 items-center font-(family-name: Sanskrit Text)">
        <ul className='navbar'>
          <li><a href='#' id='home'>HOME</a></li>
          <li className='dropdown'><a href=''>ABOUT-US<span class="bxs--down-arrow"></span></a>
            <div className='dropdown-menu'>
              <li><a href={{AboutSection}}>INTRODUCTION TO AGRO FARMING LIMITED</a></li>
              <li><a href=''>MISSION & VISION</a></li>
              <li><a href=''>OBJECTIVES & MANDATE</a></li>
              <li><a href=''>ORGANIZATIONAL STRUCTURE</a></li>
            </div>
          </li>
          <li className='dropdown'><a href=''>INITIATIVES & PROGRAMS<span class="bxs--down-arrow"></span></a>
            <div className='dropdown-menu'>
              <li><a href=''>GOVERMENT SCHEMES & POLICIES</a></li>
              <li><a href=''>AGRICULTURAL INNOVATION & TECHNOLOGY ADOPTION</a></li>
              <li><a href=''>FARMER TRAINING & CAPACITY BUILDING</a></li>
              <li><a href=''>RESEARCH & DEVELOPMENT</a></li>
              <li><a href=''>PARTNERSHIP WITH PRIVATE SECTOR</a></li>
            </div>
          </li>
          <li className='dropdown'><a href=''>MEMBERSHIP<span class="bxs--down-arrow"></span></a>
            <div className='dropdown-menu'>
              <li><a href=''>MEMBERSHIP BENEFITS</a></li>
              <li><a href=''>ELIGIBILITY & CATEGORIES</a></li>
              <li><a href=''>REGISTRATION PROCESS</a></li>
              <li><a href=''>APPLY FOR MEMBERSHIP</a></li>
              <li><a href=''>MEMBER DIRECTORY</a></li>
            </div>
          </li>
          <li className='dropdown'><a href=''>RESOURCES & PUBLICATION<span class="bxs--down-arrow"></span></a>
            <div className='dropdown-menu'>
              <li><a href=''>REPORTS & WHITE PAPERS</a></li>
              <li><a href=''>RESEARCH ARTICLES</a></li>
              <li><a href=''>GUIDELINES & POLICY DOCUMENTS</a></li>
              <li><a href=''>AGRICULTURAL BEST PRACTICES</a></li>
            </div>
          </li>
          <li className='dropdown'><a href=''>EVENTS & CONFERENCES<span class="bxs--down-arrow"></span></a>
            <div className='dropdown-menu'>
              <li><a href=''>UPCOMING NATIONAL & INTERNATIONAL AGRO EVENTS</a></li>
              <li><a href=''>PAST EVENTS HIGHLIGHTS</a></li>
              <li><a href=''>WEBINARS & WORKSHOPS</a></li>
            </div>
          </li>
          <li className='dropdown'><a href=''>TENDERS<span class="bxs--down-arrow"></span></a>
            <div className='dropdown-menu'>
              <li><a href=''>LATEST TENDERS</a></li>
              <li><a href=''>TENDER NOTICES</a></li>
              <li><a href=''>BIDDING PROCESS</a></li>
              <li><a href=''>TENDER RESULTS</a></li>
              <li><a href=''>VENDOR REGISTRATION</a></li>
            </div>
          </li>
          <li><a href='#'>CONTACT US</a></li>
        </ul>
      <div className="text-lg">
        <button className="bg-white text-[#E13F4F] cursor-pointer hover:bg-red-500 hover:text-white h-10 px-4 border border-red-500 font-bold rounded-lg">
          Register
        </button>
      </div>
      </nav>
    </div>
  );
}
