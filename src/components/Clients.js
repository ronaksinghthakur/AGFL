import Client1 from '../assets/client.png';
import Client2 from '../assets/client (2).png';
import Client3 from '../assets/client (3).png';
import Client4 from '../assets/client (4).png';
import Client5 from '../assets/client (5).png';
import Client6 from '../assets/client (7).png';
import Client7 from '../assets/client (8).jpg';
import Client8 from '../assets/client.png';
import Client9 from '../assets/client (9).png';
import Client10 from '../assets/client (10).jpg';
export default function Clients () {
    return(
        <div className='my-5 mx-5 rounded-2xl bg-white' data-aos="zoom-out-right">
            <h1 className='font-bold text-center text-4xl'>Our Clients</h1>
            <br></br>
            <div className='flex w-20 gap-50 mx-10'>
                <img src={Client1}></img>
                <img src={Client2}></img>
                <img src={Client3}></img>
                <img src={Client4} className='w-20 h-10 mt-5'></img>
                <img src={Client9} className='w-20 h-10 mt-5'></img>
            </div>
            <div className='flex w-20 gap-50 my-5 mx-10'>
                <img src={Client5} className='w-20 h-18 mt-4'></img>
                <img src={Client6}></img>
                <img src={Client7} className='w-20 h-10 mt-5'></img>
                <img src={Client8}></img>
                <img src={Client10}></img>
            </div>
        </div>
    );
};