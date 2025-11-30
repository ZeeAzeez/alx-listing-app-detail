import { Review } from "@/interfaces/index";
import Image from "next/image";

const ReviewSection: React.FC<{ reviews: Review[] }> = ({ reviews }) => {
  return (
    <div className="mt-4">
      <h3 className="text-2xl font-semibold mb-4">Reviews</h3>
      {reviews && reviews.length > 0 ? (
        <div className="space-y-6">
          {reviews.map((review: Review, index: number) => (
            <div key={index} className="border-b pb-4 mb-4 last:border-b-0">
              <div className="flex items-center mb-3">
                <div className="w-12 h-12 relative rounded-full overflow-hidden mr-4">
                  <Image
                    src={review.avatar}
                    alt={review.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="font-bold text-gray-900">{review.name}</p>
                  <div className="flex items-center">
                    <span className="text-yellow-500 mr-2">
                      ⭐ {review.rating}
                    </span>
                    {review.date && (
                      <span className="text-gray-500 text-sm">
                        {new Date(review.date).toLocaleDateString()}
                      </span>
                    )}
                  </div>
                </div>
              </div>
              <p className="text-gray-700 leading-relaxed">{review.comment}</p>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-gray-500">No reviews yet.</p>
      )}
    </div>
  );
};

export default ReviewSection;
