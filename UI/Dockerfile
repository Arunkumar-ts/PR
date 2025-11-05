# Build Stage
FROM node:22 AS builder

# Set working directory
WORKDIR /usr/src/app

# Copy dist folder to working dir
COPY dist ./

# Serve Stage
FROM nginx:alpine

# Copy built files to Nginx web dir
COPY --from=builder /usr/src/app /usr/share/nginx/html

CMD ["nginx", "-g", "daemon off;"]
