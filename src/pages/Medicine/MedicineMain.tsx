import React, { useEffect, useMemo, useState } from "react";
import "./MedicineMain.css";

type Medicine = {
  id: string;
  name: string;
  dose: string;       // e.g., "500 mg"
  frequency: string;  // e.g., "Once a day"
  time: string;       // e.g., "08:00"
  notes?: string;
  createdAtISO: string;
};

type TabKey = "add" | "view";

const STORAGE_KEY = "medicine-tracker.medicines.v1";

const MedicineMain: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabKey>("add");

  // Form fields
  const [name, setName] = useState("");
  const [dose, setDose] = useState("");
  const [frequency, setFrequency] = useState("Once a day");
  const [time, setTime] = useState("08:00");
  const [notes, setNotes] = useState("");

  // Data
  const [medicines, setMedicines] = useState<Medicine[]>([]);

  // Load from localStorage once
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setMedicines(JSON.parse(raw));
    } catch {
      // ignore corrupt storage
    }
  }, []);

  // Save to localStorage whenever medicines changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(medicines));
  }, [medicines]);

  const isFormValid = useMemo(() => {
    return name.trim().length > 0 && dose.trim().length > 0;
  }, [name, dose]);

  const resetForm = () => {
    setName("");
    setDose("");
    setFrequency("Once a day");
    setTime("08:00");
    setNotes("");
  };

  const addMedicine = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid) return;

    const newMed: Medicine = {
      id: crypto.randomUUID(),
      name: name.trim(),
      dose: dose.trim(),
      frequency,
      time,
      notes: notes.trim() ? notes.trim() : undefined,
      createdAtISO: new Date().toISOString(),
    };

    setMedicines((prev) => [newMed, ...prev]);
    resetForm();
    setActiveTab("view");
  };

  const deleteMedicine = (id: string) => {
    setMedicines((prev) => prev.filter((m) => m.id !== id));
  };

  const clearAll = () => {
    setMedicines([]);
  };

  return (
    <div className="medicine-page">
      <h1>💊 Medicine Tracker</h1>
      <p className="subtitle">Add a medicine schedule and view your current medicines.</p>

      {/* Tabs */}
      <div className="tabs">
        <button
          type="button"
          className={`tab ${activeTab === "add" ? "active" : ""}`}
          onClick={() => setActiveTab("add")}
        >
          Add Medicine Dose
        </button>

        <button
          type="button"
          className={`tab ${activeTab === "view" ? "active" : ""}`}
          onClick={() => setActiveTab("view")}
        >
          View Current Medicines ({medicines.length})
        </button>
      </div>

      {/* Content Panel */}
      <div className="panel">
        {activeTab === "add" ? (
          <form onSubmit={addMedicine}>
            <div className="form-grid">
              <div className="field">
                <label className="label">Medicine name *</label>
                <input
                  className="input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Metformin"
                />
              </div>

              <div className="field">
                <label className="label">Dose *</label>
                <input
                  className="input"
                  value={dose}
                  onChange={(e) => setDose(e.target.value)}
                  placeholder="e.g., 500 mg"
                />
              </div>

              <div className="field">
                <label className="label">Frequency</label>
                <select
                  className="input"
                  value={frequency}
                  onChange={(e) => setFrequency(e.target.value)}
                >
                  <option>Once a day</option>
                  <option>Twice a day</option>
                  <option>Three times a day</option>
                  <option>Every other day</option>
                  <option>As needed</option>
                </select>
              </div>

              <div className="field">
                <label className="label">Time</label>
                <input
                  className="input"
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                />
              </div>
            </div>

            <div className="field notes-field">
              <label className="label">Notes (optional)</label>
              <textarea
                className="textarea"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g., Take after food"
              />
            </div>

            <div className="button-row">
              <button type="submit" disabled={!isFormValid} className="btn-primary">
                Save Medicine
              </button>

              <button type="button" onClick={resetForm} className="btn-secondary">
                Reset
              </button>
            </div>

            {!isFormValid && (
              <div className="hint">
                * Please enter <b>Medicine name</b> and <b>Dose</b>.
              </div>
            )}
          </form>
        ) : (
          <div>
            {medicines.length === 0 ? (
              <div className="empty">
                No medicines added yet. Go to <b>Add Medicine Dose</b> to add one.
              </div>
            ) : (
              <>
                <div className="list-header">
                  <div className="list-count">
                    Showing <b>{medicines.length}</b> medicine(s)
                  </div>

                  <button type="button" onClick={clearAll} className="btn-danger">
                    Clear all
                  </button>
                </div>

                <div className="card-list">
                  {medicines.map((m) => (
                    <div key={m.id} className="card">
                      <div className="card-header">
                        <div>
                          <div className="card-title">{m.name}</div>
                          <div className="card-details">
                            <b>Dose:</b> {m.dose} &nbsp; | &nbsp;
                            <b>Frequency:</b> {m.frequency} &nbsp; | &nbsp;
                            <b>Time:</b> {m.time}
                          </div>

                          {m.notes && (
                            <div className="card-notes">
                              <b>Notes:</b> {m.notes}
                            </div>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={() => deleteMedicine(m.id)}
                          className="btn-secondary"
                        >
                          Delete
                        </button>
                      </div>

                      <div className="card-meta">
                        Added: {new Date(m.createdAtISO).toLocaleString()}
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default MedicineMain;
