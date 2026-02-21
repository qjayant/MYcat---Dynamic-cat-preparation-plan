import React, { useState } from "react";
import GlassCard from "../components/ui/GlassCard";
import { useNavigate } from "react-router-dom";
import { useStudy } from "../context/StudyContext";
import { Clock, Calendar, Target } from "lucide-react";

const Onboarding = () => {
  const navigate = useNavigate();
  const { startPrep } = useStudy();
  const [name, setName] = useState("");
  const [examDate, setExamDate] = useState("");
  const [startDate, setStartDate] = useState(
    new Date().toISOString().split("T")[0],
  );
  const [targetPercentile, setTargetPercentile] = useState("95+");

  const handleDurationSelect = (months) => {
    const today = new Date();
    const targetDate = new Date(today.setMonth(today.getMonth() + months));
    startPrep(
      name,
      targetDate.toISOString().split("T")[0],
      new Date(),
      targetPercentile,
    );
    navigate("/");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name && examDate && startDate) {
      startPrep(name, examDate, new Date(startDate), targetPercentile);
      navigate("/");
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
      }}
    >
      <GlassCard
        style={{
          maxWidth: "600px",
          width: "100%",
          background: "var(--bg-card)",
          border: "var(--glass-border)",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            marginBottom: "8px",
            color: "var(--text-primary)",
          }}
        >
          Welcome to CAT Prep
        </h1>
        <p
          style={{
            textAlign: "center",
            marginBottom: "32px",
            color: "var(--text-secondary)",
          }}
        >
          Let's create your personalized study plan.
        </p>

        <form
          onSubmit={handleSubmit}
          style={{ display: "flex", flexDirection: "column", gap: "24px" }}
        >
          <div>
            <label
              style={{
                display: "block",
                marginBottom: "8px",
                color: "var(--text-primary)",
              }}
            >
              What's your name?
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              style={{
                width: "100%",
                padding: "12px",
                borderRadius: "8px",
                background: "var(--bg-glass)",
                border: "var(--glass-border)",
                color: "var(--text-primary)",
                fontSize: "16px",
              }}
              required
            />
          </div>

          <div>
            <label
              style={{
                display: "block",
                marginBottom: "8px",
                color: "var(--text-primary)",
              }}
            >
              Target Percentile:
            </label>
            <div style={{ position: "relative" }}>
              <select
                value={targetPercentile}
                onChange={(e) => setTargetPercentile(e.target.value)}
                style={{
                  width: "100%",
                  padding: "12px",
                  borderRadius: "8px",
                  background: "var(--bg-glass)",
                  border: "var(--glass-border)",
                  color: "var(--text-primary)",
                  fontSize: "16px",
                  appearance: "none",
                  cursor: "pointer",
                }}
              >
                <option value="99+">99+ %ile (Top Tier IIMs)</option>
                <option value="95+">
                  95-99 %ile (New IIMs / Top Non-IIMs)
                </option>
                <option value="90+">90-95 %ile (Good MBA Colleges)</option>
                <option value="80+">80-90 %ile (Decent MBA Colleges)</option>
              </select>
              <Target
                size={18}
                style={{
                  position: "absolute",
                  right: "12px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  color: "var(--text-secondary)",
                  pointerEvents: "none",
                }}
              />
            </div>
          </div>

          <div>
            <label
              style={{
                display: "block",
                marginBottom: "8px",
                color: "var(--text-primary)",
              }}
            >
              Choose your prep duration:
            </label>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "12px",
                marginBottom: "16px",
              }}
            >
              {[3, 6, 9, 12].map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => {
                    if (!name) {
                      alert("Please enter your name first");
                      return;
                    }
                    handleDurationSelect(m);
                  }}
                  style={{
                    padding: "12px",
                    borderRadius: "8px",
                    background: "var(--bg-button)",
                    border: "var(--glass-border)",
                    color: "var(--text-primary)",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "8px",
                    fontWeight: 600,
                    transition: "all 0.2s",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.background =
                      "var(--bg-button-hover)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.background = "var(--bg-button)")
                  }
                >
                  <Clock size={16} /> {m} Months
                </button>
              ))}
            </div>

            <div
              style={{
                textAlign: "center",
                margin: "12px 0",
                color: "var(--text-secondary)",
                fontSize: "14px",
              }}
            >
              OR Customize
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "16px",
              }}
            >
              <div>
                <label
                  style={{
                    display: "block",
                    marginBottom: "8px",
                    color: "var(--text-primary)",
                    fontSize: "14px",
                  }}
                >
                  Start Date:
                </label>
                <div style={{ position: "relative" }}>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    style={{
                      width: "100%",
                      padding: "12px",
                      borderRadius: "8px",
                      background: "var(--bg-glass)",
                      border: "var(--glass-border)",
                      color: "var(--text-primary)",
                      fontSize: "16px",
                    }}
                    required
                  />
                  <Calendar
                    size={18}
                    style={{
                      position: "absolute",
                      right: "12px",
                      top: "50%",
                      transform: "translateY(-50%)",
                      color: "var(--text-secondary)",
                      pointerEvents: "none",
                    }}
                  />
                </div>
              </div>

              <div>
                <label
                  style={{
                    display: "block",
                    marginBottom: "8px",
                    color: "var(--text-primary)",
                    fontSize: "14px",
                  }}
                >
                  Exam Date:
                </label>
                <div style={{ position: "relative" }}>
                  <input
                    type="date"
                    value={examDate}
                    onChange={(e) => setExamDate(e.target.value)}
                    style={{
                      width: "100%",
                      padding: "12px",
                      borderRadius: "8px",
                      background: "var(--bg-glass)",
                      border: "var(--glass-border)",
                      color: "var(--text-primary)",
                      fontSize: "16px",
                    }}
                    required
                  />
                  <Calendar
                    size={18}
                    style={{
                      position: "absolute",
                      right: "12px",
                      top: "50%",
                      transform: "translateY(-50%)",
                      color: "var(--text-secondary)",
                      pointerEvents: "none",
                    }}
                  />
                </div>
              </div>
            </div>
          </div>

          <button
            type="submit"
            style={{
              padding: "16px",
              borderRadius: "12px",
              border: "none",
              background: "var(--primary-gradient)",
              color: "white",
              fontSize: "16px",
              fontWeight: 600,
              marginTop: "16px",
              cursor: "pointer",
            }}
          >
            Create My Plan
          </button>
        </form>
      </GlassCard>
    </div>
  );
};

export default Onboarding;
