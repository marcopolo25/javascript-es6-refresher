#!/bin/bash
set -e
cd "$(dirname "$0")/.."

# Initial project files
git add README.md package.json .gitignore
git commit -m "$(cat <<'EOF'
chore: initial project setup

Add README, package.json, and gitignore for the ES6+ refresher project.
EOF
)"

commit_feature() {
  local version="$1"
  local slug="$2"
  local label="$3"
  local path="$version/$slug"

  git add "$path"
  # Include helper modules when present
  if [ -f "$path/math.mjs" ]; then git add "$path/math.mjs"; fi
  if [ -f "$path/greeting.mjs" ]; then git add "$path/greeting.mjs"; fi

  git commit -m "$(cat <<EOF
feat($version): add $slug example

$label
EOF
)"
}

# ES2015
commit_feature es2015 let-const "Block-scoped let and const declarations"
commit_feature es2015 arrow-functions "Arrow function syntax and lexical this"
commit_feature es2015 template-literals "Template literal string interpolation"
commit_feature es2015 destructuring "Array and object destructuring"
commit_feature es2015 default-parameters "Function default parameter values"
commit_feature es2015 rest-parameters "Rest parameters for variadic functions"
commit_feature es2015 spread-operator "Spread operator for arrays and objects"
commit_feature es2015 object-shorthand "Object literal property shorthand"
commit_feature es2015 computed-properties "Computed property names in objects"
commit_feature es2015 classes "Class syntax and inheritance"
commit_feature es2015 promises "Promise-based async patterns"
commit_feature es2015 symbol "Symbol primitive and unique keys"
commit_feature es2015 iterators-generators "Iterators and generator functions"
commit_feature es2015 for-of "for...of loop over iterables"
commit_feature es2015 map-set "Map and Set collections"
commit_feature es2015 weakmap-weakset "WeakMap and WeakSet weak references"
commit_feature es2015 proxy-reflect "Proxy and Reflect meta-programming"
commit_feature es2015 modules "ES module import and export"

# ES2016
commit_feature es2016 array-includes "Array.prototype.includes"
commit_feature es2016 exponentiation-operator "Exponentiation operator **"

# ES2017
commit_feature es2017 async-await "async/await asynchronous control flow"
commit_feature es2017 object-values-entries "Object.values and Object.entries"
commit_feature es2017 string-padding "String padStart and padEnd"
commit_feature es2017 trailing-commas "Trailing commas in function parameters"

# ES2018
commit_feature es2018 object-rest-spread "Object rest and spread properties"
commit_feature es2018 async-iteration "Async iteration with for await...of"
commit_feature es2018 promise-finally "Promise.prototype.finally"
commit_feature es2018 regexp-improvements "RegExp dotAll, named groups, lookbehind"

# ES2019
commit_feature es2019 array-flat-flatmap "Array flat and flatMap"
commit_feature es2019 object-from-entries "Object.fromEntries"
commit_feature es2019 string-trim "String trimStart and trimEnd"
commit_feature es2019 optional-catch-binding "Optional catch binding"
commit_feature es2019 symbol-description "Symbol.prototype.description"

# ES2020
commit_feature es2020 bigint "BigInt arbitrary-precision integers"
commit_feature es2020 dynamic-import "Dynamic import() for lazy loading"
commit_feature es2020 nullish-coalescing "Nullish coalescing operator ??"
commit_feature es2020 optional-chaining "Optional chaining operator ?."
commit_feature es2020 global-this "globalThis standard global reference"
commit_feature es2020 promise-all-settled "Promise.allSettled"
commit_feature es2020 string-match-all "String.prototype.matchAll"

# ES2021
commit_feature es2021 string-replace-all "String.prototype.replaceAll"
commit_feature es2021 logical-assignment "Logical assignment operators"
commit_feature es2021 numeric-separators "Numeric separators in literals"
commit_feature es2021 promise-any "Promise.any first fulfilled wins"

# ES2022
commit_feature es2022 class-fields "Class public and private fields"
commit_feature es2022 top-level-await "Top-level await in modules"
commit_feature es2022 array-at "Array.prototype.at negative indexing"
commit_feature es2022 object-has-own "Object.hasOwn property check"
commit_feature es2022 error-cause "Error cause chaining"

# ES2023
commit_feature es2023 array-find-last "Array findLast and findLastIndex"
commit_feature es2023 hashbang-grammar "Hashbang grammar support"
commit_feature es2023 weakmap-symbol-keys "Symbols as WeakMap keys"

# ES2024
commit_feature es2024 object-group-by "Object.groupBy for grouping iterables"
commit_feature es2024 promise-with-resolvers "Promise.withResolvers utility"
commit_feature es2024 arraybuffer-transfer "ArrayBuffer.prototype.transfer"

# ES2025
commit_feature es2025 iterator-helpers "Iterator helper methods"
commit_feature es2025 set-methods "Set union, intersection, difference"
commit_feature es2025 import-attributes "Import attributes for typed imports"
commit_feature es2025 json-modules "JSON module imports"

# Documentation and tooling
git add FEATURES.md
git commit -m "$(cat <<'EOF'
docs: add comprehensive ES2015–ES2025 feature reference

Document all features with explanations, code snippets, and folder links.
EOF
)"

git add scripts/
git commit -m "$(cat <<'EOF'
chore: add example generator script

Script to regenerate all feature example files from a single source.
EOF
)"

echo "Done. $(git log --oneline | wc -l | tr -d ' ') commits created."
