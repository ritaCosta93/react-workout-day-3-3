import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const LoginForm = () => {
  const { login, error } = useAuth();

  const [user, setUser] = useState<string>('');
  const [password, setPassword] = useState('');

  const inputClass = 'border border-blue-600 rounded-sm';
  const buttonClass =
    'bg-blue-600 rounded-sm text-white hover:bg-blue-500 text-black p-2';

  const handleLogin = () => {
    login(user, password);
  };
  return (
    <div className="flex flex-col p-2">
      <div className="flex flex-row">
        <h1 className="text-xl">Login</h1>
      </div>
      <div className="flex flex-row">
        <div className="flex flex-col">
          <form className="flex flex-col gap-2">
            <div className="flex flex-row gap-2">
              <label htmlFor="user">User</label>
              <input
                type="text"
                className={inputClass}
                name="user"
                value={user}
                onChange={(e) => setUser(e.target.value)}
              />
            </div>
            <div className="flex flex-row gap-2">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                className={inputClass}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <div className="flex flex-row justify-center">
              <button
                type="button"
                className={buttonClass}
                onClick={handleLogin}
              >
                Login
              </button>
            </div>
          </form>
          {error ? (
            <div className="flex flex-row text-red-700">{error}</div>
          ) : (
            ''
          )}
        </div>
      </div>
    </div>
  );
};

export default LoginForm;
