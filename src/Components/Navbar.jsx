import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [user, setUser] = useState(null);
    const navigate = useNavigate();

    useEffect(()=> {
      const u = localStorage.getItem('user');
      if(u) setUser(JSON.parse(u));
    },[]);

    const handleLogout = () => {
      localStorage.removeItem('user');
      setUser(null);
      navigate('/login');
    }

    return (
        <nav className="w-full bg-white sticky top-0 z-20 shadow">
            <div className="container mx-auto px-4 py-3 flex items-center justify-between">
                <h2 className="font-bold text-xl">Books</h2>
                <ul className="hidden md:flex items-center gap-6">
                    <Link to='/'><li className="cursor-pointer">Home</li></Link>
                    <Link to='/browsebook'><li className="cursor-pointer">Browse</li></Link>
                    <Link to='/addbooks'><li className="cursor-pointer">Add books</li></Link>
                    <Link to='/feedback'><li className="cursor-pointer">Feedback</li></Link>
                    {!user && <Link to='/login'><li className="cursor-pointer">Login</li></Link>}
                    {user && <li className="cursor-pointer" onClick={handleLogout}>Logout</li>}
                </ul>

                <div className="md:hidden">
                    <button onClick={()=>setIsOpen(v=>!v)} className="px-2 py-1 border rounded">{isOpen ? 'Close' : 'Menu'}</button>
                </div>
            </div>
            {isOpen && (
              <div className="md:hidden bg-white border-t">
                <ul className="flex flex-col p-3 gap-2">
                  <Link to='/' onClick={()=>setIsOpen(false)}><li>Home</li></Link>
                  <Link to='/browsebook' onClick={()=>setIsOpen(false)}><li>Browse</li></Link>
                  <Link to='/addbooks' onClick={()=>setIsOpen(false)}><li>Add books</li></Link>
                  <Link to='/feedback' onClick={()=>setIsOpen(false)}><li>Feedback</li></Link>
                  {!user && <Link to='/login' onClick={()=>setIsOpen(false)}><li>Login</li></Link>}
                  {user && <li onClick={()=>{setIsOpen(false); handleLogout();}}>Logout</li>}
                </ul>
              </div>
            )}
        </nav>
    )
}
export default Navbar;