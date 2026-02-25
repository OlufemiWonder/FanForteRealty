const Properties = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-serif mb-6">Our Properties</h1>
      <p className="text-lg font-sans">
        Browse our exclusive collection of premium properties.
      </p>
      {/* Property list will go here */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-4 shadow rounded">
          Property Placeholder 1
        </div>
        <div className="bg-white p-4 shadow rounded">
          Property Placeholder 2
        </div>
        <div className="bg-white p-4 shadow rounded">
          Property Placeholder 3
        </div>
      </div>
    </div>
  );
};

export default Properties;
