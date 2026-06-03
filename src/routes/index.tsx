import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Portfólio — Estudante de TI" },
      {
        name: "description",
        content:
          "Portfólio de estudante de Ciências e Tecnologia apaixonada por programação, IA e desenvolvimento.",
      },
    ],
  }),
});

function Index() {
  useEffect(() => {
    window.location.replace("/portfolio/index.html");
  }, []);
  return (
    <div style={{ minHeight: "100vh", background: "#000", color: "#fff", display: "grid", placeItems: "center", fontFamily: "system-ui" }}>
      <p>Carregando portfólio…</p>
    </div>
  );
}
