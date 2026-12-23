
import { useEffect, useState } from "react";
import {
  Users,
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
  Mail,
  Phone,
  RefreshCw,
} from "lucide-react";
import "./Clients.css";

// Correct deployed backend URL
const API_URL = "https://unfazed-backend-x0ac.onrender.com";

export default function Clients({ token }) {
  const [clients, setClients] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const emptyForm = {
    name: "",
    email: "",
    phone: "",
    notes: "",
    status: "active",
  };

  const [form, setForm] = useState(emptyForm);

  // Safely handle JSON and text responses
  async function readResponse(response) {
    const text = await response.text();

    try {
      return text ? JSON.parse(text) : {};
    } catch {
      throw new Error(
        `Server returned an invalid response (${response.status}). Check the API URL.`
      );
    }
  }

  // Load clients from backend
  async function loadClients() {
    setLoading(true);
    setError("");

    try {
      const params = new URLSearchParams({
        page: String(page),
        limit: "10",
        search,
      });

      if (status) {
        params.set("status", status);
      }

      const response = await fetch(
        `${API_URL}/api/clients?${params.toString()}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await readResponse(response);

      if (!response.ok) {
        throw new Error(data.message || "Unable to load clients.");
      }

      setClients(data.clients || []);
      setTotalPages(data.totalPages || 1);
    } catch (err) {
      setError(err.message || "Unable to connect to the server.");
      setClients([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadClients();
  }, [page, search, status]);

  function openAddForm() {
    setEditingId(null);
    setForm({ ...emptyForm });
    setShowForm(true);
  }

  function openEditForm(client) {
    setEditingId(client._id);

    setForm({
      name: client.name || "",
      email: client.email || "",
      phone: client.phone || "",
      notes: client.notes || "",
      status: client.status || "active",
    });

    setShowForm(true);
  }

  // Add or update a client
  async function saveClient(event) {
    event.preventDefault();

    setSaving(true);
    setError("");

    try {
      const url = editingId
        ? `${API_URL}/api/clients/${editingId}`
        : `${API_URL}/api/clients`;

      const response = await fetch(url, {
        method: editingId ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(form),
      });

      const data = await readResponse(response);

      if (!response.ok) {
        throw new Error(data.message || "Unable to save client.");
      }

      setShowForm(false);
      setForm({ ...emptyForm });
      setEditingId(null);

      await loadClients();
    } catch (err) {
      setError(err.message || "Unable to save client.");
    } finally {
      setSaving(false);
    }
  }

  // Delete a client
  async function deleteClient(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this client?"
    );

    if (!confirmed) return;

    try {
      const response = await fetch(
        `${API_URL}/api/clients/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await readResponse(response);

      if (!response.ok) {
        throw new Error(data.message || "Unable to delete client.");
      }

      await loadClients();
    } catch (err) {
      setError(err.message || "Unable to delete client.");
    }
  }

  return (
    <section className="clients-page">
      <div className="clients-heading">
        <div>
          <span className="clients-eyebrow">YOUR PRACTICE</span>
          <h2>Client Management</h2>
          <p>Build meaningful connections with every client.</p>
        </div>

        <button
          className="clients-primary"
          onClick={openAddForm}
        >
          <Plus size={18} />
          Add New Client
        </button>
      </div>

      <div className="clients-toolbar">
        <div className="clients-search">
          <Search size={18} />

          <input
            value={search}
            placeholder="Search clients by name or email..."
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />
        </div>

        <select
          value={status}
          onChange={(e) => {
            setStatus(e.target.value);
            setPage(1);
          }}
        >
          <option value="">All Clients</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
      </div>

      {error && (
        <div className="clients-error">
          {error}

          <button onClick={() => setError("")}>
            <X size={16} />
          </button>
        </div>
      )}

      <div className="clients-table-card">
        <div className="clients-table-heading">
          <div>
            <h3>All Clients</h3>
            <p>Your registered client records</p>
          </div>

          <button
            className="clients-refresh"
            onClick={loadClients}
            title="Refresh"
          >
            <RefreshCw size={17} />
          </button>
        </div>

        {loading ? (
          <div className="clients-empty">
            Loading clients...
          </div>
        ) : clients.length === 0 ? (
          <div className="clients-empty">
            <Users size={35} />
            <h3>No clients found</h3>
            <p>Add your first client or change your search.</p>

            <button
              className="clients-primary"
              onClick={openAddForm}
            >
              <Plus size={17} />
              Add Client
            </button>
          </div>
        ) : (
          <>
            <div className="clients-table-scroll">
              <table className="clients-table">
                <thead>
                  <tr>
                    <th>CLIENT</th>
                    <th>EMAIL</th>
                    <th>PHONE</th>
                    <th>STATUS</th>
                    <th>ACTIONS</th>
                  </tr>
                </thead>

                <tbody>
                  {clients.map((client) => (
                    <tr key={client._id}>
                      <td>
                        <div className="clients-person">
                          <span>
                            {client.name.charAt(0).toUpperCase()}
                          </span>
                          <strong>{client.name}</strong>
                        </div>
                      </td>

                      <td>
                        <span className="clients-contact">
                          <Mail size={14} />
                          {client.email}
                        </span>
                      </td>

                      <td>
                        <span className="clients-contact">
                          <Phone size={14} />
                          {client.phone || "—"}
                        </span>
                      </td>

                      <td>
                        <span
                          className={`client-status ${client.status}`}
                        >
                          {client.status}
                        </span>
                      </td>

                      <td>
                        <div className="clients-actions">
                          <button
                            onClick={() => openEditForm(client)}
                            title="Edit client"
                          >
                            <Pencil size={16} />
                          </button>

                          <button
                            className="clients-delete"
                            onClick={() => deleteClient(client._id)}
                            title="Delete client"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="clients-pagination">
              <span>
                Page {page} of {totalPages}
              </span>

              <div>
                <button
                  disabled={page <= 1}
                  onClick={() => setPage((p) => p - 1)}
                >
                  Previous
                </button>

                <button
                  disabled={page >= totalPages}
                  onClick={() => setPage((p) => p + 1)}
                >
                  Next
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      {showForm && (
        <div
          className="clients-modal-overlay"
          onClick={() => setShowForm(false)}
        >
          <form
            className="clients-modal"
            onSubmit={saveClient}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="clients-modal-heading">
              <div>
                <span className="clients-eyebrow">
                  CLIENT DETAILS
                </span>

                <h2>
                  {editingId ? "Edit Client" : "Add New Client"}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setShowForm(false)}
              >
                <X size={21} />
              </button>
            </div>

            <label>
              Full Name *
              <input
                required
                value={form.name}
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
                placeholder="Enter client name"
              />
            </label>

            <label>
              Email Address *
              <input
                required
                type="email"
                value={form.email}
                onChange={(e) =>
                  setForm({ ...form, email: e.target.value })
                }
                placeholder="client@example.com"
              />
            </label>

            <label>
              Phone Number
              <input
                value={form.phone}
                onChange={(e) =>
                  setForm({ ...form, phone: e.target.value })
                }
                placeholder="Enter phone number"
              />
            </label>

            <label>
              Notes
              <textarea
                value={form.notes}
                onChange={(e) =>
                  setForm({ ...form, notes: e.target.value })
                }
                placeholder="Additional client notes..."
              />
            </label>

            {editingId && (
              <label>
                Status
                <select
                  value={form.status}
                  onChange={(e) =>
                    setForm({ ...form, status: e.target.value })
                  }
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </label>
            )}

            <div className="clients-modal-actions">
              <button
                type="button"
                className="clients-cancel"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="clients-primary"
                disabled={saving}
              >
                {saving
                  ? "Saving..."
                  : editingId
                    ? "Update Client"
                    : "Save Client"}
              </button>
            </div>
          </form>
        </div>
      )}
    </section>
  );
}
