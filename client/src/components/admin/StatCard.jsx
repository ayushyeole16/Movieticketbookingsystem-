const StatCard = ({ title, value }) => {
  return (
    <div className="bg-white shadow-md rounded-lg p-6 text-center">
      <h2 className="text-gray-600 text-lg font-semibold">{title}</h2>
      <p className="text-3xl font-bold text-blue-600 mt-2">{value}</p>
    </div>
  );
};
 
export default StatCard;