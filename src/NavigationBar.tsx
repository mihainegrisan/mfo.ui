
interface NavigationBarProps {
  onLogout: () => void;
}

function NavigationBar({ onLogout }: NavigationBarProps){

  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary">
      <div className="container-fluid">
        <a className="navbar-brand" href="#">Ecommerce</a>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup"
                aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
          <div className="navbar-nav">
            <a className="nav-link active" aria-current="page" href="#">Home</a>
            <a className="nav-link disabled" href="#">Features</a>
            <a className="nav-link" onClick={onLogout} href="#">Logout</a>
          </div>
        </div>

        <button onClick={onLogout}>Logout</button>
      </div>
    </nav>
  )
}

export default NavigationBar;