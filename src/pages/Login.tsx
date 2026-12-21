import { FormEvent, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { login } from '../features/auth/authSlice';
import { loginApi, DUMMY_USER } from '../services/authService';

export default function Login() {
    const [email, setEmail] = useState(DUMMY_USER.email);
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();
    const from = (location.state as { from?: string } | null)?.from || '/';

    async function onSubmit(e: FormEvent) {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            const result = await loginApi(email, password);
            dispatch(login(result));
            navigate(from, { replace: true });
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Login failed');
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="loginWrap">
            <form className="card loginCard" onSubmit={onSubmit}>
                <h1>Solera</h1>
                <p className="muted">TitleTec Pennsylvania — sign in</p>
                <label>
                    Email
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                </label>
                <label>
                    Password
                    <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required placeholder="Admin@123" />
                </label>
                {error && <p className="error">{error}</p>}
                <button className={`primary loginBtn ${loading ? 'loading' : ''}`} disabled={loading}>
                    {loading ? (
                        <>
                            <span className="spinner" />
                            Signing in...
                        </>
                    ) : (
                        'Login'
                    )}
                </button>
                <p className="muted small">Dummy login: {DUMMY_USER.email} / {DUMMY_USER.password}</p>
            </form>
        </div>
    );
}