echo "> echo '{ \"compilerOptions\": { \"module\": \"commonjs\", \"moduleResolution\": \"node\", \"typeRoots\": [\"/root/.nvm/versions/node/'$(node -v)'/lib/node_modules/@types\"], \"inlineSourceMap\": true, \"lib\": [\"es2017\"], \"target\": \"es2015\" }}' > /tmp/tsconfig.json

  shopt -s extglob
  TS_NODE_PROJECT=/tmp/tsconfig.json mocha -r ts-node/register specs/**/*.?(js|jsx|ts|tsx) --colors"
  echo '{ "compilerOptions": { "module": "commonjs", "moduleResolution": "node", "typeRoots": ["/root/.nvm/versions/node/'$(node -v)'/lib/node_modules/@types"], "inlineSourceMap": true, "lib": ["es2017"], "target": "es2015" }}' > /tmp/tsconfig.json

  shopt -s extglob
  TS_NODE_PROJECT=/tmp/tsconfig.json mocha -r ts-node/register specs/**/*.?(js|jsx|ts|tsx) --colors
  