import React from 'react'
import { MdAttachMoney } from "react-icons/md";
import { FiAlertTriangle } from "react-icons/fi";
import { IoIosTrendingDown } from "react-icons/io";
import { CiCloudOn } from "react-icons/ci";
import { CiCreditCard1 } from "react-icons/ci";
import { LuBrain } from "react-icons/lu";
import { CiCircleCheck } from "react-icons/ci";
import { FaArrowRightLong } from "react-icons/fa6";



const Home = () => {

    const challenges = [
        {
            icon: <MdAttachMoney />,
            description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloremque, rerum!'
        },
        {
            icon: <FiAlertTriangle />,
            description: 'sit amet consectetur adipisicing elit'
        },
        {
            icon: <IoIosTrendingDown />,
            description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloremque, rerum!'
        },
        {
            icon: <CiCloudOn />,
            description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloremque, rerum!'
        },
        {
            icon: <CiCreditCard1 />,
            description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloremque, rerum!'
        },
        {
            icon: <LuBrain />,
            description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloremque, rerum!'
        },
    ]

    const solutions = [
        {
            icon: <CiCloudOn />,
            title: "Smart Livestock",
            subtitle: "LisheApp Integration",
            description: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Voluptates provident nihil repudiandae eos architecto quae ad assumenda",
            list: [
                {
                    listItem: 'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Voluptates provident nihil repudiandae eos architecto quae ad assumenda'
                },
                {
                    listItem: 'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Voluptates provident nihil repudiandae eos architecto quae ad assumenda'
                },
                {
                    listItem: 'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Voluptates provident nihil repudiandae eos architecto quae ad assumenda'
                },
                {
                    listItem: 'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Voluptates provident nihil repudiandae eos architecto quae ad assumenda'
                },
                {
                    listItem: 'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Voluptates provident nihil repudiandae eos architecto quae ad assumenda'
                },
            ]
        },
        {
            icon: <CiCloudOn />,
            title: "Smart Livestock",
            subtitle: "LisheApp Integration",
            description: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Voluptates provident nihil repudiandae eos architecto quae ad assumenda",
            list: [
                {
                    listItem: 'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Voluptates provident nihil repudiandae eos architecto quae ad assumenda'
                },
                {
                    listItem: 'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Voluptates provident nihil repudiandae eos architecto quae ad assumenda'
                },
                {
                    listItem: 'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Voluptates provident nihil repudiandae eos architecto quae ad assumenda'
                },
                {
                    listItem: 'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Voluptates provident nihil repudiandae eos architecto quae ad assumenda'
                },
                {
                    listItem: 'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Voluptates provident nihil repudiandae eos architecto quae ad assumenda'
                },
            ]
        },
        {
            icon: <CiCloudOn />,
            title: "Smart Livestock",
            subtitle: "LisheApp Integration",
            description: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Voluptates provident nihil repudiandae eos architecto quae ad assumenda",
            list: [
                {
                    listItem: 'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Voluptates provident nihil repudiandae eos architecto quae ad assumenda'
                },
                {
                    listItem: 'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Voluptates provident nihil repudiandae eos architecto quae ad assumenda'
                },
                {
                    listItem: 'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Voluptates provident nihil repudiandae eos architecto quae ad assumenda'
                },
                {
                    listItem: 'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Voluptates provident nihil repudiandae eos architecto quae ad assumenda'
                },
                {
                    listItem: 'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Voluptates provident nihil repudiandae eos architecto quae ad assumenda'
                },
            ]
        },
        {
            icon: <CiCloudOn />,
            title: "Smart Livestock",
            subtitle: "LisheApp Integration",
            description: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Voluptates provident nihil repudiandae eos architecto quae ad assumenda",
            list: [
                {
                    listItem: 'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Voluptates provident nihil repudiandae eos architecto quae ad assumenda'
                },
                {
                    listItem: 'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Voluptates provident nihil repudiandae eos architecto quae ad assumenda'
                },
                {
                    listItem: 'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Voluptates provident nihil repudiandae eos architecto quae ad assumenda'
                },
                {
                    listItem: 'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Voluptates provident nihil repudiandae eos architecto quae ad assumenda'
                },
                {
                    listItem: 'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Voluptates provident nihil repudiandae eos architecto quae ad assumenda'
                },
            ]
        },
    ]
    return (
        <div className='flex flex-col'>
            <div className=' flex flex-col justify-between items-start h-screen bg-green-200 py-32 w-full bg-no-repeat bg-cover px-20' style={{ backgroundImage: `url('https://static.vecteezy.com/system/resources/thumbnails/037/982/064/small_2x/ai-generated-top-aerial-view-of-green-fields-and-meadows-landscape-with-lines-of-fields-grass-trees-indicating-healthy-crop-growth-ai-generated-free-photo.jpg')` }}>
                <div className='border border-green-400 px-5 py-1 rounded-2xl text-white '>Smart Agriculture Ecosystem</div>

                <div className='text-2xl md:text-4xl lg:text-6xl font-extrabold max-w-3xl'>
                    Powering the Future of <span className='text-green-700'>Smart Agriculture</span>
                </div>

                <div className='text-2xl font-light max-w-3xl text-white'>
                    Agrimind360 is a fully integrated AgriTech ecosystem combining intelligent livestock management, digital marketplaces, automated greenhouses, and farmer wellbeing solutions.
                </div>

                <div className='flex gap-10'>
                    <button className='px-7 py-4 text-white font-semibold bg-green-500 rounded-3xl'>Explore Our Solutions</button>
                    <button className='px-7 py-4 text-white font-semibold border border-white rounded-3xl'>Request Demo</button>
                </div>
            </div>

            <div className='px-5 md:px-10 my-24'>
                <div className='flex flex-col justify-center items-center gap-3'>
                    <h3 className='text-xl text-green-500 '>THE CHALLENGE</h3>
                    <h2 className='font-bold text-4xl '>Agriculture faces critical challenges</h2>
                    <p className='text-lg font-light max-w-2xl text-center'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Voluptates provident nihil repudiandae eos architecto quae ad assumenda iure expedita quasi.</p>
                </div>

                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 my-10'>
                    {challenges.map((item, index) => (
                        <div className='flex flex-col shadow-xl max-w-xl px-10 py-5 rounded-2xl border border-slate-300'>
                            <span className='p-5 bg-red-300 w-fit rounded-2xl'>
                                {item.icon}
                            </span>
                            <div className='text-lg'>
                                {item.description}
                            </div>
                        </div>
                    ))}

                </div>
            </div>


            <div className='px-5 md:px-10 py-24 bg-slate-200'>
                <div className='flex flex-col justify-center items-center gap-3'>
                    <h3 className='text-xl text-green-500 '>THE SOLUTION</h3>
                    <h2 className='font-bold text-4xl '>The Agrimind Ecosystem</h2>
                    <p className='text-lg font-light max-w-2xl text-center'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Voluptates provident nihil repudiandae eos architecto quae ad assumenda iure expedita quasi.</p>
                </div>

                <div className='grid grid-cols-1 md:grid-cols-2 w-full px-5 md:px-10 gap-10 my-10'>
                    {solutions.map((item, index) => (
                        <div key={index} className='flex flex-col gap-3 px-10 py-10 max-w-2xl bg-white rounded-2xl h-140'>
                            <span className='p-5 w-fit bg-green-300 rounded-2xl text-2xl'>
                                {item.icon}
                            </span>
                            <span className='font-bold text-2xl '>{item.title}</span>
                            <span className='text-lg text-green-500'>{item.subtitle}</span>
                            <div className='flex flex-col gap-2 justify-center'>
                                {item.list.map((list, index) => (
                                    <span key={index} className='flex gap-4 '>
                                        <span className='flex justify-center items-center tex-lg text-green-500'><CiCircleCheck /></span>
                                        <span className='text-slate-500'>{list.listItem}</span>
                                    </span>
                                ))}

                            </div>
                            <div>
                                <button className='border border-slate-500 text-green-500 px-7 py-3 font-semibold rounded-2xl flex gap-3 justify-center items-center cursor-pointer hover:bg-green-500 hover:text-white duration-300 ease-in'>Learn More <FaArrowRightLong /></button>
                            </div>
                        </div>
                    ))}

                </div>
            </div>
        </div>
    )
}

export default Home 
