import Link from "next/link";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 text-center">
      <div aria-hidden className="nebula absolute inset-0 -z-10" />
      <p className="text-gradient font-display text-8xl font-bold sm:text-9xl">404</p>
      <h1 className="mt-4 text-3xl font-bold sm:text-4xl">Página não encontrada</h1>
      <p className="mt-3 max-w-md text-muted">
        Esse endereço não existe ou foi movido. <span lang="en">This page does not exist or was moved.</span>
      </p>
      <Link href="/" className="btn-primary mt-8">
        <span>Voltar ao início</span>
        <span aria-hidden>→</span>
      </Link>
    </main>
  );
}
