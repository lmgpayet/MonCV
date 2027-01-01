const url = process.argv[2];

if (!url) {
  console.error('Usage: node audit.js <url>');
  process.exit(1);
}

async function request(method) {
  const start = performance.now();
  const response = await fetch(url, { method });
  const latency = Math.round(performance.now() - start);
  // Only the status matters: don't download the body.
  await response.body?.cancel();
  return { method, status: response.status, ok: response.ok, latency };
}

async function audit() {
  console.log(`Auditing ${url}...`);
  try {
    let result = await request('HEAD');
    // Some APIs reject HEAD but answer GET normally.
    if (result.status === 405 || result.status === 501) {
      console.log(`HEAD not supported (Status ${result.status}), retrying with GET...`);
      result = await request('GET');
    }

    const details = `Status ${result.status}, ${result.latency} ms, ${result.method}`;
    if (result.ok) {
      console.log(`Result: Success (${details})`);
    } else {
      console.error(`Result: Failed (${details})`);
      process.exitCode = 1;
    }
  } catch (e) {
    console.error(`Result: Failed (${e.message})`);
    process.exitCode = 1;
  }
}

audit();
