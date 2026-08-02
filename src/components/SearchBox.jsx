import React from 'react'
import loupeIcon from '../icons/loupe.png'

function SearchBox({ setCity }) {
    return (
        <div>
            <form className='flex items-center gap-1.5 p-2 border border-gray-500 rounded-4xl  shadow-black shadow-lg/50 w-[450px] '
                onSubmit={(e) => {
                    e.preventDefault();
                    const city = e.target.elements.city.value.trim()
                    if (!city) return;
                    setCity(city);
                }}
            >
                <input type="text" placeholder="City Name" className='border-none outline-none px-2 text-lg flex-1 ' name='city' id='city' />
                <button type="submit" className='flex items-center gap-1.5 bg-blue-500 text-white px-4 py-2 rounded-4xl'><img src={loupeIcon} alt="Search" width={"18px"} /><span>Search</span></button>
            </form>
        </div>
    )
}

export default SearchBox