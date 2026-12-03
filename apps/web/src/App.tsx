import { Title } from "@solidjs/meta";
import { For, Loading } from "solid-js";
import { paths, Router } from "./router";
import "./App.css";

const navLinks = [
  {
    label: "Home",
    link: paths,
  },
  {
    label: "Users",
    link: paths.users,
  },
  {
    label: "About",
    link: paths.about,
  },
];

export default function App() {
  return (
    <Router>
      {(props) => (
        <>
          <Title>Solid App</Title>
          <nav class="bg-slate-800 p-4">
            <For each={navLinks}>
              {(navLink) => (
                <a
                  class="mx-0.5 inline-block rounded-lg px-3 py-1.5 font-semibold text-sky-300 no-underline transition-colors hover:bg-white/10 hover:text-sky-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-600"
                  href={navLink.link()}
                >
                  {navLink.label}
                </a>
              )}
            </For>
          </nav>
          <Loading fallback={<main class="px-4 py-12">Loading…</main>}>{props.children}</Loading>
        </>
      )}
    </Router>
  );
}
