
import { useState } from "react";
import Auth from "./Auth";
import Clients from "./Clients";
import Appointments from "./Appointments";
import {
  LayoutDashboard,
  CalendarDays,
  Users,
  Clock3,
  CreditCard,
  MessageCircle,
  Settings,
  Bell,
  Search,
  Plus,
  ArrowUpRight,
  ArrowDownRight,
  MoreHorizontal,
  Menu,
  X,
  Heart,
  ChevronRight,
  CheckCircle2,
  LogOut,
} from "lucide-react";
import "./App.css";

const navigation = [
  { label: "Overview", icon: LayoutDashboard },
  { label: "Appointments", icon: CalendarDays },
  { label: "Clients", icon: Users },
  { label: "Availability", icon: Clock3 },
  { label: "Payments", icon: CreditCard },
  { label: "Messages", icon: MessageCircle },
];

const stats = [
  { title: "Total Clients", value: "128", change: "+12.8%", positive: true, icon: Users },
  { title: "Appointments", value: "24", change: "+8.2%", positive: true, icon: CalendarDays },
  { title: "Sessions Completed", value: "18", change: "+4.5%", positive: true, icon: CheckCircle2 },
  { title: "Monthly Revenue", value: "₹42,500", change: "-2.4%", positive: false, icon: CreditCard },
];

const appointments = [
  { name: "Ananya Sharma", type: "Individual Therapy", time: "09:30 AM", status: "Confirmed", initials: "AS", color: "rose" },
  { name: "Rahul Mehta", type: "Follow-up Session", time: "11:00 AM", status: "Confirmed", initials: "RM", color: "gold" },
  { name: "Priya Nair", type: "Stress Management", time: "02:30 PM", status: "Pending", initials: "PN", color: "purple" },
  { name: "Arjun Rao", type: "Initial Consultation", time: "04:00 PM", status: "Confirmed", initials: "AR", color: "blue" },
];

const weeklyActivity = [
  { day: "Mon", height: 48 },
  { day: "Tue", height: 72 },
  { day: "Wed", height: 58 },
  { day: "Thu", height: 88 },
  { day: "Fri", height: 66 },
  { day: "Sat", height: 42 },
  { day: "Sun", height: 25 },
];

function Dashboard({ therapist, onLogout }) {
  const [activePage, setActivePage] = useState("Overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const firstName = therapist?.name?.split(" ")[0] || "Therapist";

  const token = JSON.parse(
    localStorage.getItem("unfazedAuth")
  )?.token;

  return (
    <div className="app-shell">
      {sidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside className={`sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-symbol">
            <Heart size={23} />
          </div>

          <div>
            <h2>UNFAZED<span>.</span></h2>
            <small>THERAPIST SPACE</small>
          </div>

          <button
            className="mobile-close"
            onClick={() => setSidebarOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        <div className="workspace-label">WORKSPACE</div>

        <nav className="side-navigation">
          {navigation.map(({ label, icon: Icon }) => (
            <button
              key={label}
              className={`nav-link ${activePage === label ? "active" : ""}`}
              onClick={() => {
                setActivePage(label);
                setSidebarOpen(false);
              }}
            >
              <Icon size={19} />
              <span>{label}</span>

              {label === "Messages" && (
                <span className="nav-count">3</span>
              )}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="workspace-label">PREFERENCES</div>

          <button
            className={`nav-link ${activePage === "Settings" ? "active" : ""}`}
            onClick={() => {
              setActivePage("Settings");
              setSidebarOpen(false);
            }}
          >
            <Settings size={19} />
            <span>Settings</span>
          </button>

          <div className="upgrade-card">
            <div className="upgrade-icon">
              <Heart size={17} />
            </div>
            <h4>Your practice, elevated.</h4>
            <p>Keep your practice organised with UNFAZED.</p>
            <button onClick={() => setActivePage("Settings")}>
              Explore more <ArrowUpRight size={14} />
            </button>
          </div>

          <div className="profile-mini">
            <div className="profile-avatar">
              {therapist?.name?.charAt(0)?.toUpperCase() || "T"}
            </div>

            <div className="profile-details">
              <strong>{therapist?.name || "Therapist"}</strong>
              <small>{therapist?.specialization || "Therapist"}</small>
            </div>

            <button
              className="row-action"
              onClick={onLogout}
              title="Logout"
              aria-label="Logout"
            >
              <LogOut size={19} />
            </button>
          </div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <button
            className="mobile-menu"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu size={22} />
          </button>

          <div className="breadcrumb">
            Workspace <ChevronRight size={14} />
            <strong>{activePage}</strong>
          </div>

          <div className="topbar-actions">
            <label className="search-box">
              <Search size={17} />
              <input placeholder="Search anything..." />
              <kbd>⌘ K</kbd>
            </label>

            <button
              className="notification-button"
              aria-label="Notifications"
            >
              <Bell size={19} />
              <span />
            </button>

            <div className="top-avatar">
              {therapist?.name?.charAt(0)?.toUpperCase() || "T"}
            </div>
          </div>
        </header>

        <div className="dashboard-content">

          {activePage === "Clients" ? (
            <Clients token={token} />

          ) : activePage === "Appointments" ? (
            <Appointments token={token} />

          ) : activePage === "Overview" ? (

            <>
              <section className="welcome-section">
                <div>
                  <div className="eyebrow">
                    <span /> YOUR PRACTICE AT A GLANCE
                  </div>

                  <h1>Good evening, {firstName}</h1>

                  <p>
                    Here's what's happening with your practice today.
                  </p>
                </div>

                <div className="welcome-actions">
                  <span className="today-date">
                    <CalendarDays size={16} /> {today}
                  </span>

                  <button
                    className="primary-button"
                    onClick={() => setActivePage("Appointments")}
                  >
                    <Plus size={17} /> New appointment
                  </button>
                </div>
              </section>

              <section className="stats-grid">
                {stats.map(({ title, value, change, positive, icon: Icon }) => (
                  <article className="stat-card" key={title}>
                    <div className="stat-top">
                      <span>{title}</span>
                      <div className="stat-icon">
                        <Icon size={19} />
                      </div>
                    </div>

                    <div className="stat-value">{value}</div>

                    <div className={`stat-change ${positive ? "positive" : "negative"}`}>
                      {positive
                        ? <ArrowUpRight size={15} />
                        : <ArrowDownRight size={15} />}
                      {change} <span>vs last month</span>
                    </div>
                  </article>
                ))}
              </section>

              <section className="middle-grid">
                <article className="panel activity-panel">
                  <div className="panel-heading">
                    <div>
                      <h3>Session activity</h3>
                      <p>Your weekly session overview</p>
                    </div>

                    <button className="select-button">
                      This week <ChevronRight size={14} />
                    </button>
                  </div>

                  <div className="chart-summary">
                    <strong>42 <span>sessions</span></strong>
                    <span className="chart-growth">↑ 12% this week</span>
                  </div>

                  <div className="chart">
                    <div className="chart-lines">
                      <span>50</span>
                      <span>40</span>
                      <span>30</span>
                      <span>20</span>
                      <span>10</span>
                    </div>

                    <div className="chart-bars">
                      {weeklyActivity.map((item) => (
                        <div className="bar-column" key={item.day}>
                          <div className="bar-track">
                            <div
                              className="bar-fill"
                              style={{ height: `${item.height}%` }}
                            />
                          </div>
                          <span>{item.day}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </article>

                <article className="panel schedule-panel">
                  <div className="panel-heading">
                    <div>
                      <h3>Today's schedule</h3>
                      <p>Your upcoming sessions</p>
                    </div>

                    <button className="icon-button" aria-label="More options">
                      <MoreHorizontal />
                    </button>
                  </div>

                  <div className="schedule-highlight">
                    <div className="schedule-number">04</div>
                    <div>
                      <strong>Sessions today</strong>
                      <small>Stay focused, one session at a time.</small>
                    </div>
                  </div>

                  <div className="schedule-footer">
                    <div className="avatar-stack">
                      <span>AS</span>
                      <span>RM</span>
                      <span>PN</span>
                      <span>+1</span>
                    </div>

                    <button onClick={() => setActivePage("Appointments")}>
                      View schedule <ArrowUpRight size={14} />
                    </button>
                  </div>
                </article>
              </section>

              <section className="panel appointments-panel">
                <div className="panel-heading">
                  <div>
                    <h3>Upcoming appointments</h3>
                    <p>Keep track of your client sessions</p>
                  </div>

                  <button
                    className="text-button"
                    onClick={() => setActivePage("Appointments")}
                  >
                    View all <ArrowUpRight size={15} />
                  </button>
                </div>

                <div className="table-wrapper">
                  <table>
                    <thead>
                      <tr>
                        <th>CLIENT</th>
                        <th>SESSION TYPE</th>
                        <th>TIME</th>
                        <th>STATUS</th>
                        <th>ACTION</th>
                      </tr>
                    </thead>

                    <tbody>
                      {appointments.map((appointment) => (
                        <tr key={appointment.name}>
                          <td>
                            <div className="client-cell">
                              <div className={`client-avatar ${appointment.color}`}>
                                {appointment.initials}
                              </div>
                              <strong>{appointment.name}</strong>
                            </div>
                          </td>

                          <td>{appointment.type}</td>
                          <td className="time-cell">{appointment.time}</td>

                          <td>
                            <span className={`status ${appointment.status.toLowerCase()}`}>
                              {appointment.status}
                            </span>
                          </td>

                          <td>
                            <button
                              className="row-action"
                              aria-label={`View ${appointment.name}`}
                            >
                              <MoreHorizontal size={19} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              <footer className="dashboard-footer">
                <span>© 2026 UNFAZED. Made for mindful practices.</span>
                <span>
                  <span className="online-dot" /> All systems operational
                </span>
              </footer>
            </>

          ) : (

            <section className="welcome-section">
              <div>
                <div className="eyebrow">
                  <span /> YOUR PRACTICE
                </div>
                <h1>{activePage}</h1>
                <p>
                  This section is coming next. We're building it step by step.
                </p>
              </div>
            </section>

          )}

        </div>
      </main>
    </div>
  );
}

export default function App() {
  const [authData, setAuthData] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("unfazedAuth"));
    } catch {
      return null;
    }
  });

  const handleLogin = (data) => {
    localStorage.setItem("unfazedAuth", JSON.stringify(data));
    setAuthData(data);
  };

  const handleLogout = () => {
    localStorage.removeItem("unfazedAuth");
    setAuthData(null);
  };

  if (!authData?.token) {
    return <Auth onLogin={handleLogin} />;
  }

  return (
    <Dashboard
      therapist={authData.therapist}
      onLogout={handleLogout}
    />
  );
}
