import React from 'react'
import { useState } from 'react';
import { MdOutlineMail } from "react-icons/md";
import { MdOutlinePhoneEnabled } from "react-icons/md";
import { CiLocationOn } from "react-icons/ci";
import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";


const ContactUs = () => {

    const [message, setMessage] = useState('')

    const handleSubmit = async (e) => {
        e.preventDefault()

        setMessage('Sending...')

        const formData = new FormData(e.target)

        formData.append('access_key', '853463fe-1dc9-483e-bbf4-9901710f9bbd')

        const object = Object.fromEntries(formData);
        const json = JSON.stringify(object);

        const res = await fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            headers: {
                "Content-Type": "application/json",
                Accept: "application/json"
            },
            body: json
        })
            .then((res) => res.json());

        if (res.success) {
            setMessage('Message sent successfully')
            console.log("Success", res);
        }
    };



    return (
        <div>
            <div className='w-full bg-gray-200 px-5 md:px-10 lg:px-20 py-10 flex flex-col justify-center items-center gap-5'>
                <div className='text-green-700 text-xl'>CONTACT US</div>
                <div className='text-4xl font-extrabold'>Let's build the future of agriculture together</div>
                <div className='text-xl'>Whether you are farmer, investor or creator we'd love to hear from you.</div>
            </div>

            <div className='flex flex-col lg:flex-row w-full px-5 lg:px-20 gap-5'>
                <form action="" className='w-full max-w-4xl flex flex-col gap-5' onSubmit={handleSubmit}>
                    <div className='flex flex-col lg:flex-row gap-10'>
                        <div className='flex flex-col'>
                            <label htmlFor="fullname" className='text-black text-xl font-semibold'>Fullname</label>
                            <input type="text" name="fullname" placeholder='Fullname' className='px-5 py-3 border border-slate-200 rounded-2xl' />
                        </div>
                        <div className='flex flex-col'>
                            <label htmlFor="email" className='text-black text-xl font-semibold'>Email</label>
                            <input type="email" name="email" placeholder='Email' className='px-5 py-3 border border-slate-200 rounded-2xl' />
                        </div>
                    </div>

                    <div className='flex flex-col'>
                        <label htmlFor="Occupation" className='text-black text-xl font-semibold'></label>
                        <input type="text" name="occupation" placeholder='Occupation' className='px-5 py-3 border border-slate-200 rounded-2xl' />
                    </div>
                    <div className='flex flex-col'>
                        <label htmlFor="message" className='text-black text-xl font-semibold'>Message</label>
                        <textarea name="message" placeholder='Enter your maessage...' cols={'5'} rows={'10'}></textarea>
                    </div>
                    <button type='submit' className='px-5 py-4 bg-green-500 rounded-2xl text-white font-semibold'>Send Message</button>
                    <p>{message}</p>
                </form>

                <div className='flex flex-col gap-5 py-10 w-full lg:w-1/4'>
                    <div className='flex flex-col p-5 gap-5 border border-slate-200 rounded-2xl'>
                        <h2 className='font-bold text-xl'>Contact Information</h2>
                        <div className='flex gap-5 justify-start items-center'>
                            <span className='p-3 bg-green-300 rounded-2xl text-xl text-white'><MdOutlineMail /></span>
                            <span className='text-lg font-light'>Agrimind360@gmail.com</span>
                        </div>
                        <div className='flex gap-5 justify-start items-center'>
                            <span className='p-3 bg-green-300 rounded-2xl text-xl text-white'><MdOutlinePhoneEnabled /></span>
                            <span className='text-lg font-light'>0712345678</span>
                        </div>
                        <div className='flex gap-5 justify-start items-center'>
                            <span className='p-3 bg-green-300 rounded-2xl text-xl text-white'><CiLocationOn /></span>
                            <span className='text-lg font-light'>The Cube Hub - Eldoret</span>
                        </div>
                    </div>

                    <div className='flex flex-col p-5 gap-5 border border-slate-200 rounded-2xl'>
                        <h2 className='font-bold text-xl'>Follow Us</h2>
                        <div className='flex gap-5'>
                            <div className='flex gap-5 justify-start items-center'>
                                <span className='p-3 bg-green-300 rounded-2xl text-xl text-white'><FaFacebook /></span>
                            </div>
                            <div className='flex gap-5 justify-start items-center'>
                                <span className='p-3 bg-green-300 rounded-2xl text-xl text-white'><FaInstagram /></span>
                            </div>
                            <div className='flex gap-5 justify-start items-center'>
                                <span className='p-3 bg-green-300 rounded-2xl text-xl text-white'><FaLinkedinIn /></span>
                            </div>
                        </div>

                    </div>

                    <div>
                        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2042733.589315531!2d34.82566742578179!3d-0.41424744997286583!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4bf9450549ebd633%3A0xf6863cfe56692164!2sThe%20Cube%20Tech%20Innovation%20Academy!5e0!3m2!1sen!2ske!4v1773822205299!5m2!1sen!2ske" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
                    </div>
                </div>
            </div>
        </div>
    )

}
export default ContactUs
