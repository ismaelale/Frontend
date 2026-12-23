FROM node:24-alphine AS build
WORKDIR /app
RUN corepack enable
COPY package.json pnpm.lock.yaml pnpm-workspace.yaml* ./
RUN pnpm install --froze-lockfile
COPY . . 
RUN pnpm run build

FROM nginx:alphine AS production
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]