import { Link } from "react-router-dom";

function Home() {
  return (
    <div>
      <h1>Welcome to Prairie Table</h1>
      <p>Fresh prairie food in Regina.</p>
      <Link to="/menu">See the menu</Link>
    </div>
  );
}

export default Home;