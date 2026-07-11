import { Link } from "react-router-dom";

import AuthCard from "../components/auth/AuthCard";
import InputField from "../components/common/InputField";
import PrimaryButton from "../components/common/PrimaryButton";

function Login() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-5">

      <AuthCard title="Welcome Back 👋">

        <InputField
          label="Email"
          placeholder="Enter your email"
        />

        <InputField
          label="Password"
          type="password"
          placeholder="Enter your password"
        />

        <PrimaryButton>
          Login
        </PrimaryButton>

        <p className="mt-6 text-center text-gray-400">
          Don't have an account?

          <Link
            to="/register"
            className="ml-2 text-green-400 hover:underline"
          >
            Register
          </Link>
        </p>

      </AuthCard>

    </div>
  );
}

export default Login;