import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { updateWalletBalance } from "../services/paymentService";

export default function PaymentSuccess() {
  const [params] = useSearchParams();
  const amount = params.get("amount");

  useEffect(() => {
    if (amount) {
      updateWalletBalance(amount)
        .then((res) => console.log("Wallet updated:", res))
        .catch((err) => console.error("Wallet update failed:", err));
    }
  }, [amount]);

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
      <h1 className="text-2xl font-bold text-green-600">Payment Successful ✅</h1>
      <p className="mt-2">Amount Added: ₹{amount}</p>
      <a
        href="/dashboard"
        className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg"
      >
        Go to Dashboard
      </a>
    </div>
  );
}
