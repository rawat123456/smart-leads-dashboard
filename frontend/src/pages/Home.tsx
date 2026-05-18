import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-10 rounded-xl shadow-lg text-center max-w-xl">
        <h1 className="text-5xl font-bold mb-6">
          Smart Leads Dashboard
        </h1>

        <p className="text-gray-600 text-lg mb-8">
          Manage leads, track sales,
          and grow your business with
          a modern CRM dashboard.
        </p>

        <div className="flex justify-center gap-4">
          <Link
            to="/login"
            className="bg-black text-white px-6 py-3 rounded-lg"
          >
            Login
          </Link>

          <Link
            to="/register"
            className="bg-blue-500 text-white px-6 py-3 rounded-lg"
          >
            Register
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Home