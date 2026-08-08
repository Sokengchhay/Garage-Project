"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { api, RequestRecord, User } from "@/lib/api";
import styles from "./Account.module.css";

const date = (value: string) => new Date(value).toLocaleString();

function RequestCard({ request, admin, onUpdate }: { request: RequestRecord; admin?: boolean; onUpdate?: (request: RequestRecord) => void }) {
  const [status, setStatus] = useState(request.status);
  const [reply, setReply] = useState(request.adminReply);
  const [saving, setSaving] = useState(false);
  async function save() {
    if (!onUpdate) return;
    setSaving(true);
    try { const data = await api<{ request: RequestRecord }>(`/api/admin/requests/${request.id}`, { method: "PUT", body: JSON.stringify({ status, adminReply: reply }) }); onUpdate(data.request); } finally { setSaving(false); }
  }
  return <article className={styles.request}>
    <div className={styles.requestTop}><div><h3>{request.title}</h3>{admin && <small>From {request.username}</small>}</div><span className={styles.status}>{request.status}</span></div>
    <p>{request.message}</p>
     {admin && <div className={styles.details}><span><strong>Full name</strong>{request.fullName || "Not provided"}</span><span><strong>Phone</strong>{request.phone || "Not provided"}</span><span><strong>Email</strong>{request.email || "Not provided"}</span><span><strong>Product</strong>{request.productName || "Not provided"}</span><span><strong>Vehicle</strong>{[request.vehicleYear, request.carBrand, request.carModel].filter(Boolean).join(" ") || "Not provided"}</span><span><strong>Service</strong>{request.serviceNeeded || "Not provided"}</span><span><strong>Budget</strong>{request.budget || "Not provided"}</span></div>}
    <div className={styles.date}>{date(request.createdAt)}</div>
    {admin ? <div className={styles.requestForm} style={{ marginTop: 18 }}><label>Status<select value={status} onChange={(e) => setStatus(e.target.value as RequestRecord["status"])}><option>Pending</option><option>Processing</option><option>Completed</option></select></label><label>Reply<textarea value={reply} onChange={(e) => setReply(e.target.value)} placeholder="Write a response to the user..." /></label><button className="btn btn-primary btn-sm" onClick={save} disabled={saving}>{saving ? "Saving..." : "Save response"}</button></div> : request.adminReply && <div className={styles.reply}><strong>Admin response</strong>{request.adminReply}</div>}
  </article>;
}

export default function DashboardClient({ admin = false }: { admin?: boolean }) {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [requests, setRequests] = useState<RequestRecord[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const load = useCallback(async () => {
    try {
      const profile = await api<{ user: User }>("/api/users/profile");
      if (admin && profile.user.role !== "admin") return router.replace("/contact");
      if (!admin && profile.user.role === "admin") return router.replace("/admin");
      setUser(profile.user);
      if (admin) {
        const [requestData, userData] = await Promise.all([api<{ requests: RequestRecord[] }>("/api/admin/requests"), api<{ users: User[] }>("/api/admin/users")]);
        setRequests(requestData.requests); setUsers(userData.users);
      }
    } catch { router.replace("/login"); }
  }, [admin, router]);
  useEffect(() => { void load(); }, [load]);

  async function createRequest(event: FormEvent) {
    event.preventDefault(); setError(""); setSent(false);
    try { await api("/api/requests", { method: "POST", body: JSON.stringify({ title, message }) }); setTitle(""); setMessage(""); setSent(true); await load(); } catch (reason) { setError(reason instanceof Error ? reason.message : "Unable to send request"); }
  }
  async function logout() { await api("/api/auth/logout", { method: "POST" }); router.replace("/login"); }
  async function deleteUser(id: number) { if (!window.confirm("Delete this user and their requests?")) return; await api(`/api/admin/users/${id}`, { method: "DELETE" }); setUsers((items) => items.filter((item) => item.id !== id)); setRequests((items) => items.filter((item) => item.userId !== id)); }

  const pending = requests.filter((request) => request.status === "Pending").length;
  const processing = requests.filter((request) => request.status === "Processing").length;
  const completed = requests.filter((request) => request.status === "Completed").length;

  return <main className={`${styles.dashboard} ${admin ? styles.adminDashboard : ""}`}><div className="container">
    <header className={`${styles.dashboardHead} ${admin ? styles.adminHead : ""}`}><div><div className="eyebrow">{admin ? "Operations console" : "Your account"}</div><h1>{admin ? "Admin Dashboard" : `Hi, ${user?.username || "there"}`}</h1><p>{admin ? "Monitor customer activity and keep the garage moving." : "Send a request and follow its progress from one place."}</p></div><div className={styles.headActions}>{admin && <span className={styles.liveStatus}><i /> System online</span>}<button className="btn btn-dark btn-sm" onClick={logout}>Log out</button></div></header>
    {admin && <section className={styles.overview} aria-label="Dashboard overview">
      <div className={styles.metric}><span className={styles.metricIcon}><i className="fa-solid fa-inbox" /></span><div><strong>{requests.length}</strong><span>Total requests</span></div></div>
      <div className={styles.metric}><span className={`${styles.metricIcon} ${styles.metricAlert}`}><i className="fa-solid fa-hourglass-half" /></span><div><strong>{pending}</strong><span>Pending review</span></div></div>
      <div className={styles.metric}><span className={`${styles.metricIcon} ${styles.metricBlue}`}><i className="fa-solid fa-screwdriver-wrench" /></span><div><strong>{processing}</strong><span>In progress</span></div></div>
      <div className={styles.metric}><span className={`${styles.metricIcon} ${styles.metricGreen}`}><i className="fa-solid fa-circle-check" /></span><div><strong>{completed}</strong><span>Completed</span></div></div>
    </section>}
    {!admin && <section className={styles.panel}><h2>Send a new request</h2><form className={styles.requestForm} onSubmit={createRequest}><input placeholder="Request title" value={title} onChange={(e) => setTitle(e.target.value)} required minLength={3} /><textarea placeholder="Describe your question, feedback, or service request..." value={message} onChange={(e) => setMessage(e.target.value)} required minLength={10} /><button className="btn btn-primary" type="submit">Send request</button>{error && <p className={styles.error}>{error}</p>}{sent && <p className={styles.success}>Your request was sent to the garage team.</p>}</form></section>}
    {admin && <section className={styles.panel}><div className={styles.panelHead}><div><span className={styles.panelKicker}>Directory</span><h2>Customers</h2></div><span className={styles.panelCount}>{users.length} accounts</span></div><div className={styles.userList}>{users.map((item) => <div className={styles.userRow} key={item.id}><span className={styles.avatar}>{item.username.charAt(0).toUpperCase()}</span><span className={styles.userIdentity}><strong>{item.username}</strong><small>{item.email}</small></span><span className={styles.role}>{item.role}</span>{item.role !== "admin" && <button className="btn btn-outline-dark btn-sm" onClick={() => deleteUser(item.id)}>Delete</button>}</div>)}</div></section>}
    <section className={styles.panel}><div className={styles.panelHead}><div><span className={styles.panelKicker}>{admin ? "Work queue" : "Account activity"}</span><h2>{admin ? "Customer requests" : "Your requests"}</h2></div>{admin && <span className={styles.panelCount}>{requests.length} total</span>}</div><div className={styles.requestGrid}>{requests.length ? requests.map((request) => <RequestCard key={request.id} request={request} admin={admin} onUpdate={(updated) => setRequests((items) => items.map((item) => item.id === updated.id ? updated : item))} />) : <p className={styles.empty}>No requests yet.</p>}</div></section>
  </div></main>;
}
