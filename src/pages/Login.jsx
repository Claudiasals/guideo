function Login() {
  return (
    <main className="min-h-screen">
      <section className="flex min-h-screen">
        <div className="w-2/3 flex flex-col justify-center p-12">
          <h1>Guideo</h1>
          <p>Studia la teoria della patente e preparati all’esame finale.</p>
        </div>
        <div className="w-1/3 flex flex-col justify-center  p-10">
          <h2 className="text-center">Welcome to Guideo!</h2>
          <form className="flex flex-col gap-4">
            <label>Email</label>
            <input className="border p-3 rounded" type="email" name="email" placeholder="Email" />
            
            <label>Password</label>
            <input className="border p-3 rounded" type="password" name="password" placeholder="Password" />
            <button className="border p-3 rounded">Accedi</button>
          </form>
        </div>
      </section>

    </main>
  );
}

export default Login;

