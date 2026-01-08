import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div>
      <h2>Pagina niet gevonden</h2>
      <Link to="/">Ga naar home</Link>
    </div>
  );
}
