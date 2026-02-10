import React, { useEffect, useState } from "react";
import { API_BASE, api } from "../services/api";
import { 
  Download, 
  LogOut, 
  Building, 
  Mail, 
  User, 
  Loader2,
  Search
} from "lucide-react";

type Row = {
  id: number;
  created_at: string;
  orgName: string;
  orgPAN: string;
  orgEmail: string;
  authName: string;
  pdf_url: string;
};

export default function AdminSubmissions() {
  const [rows, setRows] = useState<Row[]>([]);
  const [downloadingId, setDownloadingId] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const token = localStorage.getItem("admin_access");

  useEffect(() => {
    if (!token) {
      window.location.href = "/admin/login";
      return;
    }
    fetchData();
  }, [token]);

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const r = await api.get("/api/admin/applications/", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setRows(r.data);
    } catch (err) {
      localStorage.removeItem("admin_access");
      window.location.href = "/admin/login";
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownload = async (pdfUrl: string, id: number, orgName: string) => {
    try {
      setDownloadingId(id);
      const response = await fetch(`${API_BASE}${pdfUrl}`, {
        method: "GET",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!response.ok) throw new Error("Failed");
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `CCM_App_${id}_${orgName.replace(/\s+/g, "_")}.pdf`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      alert("Download failed.");
    } finally {
      setDownloadingId(null);
    }
  };

  const filteredRows = rows.filter(row => {
    const term = searchTerm.toLowerCase();
    return row.orgName.toLowerCase().includes(term) || row.orgPAN.toLowerCase().includes(term) || row.id.toString().includes(term);
  });

  return (
    <div style={styles.page}>
      {/* Top Navigation */}
      <nav style={styles.navbar}>
        <div style={styles.navBrand}>
          <div style={styles.logoSquare}>C</div>
          <h1 style={styles.navTitle}>CCM Admin</h1>
        </div>
        <button style={styles.logoutBtn} onClick={() => {
          localStorage.removeItem("admin_access");
          window.location.href = "/admin/login";
        }}>
          <LogOut size={16} /> <span>Logout</span>
        </button>
      </nav>

      {/* Main Content Area */}
      <div style={styles.wrapper}>
        <div style={styles.headerRow}>
          <h2 style={styles.pageTitle}>Submissions Dashboard</h2>
          <div style={styles.searchContainer}>
            <Search size={18} color="#94a3b8" />
            <input 
              style={styles.searchField} 
              placeholder="Search by ID or Company..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* Data Container */}
        <div style={styles.tableCard}>
          {isLoading ? (
            <div style={styles.loaderWrap}><Loader2 style={styles.spin} color="#1A237E" /></div>
          ) : (
            <div style={styles.scrollX}>
              <table style={styles.table}>
                <thead>
                  <tr style={styles.thLine}>
                    <th style={styles.th}>ID</th>
                    <th style={styles.th}>Organization Details</th>
                    <th style={styles.th}>Signatory</th>
                    <th style={styles.th}>Contact</th>
                    <th style={{...styles.th, textAlign: 'center'}}>PDF</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredRows.map(r => (
                    <tr key={r.id} style={styles.tr}>
                      <td style={styles.td}><span style={styles.idChip}>#{r.id}</span></td>
                      <td style={styles.td}>
                        <div style={styles.orgRow}><Building size={14} color="#64748b" /> <strong>{r.orgName}</strong></div>
                        <div style={styles.panSmall}>{r.orgPAN}</div>
                      </td>
                      <td style={styles.td}>
                        <div style={styles.flexRow}><User size={14} color="#64748b" /> {r.authName}</div>
                      </td>
                      <td style={styles.td}>
                        <div style={styles.flexRow}><Mail size={14} color="#64748b" /> {r.orgEmail}</div>
                      </td>
                      <td style={{...styles.td, textAlign: 'center'}}>
                        <button 
                          style={downloadingId === r.id ? styles.actionBtnDisabled : styles.actionBtn}
                          onClick={() => handleDownload(r.pdf_url, r.id, r.orgName)}
                          disabled={downloadingId === r.id}
                        >
                          {downloadingId === r.id ? <Loader2 size={16} style={styles.spin} /> : <Download size={16} />}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filteredRows.length === 0 && <div style={styles.noData}>No records found matching your search.</div>}
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        tr:hover { background-color: #F8FAFC !important; }
      `}</style>
    </div>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  page: { backgroundColor: '#F1F5F9', minHeight: '100vh', width: '100%', fontFamily: "'Inter', sans-serif" },
  navbar: { 
    display: 'flex', justifyContent: 'space-between', alignItems: 'center', 
    padding: '0 5%', height: '70px', backgroundColor: '#FFFFFF', borderBottom: '1px solid #E2E8F0' 
  },
  navBrand: { display: 'flex', alignItems: 'center', gap: '12px' },
  logoSquare: { 
    width: '32px', height: '32px', backgroundColor: '#1A237E', 
    color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', 
    borderRadius: '8px', fontWeight: 'bold', fontSize: '18px' 
  },
  navTitle: { fontSize: '20px', fontWeight: '700', color: '#1E293B', margin: 0 },
  logoutBtn: { 
    display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', 
    backgroundColor: '#FEE2E2', color: '#DC2626', border: 'none', borderRadius: '8px', 
    cursor: 'pointer', fontWeight: '600', fontSize: '14px' 
  },
  wrapper: { padding: '40px 5%', maxWidth: '1400px', margin: '0 auto' },
  headerRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px', flexWrap: 'wrap', gap: '15px' },
  pageTitle: { fontSize: '24px', fontWeight: '800', color: '#0F172A', margin: 0 },
  searchContainer: { 
    display: 'flex', alignItems: 'center', gap: '10px', backgroundColor: 'white', 
    padding: '10px 15px', borderRadius: '12px', border: '1px solid #E2E8F0', width: '300px' 
  },
  searchField: { border: 'none', outline: 'none', width: '100%', fontSize: '14px', color: '#475569' },
  tableCard: { backgroundColor: 'white', borderRadius: '16px', overflow: 'hidden', border: '1px solid #E2E8F0', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' },
  scrollX: { overflowX: 'auto' },
  table: { width: '100%', borderCollapse: 'collapse', textAlign: 'left' },
  thLine: { backgroundColor: '#F8FAFC' },
  th: { padding: '16px 20px', fontSize: '12px', fontWeight: '700', color: '#64748B', textTransform: 'uppercase', letterSpacing: '0.05em' },
  tr: { borderBottom: '1px solid #F1F5F9', transition: 'all 0.2s' },
  td: { padding: '16px 20px', fontSize: '14px', color: '#334155', verticalAlign: 'middle' },
  idChip: { backgroundColor: '#F1F5F9', padding: '4px 8px', borderRadius: '6px', fontWeight: '700', fontSize: '12px', color: '#475569' },
  orgRow: { display: 'flex', alignItems: 'center', gap: '8px' },
  panSmall: { fontSize: '12px', color: '#94A3B8', marginTop: '2px', marginLeft: '22px' },
  flexRow: { display: 'flex', alignItems: 'center', gap: '8px' },
  actionBtn: { 
    width: '36px', height: '36px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', 
    backgroundColor: '#1A237E', color: 'white', border: 'none', borderRadius: '10px', cursor: 'pointer', transition: '0.2s' 
  },
  actionBtnDisabled: { 
    width: '36px', height: '36px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', 
    backgroundColor: '#CBD5E1', color: 'white', border: 'none', borderRadius: '10px', cursor: 'not-allowed' 
  },
  loaderWrap: { padding: '100px', textAlign: 'center' },
  spin: { animation: 'spin 1s linear infinite' },
  noData: { padding: '40px', textAlign: 'center', color: '#94A3B8', fontSize: '14px' }
};