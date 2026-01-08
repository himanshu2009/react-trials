import React from 'react'

// import { ReactComponent as ReactIcon } from '../assets/react.svg';

// import { ReactComponent as PackagesIcon } from '../assets/Packages.svg';

const SvgrIcon = () => {
  return (
    <>
{/* <ReactIcon className="text-primary"/> */}

<PackagesIcon className={`w-6 h-6 ${ true ? "text-blue-600" : "text-gray-500"}`} />

</>
  )
}

export default SvgrIcon