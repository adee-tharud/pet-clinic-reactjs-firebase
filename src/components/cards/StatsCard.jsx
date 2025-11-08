const StatsCard = ({ title, value, bgColor, textColor }) => {
  return (
    <div className={`${bgColor} p-4 rounded-lg`}>
      <h3 className={`text-lg font-medium ${textColor.replace('600', '900')}`}>{title}</h3>
      <p className={`text-2xl font-bold ${textColor}`}>{value}</p>
    </div>
  );
};

export default StatsCard;