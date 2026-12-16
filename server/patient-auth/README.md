# Acceso Propio de Pacientes — `acceso.villaquet.com`

Micro-backend en **Node.js puro (cero dependencias externas)** que gestiona el inicio de sesión propio de la web de **Centre Sanitari Villaquet** mediante:

1. **Google OAuth 2.0 (PKCE)** — registro e inicio de sesión en 1 clic con cuenta Google.
2. **Registro abierto por Email (código OTP de 6 dígitos)** — sin contraseñas que recordar, con creación automática de usuario en `data/users.json`.
3. **Desbloqueo de tarifas protegidas** (`POST /patient/prices`) solo para usuarios con cookie de sesión `HttpOnly` válida.

---

## 1. Despliegue en tu servidor actual (5 minutos)

```bash
# En tu servidor (donde ya corre el resto de servicios de villaquet.com):
sudo mkdir -p /opt/villaquet-auth/data
cp index.mjs package.json .env.example /opt/villaquet-auth/
cd /opt/villaquet-auth
cp .env.example .env
chmod 600 .env
```

Edita `/opt/villaquet-auth/.env`:

- Genera `SESSION_SECRET`:
  ```bash
  node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
  ```
- **Google OAuth (Google Cloud Console):**
  1. Crea un *OAuth 2.0 Client ID* tipo *Web application*.
  2. En *Authorized redirect URIs* añade: `https://acceso.villaquet.com/auth/google/callback`.
  3. Copia `GOOGLE_CLIENT_ID` y `GOOGLE_CLIENT_SECRET` en `.env`.
- **Email OTP (Resend):**
  1. Verifica el dominio `villaquet.com` en Resend y crea una API key.
  2. Ponla en `RESEND_API_KEY` y ajusta `EMAIL_FROM`.
- **Tarifas protegidas:** coloca el archivo `prices.json` en `/opt/villaquet-auth/data/prices.json` (con formato `{"p0078": "100 ...", ...}`). Nunca lo subas a GitHub.

### Servicio `systemd` (`/etc/systemd/system/villaquet-auth.service`)

```ini
[Unit]
Description=Centre Sanitari Villaquet Patient Auth API
After=network.target

[Service]
Type=simple
WorkingDirectory=/opt/villaquet-auth
ExecStart=/usr/bin/node /opt/villaquet-auth/index.mjs
Restart=on-failure
RestartSec=3
Environment=NODE_ENV=production

[Install]
WantedBy=multi-user.target
```

```bash
sudo systemctl daemon-reload
sudo systemctl enable --now villaquet-auth
curl http://127.0.0.1:8787/health
```

### Proxy HTTPS (Nginx o Caddy)

- **DNS:** apunta `acceso.villaquet.com` (registro `A`) a la IP de tu servidor.
- **Caddy:**
  ```caddy
  acceso.villaquet.com {
    reverse_proxy 127.0.0.1:8787
  }
  ```
- **Nginx + Certbot:**
  ```nginx
  server {
    server_name acceso.villaquet.com;
    location / {
      proxy_pass http://127.0.0.1:8787;
      proxy_set_header Host $host;
      proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
      proxy_set_header X-Forwarded-Proto $scheme;
    }
  }
  ```

---

## 2. Activar en GitHub Pages

En tu repositorio de GitHub:
**Settings → Secrets and variables → Actions → Variables → New repository variable**

- Name: `PUBLIC_PATIENT_API`
- Value: `https://acceso.villaquet.com`

En el siguiente despliegue, la web estática se compilará automáticamente conectada a tu login propio.

---

## 3. Pruebas en local

```bash
cd server/patient-auth
npm run dev
```

Y en la raíz del proyecto web (con `.env.local` o variable inline):

```bash
PUBLIC_PATIENT_API=http://localhost:8787 npx astro dev
```

En modo desarrollo, los códigos OTP se muestran directamente en la consola y en pantalla para poder probar el registro, la sesión y el cierre de sesión al instante.
