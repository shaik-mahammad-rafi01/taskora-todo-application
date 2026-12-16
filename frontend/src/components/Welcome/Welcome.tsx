import checklistImg from "../../assets/undraw_checklist_6ity.svg";
import "./Welcome.css";
const Welcome = () => {
  return (
    <div className="main-div">
      <div className="text-container">
        <h3>Hello!👋</h3>
        <h2>Let's complete your tasks today.</h2>
        <p>Small step to lead big acheivements.</p>
      </div>
      <div className="image-container">
        <img src={checklistImg} alt="Todo-logo" width="250" />
      </div>
    </div>
  );
};

export default Welcome;
