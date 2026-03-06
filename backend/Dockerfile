FROM node:20-bookworm AS builder

WORKDIR /app

# ก็อปปี้ไฟล์ package
COPY package*.json ./

# เปลี่ยนมาใช้ install เพื่อความยืดหยุ่นถ้าไม่มี lock file
RUN npm install

COPY . .

# รัน prisma generate (ใช้ npx เพื่อความชัวร์)
RUN npx prisma generate

# Build project
RUN npm run build

# Stage 2: Production
FROM node:20-bookworm

WORKDIR /app
ENV NODE_ENV=production

COPY package*.json ./
RUN npm install --omit=dev

COPY --from=builder /app/dist ./dist
COPY --from=builder /app/prisma ./prisma
COPY --from=builder /app/node_modules/.prisma ./node_modules/.prisma
COPY --from=builder /app/node_modules/@prisma ./node_modules/@prisma

RUN useradd -m backenduser
USER backenduser

EXPOSE 3000
CMD ["node", "dist/server.js"]