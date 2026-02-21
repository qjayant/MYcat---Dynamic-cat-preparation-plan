import React from "react";
import GlassCard from "../components/ui/GlassCard";
import { useStudy } from "../context/StudyContext";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
  PieChart,
  Pie,
} from "recharts";

const Analytics = () => {
  const { plan } = useStudy();

  // Data prep
  const subjectData = [
    { name: "QA", total: 0, completed: 0, color: "#6366f1" },
    { name: "VARC", total: 0, completed: 0, color: "#f43f5e" },
    { name: "DILR", total: 0, completed: 0, color: "#fb923c" },
  ];

  plan.forEach((day) => {
    day.tasks.forEach((task) => {
      const subject = subjectData.find((s) => s.name === task.subject);
      if (subject) {
        subject.total++;
        if (task.completed) subject.completed++;
      }
    });
  });

  const completionData = plan.slice(0, 14).map((day) => ({
    // Last 14 days or first 14
    day: `Day ${day.day}`,
    completed: day.tasks.filter((t) => t.completed).length,
    total: day.tasks.length,
  }));

  return (
    <div>
      <h1 style={{ marginBottom: "24px" }}>Performance Analytics</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))",
          gap: "24px",
        }}
      >
        <GlassCard>
          <h3>Subject Mastery</h3>
          <div style={{ height: "300px", width: "100%", marginTop: "20px" }}>
            <ResponsiveContainer>
              <BarChart data={subjectData}>
                <XAxis dataKey="name" stroke="var(--text-secondary)" />
                <YAxis stroke="var(--text-secondary)" />
                <Tooltip
                  contentStyle={{
                    background: "#1e293b",
                    border: "none",
                    borderRadius: "8px",
                  }}
                  itemStyle={{ color: "#fff" }}
                />
                <Bar
                  dataKey="completed"
                  name="Completed Topics"
                  radius={[4, 4, 0, 0]}
                >
                  {subjectData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard>
          <h3>Daily Consistency</h3>
          <div style={{ height: "300px", width: "100%", marginTop: "20px" }}>
            <ResponsiveContainer>
              <BarChart data={completionData}>
                <XAxis dataKey="day" stroke="var(--text-secondary)" />
                <YAxis stroke="var(--text-secondary)" />
                <Tooltip
                  contentStyle={{
                    background: "#1e293b",
                    border: "none",
                    borderRadius: "8px",
                  }}
                  itemStyle={{ color: "#fff" }}
                />
                <Bar dataKey="completed" fill="#22d3ee" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
      </div>
    </div>
  );
};

export default Analytics;
