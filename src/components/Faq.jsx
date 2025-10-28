import React, { useState } from 'react'

const Faq = () => {
    const [isOpen, setIsOpen] = useState(null);

    const handleOpen = (menuOpen) =>{
        setIsOpen(isOpen == menuOpen ? null : menuOpen);
    }
  return (
    <div className='bg-purple-100'>
        <div className='w-full'>
            <img src="/images/background-pattern-mobile.svg" alt="background" className='w-full h-1/4 lg:hidden' />
            <img src="/images/background-pattern-desktop.svg" alt="background" className='w-full hidden lg:block' />
        </div>
        <div className='z-50 bg-white w-4/5 rounded-2xl p-8 shadow-lg mx-auto transform -translate-y-1/4 lg:w-2/5'>
            <div className='flex flex-row gap-6 items-center'>
                <img src="/images/icon-star.svg" alt="" className='w-8'/>
                <h1 className='text-4xl font-bold text-purple-950'>FAQs</h1>
            </div>
            <div 
            onClick={()=>handleOpen("faqSatu")} 
            className='flex flex-row justify-between mt-8 items-center p-4 cursor-pointer'>
                <h2 
                className='font-semibold text-purple-950 text-xl w-3/5 hover:text-purple-600 lg:w-full'>What is Frontend Mentor, and how will it help me?</h2>
                <img 
                src={isOpen == "faqSatu" ? "/images/icon-minus.svg" : "/images/icon-plus.svg"} alt="" />
            </div>
            {isOpen == "faqSatu" && (
                    <p className='px-4 pb-4 text-slate-400 font-medium'>Frontend Mentor offers realistic coding challenges to help developer improve their frontend coding skills with project in HTML, CSS, and JavaScript. It's suitable for all levels and ideal for portfolio building.</p>
                )}
            <hr className='border-slate-200'/>

            <div onClick={()=>handleOpen("faqDua")} 
            className='flex flex-row justify-between mt-8 items-center p-4 cursor-pointer'>
                <h2 className='font-semibold text-purple-950 text-xl w-3/5 hover:text-purple-600 lg:w-full'>Is Frontend Mentor free?</h2>
                <img 
                src={isOpen == "faqDua" ? "/images/icon-minus.svg" : "/images/icon-plus.svg"}  alt="" />
            </div>
            {isOpen == "faqDua" &&(
                <p className='px-4 pb-4 text-slate-400 font-medium'>You can access many challenges without paying anything. However, they also offer Pro challenges that require a paid subscription — these usually include more complex designs, design files (like Figma), and additional features.</p>
            )}
            <hr className='border-slate-200'/>

            <div onClick={()=>handleOpen("faqTiga")} 
            className='flex flex-row justify-between mt-8 items-center p-4 cursor-pointer'>
                <h2 className='font-semibold text-purple-950 text-xl w-3/5 hover:text-purple-600 lg:w-full'>Can I use Frontend Mentor project in my portfolio?</h2>
                <img 
                src={isOpen == "faqTiga" ? "/images/icon-minus.svg" : "/images/icon-plus.svg"} alt="" />
            </div>
            {isOpen == "faqTiga" && (
                <p className='px-4 pb-4 text-slate-400 font-medium'>Frontend Mentor actually encourages you to showcase your completed projects in your portfolio or GitHub. It's a great way to demonstrate your skills in HTML, CSS, JavaScript, and responsive design.</p>
            )}
            <hr className='border-slate-200'/>

            <div onClick={()=>handleOpen("faqEmpat")} 
            className='flex flex-row justify-between mt-8 items-center p-4 cursor-pointer'>
                <h2 className='font-semibold text-purple-950 text-xl w-3/5 hover:text-purple-600 lg:w-full'>How can I get help if I'm stuck on a challenge?</h2>
                <img 
                src={isOpen == "faqEmpat" ? "/images/icon-minus.svg" : "/images/icon-plus.svg"} alt="" />
            </div>
            {isOpen == "faqEmpat" && (
                <ul className='pl-9 pr-4 pb-4 text-slate-400 font-medium list-disc'>
                    <li>You can join the Frontend Mentor community forum to ask questions and get feedback from other developers.</li>
                    <li>You can also check solutions shared by other users on the challenge page.</li>
                    <li>If you want faster feedback, you can share your code or live project link and ask for specific advice.</li>
                </ul>
            )}
        </div>
    </div>
  )
}

export default Faq
