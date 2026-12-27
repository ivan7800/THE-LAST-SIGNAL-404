python -m http.server 8091 --bind 127.0.0.1 -d .. >/dev/null 2>&1 &
server=$!
trap 'kill $server' EXIT
node qa.cjs
