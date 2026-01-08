import React from 'react'

const NoFixedWidth = () => {
  return (
    <>
    <div className="p-4">
  <div className="bg-white rounded-xl shadow-md p-6 w-full max-w-md mx-auto">
    <h2 className="text-xl font-bold mb-2">Card Title</h2>
    <p className="text-gray-600">This is a responsive card that works on all screen sizes.</p>
  </div>
  </div>

  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-4">
  {[...Array(6)].map((_, i) => (
    <div key={i} className="bg-white p-4 rounded shadow">
      Card {i + 1}
    </div>
  ))}
</div>



<div className="flex flex-col lg:flex-row gap-6 p-4">
  <aside className="w-full lg:w-1/4 bg-gray-100 p-4 rounded">Sidebar</aside>
  <main className="w-full lg:w-3/4 bg-white p-4 rounded shadow">Main Content</main>
</div>


<nav className="flex flex-col md:flex-row justify-between items-center p-4 bg-blue-600 text-white">
  <div className="text-lg font-bold">Logo</div>
  <ul className="flex flex-col md:flex-row gap-4 mt-2 md:mt-0">
    <li>Home</li>
    <li>About</li>
    <li>Contact</li>
  </ul>
</nav>

<div className="flex gap-4 p-4">
  <div className="bg-gray-200 p-4 rounded max-w-3xl  ">
    <p>sideBar</p>
  </div>

  <div className="bg-white p-5 rounded full shadow-2xl ">
    <p>main containt</p>
  </div>
</div>


</>

  )
}

export default NoFixedWidth