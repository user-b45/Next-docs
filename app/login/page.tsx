import { SignInWithGithub } from "../components/loginForm";

export default function Page() {
  return (
    <div className="flex text-center min-h-svh w-full items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm">
        <SignInWithGithub />
      </div>
    </div>
  );
}
