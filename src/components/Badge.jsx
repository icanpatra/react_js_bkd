import { useState } from 'react'

function Badge() {
  const [isLogin, setIsLogin] = useState(false)

  return (
    <div>
      <p>
        Status:{' '}
        <span className={isLogin ? 'badge badge-login' : 'badge badge-logout'}>
          {isLogin ? 'Sudah Login' : 'Belum Login'}
        </span>
      </p>
      <button
        type="button"
        className="btn"
        onClick={() => setIsLogin(!isLogin)}
      >
        {isLogin ? 'Logout' : 'Login'}
      </button>
    </div>
  )
}

export default Badge
