import { Title } from "@solidjs/meta";
import { query, type RouteDefinition, type RouteProps } from "@solidjs/router";
import { createMemo } from "solid-js";
import users from "../../data/users.json";
import { paths } from "../../router";

// Swap the body for a real API call or server function.
const getUser = query(async (id: string) => {
  return (
    users[id as keyof typeof users] ?? {
      name: "Unknown",
      title: "No such user",
    }
  );
}, "user");

export const route = {
  preload: ({ params }) => void getUser(params.id!),
} satisfies RouteDefinition;

export default function User(props: RouteProps<"/users/:id">) {
  const user = createMemo(() => getUser(props.params.id));

  return (
    <section>
      <Title>{`User ${props.params.id} - Solid App`}</Title>
      <h2 class="my-2 text-2xl font-semibold">{user().name}</h2>
      <p>{user().title}</p>
      <p class="my-4">
        <a
          class="font-semibold text-sky-700 underline decoration-sky-400 decoration-2 underline-offset-4 transition-colors hover:text-sky-900 focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-600"
          href={paths.users(Number(props.params.id) + 1)}
        >
          Next user
        </a>
      </p>
    </section>
  );
}
