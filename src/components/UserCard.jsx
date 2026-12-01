import { useState } from 'react'

function UserCard() {
  const [user, setUser] = useState({
    nama: 'Budi',
    email: 'Budi@Gmail.com',
  })

  const handleChangeNama = (e) => {
    setUser((prev) => ({
      ...prev,
      nama: e.target.value,
    }))
  }

  const handleChangeEmail = (e) => {
    setUser((prev) => ({
      ...prev,
      email: e.target.value,
    }))
  }

  return (
    <div className="user-card">
      <p>
        <strong>Nama:</strong> {user.nama}
      </p>
      <p>
        <strong>Email:</strong> {user.email}
      </p>

      <div className="form-group">
        <label htmlFor="nama">Ubah Nama</label>
        <input
          id="nama"
          type="text"
          value={user.nama}
          onChange={handleChangeNama}
        />
      </div>

      <div className="form-group">
        <label htmlFor="email">Ubah Email</label>
        <input
          id="email"
          type="email"
          value={user.email}
          onChange={handleChangeEmail}
        />
      </div>
    </div>
  )
}

export default UserCard
