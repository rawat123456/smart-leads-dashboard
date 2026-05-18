const Navbar = () => {
  return (
    <div className="h-16 bg-white border-b flex items-center justify-between px-6">
      <h2 className="text-xl font-semibold">
        Dashboard
      </h2>

      <button className="bg-blue-600 text-white px-4 py-2 rounded-lg">
        Logout
      </button>
    </div>
  )
}

export default Navbar