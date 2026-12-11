import { Link, useNavigate } from "react-router-dom";
import { Calendar, LogOut, LayoutDashboard, PlusCircle } from 'lucide-react';
import { useAuth } from "../context/AuthContext"

const Navbar=()=>{
    const{organization,logOut}=useAuth();
    const navigate =useNavigate()
    const handleLogout=()=>{
        logOut()
        navigate('/login')
    }
    return(
        <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 text-indigo-600 font-bold text-xl">
          <Calendar className="w-6 h-6" />
          <span>EventHub</span>
        </Link>

        <div className="flex items-center gap-4">
          <Link to="/" className="text-gray-600 hover:text-indigo-600 font-medium text-sm">
            Explore Events
          </Link>

          {organization ? (
            <>
              <Link
                to="/dashboard"
                className="flex items-center gap-1.5 text-gray-700 hover:text-indigo-600 font-medium text-sm"
              >
                <LayoutDashboard className="w-4 h-4" />
                Dashboard
              </Link>
              <Link
                to="/create-event"
                className="flex items-center gap-1.5 bg-indigo-600 text-white px-3.5 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition"
              >
                <PlusCircle className="w-4 h-4" />
                Create Event
              </Link>
              <div className="hidden sm:block text-xs text-gray-500 border-l pl-3">
                {organization.name}
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center gap-1 text-red-600 hover:text-red-700 text-sm font-medium cursor-pointer"
                title="Logout"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="text-gray-700 hover:text-indigo-600 font-medium text-sm"
              >
                Org Login
              </Link>
              <Link
                to="/register"
                className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition"
              >
                Register Org
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
    
