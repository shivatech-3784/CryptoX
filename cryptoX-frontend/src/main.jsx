import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import './index.css';
import App from './App.jsx';
import { Provider } from 'react-redux';
import store from './store/store.js';

import Home from './pages/Home.jsx';
import Wallet from './pages/Wallet.jsx';
import Coins from './pages/Coins.jsx';
import Transactions from './pages/Transactions.jsx';
import Transaction from './pages/Transaction.jsx'; // ✅ ADD THIS
import NotFound from './pages/Notfound.jsx';
import Login from './pages/Login.jsx';
import Signup from './pages/Signup.jsx';
import PaymentSuccess from './pages/PaymentSuccess.jsx';

import Protected from './components/Protected.jsx';
import Dashboard from './pages/Dashboard.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <Routes>
          {/* Guest-only routes */}
          <Route
            path="/login"
            element={
              <Protected authentication={false}>
                <Login />
              </Protected>
            }
          />
          <Route
            path="/signup"
            element={
              <Protected authentication={false}>
                <Signup />
              </Protected>
            }
          />

          {/* Main app routes (protected) */}
          <Route path="/" element={<App />}>
            <Route
              index
              element={
                <Protected authentication={true}>
                  <Home />
                </Protected>
              }
            />
            <Route
              path="dashboard"
              element={
                <Protected authentication={true}>
                  <Dashboard />
                </Protected>
              }
            />
            <Route
              path="wallet"
              element={
                <Protected authentication={true}>
                  <Wallet />
                </Protected>
              }
            />
            <Route
              path="coins"
              element={
                <Protected authentication={true}>
                  <Coins />
                </Protected>
              }
            />
            <Route
              path="transactions"
              element={
                <Protected authentication={true}>
                  <Transactions />
                </Protected>
              }
            />
            <Route
              path="transaction/:coinId"
              element={
                <Protected authentication={true}>
                  <Transaction />
                </Protected>
              }
            />
            <Route
              path="payment-success"
              element={
                <Protected authentication={true}>
                  <PaymentSuccess />
                </Protected>
              }
            />
            <Route
              path="*"
              element={
                <Protected authentication={true}>
                  <NotFound />
                </Protected>
              }
            />
          </Route>
        </Routes>
      </BrowserRouter>
    </Provider>
  </StrictMode>
);
