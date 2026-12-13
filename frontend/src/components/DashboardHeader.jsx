
import { useState } from 'react'
import { getCurrentUser } from '../services/authService'

function DashboardHeader() {
  const [showAccount, setShowAccount] = useState(false)

  const user = getCurrentUser()

  return (
    <>
      <header className="topbar">
        <div>
          <h1>Dashboard</h1>
          <p>Welcome back! Here's your financial overview.</p>
        </div>

        <button
          className="profile"
          onClick={() => setShowAccount(true)}
        >
          My Account
        </button>
      </header>

      {showAccount && (
        <div
          className="account-overlay"
          onClick={() => setShowAccount(false)}
        >
          <div
            className="account-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="account-modal-header">
              <h2>My Account</h2>

              <button
                className="account-close"
                onClick={() => setShowAccount(false)}
                aria-label="Close account details"
              >
                ×
              </button>
            </div>

            {user ? (
              <div className="account-details">
                <div className="account-avatar">
                  {user.name?.charAt(0).toUpperCase() || 'U'}
                </div>

                <h3>{user.name}</h3>
                <p>{user.email}</p>

                <div className="account-info">
                  <div>
                    <span>User ID</span>
                    <strong>{user.userId}</strong>
                  </div>

                  <div>
                    <span>Account Status</span>
                    <strong className="account-active">
                      Active
                    </strong>
                  </div>
                </div>
              </div>
            ) : (
              <p className="error-message">
                User information not available. Please log in again.
              </p>
            )}

            <button
              className="account-done"
              onClick={() => setShowAccount(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  )
}

export default DashboardHeader
