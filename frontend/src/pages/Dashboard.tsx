import { useEffect, useState } from 'react'

import {
  FaPlus,
  FaEdit,
  FaTrash,
} from 'react-icons/fa'

import api from '../services/api'

interface Lead {
  _id: string
  name: string
  email: string
  status: string
  source: string
}

const Dashboard = () => {
  const [leads, setLeads] = useState<
    Lead[]
  >([])

  const [loading, setLoading] =
    useState(true)

  const [search, setSearch] =
    useState('')

  const [status, setStatus] =
    useState('')

  const [source, setSource] =
    useState('')

  const [showModal, setShowModal] =
    useState(false)

  const [name, setName] = useState('')

  const [email, setEmail] =
    useState('')

  const [leadStatus, setLeadStatus] =
    useState('New')

  const [leadSource, setLeadSource] =
    useState('Website')

  const [editingLeadId, setEditingLeadId] =
    useState<string | null>(null)

  const fetchLeads = async () => {
    try {
      setLoading(true)

      const res = await api.get(
        `/leads?search=${search}&status=${status}&source=${source}`
      )

      setLeads(res.data.leads)
    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchLeads()
  }, [search, status, source])

  const createLead = async (
    e: React.FormEvent
  ) => {
    e.preventDefault()

    try {
      if (editingLeadId) {
        await api.put(
          `/leads/${editingLeadId}`,
          {
            name,
            email,
            status: leadStatus,
            source: leadSource,
          }
        )
      } else {
        await api.post('/leads', {
          name,
          email,
          status: leadStatus,
          source: leadSource,
        })
      }

      setShowModal(false)

      setEditingLeadId(null)

      setName('')

      setEmail('')

      setLeadStatus('New')

      setLeadSource('Website')

      fetchLeads()
    } catch (error) {
      console.log(error)
    }
  }

  const deleteLead = async (
    id: string
  ) => {
    const confirmDelete =
      window.confirm(
        'Are you sure you want to delete this lead?'
      )

    if (!confirmDelete) return

    try {
      await api.delete(`/leads/${id}`)

      fetchLeads()
    } catch (error) {
      console.log(error)
    }
  }

  const logout = () => {
    localStorage.clear()

    window.location.href = '/'
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navbar */}

      <div className="bg-black text-white p-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">
          Smart Leads Dashboard
        </h1>

        <div className="flex gap-4">
          <button
            onClick={() =>
              setShowModal(true)
            }
            className="bg-blue-500 px-4 py-2 rounded flex items-center gap-2"
          >
            <FaPlus />

            Add Lead
          </button>

          <button
            onClick={logout}
            className="bg-red-500 px-4 py-2 rounded"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Main Content */}

      <div className="p-6">
        {/* Stats Cards */}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white p-6 rounded shadow">
            <h2 className="text-gray-500">
              Total Leads
            </h2>

            <p className="text-3xl font-bold">
              {leads.length}
            </p>
          </div>

          <div className="bg-white p-6 rounded shadow">
            <h2 className="text-gray-500">
              Qualified Leads
            </h2>

            <p className="text-3xl font-bold">
              {
                leads.filter(
                  (lead) =>
                    lead.status ===
                    'Qualified'
                ).length
              }
            </p>
          </div>

          <div className="bg-white p-6 rounded shadow">
            <h2 className="text-gray-500">
              Instagram Leads
            </h2>

            <p className="text-3xl font-bold">
              {
                leads.filter(
                  (lead) =>
                    lead.source ===
                    'Instagram'
                ).length
              }
            </p>
          </div>
        </div>

        {/* Filters */}

        <div className="bg-white p-4 rounded shadow mb-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            type="text"
            placeholder="Search by name/email"
            className="border p-3 rounded"
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />

          <select
            className="border p-3 rounded"
            value={status}
            onChange={(e) =>
              setStatus(e.target.value)
            }
          >
            <option value="">
              All Status
            </option>

            <option value="New">
              New
            </option>

            <option value="Contacted">
              Contacted
            </option>

            <option value="Qualified">
              Qualified
            </option>

            <option value="Lost">
              Lost
            </option>
          </select>

          <select
            className="border p-3 rounded"
            value={source}
            onChange={(e) =>
              setSource(e.target.value)
            }
          >
            <option value="">
              All Sources
            </option>

            <option value="Website">
              Website
            </option>

            <option value="Instagram">
              Instagram
            </option>

            <option value="Referral">
              Referral
            </option>
          </select>
        </div>

        {/* Leads Table */}

        <div className="bg-white rounded shadow overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-200">
              <tr>
                <th className="p-4 text-left">
                  Name
                </th>

                <th className="p-4 text-left">
                  Email
                </th>

                <th className="p-4 text-left">
                  Status
                </th>

                <th className="p-4 text-left">
                  Source
                </th>

                <th className="p-4 text-left">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td
                    colSpan={5}
                    className="p-4 text-center"
                  >
                    Loading...
                  </td>
                </tr>
              ) : leads.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="p-4 text-center"
                  >
                    No Leads Found
                  </td>
                </tr>
              ) : (
                leads.map((lead) => (
                  <tr
                    key={lead._id}
                    className="border-b hover:bg-gray-100"
                  >
                    <td className="p-4">
                      {lead.name}
                    </td>

                    <td className="p-4">
                      {lead.email}
                    </td>

                    <td className="p-4">
                      <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                        {lead.status}
                      </span>
                    </td>

                    <td className="p-4">
                      {lead.source}
                    </td>

                    <td className="p-4 flex gap-2">
                      <button
                        onClick={() => {
                          setShowModal(
                            true
                          )

                          setEditingLeadId(
                            lead._id
                          )

                          setName(
                            lead.name
                          )

                          setEmail(
                            lead.email
                          )

                          setLeadStatus(
                            lead.status
                          )

                          setLeadSource(
                            lead.source
                          )
                        }}
                        className="bg-yellow-400 px-3 py-2 rounded"
                      >
                        <FaEdit />
                      </button>

                      <button
                        onClick={() =>
                          deleteLead(
                            lead._id
                          )
                        }
                        className="bg-red-500 text-white px-3 py-2 rounded"
                      >
                        <FaTrash />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add/Edit Modal */}

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
          <form
            onSubmit={createLead}
            className="bg-white p-6 rounded-lg w-full max-w-md"
          >
            <h2 className="text-2xl font-bold mb-4">
              {editingLeadId
                ? 'Edit Lead'
                : 'Add Lead'}
            </h2>

            <input
              type="text"
              placeholder="Name"
              className="w-full border p-3 mb-4 rounded"
              value={name}
              onChange={(e) =>
                setName(e.target.value)
              }
            />

            <input
              type="email"
              placeholder="Email"
              className="w-full border p-3 mb-4 rounded"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
            />

            <select
              className="w-full border p-3 mb-4 rounded"
              value={leadStatus}
              onChange={(e) =>
                setLeadStatus(
                  e.target.value
                )
              }
            >
              <option value="New">
                New
              </option>

              <option value="Contacted">
                Contacted
              </option>

              <option value="Qualified">
                Qualified
              </option>

              <option value="Lost">
                Lost
              </option>
            </select>

            <select
              className="w-full border p-3 mb-4 rounded"
              value={leadSource}
              onChange={(e) =>
                setLeadSource(
                  e.target.value
                )
              }
            >
              <option value="Website">
                Website
              </option>

              <option value="Instagram">
                Instagram
              </option>

              <option value="Referral">
                Referral
              </option>
            </select>

            <div className="flex gap-4">
              <button
                type="submit"
                className="bg-black text-white px-4 py-2 rounded"
              >
                {editingLeadId
                  ? 'Update'
                  : 'Create'}
              </button>

              <button
                type="button"
                onClick={() => {
                  setShowModal(false)

                  setEditingLeadId(
                    null
                  )
                }}
                className="bg-gray-300 px-4 py-2 rounded"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}

export default Dashboard