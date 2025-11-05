#!/bin/bash
# This script fixes all invalid 'light:' prefix occurrences in TSX files
# by replacing them with proper default classes that work in light mode

find src -name "*.tsx" -type f -exec sed -i 's/light:bg-/bg-/g' {} \;
find src -name "*.tsx" -type f -exec sed -i 's/light:text-/text-/g' {} \;
find src -name "*.tsx" -type f -exec sed -i 's/light:border-/border-/g' {} \;
find src -name "*.tsx" -type f -exec sed -i 's/light:from-/from-/g' {} \;
find src -name "*.tsx" -type f -exec sed -i 's/light:via-/via-/g' {} \;
find src -name "*.tsx" -type f -exec sed -i 's/light:to-/to-/g' {} \;
find src -name "*.tsx" -type f -exec sed -i 's/light:hover:/hover:/g' {} \;
find src -name "*.tsx" -type f -exec sed -i 's/light:backdrop-/backdrop-/g' {} \;
find src -name "*.tsx" -type f -exec sed -i 's/light:rounded-/rounded-/g' {} \;
find src -name "*.tsx" -type f -exec sed -i 's/light:p-/p-/g' {} \;
find src -name "*.tsx" -type f -exec sed -i 's/light:px-/px-/g' {} \;
find src -name "*.tsx" -type f -exec sed -i 's/light:shadow-/shadow-/g' {} \;

echo "Fixed all invalid 'light:' prefixes in TSX files"
