"use client"

import { signIn, signOut, useSession } from "next-auth/react"

export default function Home() {
  const { data: session, status } = useSession()

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    )
  }

  if (!session) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="bg-white w-[380px] rounded-xl shadow-lg p-8">
          
          {/* Heading */}
          <h1 className="text-2xl font-bold mb-1">
            Welcome back
          </h1>
          <p className="text-gray-500 mb-6 text-sm">
            Welcome back! Please enter your details.
          </p>

          {/* Email */}
          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">
              Email
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Password */}
          <div className="mb-3">
            <label className="block text-sm font-medium mb-1">
              Password
            </label>
            <input
              type="password"
              placeholder="Password"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          
        <button
      onClick={() => signIn("google")}
      className="w-full bg-gray-900 text-white py-2.5 rounded-lg font-semibold mb-4 hover:bg-gray-800 transition"
    >
      Login
    </button>


          {/* Divider */}
          <div className="flex items-center my-4">
            <div className="flex-1 h-px bg-gray-300" />
            <span className="px-3 text-sm text-gray-400">or</span>
            <div className="flex-1 h-px bg-gray-300" />
          </div>

          {/* Google Login */}
          <button
            onClick={() => signIn("google")}
            className="w-full flex items-center justify-center gap-3 border py-2.5 rounded-lg font-medium hover:bg-gray-100 transition"
          >
            <img
              src="https://www.svgrepo.com/show/475656/google-color.svg"
              alt="Google"
              className="w-5 h-5"
            />
            Sign in with Google
          </button>
        </div>
      </div>
    )
  }

  // ✅ LOGGED IN
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white w-[360px] rounded-xl shadow-lg p-8 text-center">
        <img
          src={session.user.image}
          alt="profile"
          className="w-24 h-24 rounded-full mx-auto mb-4"
        />

        <h2 className="text-xl font-semibold">
          {session.user.name}
        </h2>
        <p className="text-gray-500 text-sm mb-6">
          {session.user.email}
        </p>

        <button
          onClick={() => signOut()}
          className="bg-red-500 text-white px-6 py-2 rounded-lg hover:bg-red-600 transition"
        >
          Logout
        </button>
      </div>
    </div>
  )
}
