import { useLocation, useNavigate } from "react-router-dom";

const PaymentSuccess = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-6">
      <div className="bg-white p-10 rounded-2xl shadow-xl max-w-md text-center animate-fadeUp">
        <div className="text-5xl mb-4">✅</div>

        <h1 className="text-2xl font-bold mb-2">
          Payment Successful
        </h1>

        <p className="text-gray-600 mb-6">
          Thank you for your purchase. Your selected AI tools are now ready to
          use.
        </p>

        <div className="bg-gray-50 rounded-xl p-4 text-left mb-6">
          <p className="text-sm text-gray-500 mb-2">Total Paid</p>
          <p className="text-xl font-bold">
            ₹{state?.totalAmount}
          </p>
        </div>

        <button
          onClick={() => navigate("/")}
          className="bg-black text-white px-8 py-3 rounded-xl font-semibold hover:bg-gray-800 transition"
        >
          Go to Home
        </button>
      </div>
    </div>
  );
};

export default PaymentSuccess;
