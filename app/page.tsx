"use client";

import { useState } from "react";

export default function SendTestEmailPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const sendEmail = async () => {
    if (!email) {
      setMessage("Please enter an email address.");
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      const res = await fetch("/api/sendEmail", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || data.message || "Something went wrong");
      }

      setMessage("✅ Test email sent successfully!");
    } catch (error: any) {
      setMessage(`❌ ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="w-full max-w-md rounded-2xl bg-white shadow-xl p-8">
        <h1 className="text-3xl font-bold text-center text-gray-800">
          Test Password Reset Email
        </h1>

        <p className="mt-2 text-center text-gray-500">
          Enter an email address and send a test password reset email.
        </p>

        <div className="mt-8">
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Email Address
          </label>

          <input
            type="email"
            placeholder="john@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-[#FFE19A] focus:ring-2 focus:ring-[#FFE19A]"
          />
        </div>

        <button
          onClick={sendEmail}
          disabled={loading}
          className="mt-6 w-full rounded-lg bg-[#FFE19A] py-3 font-semibold text-gray-800 transition hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {loading ? "Sending..." : "SEND TEST EMAIL"}
        </button>

        {message && (
          <div
            className={`mt-5 rounded-lg p-4 text-center text-sm ${
              message.startsWith("✅")
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {message}
          </div>
        )}
      </div>
    </main>
  );
}