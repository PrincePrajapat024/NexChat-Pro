import { useAuth } from "../context/AuthContext";

function Home() {

  const { user } = useAuth();

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold">Home Page</h1>

      <pre className="mt-5">
        {JSON.stringify(user, null, 2)}
      </pre>
    </div>
  );
}

export default Home;