import { useState } from "react"
import { useAuth } from "../context/AuthContext"
import { Link, useNavigate } from "react-router-dom"

function Login() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)
    const { login } = useAuth()
    const navigate = useNavigate()
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true)
        try {
            await login(email, password);
            navigate('/dashboard')
        } catch (err) {
            setError(err.response?.data?.message || 'Login failed. Please check credentials.');
        } finally {
            setLoading(false)
        }
    }
    return (
        <div className="max-w-md mx-auto mt-12 p-6 bg-white border rounded-xl" >
            <h2 className="text-2xl font-bold text-center text-gray-800">Organization Login</h2>
            <p className="text-sm text-gray-500 text-center mt-1 mb-5">Sign in to manage your events</p>
            {error && (
                <p className="mb-4 p-2.5 bg-red-50 border border-red-200 text-red-600 text-sm rounded">{error}</p>
            )}
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input type="text" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Enter user email id" className="w-full p-2 border border-gray-300 rounded-lg focus:outline-indigo-600" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1" >Password</label>
                    <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Enter password" className="w-full p-2 border border-gray-300 rounded-lg focus:outline-indigo-600" />
                </div>

                <button className="w-full bg-indigo-600 text-white py-2 rounded-lg font-medium hover:bg-indigo-700 cursor-pointer" type="submit" disabled={loading}>{loading ? 'Signing in...' : 'Sign In'}</button>
            </form>
            <p className="text-center text-sm text-gray-600 mt-5">
                Don't have an account?{' '}
                <Link to="/register" className="text-indigo-600 font-medium hover:underline">
                    Register here
                </Link>
            </p>
        </div>
    )
}
export default Login