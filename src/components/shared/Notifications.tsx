import React from "react";

const Notifications: React.FC<{ messages?: string[] }> = ({ messages = [] }) => {
  if (!messages.length) return null;
  return (
    <div className="fixed top-4 right-4 space-y-2 z-50">
      {messages.map((m, i) => (
        <div key={i} className="bg-white/5 text-white p-3 rounded shadow">
          {m}
        </div>
      ))}
    </div>
  );
};

export { Notifications };
export default Notifications;