FROM nginx:alpine
# Copia todo el contenido actual a la ruta de Nginx
COPY . /usr/share/nginx/html/