import { useState } from "react";

import axios from "axios";

import {
  CheckSquare,
  Download,
  FileText,
  MapPin,
  Mic2,
  Package,
  Sparkles,
  Upload,
  Users,
  Wand2,
} from "lucide-react";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8001";

export default function Dashboard() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleUpload = (e) => {
    const selected = e.target.files[0];

    if (selected) {
      setFile(selected);
      setResult(null);
      setError(null);
    }
  };

  const handleAnalyze = async () => {
    if (!file) {
      alert("Upload a script first.");
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await axios.post(
        `${API_BASE_URL.replace(/\/$/, "")}/analyze-script`,
        formData,
      );

      setResult(response.data);
    } catch (requestError) {
      setError(
        requestError.response?.data?.detail ||
          "Could not analyze the script. Make sure the backend is running.",
      );
    } finally {
      setLoading(false);
    }
  };

  const formatItem = (item) => {
    if (typeof item === "string") {
      return item;
    }

    return JSON.stringify(item);
  };

  const downloadResults = () => {
    if (!result) {
      return;
    }

    const baseName =
      file?.name?.replace(/\.[^/.]+$/, "") || "script-breakdown";
    const payload = JSON.stringify(result, null, 2);
    const blob = new Blob([payload], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `${baseName}-breakdown.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const resultSections = result
    ? [
        {
          key: "characters",
          title: "Characters",
          icon: Users,
          color: "#60A5FA",
          glow: "rgba(96,165,250,0.22)",
          items: result.characters || [],
        },
        {
          key: "locations",
          title: "Locations",
          icon: MapPin,
          color: "#34D399",
          glow: "rgba(52,211,153,0.2)",
          items: result.locations || [],
        },
        {
          key: "props",
          title: "Props",
          icon: Package,
          color: "#FBBF24",
          glow: "rgba(251,191,36,0.2)",
          items: result.props || [],
        },
        {
          key: "vfx",
          title: "VFX",
          icon: Wand2,
          color: "#A78BFA",
          glow: "rgba(167,139,250,0.24)",
          items: result.vfx || [],
        },
        {
          key: "dubbing",
          title: "Dubbing",
          icon: Mic2,
          color: "#F472B6",
          glow: "rgba(244,114,182,0.2)",
          items: result.dubbing || [],
        },
        {
          key: "tasks",
          title: "Production Tasks",
          icon: CheckSquare,
          color: "#FB7185",
          glow: "rgba(251,113,133,0.2)",
          items: result.tasks || [],
        },
      ]
    : [];

  return (
    <main className="dashboard">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

        * {
          box-sizing: border-box;
        }

        body {
          margin: 0;
          font-family: 'Inter', sans-serif;
          background: #050816;
        }

        .dashboard {
          min-height: 100vh;
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 32px;
          background: #050816;
          color: white;
        }

        .tool {
          width: min(680px, 100%);
        }

        .tool.has-results {
          width: min(1060px, 100%);
        }

        .upload-zone {
          width: 100%;
          min-height: 360px;
          border: 2px dashed rgba(124,58,237,0.42);
          border-radius: 24px;
          padding: 48px 28px;
          text-align: center;
          background: rgba(255,255,255,0.035);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          cursor: pointer;
        }

        .upload-icon {
          width: 80px;
          height: 80px;
          border-radius: 24px;
          background: linear-gradient(135deg,#7C3AED,#3B82F6);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 24px;
        }

        .upload-zone h1 {
          color: white;
          font-size: 32px;
          font-weight: 800;
          margin: 0 0 12px;
          letter-spacing: 0;
        }

        .upload-zone p {
          max-width: 460px;
          color: #A7ADBC;
          font-size: 16px;
          line-height: 1.6;
          margin: 0 0 24px;
        }

        .hidden-input {
          display: none;
        }

        .upload-btn,
        .analyze-btn {
          width: 100%;
          border: none;
          border-radius: 16px;
          background: linear-gradient(135deg,#7C3AED,#3B82F6);
          color: white;
          font-size: 16px;
          font-weight: 800;
          cursor: pointer;
        }

        .upload-btn {
          max-width: 420px;
          padding: 16px 22px;
        }

        .analyze-btn {
          margin-top: 18px;
          padding: 18px;
        }

        .analyze-btn:disabled {
          cursor: not-allowed;
          opacity: 0.7;
        }

        .selected,
        .error-box {
          margin-top: 18px;
          border-radius: 16px;
          padding: 18px;
          background: rgba(255,255,255,0.045);
          border: 1px solid rgba(255,255,255,0.08);
        }

        .selected {
          display: flex;
          align-items: center;
          gap: 14px;
          text-align: left;
        }

        .selected h2 {
          color: white;
          font-size: 15px;
          font-weight: 700;
          margin: 0 0 4px;
          letter-spacing: 0;
        }

        .selected p {
          color: #A7ADBC;
          font-size: 13px;
          margin: 0;
        }

        .error-box {
          color: #FCA5A5;
          background: rgba(239,68,68,0.1);
          border-color: rgba(239,68,68,0.2);
        }

        .results-panel {
          margin-top: 26px;
          text-align: left;
        }

        .results-heading {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 18px;
          margin-bottom: 18px;
        }

        .results-title {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .results-title h2 {
          color: white;
          font-size: 26px;
          font-weight: 800;
          margin: 0;
          letter-spacing: 0;
        }

        .results-title p {
          color: #A7ADBC;
          font-size: 14px;
          margin: 4px 0 0;
        }

        .spark-icon {
          width: 46px;
          height: 46px;
          border-radius: 16px;
          background: linear-gradient(135deg,#7C3AED,#3B82F6);
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 16px 34px rgba(124,58,237,0.25);
        }

        .result-actions {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .summary-pill,
        .download-btn {
          border-radius: 999px;
          background: rgba(255,255,255,0.055);
          border: 1px solid rgba(255,255,255,0.08);
          color: #E5E7EB;
          font-size: 13px;
          font-weight: 700;
          white-space: nowrap;
        }

        .summary-pill {
          padding: 10px 14px;
        }

        .download-btn {
          height: 40px;
          padding: 0 14px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          cursor: pointer;
          background: linear-gradient(135deg, rgba(124,58,237,0.9), rgba(59,130,246,0.9));
        }

        .download-btn:hover {
          filter: brightness(1.08);
        }

        .results-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 16px;
        }

        .result-card {
          position: relative;
          min-height: 240px;
          overflow: hidden;
          border-radius: 22px;
          padding: 20px;
          background:
            linear-gradient(180deg, rgba(255,255,255,0.065), rgba(255,255,255,0.025));
          border: 1px solid rgba(255,255,255,0.08);
        }

        .result-card::before {
          content: "";
          position: absolute;
          inset: 0;
          background:
            radial-gradient(circle at top right, var(--card-glow), transparent 42%);
          pointer-events: none;
        }

        .card-content {
          position: relative;
          z-index: 1;
        }

        .card-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          margin-bottom: 18px;
        }

        .card-icon {
          width: 44px;
          height: 44px;
          border-radius: 15px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: color-mix(in srgb, var(--card-color) 18%, transparent);
          color: var(--card-color);
        }

        .count-badge {
          min-width: 34px;
          height: 34px;
          padding: 0 10px;
          border-radius: 999px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          background: color-mix(in srgb, var(--card-color) 20%, transparent);
          color: var(--card-color);
          font-size: 14px;
          font-weight: 800;
        }

        .result-card h3 {
          color: white;
          font-size: 19px;
          font-weight: 800;
          margin: 0 0 14px;
          letter-spacing: 0;
        }

        .result-list {
          display: flex;
          flex-direction: column;
          gap: 9px;
          margin: 0;
          padding: 0;
          list-style: none;
        }

        .result-list li {
          color: #D8DCE7;
          font-size: 14px;
          line-height: 1.45;
          padding: 10px 11px;
          border-radius: 12px;
          background: rgba(255,255,255,0.045);
          border: 1px solid rgba(255,255,255,0.06);
        }

        .empty-result {
          color: #8D94A6;
          font-size: 14px;
          line-height: 1.5;
          padding: 12px;
          border-radius: 12px;
          background: rgba(255,255,255,0.035);
        }

        @media(max-width: 640px) {
          .dashboard {
            padding: 18px;
          }

          .upload-zone {
            min-height: 320px;
            padding: 34px 18px;
          }

          .upload-zone h1 {
            font-size: 26px;
          }

          .results-heading {
            align-items: flex-start;
            flex-direction: column;
          }

          .result-actions {
            width: 100%;
            align-items: stretch;
            flex-direction: column;
          }

          .summary-pill,
          .download-btn {
            width: 100%;
          }
        }

        @media(max-width: 920px) {
          .results-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <section className={`tool ${result ? "has-results" : ""}`}>
        <label className="upload-zone">
          <div className="upload-icon">
            <Upload size={36} />
          </div>

          <h1>Upload Your Script</h1>

          <p>Choose a PDF or text script and generate an AI breakdown.</p>

          <div className="upload-btn">Choose Script</div>

          <input
            type="file"
            accept=".pdf,.txt"
            onChange={handleUpload}
            className="hidden-input"
          />
        </label>

        {file && (
          <div className="selected">
            <FileText size={24} color="#A78BFA" />

            <div>
              <h2>{file.name}</h2>
              <p>Ready for analysis</p>
            </div>
          </div>
        )}

        <button
          className="analyze-btn"
          onClick={handleAnalyze}
          disabled={loading}
        >
          {loading ? "Analyzing..." : "Analyze Script"}
        </button>

        {error && <div className="error-box">{error}</div>}

        {result && (
          <div className="results-panel">
            <div className="results-heading">
              <div className="results-title">
                <div className="spark-icon">
                  <Sparkles size={24} />
                </div>

                <div>
                  <h2>Script Breakdown</h2>
                  <p>Clean production notes generated from your script.</p>
                </div>
              </div>

              <div className="result-actions">
                <div className="summary-pill">
                  {resultSections.reduce(
                    (total, section) => total + section.items.length,
                    0,
                  )}{" "}
                  total insights
                </div>

                <button className="download-btn" onClick={downloadResults}>
                  <Download size={16} />
                  Download JSON
                </button>
              </div>
            </div>

            <div className="results-grid">
              {resultSections.map((section) => {
                const Icon = section.icon;

                return (
                  <article
                    className="result-card"
                    key={section.key}
                    style={{
                      "--card-color": section.color,
                      "--card-glow": section.glow,
                    }}
                  >
                    <div className="card-content">
                      <div className="card-top">
                        <div className="card-icon">
                          <Icon size={22} />
                        </div>

                        <div className="count-badge">{section.items.length}</div>
                      </div>

                      <h3>{section.title}</h3>

                      {section.items.length > 0 ? (
                        <ul className="result-list">
                          {section.items.slice(0, 8).map((item, index) => (
                            <li key={`${section.key}-${index}`}>
                              {formatItem(item)}
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <div className="empty-result">
                          Nothing specific found in this category.
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
