import { useNavigate } from "react-router-dom";

export default function BackButton() {

  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate(-1)}
      className="fixed top-6 right-6 bg-white shadow-md border px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 transition flex items-center gap-2"
    >
      ← Back
    </button>
  );
}