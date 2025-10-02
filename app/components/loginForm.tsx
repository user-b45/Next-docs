import { auth, signIn, signOut } from "@/auth";

import { Button } from "@/components/ui/button";

export async function SignInWithGithub() {
  const session = await auth();
  return (
    <>
      {session?.user?.email ? (
        session.user.name
      ) : (
        <form action={handleSignInWithGithub}>
          <Button variant={"outline"} type="submit">
            Sign in with Github
          </Button>
        </form>
      )}
    </>
  );
}

async function handleSignInWithGithub() {
  "use server";
  await signIn("github");
}
