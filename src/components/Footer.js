import logo from '../assets/logo.png'
export default function Footer(){
    return(
        <div style={{backgroundColor: 'rgb(2, 18, 0)'}}>
        <div className=" h-230 flex" style={{ height: 400}}>
            <div>
            <div className='flex w-80 ml-10 mt-5 bg-white rounded-lg'>
                <img src={logo} className='w-20 h-20'></img>
                <div>
                <p className='text-lg mt-4 font-bold'>कृषि उद्यान संस्थान</p>
                <p className='text-lg font-bold'>AGFL FARMING LIMITED</p>
                </div>
            </div>
            <div className='w-100 mx-5 mt-10 text-xs text-white'>
                AGFL Farming Limited is a government-empanelled body driving innovation, growth, and sustainability across agriculture and allied sectors.
            </div>
            </div>
            <div className='w-50 mt-5 text-white' style={{height: 250, padding:"5px"}}>
                <h1 className='font-bold text-2xl'>QUICK LINKS</h1><br/>
                <div className='underline text-s'>
                <a href=''>Membership Benefits & Priviliges</a><br/>
                <a href=''>Membership Categories & Eligibility</a><br/>
                <a href=''>Registration Process</a><br/>
                <a href=''>Apply For Membership</a><br/>
                <a href=''>Help Center</a>
                </div>
                </div>
                <div className='w-50 mt-5 ml-15 text-white' style={{height: 250, padding: "5px"}}>
                <h1 className='font-bold text-2xl'>QUICK LINKS</h1><br/>
                <div className='underline text-s'>
                <a href=''>Feedback</a><br/>
                <a href=''>Blogs</a><br/>
                <a href=''>Contact Us</a><br/>
                <a href=''>About us</a>
                </div>
            </div>
            <div className='w-80 mt-5 ml-20 text-white' style={{height: 300, padding: "5px"}}>
                <h1 className='font-bold text-2xl'>Contact Us</h1><br/>
                <div>
                    Corporate Office: 1st Floor, 3/14 Jamuna Bhawan, Asaf Ali Road, New Delhi - 110002<br/>
                    contact@aivc3.in<br/>
                    info@aivc3.in<br/>
                    General Enquiry: +91-9667320259<br/>
                    Membership Enquiry: +91-9667320288<br/>
                </div>
            </div>
            </div>
            <hr style={{width: "90%",borderBottom: "1px solid white", margin: "0 auto"}} className='' />
            <div className='justify-center flex text-white' style={{backgroundColor: 'rgb(2, 18, 0)'}}>
                © 2025 AGFL. All Rights Reserved.Thakur Ronak Singh |&nbsp;<p style={{color: 'yellow'}}> Privacy Policy </p>&nbsp; |&nbsp;<p style={{color: "yellow"}}>  Terms & Conditions</p>
            </div>
            </div>
    );
};