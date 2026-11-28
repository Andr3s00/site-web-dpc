export default function Loading() {
  return (
    <main className="container-shell py-20 lg:py-28" role="status" aria-label="Cargando contenido">
      <span className="sr-only">Cargando contenido…</span>
      <div className="skeleton h-3 w-36" />
      <div className="skeleton mt-8 h-12 w-full max-w-2xl" />
      <div className="skeleton mt-4 h-12 w-full max-w-xl" />
      <div className="mt-12 grid gap-4 sm:grid-cols-3">
        <div className="skeleton h-28" />
        <div className="skeleton h-28" />
        <div className="skeleton h-28" />
      </div>
    </main>
  );
}
