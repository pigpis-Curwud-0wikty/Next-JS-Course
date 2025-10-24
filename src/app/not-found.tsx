import Link from 'next/link'

const NotFound = () => {
  return (
    <div className="fix-height flex flex-col justify-center align-center text-center gap-3">
        <h1 className='text-4xl text-gray-800 font-bold'>404</h1>
        <p className='text-2xl text-gray-800 font-bold'>page not found</p>
        <div>
            <Link href={"/"} className='text-blue-700 hover:text-blue-800 underline text-2xl'>go to home</Link>
        </div>
    </div>
  )
}

export default NotFound