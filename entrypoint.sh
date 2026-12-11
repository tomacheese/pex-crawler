#!/bin/sh

while :
do
  node dist/main.js

  # 再起動前に 5 分待機する
  echo "Waiting 5 minutes before restarting..."
  sleep 300
done
