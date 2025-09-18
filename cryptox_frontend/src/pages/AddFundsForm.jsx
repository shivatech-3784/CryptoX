import { loadStripe } from "@stripe/stripe-js";
import { Elements, CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import axios from "axios";

const stripePromise = loadStripe("pk_test_51Rvy7rE17eeISglbLUQHyuIUcH5UftxUcHo5ZRyogEKDmrPlZtXeNcdNt0L2gOE7NlxRAFfdSIU8Dm0w3G0hYzMb00nbChSW2S");

function AddFundsForm() {
  const stripe = useStripe();
  const elements = useElements();
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    const amount = 500; // example

    const { data } = await axios.post("/api/wallet/add-funds", { amount });
    const clientSecret = data.clientSecret;

    const paymentResult = await stripe.confirmCardPayment(clientSecret, {
      payment_method: {
        card: elements.getElement(CardElement)
      }
    });

    if (paymentResult.error) {
      alert(paymentResult.error.message);
    } else {
      if (paymentResult.paymentIntent.status === "succeeded") {
        alert("Funds added successfully!");
      }
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <CardElement />
      <button type="submit" disabled={!stripe}>Add Funds</button>
    </form>
  );
}

export default function AddFundsPage() {
  return (
    <Elements stripe={stripePromise}>
      <AddFundsForm />
    </Elements>
  );
}
