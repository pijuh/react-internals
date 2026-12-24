import { Suspense, use } from "react";
import { renderToPipeableStream } from "react-dom/server";
import { Writable } from "node:stream";

const reviews = new Promise((resolve) => setTimeout(() => resolve("Best chai in town"), 1000));

function Reviews() {
  return <p>{use(reviews)}</p>;
}

function Page() {
  return (
    <main>
      <h1>Seeker Cafe</h1>
      <Suspense fallback={<p>Loading reviews...</p>}>
        <Reviews />
      </Suspense>
    </main>
  );
}

const start = Date.now();
const out = new Writable({
  write(chunk, _enc, done) {
    console.log(`--- chunk at ${Math.round((Date.now() - start) / 100) * 100} ms ---`);
    console.log(chunk.toString());
    done();
  },
});
const stream = renderToPipeableStream(<Page />, { onShellReady: () => stream.pipe(out) });
