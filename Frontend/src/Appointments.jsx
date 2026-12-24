
import { useEffect, useState } from "react";
import {
  CalendarDays,
  Clock,
  Plus,
  RefreshCw,
  Search,
  CheckCircle2,
  XCircle,
  CalendarCheck,
} from "lucide-react";
import "./Appointments.css";

const API_URL = "https://unfazed-backend-x0ac.onrender.com";

function Appointments({ token }) {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [showForm, setShowForm] = useState(false);

  const [form, setForm] = useState({
    clientName: "",
    clientEmail: "",
    date: "",
    duration: "60",
    reason: "",
  });

  const readResponse = async (response) => {
    const text = await response.text();

    try {
      return JSON.parse(text);
    } catch {
      throw new Error(text || "Invalid server response.");
    }
  };

  const loadAppointments = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(`${API_URL}/api/appointments`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await readResponse(response);

      if (!response.ok) {
        throw new Error(data.message || "Unable to load appointments.");
      }

      setAppointments(data.appointments || []);
    } catch (err) {
      setError(err.message || "Unable to connect to the server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAppointments();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");

      const response = await fetch(`${API_URL}/api/appointments`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...form,
          duration: Number(form.duration),
          date: new Date(form.date).toISOString(),
        }),
      });

      const data = await readResponse(response);

      if (!response.ok) {
        throw new Error(data.message || "Unable to create appointment.");
      }

      setForm({
        clientName: "",
        clientEmail: "",
        date: "",
        duration: "60",
        reason: "",
      });

      setShowForm(false);
      await loadAppointments();
    } catch (err) {
      setError(err.message || "Unable to save appointment.");
    } finally {
      setSaving(false);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      setError("");

      const response = await fetch(
        `${API_URL}/api/appointments/${id}/status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ status }),
        }
      );

      const data = await readResponse(response);

      if (!response.ok) {
        throw new Error(data.message || "Unable to update status.");
      }

      await loadAppointments();
    } catch (err) {
      setError(err.message || "Unable to update appointment.");
    }
  };

  const filteredAppointments = appointments.filter((appointment) => {
    const matchesSearch =
      appointment.clientName.toLowerCase().includes(search.toLowerCase()) ||
      appointment.clientEmail.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "all" || appointment.status === filter;

    return matchesSearch && matchesFilter;
  });

  const formatDate = (date) =>
    new Date(date).toLocaleString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

  const scheduledCount = appointments.filter(
    (a) => a.status === "scheduled"
  ).length;

  const completedCount = appointments.filter(
    (a) => a.status === "completed"
  ).length;

  const cancelledCount = appointments.filter(
    (a) => a.status === "cancelled"
  ).length;

  return (
    <div className="appointments-page">
      <div className="appointments-heading">
        <div>
          <div className="appointments-eyebrow">
            <span /> YOUR PRACTICE
          </div>
          <h1>Appointments</h1>
          <p>Manage your client sessions and upcoming appointments.</p>
        </div>

        <button
          className="appointment-add-button"
          onClick={() => {
            setError("");
            setShowForm(!showForm);
          }}
        >
          <Plus size={18} />
          New Appointment
        </button>
      </div>

      <div className="appointment-stats">
        <div className="appointment-stat-card">
          <span>All Appointments</span>
          <strong>{appointments.length}</strong>
          <CalendarDays />
        </div>

        <div className="appointment-stat-card">
          <span>Scheduled</span>
          <strong>{scheduledCount}</strong>
          <Clock />
        </div>

        <div className="appointment-stat-card">
          <span>Completed</span>
          <strong>{completedCount}</strong>
          <CheckCircle2 />
        </div>

        <div className="appointment-stat-card">
          <span>Cancelled</span>
          <strong>{cancelledCount}</strong>
          <XCircle />
        </div>
      </div>

      {error && (
        <div className="appointment-error">
          {error}
        </div>
      )}

      {showForm && (
        <div className="appointment-form-card">
          <h2>Schedule New Appointment</h2>
          <p>Enter the client's appointment details below.</p>

          <form onSubmit={handleSubmit}>
            <div className="appointment-form-grid">
              <label>
                Client Name *
                <input
                  name="clientName"
                  value={form.clientName}
                  onChange={handleChange}
                  placeholder="Enter client name"
                  maxLength={100}
                  required
                />
              </label>

              <label>
                Client Email *
                <input
                  type="email"
                  name="clientEmail"
                  value={form.clientEmail}
                  onChange={handleChange}
                  placeholder="client@example.com"
                  required
                />
              </label>

              <label>
                Date and Time *
                <input
                  type="datetime-local"
                  name="date"
                  value={form.date}
                  onChange={handleChange}
                  min={new Date(Date.now() + 60000)
                    .toISOString()
                    .slice(0, 16)}
                  required
                />
              </label>

              <label>
                Duration *
                <select
                  name="duration"
                  value={form.duration}
                  onChange={handleChange}
                >
                  <option value="15">15 minutes</option>
                  <option value="30">30 minutes</option>
                  <option value="45">45 minutes</option>
                  <option value="60">60 minutes</option>
                  <option value="90">90 minutes</option>
                  <option value="120">120 minutes</option>
                  <option value="180">180 minutes</option>
                  <option value="240">240 minutes</option>
                </select>
              </label>

              <label className="appointment-reason">
                Reason for Appointment
                <textarea
                  name="reason"
                  value={form.reason}
                  onChange={handleChange}
                  placeholder="Enter appointment reason..."
                  rows="3"
                />
              </label>
            </div>

            <div className="appointment-form-actions">
              <button
                type="button"
                className="appointment-cancel-button"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="appointment-add-button"
                disabled={saving}
              >
                {saving ? "Saving..." : "Save Appointment"}
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="appointment-toolbar">
        <div className="appointment-search">
          <Search size={18} />
          <input
            placeholder="Search by client name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="all">All Appointments</option>
          <option value="scheduled">Scheduled</option>
          <option value="completed">Completed</option>
          <option value="cancelled">Cancelled</option>
        </select>

        <button
          className="appointment-refresh"
          onClick={loadAppointments}
          title="Refresh appointments"
        >
          <RefreshCw size={18} />
        </button>
      </div>

      <div className="appointment-table-card">
        <div className="appointment-table-heading">
          <div>
            <h2>All Appointments</h2>
            <p>Your registered appointment records</p>
          </div>
        </div>

        {loading ? (
          <div className="appointment-empty">
            Loading appointments...
          </div>
        ) : filteredAppointments.length === 0 ? (
          <div className="appointment-empty">
            <CalendarCheck size={35} />
            <h3>No appointments found</h3>
            <p>Create a new appointment to get started.</p>
          </div>
        ) : (
          <div className="appointment-table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>CLIENT</th>
                  <th>DATE & TIME</th>
                  <th>DURATION</th>
                  <th>REASON</th>
                  <th>STATUS</th>
                  <th>UPDATE STATUS</th>
                </tr>
              </thead>

              <tbody>
                {filteredAppointments.map((appointment) => (
                  <tr key={appointment._id}>
                    <td>
                      <div className="appointment-client">
                        <strong>{appointment.clientName}</strong>
                        <small>{appointment.clientEmail}</small>
                      </div>
                    </td>

                    <td>{formatDate(appointment.date)}</td>
                    <td>{appointment.duration} min</td>
                    <td>{appointment.reason || "—"}</td>

                    <td>
                      <span className={`appointment-status ${appointment.status}`}>
                        {appointment.status}
                      </span>
                    </td>

                    <td>
                      <select
                        className="appointment-status-select"
                        value={appointment.status}
                        onChange={(e) =>
                          updateStatus(appointment._id, e.target.value)
                        }
                      >
                        <option value="scheduled">Scheduled</option>
                        <option value="completed">Completed</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default Appointments;
