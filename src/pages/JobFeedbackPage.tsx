// import React, { useState } from "react";
// import { Star, FileText, X } from "lucide-react";

// const MAX_CHARACTERS = 500;

// const JobFeedbackPage: React.FC = () => {
//   const [feedback, setFeedback] = useState("");
//   const [rating, setRating] = useState(5);
//   const [hoverRating, setHoverRating] = useState<number | null>(null);
//   const [attachments, setAttachments] = useState<File[]>([]);
//   const [submitting, setSubmitting] = useState(false);

//   const handleSubmit = async () => {
//     if (!feedback || rating < 1) return;

//     setSubmitting(true);
//     console.log("Feedback submitted:", { feedback, rating, attachments });

//     setTimeout(() => {
//       alert("Feedback submitted successfully!");
//       setFeedback("");
//       setRating(5);
//       setAttachments([]);
//       setSubmitting(false);
//     }, 1500);
//   };

//   const handleAttachmentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     if (e.target.files) {
//       const files = Array.from(e.target.files);
//       setAttachments((prev) => [...prev, ...files]);
//     }
//   };

//   const removeAttachment = (index: number) => {
//     setAttachments((prev) => prev.filter((_, i) => i !== index));
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 py-10 px-4 md:px-8">
//       <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-8">
//         <h1 className="text-3xl font-bold text-gray-800 mb-6 border-b pb-2">
//           Job Completion Feedback
//         </h1>

//         <form
//           onSubmit={(e) => {
//             e.preventDefault();
//             handleSubmit();
//           }}
//           className="space-y-8"
//         >
//           {/* Feedback Textarea */}
//           <div>
//             <label className="block text-gray-700 font-medium mb-2">
//               Your Feedback
//             </label>
//             <textarea
//               className="w-full border border-gray-300 rounded-md p-4 text-sm resize-none focus:ring-2 focus:ring-blue-500 focus:outline-none"
//               rows={6}
//               maxLength={MAX_CHARACTERS}
//               placeholder="Share your experience, suggestions, or any issues faced..."
//               value={feedback}
//               onChange={(e) => setFeedback(e.target.value)}
//               required
//             />
//             <div className="text-sm text-right text-gray-500 mt-1">
//               {feedback.length}/{MAX_CHARACTERS}
//             </div>
//           </div>

//           {/* Rating Input */}
//           <div>
//             <label className="block text-gray-700 font-medium mb-2">
//               Rating (1–10)
//             </label>
//             <div className="flex flex-wrap gap-1">
//               {Array.from({ length: 10 }, (_, i) => i + 1).map((star) => (
//                 <button
//                   key={star}
//                   type="button"
//                   onClick={() => setRating(star)}
//                   onMouseEnter={() => setHoverRating(star)}
//                   onMouseLeave={() => setHoverRating(null)}
//                   className="text-yellow-400"
//                 >
//                   <Star 
//                     size={24}
//                     fill={(hoverRating ?? rating) >= star ? "currentColor" : "none"}
//                   />
//                 </button>
//               ))}
//             </div>
//           </div>

//           {/* Attachments */}
//           <div>
//             <label className="block text-gray-700 font-medium mb-2">
//               Attachments (optional)
//             </label>
//             <input
//               type="file"
//               multiple
//               onChange={handleAttachmentChange}
//               className="block w-full text-sm text-gray-600 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:bg-blue-100 file:text-blue-700 hover:file:bg-blue-200"
//             />
//             {attachments.length > 0 && (
//               <ul className="mt-3 space-y-2 text-sm text-gray-700">
//                 {attachments.map((file, index) => (
//                   <li
//                     key={index}
//                     className="flex items-center justify-between bg-gray-100 p-2 rounded-md"
//                   >
//                     <div className="flex items-center gap-2">
//                       <FileText size={16} className="text-gray-600" />
//                       <span className="truncate max-w-xs">{file.name}</span>
//                     </div>
//                     <button
//                       type="button"
//                       onClick={() => removeAttachment(index)}
//                       className="text-red-500 hover:text-red-700"
//                     >
//                       <X size={16} />
//                     </button>
//                   </li>
//                 ))}
//               </ul>
//             )}
//           </div>

//           {/* Submit */}
//           <div>
//             <button
//               type="submit"
//               disabled={submitting || !feedback}
//               className={`w-full md:w-auto px-6 py-3 rounded-md font-semibold transition ${
//                 submitting || !feedback
//                   ? "bg-gray-400 cursor-not-allowed text-white"
//                   : "bg-blue-600 hover:bg-blue-700 text-white"
//               }`}
//             >
//               {submitting ? "Submitting..." : "Submit Feedback"}
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default JobFeedbackPage;



import React, { useState } from "react";
import axios from "axios";
import { Star } from "lucide-react";

const JobFeedbackForm = () => {
  const [comments, setComments] = useState("");
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [loading, setLoading] = useState(false);
  const [feedbackList, setFeedbackList] = useState([]);

  const MAX_CHARACTERS = 500;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const payload = {
      job_id: 101, // change to dynamic job id if needed
      user_id: 1,  // change to logged-in user id if needed
      comments,
      rating,
    };

    try {
      const res = await axios.post("http://localhost:5000/feedback", payload);

      // Add new feedback to the list dynamically
      setFeedbackList((prev) => [
        {
          id: Date.now(),
          comments,
          rating,
        },
        ...prev,
      ]);

      // Reset form
      setComments("");
      setRating(0);
      setHoverRating(0);

      alert("✅ Feedback submitted successfully!");
      console.log(res.data);
    } catch (err) {
      console.error(err);
      alert("❌ Error submitting feedback");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full min-h-screen bg-gray-50 py-10 px-4">
      <div className="w-full max-w-3xl mx-auto bg-white shadow-xl rounded-2xl p-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          Job Completion Feedback
        </h2>

        {/* Feedback Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Feedback textarea */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Your Feedback
            </label>
            <textarea
              value={comments}
              onChange={(e) => setComments(e.target.value)}
              maxLength={MAX_CHARACTERS}
              placeholder="Share your experience, suggestions, or any issues faced..."
              className="w-full border rounded-xl p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              rows={4}
              required
            />
            <p className="text-sm text-gray-500 text-right">
              {comments.length}/{MAX_CHARACTERS}
            </p>
          </div>

          {/* Star rating */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Rating (1–10)
            </label>
            <div className="flex space-x-2 flex-wrap">
              {[...Array(10)].map((_, index) => {
                const starValue = index + 1;
                return (
                  <button
                    type="button"
                    key={starValue}
                    onClick={() => setRating(starValue)}
                    onMouseEnter={() => setHoverRating(starValue)}
                    onMouseLeave={() => setHoverRating(0)}
                    className="focus:outline-none"
                  >
                    <Star
                      size={28}
                      className={
                        starValue <= (hoverRating || rating)
                          ? "text-yellow-400 fill-yellow-400 transition"
                          : "text-gray-300 transition"
                      }
                    />
                  </button>
                );
              })}
            </div>
            {rating > 0 && (
              <p className="text-sm text-blue-600 mt-1">
                You rated: <b>{rating}/10</b>
              </p>
            )}
          </div>

          {/* Submit button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white font-semibold py-3 px-4 rounded-xl 
                       shadow hover:bg-blue-700 transition disabled:opacity-50"
          >
            {loading ? "Submitting..." : "Submit Feedback"}
          </button>
        </form>
      </div>

      {/* Submitted Feedback List */}
      {feedbackList.length > 0 && (
        <div className="w-full max-w-3xl mx-auto mt-8 space-y-4">
          <h3 className="text-xl font-semibold text-gray-800 mb-3">
            Recent Feedback
          </h3>
          {feedbackList.map((fb) => (
            <div
              key={fb.id}
              className="p-4 bg-white rounded-xl shadow flex flex-col space-y-2"
            >
              <div className="flex items-center space-x-2">
                {[...Array(fb.rating)].map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className="text-yellow-400 fill-yellow-400"
                  />
                ))}
              </div>
              <p className="text-gray-700">{fb.comments}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default JobFeedbackForm;
