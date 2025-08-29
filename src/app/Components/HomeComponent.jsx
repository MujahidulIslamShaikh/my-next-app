import React from 'react'
import Image from 'next/image';


export default function HomeComponent() {
    return (
        <div className=' flex items-center justify-center bg-gray-50 p-4'>

            <div className="relative bg-white rounded-2xl shadow-xl p-6 w-full max-w-md text-center overflow-hidden">
                {/* Background Image */}
                <div className="absolute inset-0 z-0">
                    <Image
                        src="https://thumbs.dreamstime.com/b/illustration-beautiful-mosque-background-can-use-envelop-wallpaper-smartphone-illustration-beautiful-mosque-background-eid-al-270268076.jpg"
                        alt="Background"
                        fill
                        style={{ objectFit: 'cover' }}
                    />
                    {/* Dark overlay for text readability */}
                    <div className="absolute inset-0 bg-black/40"></div>
                </div>

                {/* Content */}
                <div className="relative z-10">
                    {/* Header */}
                    <h1 className="text-white text-3xl md:text-4xl font-bold mb-1 drop-shadow-lg">
                        مدرسة القرآن
                    </h1>
                    <p className="text-gray-200 mb-4 font-semibold drop-shadow">
                        Islamic Kids Madrasa
                    </p>

                    {/* Avatar */}
                    <div className="mb-4">
                        <div className="relative w-24 h-24 mx-auto">
                            <Image
                                src="https://static.vecteezy.com/system/resources/previews/003/672/718/non_2x/happy-cute-beautiful-muslim-arab-kid-boy-character-avatar-wearing-muslim-business-outfit-with-cheerful-facial-expression-vector.jpg"
                                alt="Avatar"
                                fill
                                className="rounded-full border-4 border-green-400 object-cover"
                            />
                        </div>
                    </div>

                    {/* Welcome Text */}
                    <h2 className="text-white text-lg font-semibold mb-2 drop-shadow">
                        Welcome to Learning!
                    </h2>
                    <p className="text-gray-200 mb-6 text-sm font-medium drop-shadow">
                        Join our Islamic learning journey with interactive Quran lessons, prayers, and Islamic values.
                    </p>

                    {/* Buttons */}
                    <div className="flex flex-col gap-3">
                        <button className="bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition shadow-md">
                            Login to Continue
                        </button>
                        <button className="bg-white text-gray-800 py-2 rounded-lg hover:bg-gray-100 transition shadow-md">
                            Need Help?
                        </button>
                    </div>
                </div>
            </div>
        </div>

    )
}
