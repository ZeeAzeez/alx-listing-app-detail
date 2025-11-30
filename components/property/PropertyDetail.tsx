import { PropertyProps } from "@/interfaces/index";
import BookingSection from "./BookingSection";
import ReviewSection from "./ReviewSection";
import { useState } from "react";
import Image from "next/image";

const PropertyDetail: React.FC<{ property: PropertyProps }> = ({
  property,
}) => {
  const [activeTab, setActiveTab] = useState<"offers" | "reviews" | "host">(
    "offers"
  );

  return (
    <div className="container mx-auto p-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content - Left Side */}
        <div className="lg:col-span-2">
          <h1 className="text-4xl font-bold">{property.name}</h1>
          <div className="flex items-center space-x-2 mt-2">
            <span className="text-yellow-500">⭐ {property.rating} stars</span>
            <span>
              {property.address.city}, {property.address.country}
            </span>
          </div>

          {/* Image Grid */}
          <div className="grid grid-cols-2 gap-4 mt-4">
            <div className="col-span-2 w-full h-96 relative rounded-lg overflow-hidden">
              <Image
                src={property.image}
                alt={property.name}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 66vw, 50vw"
              />
            </div>
            {/* Add more images if available */}
          </div>

          {/* Tabs Section */}
          <div className="mt-8">
            <div className="border-b border-gray-200">
              <nav className="flex space-x-8">
                <button
                  onClick={() => setActiveTab("offers")}
                  className={`py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === "offers"
                      ? "border-blue-500 text-blue-600"
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                  }`}
                >
                  What we offer
                </button>
                <button
                  onClick={() => setActiveTab("reviews")}
                  className={`py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === "reviews"
                      ? "border-blue-500 text-blue-600"
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                  }`}
                >
                  Reviews
                </button>
                <button
                  onClick={() => setActiveTab("host")}
                  className={`py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === "host"
                      ? "border-blue-500 text-blue-600"
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                  }`}
                >
                  About host
                </button>
              </nav>
            </div>

            {/* Tab Content */}
            <div className="mt-6">
              {activeTab === "offers" && (
                <div>
                  {/* Description */}
                  <div className="mb-6">
                    <h2 className="text-2xl font-semibold mb-3">Description</h2>
                    <p className="text-gray-700 leading-relaxed">
                      {property.description}
                    </p>
                  </div>

                  {/* Amenities */}
                  <div>
                    <h2 className="text-2xl font-semibold mb-4">
                      What this place offers
                    </h2>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {property.offers && property.offers.length > 0
                        ? property.offers.map(
                            (offer: string, index: number) => (
                              <div
                                key={index}
                                className="bg-gray-100 p-3 rounded-md flex items-center"
                              >
                                <span className="text-gray-700">{offer}</span>
                              </div>
                            )
                          )
                        : property.category.map(
                            (amenity: string, index: number) => (
                              <div
                                key={index}
                                className="bg-gray-200 p-3 rounded-md"
                              >
                                {amenity}
                              </div>
                            )
                          )}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "reviews" && (
                <ReviewSection reviews={property.reviews} />
              )}

              {activeTab === "host" && (
                <div>
                  <h2 className="text-2xl font-semibold mb-3">
                    About the Host
                  </h2>
                  <p className="text-gray-700">
                    This property is managed by a verified host who ensures the
                    best experience for all guests. Our host has years of
                    experience in hospitality and is committed to making your
                    stay comfortable and memorable.
                  </p>
                  <div className="mt-4 space-y-2">
                    <p>
                      <strong>Response rate:</strong> 100%
                    </p>
                    <p>
                      <strong>Response time:</strong> Within an hour
                    </p>
                    <p>
                      <strong>Languages:</strong> English, Yoruba, Hausa
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Booking Section - Right Side */}
        <div className="lg:col-span-1">
          <div className="sticky top-6">
            <BookingSection price={property.price} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetail;
