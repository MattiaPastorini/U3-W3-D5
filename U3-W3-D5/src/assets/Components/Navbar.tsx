const Navbar = () => {
  return (
    <nav className="navbar px-3 d-flex align-items-center justify-content-between">
      <div className="d-flex">
        <i className="traccia bi bi-shuffle ps-1 text-secondary link-light"></i>
        <i className="traccia bi bi-skip-backward-fill ps-1 text-secondary link-light"></i>
        <i className="traccia bi bi-play-fill ps-1 text-secondary link-light"></i>
        <i className="traccia bi bi-skip-forward-fill ps-1 text-secondary link-light"></i>
        <i className="traccia bi bi-repeat ps-1 text-secondary link-light"></i>
      </div>

      <div className="bgApple">
        <i className="apple1 bi bi-apple"></i>
      </div>

      {/* Contenitore volume + barra di avanzamento */}
      <div className="d-flex align-items-center" style={{ gap: '0.75rem', minWidth: '150px' }}>
        <i className="traccia bi bi-volume-up-fill text-secondary link-light"></i>

        {/* Barra avanzamento */}
        <div
          className="progress"
          style={{ 
            height: '6px', 
            backgroundColor: '#444', 
            flexGrow: 1, 
            position: 'relative', 
            borderRadius: '3px',
            cursor: 'pointer'
          }}
        >
          <div
            className="progress-bar"
            style={{ 
              width: '40%', 
              backgroundColor: '#ffffffff', 
              position: 'relative',
              borderRadius: '3px'
            }}
          >
            <span
              style={{
                position: 'absolute',
                right: 0,
                top: '50%',
                transform: 'translate(50%, -50%)',
                width: '14px',
                height: '14px',
                backgroundColor: '#fafafaff',
                borderRadius: '50%',
                boxShadow: '0 0 6px rgba(131, 131, 131, 0.7)',
              }}
            />
          </div>
        </div>
      </div>

      <button className="btn btn-danger btn-sm">
        <i className="text-white pe-1 bi bi-person-fill"></i>Accedi
      </button>
    </nav>
  );
};

export default Navbar;
