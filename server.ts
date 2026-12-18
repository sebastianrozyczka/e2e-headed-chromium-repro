import { createServer } from 'node:http';

const page = `<!doctype html>
<title>fullscreen</title>
<button>go fullscreen</button>
<p role="status">idle</p>
<script>
  const status = document.querySelector('[role=status]');
  const show = (text) => { status.textContent = text; };
  document.querySelector('button').addEventListener('click', () =>
    document.documentElement.requestFullscreen().then(
      () => show('fullscreen'),
      (error) => show('rejected: ' + error.message),
    ),
  );
</script>`;

createServer((_request, response) => response.end(page)).listen(47913);
