import React, { useState } from "react";

// RaktSetu Connect – In-browser MVP Prototype
// Single-page React component, no backend, simulated data/state

export default function RaktSetuMVP() {
  const [view, setView] = useState("home");
  const [alert, setAlert] = useState(null);

  const bloodInventory = [
    {
      bank: "District Blood Bank – Raipur",
      group: "O+",
      units: 18,
      status: "Surplus",
    },
    {
      bank: "CHC Blood Storage – Bastar",
      group: "O+",
      units: 2,
      status: "Critical",
    },
    {
      bank: "Medical College Blood Bank – Rajnandgaon",
      group: "A+",
      units: 6,
      status: "Low",
    },
  ];

  const donors = [
    {
      name: "Ramesh Sahu",
      group: "O+",
      district: "Raipur",
      lastDonation: "4 months ago",
    },
    {
      name: "Sunita Markam",
      group: "O+",
      district: "Bastar",
      lastDonation: "6 months ago",
    },
    {
      name: "Amit Verma",
      group: "A+",
      district: "Rajnandgaon",
      lastDonation: "3 months ago",
    },
  ];

  function raiseEmergency() {
    setAlert(
      "Emergency request raised. Nearby donors and surplus banks notified."
    );
    setView("dashboard");
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 max-w-5xl mx-auto">
      <header className="mb-6">
        <h1 className="text-2xl font-bold">RaktSetu Connect</h1>
        <p className="text-sm text-gray-600">Where Every Drop Finds Its Way</p>
      </header>

      {view === "home" && (
        <section className="space-y-6">
          <div className="bg-white p-6 rounded-2xl shadow">
            <h2 className="text-lg font-semibold mb-2">The Problem</h2>
            <p className="text-sm text-gray-700">
              Blood availability in Chhattisgarh is fragmented. Some blood banks
              have surplus, while nearby rural centers face life-threatening
              shortages.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow">
            <h2 className="text-lg font-semibold mb-2">The Solution</h2>
            <p className="text-sm text-gray-700">
              RaktSetu connects blood banks and voluntary donors in real time to
              predict shortages and respond to emergencies before lives are
              lost.
            </p>
          </div>

          <button
            onClick={() => setView("emergency")}
            className="w-full bg-red-600 text-white py-3 rounded-xl font-semibold"
          >
            Raise Emergency Blood Request
          </button>
        </section>
      )}

      {view === "emergency" && (
        <section className="bg-white p-6 rounded-2xl shadow space-y-4">
          <h2 className="text-lg font-semibold">Emergency Request</h2>
          <p className="text-sm text-gray-600">
            Simulating a rural emergency: O+ blood required urgently at CHC
            Bastar.
          </p>
          <button
            onClick={raiseEmergency}
            className="w-full bg-red-600 text-white py-3 rounded-xl"
          >
            Confirm & Notify Network
          </button>
        </section>
      )}

      {view === "dashboard" && (
        <section className="space-y-6">
          {alert && (
            <div className="bg-green-100 text-green-800 p-4 rounded-xl text-sm">
              {alert}
            </div>
          )}

          <div className="bg-white p-6 rounded-2xl shadow">
            <h2 className="font-semibold mb-4">Live Blood Network Status</h2>
            <table className="w-full text-sm">
              <thead className="text-left text-gray-500">
                <tr>
                  <th>Blood Bank</th>
                  <th>Group</th>
                  <th>Units</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {bloodInventory.map((b, i) => (
                  <tr key={i} className="border-t">
                    <td>{b.bank}</td>
                    <td>{b.group}</td>
                    <td>{b.units}</td>
                    <td
                      className={
                        b.status === "Critical"
                          ? "text-red-600"
                          : "text-green-600"
                      }
                    >
                      {b.status}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow">
            <h2 className="font-semibold mb-4">Nearby Eligible Donors</h2>
            <ul className="space-y-2 text-sm">
              {donors.map((d, i) => (
                <li key={i} className="border p-3 rounded-xl">
                  <strong>{d.name}</strong> ({d.group}) – {d.district}
                  <br />
                  Last donated: {d.lastDonation}
                </li>
              ))}
            </ul>
          </div>

          <button
            onClick={() => setView("home")}
            className="text-sm text-blue-600 underline"
          >
            Back to Home
          </button>
        </section>
      )}
    </div>
  );
}
