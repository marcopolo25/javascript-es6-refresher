// es2024/arraybuffer-transfer — ECMAScript feature example

const buffer = new ArrayBuffer(8);
const view = new Uint8Array(buffer);
view[0] = 42;

if (typeof buffer.transfer === 'function') {
  const transferred = buffer.transfer();
  console.log(new Uint8Array(transferred)[0]);
} else {
  console.log('ArrayBuffer.transfer requires Node 22+');
}
