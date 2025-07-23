#!/bin/sh

cat <<EOF > /usr/share/nginx/html/config.json
{
 
}
EOF

# then start nginx
nginx -g 'daemon off;'