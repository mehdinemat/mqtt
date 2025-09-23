#!/bin/sh

cat <<EOF > /usr/share/nginx/html/config.json
{
  "turn": "${TURN_URL}",
  "stun": "${STUN_URL}",
  "clientId": "${CLIENT_ID}",
  "cloudKey": "${CLOUD_KEY}",
  "brokerUrl": "${MQTT_URL}"
}
EOF

# then start nginx
nginx -g 'daemon off;'