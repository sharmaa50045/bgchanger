import { useState } from 'react'
import './App.css'

function App() {
  const [color, setColor] = useState('olive')

  return (
    <>
      <div className="w-full h-screen duration-500 "
        style={{ backgroundColor: color }}
      >
        <div className='fixed flex flex-wrap
         justify-center bottom-10 inset-x-0'>
          <div className='flex flex-wrap justify-center
          gap-3 shadow-lg bg-white rounded-xl p-2'>
            <button className='border-black'>olive</button></div>

        </div>

      </div>
    </>
  )
}

export default App
