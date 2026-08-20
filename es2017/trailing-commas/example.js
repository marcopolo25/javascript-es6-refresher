// es2017/trailing-commas — ECMAScript feature example

function createPoint(
  x,
  y,
  z, // trailing comma is valid
) {
  return { x, y, z };
}

console.log(createPoint(1, 2, 3));
