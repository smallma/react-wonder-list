import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <nav className="navbar navbar-default">
      <div className="container">
        <Link className="navbar-brand" to="/">Wonder List</Link>
        <Link className="btn btn-default navbar-btn navbar-right" to="/Add" aria-label="新增項目">＋</Link>
      </div>
    </nav>
  );
}
