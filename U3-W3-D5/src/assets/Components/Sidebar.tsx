import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
const Sidebar = () => {
  return (
    <aside className="sidebar">
        <div className=' d-flex mb-3'>
        <i className="apple bi bi-apple "></i>           
        <h3 className=' text-light m-0 pt-2'>Music</h3>
        </div>
      <nav>
        <form className="d-flex position-relative mb-3" role="search">
            <i className="lente bi bi-search text-danger position-absolute"></i>
        <input className="form-control  border border-2 border-secondary ps-4 text-light" type="search" placeholder="Cerca" aria-label="Search"/>
      </form>
      <div className=' d-flex cursor-pointer'>
        <i className="icona bi bi-house-door text-danger pe-2 pt-2 "></i>
        <a href="#" className="active me-5 pe-5 text-secondary link-light">Home</a>
      </div>
      <div className=' d-flex cursor-pointer'>
        <i className="bi bi-grid text-danger pe-2 pt-2 "></i>
        <a href="#" className='text-secondary me-5 pe-5 link-light' >Novità</a>
      </div>
      <div className=' d-flex cursor-pointer'>
        <i className="bi bi-broadcast text-danger pe-2 pt-2"></i>
        <a href="#" className='text-secondary me-5 pe-5 link-light'>Radio</a>
      </div>
      </nav>
    </aside>
  );
};

export default Sidebar;
