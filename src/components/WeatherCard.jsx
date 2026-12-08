
function WeatherCard({
  icon,
  label,
  value,
  detail
}) {

  return (

    <div className="weather-card">

      <span className="weather-card-icon">
        {icon}
      </span>

      <p>{label}</p>

      <h3>{value}</h3>

      <small>{detail}</small>

    </div>

  );

}

export default WeatherCard;
