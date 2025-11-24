import environment from '../assets/environment.png'
export default function About(){
    return(
        <div className='bg-white h-110 mt-[50px] mx-10 rounded-2xl flex'>
            <div className='w-150 mx-10 my-8'>
                <h1 className='font-bold text-3xl  text-green-700'>About AGFL Farming Limited</h1><br></br>
                <p className='text-lg'>AGFL Farming Limited is a government-empanelled body driving innovation, growth, and sustainability across agriculture and allied sectors. Recognized as a <b>Tender Inviting Authority (TIA) with CPPP, and a Certified Business Associate (CBA)</b> for organic products, we collaborate with government bodies, industry leaders, and stakeholders to deliver impactful initiatives, large-scale events, and knowledge-driven programs. Our focus is on technology adoption, market linkage, and capacity building to make Indian agriculture globally competitive and ensure inclusive growth.</p><br></br>
                <button className='border-2 w-30 h-11 cursor-pointer bg-blue-500 text-white font-bold'>know more</button>
            </div>
            <div className='mt-10'>
                <img src={environment} className='w-140'/>
            </div>
        </div>
    );
};