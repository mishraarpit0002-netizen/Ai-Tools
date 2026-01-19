import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";

const Checkout = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [screenshot, setScreenshot] = useState(null);
  const [utr, setUtr] = useState("");

  if (!state) {
    return (
      <div className="h-screen flex items-center justify-center">
        No checkout data found
      </div>
    );
  }

  const { feature, selectedTools, totalAmount } = state;

  const handleSubmitPayment = (e) => {
    e.preventDefault();

   if (!screenshot || !utr) {
  alert("Please upload payment screenshot and enter UTR number");
  return;
}


    setShowPaymentModal(false);
    setShowSuccess(true);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-20 px-6">
      {/* MAIN CHECKOUT (OLD UI) */}
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl p-10">
        <h1 className="text-3xl font-bold mb-2">Checkout</h1>
        <p className="text-gray-600 mb-8">
          Review your selection and complete payment
        </p>

        {/* FEATURE */}
        <div className="border rounded-xl p-6 mb-8 bg-gray-50">
          <h2 className="text-xl font-semibold">{feature.title}</h2>
          <p className="text-sm text-gray-600">{feature.description}</p>
        </div>

        {/* TOOLS */}
        <div className="mb-8">
          <h3 className="font-semibold mb-4">Selected Tools</h3>
          <div className="space-y-3">
            {selectedTools.map((tool) => (
              <div key={tool.id} className="flex justify-between border-b pb-2">
                <span>{tool.name}</span>
                <span>₹{tool.price}</span>
              </div>
            ))}
          </div>
        </div>

        {/* TOTAL */}
        <div className="border rounded-xl p-6 bg-gray-50 mb-10">
          <div className="flex justify-between font-bold text-xl">
            <span>Total Payable</span>
            <span>₹{totalAmount}</span>
          </div>
        </div>

        {/* PAY BUTTON */}
        <div className="text-center">
          <button
            onClick={() => setShowPaymentModal(true)}
            className="bg-black text-white px-12 py-4 rounded-xl font-semibold hover:bg-gray-800 transition"
          >
            Pay ₹{totalAmount}
          </button>

          <button
            onClick={() => navigate(-1)}
            className="block mx-auto mt-6 text-sm text-gray-500 hover:underline"
          >
            ← Go back
          </button>
        </div>
      </div>

      {/* PAYMENT MODAL */}
      {showPaymentModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full animate-fadeUp">
            <h2 className="text-xl font-bold mb-4">How to Pay</h2>

            <ol className="text-sm text-gray-600 mb-6 space-y-1">
              <li>1. Scan the QR and complete payment</li>
              <li>2. Upload payment screenshot</li>
              <li>3. Paste your post/reel link</li>
            </ol>

            {/* QR */}
            <div className="flex justify-center mb-4">
              <img src="/qr.png" alt="QR Code" className="w-40 h-40" />
            </div>

            {/* UPI */}
            <p className="text-center font-semibold mb-4">
              UPI ID: vuel@ptaxis
            </p>

            {/* BANK */}
            <div className="text-sm bg-gray-50 p-3 rounded mb-4">
              <p>
                <b>Account:</b> PTAXIS SOLUTIONS
              </p>
              <p>
                <b>A/C:</b> 1234567890
              </p>
              <p>
                <b>IFSC:</b> SBIN0001234
              </p>
            </div>

            <form onSubmit={handleSubmitPayment} className="space-y-4">
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setScreenshot(e.target.files[0])}
                className="w-full border rounded p-2"
              />

              <input
                type="text"
                placeholder="Enter UTR / Transaction ID"
                value={utr}
                onChange={(e) => setUtr(e.target.value)}
                className="w-full border rounded p-2"
                required
              />

              <button
                type="submit"
                className="w-full bg-black text-white py-3 rounded-lg"
              >
                Submit Payment
              </button>
            </form>

            <button
              onClick={() => setShowPaymentModal(false)}
              className="block mx-auto mt-4 text-sm text-gray-500 hover:underline"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* SUCCESS MODAL */}
      {showSuccess && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-2xl text-center max-w-sm animate-fadeUp">
            <div className="text-5xl mb-4">✅</div>
            <h2 className="text-xl font-bold mb-2">Payment Submitted</h2>
            <p className="text-gray-600 mb-6">
              We have received your payment details. Verification will be done
              shortly.
            </p>
            <button
              onClick={() => setShowSuccess(false)}
              className="bg-black text-white px-6 py-2 rounded-lg"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Checkout;
