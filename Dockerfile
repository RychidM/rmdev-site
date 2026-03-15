# STAGE 1: Build
FROM node:20-alpine AS build
WORKDIR /app

# Copy package files
COPY package*.json yarn.lock ./
RUN yarn install --frozen-lockfile

# Copy the rest of the source code
COPY . .

# Build the production version
RUN yarn build --configuration=production

#STAGE 2: Service
FROM nginx:alpine
#Copy the custom nginx config from Step 1
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy the build output from the first step
COPY --from=build /app/dist/rmdev-site/browser /usr/share/nginx/html

EXPOSE 80
