import type { ParentProps } from "solid-js";

// Layout for everything under routes/users/.
export default function UsersLayout(props: ParentProps) {
  return (
    <main class="px-4 py-12">
      <h1 class="my-4 text-4xl font-bold">Users</h1>
      {props.children}
    </main>
  );
}
