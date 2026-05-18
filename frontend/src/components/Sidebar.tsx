import { LayoutDashboard, Users } from 'lucide-react'

const Sidebar = () => {
  return (
    <div className="w-64 bg-white border-r min-h-screen p-5">
      <h1 className="text-2xl font-bold text-blue-600 mb-10">
        Smart Leads
      </h1>

      <div className="space-y-4">
        <div className="flex items-center gap-3 text-gray-700 hover:text-blue-600 cursor-pointer">
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </div>

        <div className="flex items-center gap-3 text-gray-700 hover:text-blue-600 cursor-pointer">
          <Users size={20} />
          <span>Leads</span>
        </div>
      </div>
    </div>
  )
}

export default Sidebar