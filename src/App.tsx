import React, { useState } from 'react';
import axios from 'axios';

// Định nghĩa kiểu dữ liệu cho Style để TypeScript không báo lỗi
const styles: Record<string, React.CSSProperties> = {
  page: {
    margin: 0,
    padding: 0,
    width: '100vw',
    height: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f4f7f6', // Nền xám nhạt toàn trang
    position: 'fixed',
    top: 0,
    left: 0,
    fontFamily: 'Arial, sans-serif',
  },
  card: {
    backgroundColor: '#ffffff',
    padding: '40px',
    borderRadius: '16px',
    boxShadow: '0 10px 25px rgba(0,0,0,0.05)',
    width: '100%',
    maxWidth: '350px',
    textAlign: 'center', // Fix lỗi Type 'string'
  },
  title: {
    color: '#333',
    fontSize: '26px',
    marginBottom: '30px',
    fontWeight: '700',
  },
  inputGroup: {
    marginBottom: '20px',
    textAlign: 'left', // Fix lỗi Type 'string'
  },
  label: {
    display: 'block',
    marginBottom: '8px',
    fontSize: '14px',
    color: '#666',
    fontWeight: '500',
  },
  input: {
    color: '#333',
    width: '100%',
    padding: '12px 15px',
    borderRadius: '10px',
    border: '1px solid #e0e0e0',
    fontSize: '15px',
    outline: 'none',
    boxSizing: 'border-box', // Fix lỗi Type 'string'
    backgroundColor: '#fafafa',
  },
  button: {
    width: '100%',
    padding: '14px',
    backgroundColor: '#2563eb',
    color: '#fff',
    border: 'none',
    borderRadius: '10px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
  },
  errorMsg: {
    marginTop: '15px',
    color: '#dc2626',
    fontSize: '14px',
    fontWeight: '500',
  }
};

function App() {
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [message, setMessage] = useState({ type: '', text: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage({ type: '', text: '' }); // Reset thông báo

    try {
      // Lưu ý: Nếu chạy Docker, URL có thể cần đổi thành localhost:8000
      const res = await axios.post('https://dr.thongdev.site/api/login', formData);
      alert("Đăng nhập thành công!");
      console.log(res.data);
    } catch (err: any) {
      const errorText = err.response?.data?.message || 'Lỗi kết nối server!';
      setMessage({ type: 'error', text: errorText });
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Admin Login</h2>
        <form onSubmit={handleSubmit}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Tài khoản</label>
            <input style={styles.input} type="text" placeholder="admin" autoComplete="username" onChange={(e) =>
              setFormData({ ...formData, username: e.target.value })}
            />
          </div>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Mật khẩu</label>
            <input style={styles.input} type="password" placeholder="••••••••" autoComplete="current-password"
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            />
          </div>
          <button style={styles.button} type="submit" // Dùng currentTarget để TypeScript nhận diện style property
            onMouseOver={(e) => (e.currentTarget.style.backgroundColor = '#1d4ed8')}
            onMouseOut={(e) => (e.currentTarget.style.backgroundColor = '#2563eb')}
          >
            Đăng nhập
          </button>
        </form>
        {message.text && <div style={styles.errorMsg}>{message.text}</div>}
      </div>
    </div>
  );
}

export default App;
