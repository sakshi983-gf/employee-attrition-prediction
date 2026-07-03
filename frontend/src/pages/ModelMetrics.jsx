import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import API from "../api/api";
import "../styles/dashboard.css";

function ModelMetrics() {
  const [metrics, setMetrics] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchMetrics = async () => {
    try {
      const res = await API.get("/ml/metrics");
      setMetrics(res.data);
    } catch {
      setMetrics(null);
    }
  };

  const trainModel = async () => {
    try {
      setLoading(true);
      const res = await API.post("/ml/train");
      setMetrics(res.data.metrics);
      alert("Model trained successfully");
    } catch {
      alert("Model training failed");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMetrics();
  }, []);

  return (
    <div className="app-layout">
      <Sidebar />

      <main className="main-content">
        <h1 className="page-title">Model Metrics</h1>
        <p className="page-subtitle">
          Train models and compare performance metrics.
        </p>

        <button className="add-btn" onClick={trainModel} disabled={loading}>
          {loading ? "Training..." : "Train Model"}
        </button>

        {metrics && (
          <div className="dashboard-panel" style={{ marginTop: "25px" }}>
            <h2>Best Model: {metrics.best_model}</h2>

            <table className="dashboard-table">
              <thead>
                <tr>
                  <th>Model</th>
                  <th>Accuracy</th>
                  <th>Precision</th>
                  <th>Recall</th>
                  <th>F1 Score</th>
                  <th>ROC-AUC</th>
                </tr>
              </thead>

              <tbody>
                {Object.entries(metrics.results).map(([model, values]) => (
                  <tr key={model}>
                    <td>{model}</td>
                    <td>{(values.accuracy * 100).toFixed(2)}%</td>
                    <td>{(values.precision * 100).toFixed(2)}%</td>
                    <td>{(values.recall * 100).toFixed(2)}%</td>
                    <td>{(values.f1_score * 100).toFixed(2)}%</td>
                    <td>{(values.roc_auc * 100).toFixed(2)}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
}

export default ModelMetrics;