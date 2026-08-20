// es2017/async-await — ECMAScript feature example

function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function loadProfile() {
  await delay(50);
  return { name: 'Marco', role: 'engineer' };
}

async function main() {
  try {
    const profile = await loadProfile();
    console.log(profile);
  } catch (err) {
    console.error(err);
  }
}

main();
