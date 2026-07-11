function AuthCard({ title, children }) {
  return (
    <div className="w-full max-w-md rounded-2xl bg-slate-900 p-8 shadow-xl">
      <h1 className="mb-6 text-center text-3xl font-bold text-white">
        {title}
      </h1>

      {children}
    </div>
  );
}

export default AuthCard;