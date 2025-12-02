#!/bin/bash
npm run dev --prefix apps/web-admin &
cd apps/mobile-app && flutter run -d web-server --web-port=8080 --web-hostname=0.0.0.0 &
wait
