export default function Home() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '60vh', textAlign: 'center' }}>
      <h1>Welcome to SecureApp</h1>
      <p style={{ maxWidth: '600px', fontSize: '1.25rem', marginTop: '1rem' }}>
        This is a professional-grade Next.js application featuring secure user authentication, 
        role-based access control, and stunning modern aesthetics.
      </p>
    </div>
  );
}
