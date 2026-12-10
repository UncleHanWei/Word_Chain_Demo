import { Link, useLocation } from "react-router-dom";

function Navbar() {
  // 手機上遊戲中隱藏導覽列，把空間留給棋盤 (sm 以上照常顯示)
  const isGamePage = useLocation().pathname === "/game";
  return (
    <nav className={`navbar navbar-expand-lg bg-body-tertiary ${isGamePage ? "d-none d-sm-flex" : ""}`} data-bs-theme="dark">
      <div className="container-fluid">
        <Link to={"/"} className="navbar-brand">WChain</Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav">
            <li className="nav-item">
              <Link to={"/"} className="nav-link active">Home</Link>
            </li>
            <li className="nav-item">
              <Link to={"/setting"} className="nav-link">設定</Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
