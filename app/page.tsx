import LoginForm from '@/components/LoginForm';

export default function LoginPage() {
  return (
    <main className="gate">
      <img className="gate-photo" src="/photos/tharchaw-login-1600.webp" alt="Tharchaw sitting upright with his eyes closed" />
      <div className="gate-panel">
        <h1>Tharchaw</h1>
        <p className="gate-sub">Forever in my heart, 2017–2025</p>
        <LoginForm />
      </div>
    </main>
  );
}
