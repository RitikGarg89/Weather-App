import React from 'react'

function ErrorBoard() {
    return (
        <div className="w-[450px] flex flex-col gap-3 bg-slate-300/40 backdrop-blur-2xl shadow-2xl p-8 rounded-lg">
            <span className='text-center text-4xl text-red-500'>Invalid City Name...</span>
        </div>
    )
}

export default ErrorBoard