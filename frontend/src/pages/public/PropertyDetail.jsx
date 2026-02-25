import {useParams} from "react-router-dom";

const PropertyDetail = () => {
  const {slug} = useParams();

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-serif mb-6">Property Details</h1>
      <p className="text-lg font-sans">
        Viewing details for: <span className="font-bold">{slug}</span>
      </p>
    </div>
  );
};

export default PropertyDetail;
