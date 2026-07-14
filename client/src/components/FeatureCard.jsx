import { useNavigate } from "react-router-dom";

function FeatureCard(props) {

  console.log("SEMUA PROPS:", props);

  const navigate = useNavigate();

  return (
    <div
      onClick={() => {
        console.log("Klik:", props.path);
        navigate(props.path);
      }}
      className="bg-white rounded-2xl shadow-md p-6 cursor-pointer"
    >
      <div>{props.icon}</div>

      <h2>{props.title}</h2>

      <p>{props.description}</p>
    </div>
  );
}

export default FeatureCard;